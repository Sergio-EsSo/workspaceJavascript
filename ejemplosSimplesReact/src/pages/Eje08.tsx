import { useState } from "react"

function MiBoton(){
    const [contador, setContador] = useState(2)

    function handleClick(){
        setContador(prev => prev+1)
        console.log("el contador vale: "+contador)
    }

    return <button onClick={handleClick} className="border p-2 bg-amber-300 rounded-2x1">Pulsame {contador}</button>
}

export default function Eje08(){
    return <MiBoton/>
}