import { useParams } from "react-router"

export default function Eje15(){
    const {id} = useParams()
    if(!id) return <div>No me has pasado ningún parámetro</div>

    return <div>Soy el ejemplo 15 y me estás pasando como parámetro {id}</div>
}