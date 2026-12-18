import type { HoursDto } from '../../../api/timetable'
import { Text, Stack, Row, ProgressBar, Card } from '../../elements/'

export interface HoursCardProps {
    hours: HoursDto
}

export function HoursCard({ hours: h }: HoursCardProps) {
    return (
        <Card>
            <Stack gap="small">
                <Row justify="between">
                    <strong>{h.subjectName}</strong>
                    <span>
            {h.scheduledHours} h planifiées / {h.plannedHours} h prévues
          </span>
                </Row>
                <ProgressBar label={`Réalisé : ${h.doneHours} h`} value={h.doneHours} max={h.plannedHours} />
                <ProgressBar label="Planifié :" tone="accent" value={h.scheduledHours} max={h.plannedHours} />
                {h.scheduledHours < h.plannedHours && (
                    <Text tone="muted" size="small">
                        Reste {h.plannedHours - h.scheduledHours} h à placer.
                    </Text>
                )}
            </Stack>
        </Card>
    )
}