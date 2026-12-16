import './Loader.scss'

export interface LoaderProps {
    label?: string
}

export function Loader({ label = 'Chargement…' }: LoaderProps) {
    return (
        <div className="loading" role="status">
            {label}
        </div>
    )
}