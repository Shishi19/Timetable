import type { ReactNode } from 'react'
import { Card, Stack, Text } from '../../elements/'
import './AuthLayout.scss'

export interface AuthLayoutProps {
    title: string
    subtitle?: string
    children: ReactNode
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
    return (
        <main className="auth-layout">
            <div className="auth-layout__card">
                <Card>
                    <Stack>
                        <h1 className="auth-layout__title">{title}</h1>
                        {subtitle && <Text as="p" tone="muted">{subtitle}</Text>}
                        {children}
                    </Stack>
                </Card>
            </div>
        </main>
    )
}