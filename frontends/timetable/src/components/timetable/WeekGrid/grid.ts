export const FIRST_HOUR = 8
export const LAST_HOUR = 20

export function quarterOf(iso: string): number {
    const d = new Date(iso)
    return (d.getHours() - FIRST_HOUR) * 4 + Math.round(d.getMinutes() / 15)
}