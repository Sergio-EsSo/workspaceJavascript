// UseEffect
// Cuando quiero hacer algo cuando el componente se monta/desmonta

import { useEffect, useState } from "react"

// Cuando quiero hacer algo cuando un estado cambia
function MiComponente(){
    const [contador, setContador] = useState(1)

    useEffect(  ()=>{
        console.log("Has cambiado el contador: ",contador)
    }     ,   [contador]  )

    useEffect(  ()=>{
        console.log("Esto pasa cuando el componente se monta")

        return () =>{
            console.log("Esto ocurre una vez el componente se desmonta")
        }
    }     ,   []  )

    useEffect(  ()=>{
        console.log("Esto se ejecuta cuando la pagina se renderiza")
    }     ,  )

    function handleClick(){
        setContador(prev => prev+1)
    }

    return <div>
        <button onClick={handleClick}>{contador}</button>
    </div>
}

export default function Eje12(){
    return <MiComponente/>
}