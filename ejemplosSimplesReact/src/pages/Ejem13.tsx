import { useState, type ChangeEvent, type SubmitEvent } from "react"

export default function Ejem13(){

    const [name, setName] = useState("Manolo")
    const [enviado, setEnviado] = useState("")

    function handleSubmit(event: SubmitEvent<HTMLFormElement>){
        event.preventDefault()
        if(!name) return
        setEnviado('Has enviado el formulario con el nombre: '+name)
    }

    function handleChange(event: ChangeEvent<HTMLInputElement>){
        setName(event.target.value)
    }

    return(
        <form onSubmit={handleSubmit}>
            <label>
                Nombre: <input value={name} onChange={handleChange} />
            </label>
            <button type="submit">Enviar</button>
            {enviado && <p>{enviado}</p>}
        </form>
    )
}