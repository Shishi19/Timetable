import { readFileSync } from 'node:fs'
import { expect, test, type APIRequestContext } from '@playwright/test'

function lireEnv(cle: string): string | undefined {
  if (process.env[cle]) return process.env[cle]
  try {
    const ligne = readFileSync(new URL('../../../backend/.env', import.meta.url), 'utf8')
      .split(/\r?\n/)
      .find((l) => l.startsWith(`${cle}=`))
    return ligne?.slice(cle.length + 1).trim() || undefined
  } catch {
    return undefined
  }
}

const email = process.env.E2E_EMAIL ?? lireEnv('ADMIN_EMAIL')
const motDePasse = process.env.E2E_PASSWORD ?? lireEnv('ADMIN_PASSWORD')

async function api(request: APIRequestContext) {
  const connexion = await request.post('/api/auth/login', { data: { email, password: motDePasse } })
  expect(connexion.ok()).toBeTruthy()
  const { accessToken } = (await connexion.json()) as { accessToken: string }
  const headers = { Authorization: `Bearer ${accessToken}` }
  const appel = async <T>(methode: 'get' | 'post' | 'put' | 'delete', chemin: string, data?: unknown): Promise<T> => {
    const reponse = await request[methode](chemin, { headers, data })
    expect(reponse.ok(), `${methode} ${chemin}`).toBeTruthy()
    return (reponse.status() === 204 ? undefined : await reponse.json()) as T
  }
  return appel
}

test('un administrateur place un cours dans l’emploi du temps', async ({ page, request }) => {
  test.skip(!email || !motDePasse, 'E2E_EMAIL et E2E_PASSWORD requis')

  const appel = await api(request)
  const suffixe = Date.now().toString(36)
  const moi = await appel<{ id: string; displayName: string }>('get', '/api/auth/me')
  await appel('put', `/api/timetable/admin/roles/${moi.id}`, { role: 'TEACHER' })
  const salle = await appel<{ id: string; name: string }>('post', '/api/timetable/rooms', { name: `Salle e2e ${suffixe}`, capacity: 40 })
  const groupe = await appel<{ id: string; name: string }>('post', '/api/timetable/groups', { name: `Groupe e2e ${suffixe}`, size: 20, studentIds: [] })
  const matiere = await appel<{ id: string; name: string }>('post', '/api/timetable/subjects', { name: `Matière e2e ${suffixe}`, plannedHours: 20, groupId: groupe.id })

  let coursId: string | undefined
  page.on('response', async (reponse) => {
    if (reponse.request().method() === 'POST' && /\/api\/timetable\/courses$/.test(reponse.url()) && reponse.ok()) {
      coursId = ((await reponse.json()) as { id: string }).id
    }
  })

  try {
    await page.goto('/login')
    await page.getByLabel('Email').fill(email!)
    await page.getByLabel('Mot de passe').fill(motDePasse!)
    await page.getByRole('button', { name: 'Se connecter' }).click()
    await expect(page.getByRole('heading', { name: 'Ma semaine' })).toBeVisible()

    await page.getByRole('link', { name: 'Construction' }).click()
    await expect(page.getByRole('heading', { name: 'Construction' })).toBeVisible()
    await page.getByLabel('Groupe').selectOption(groupe.id)

    await page.getByLabel('Matière').selectOption(matiere.id)
    await page.getByLabel('Enseignant').selectOption(moi.id)
    await page.getByLabel('Salle').selectOption(salle.id)
    await expect(page.getByText('✓ Aucun conflit')).toBeVisible()

    await page.getByRole('button', { name: 'Placer' }).click()
    await expect(page.getByText('Cours placé.')).toBeVisible()
    await expect(page.getByRole('row', { name: `${moi.displayName} · ${salle.name} — 09:00 à 11:00` })).toBeVisible()
    expect(coursId).toBeDefined()
  } finally {
    if (coursId) await appel('delete', `/api/timetable/courses/${coursId}`)
  }
})
