import type { ReactNode } from "react"

interface Props{
    children: ReactNode
}
function Mensaje({children}: Props){
    return <p>{children}</p>
}
export default function Eje09(){
    return <Mensaje>
        hola <strong>bro</strong>
    </Mensaje>
}