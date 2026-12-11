import { useOnlineStatus } from "../hooks/useOnlineStatus"

export function DetectarConectividad(){

    const isOnline = useOnlineStatus()

    return (
        <p>
            {isOnline ? 'Conectado a Internet' : 'Sin conexión a Internet'}
        </p>
    )
}