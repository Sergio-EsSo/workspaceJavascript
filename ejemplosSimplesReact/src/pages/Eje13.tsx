import { useEffect, useState } from "react";
import { PokemonService, type Pokemon } from "../services/PokemonService";

export default function Eje13(){
    const [pokemons, setPokemons] = useState<Pokemon[]>([])
    const [error, setError] = useState<string|null>(null)
    const [loading, setLoading] = useState(true)

    useEffect( () => { //se ejecuta cuando el componente se monta
        //acceder a la API de pokemon
        const controller = new AbortController()
        let active = true
        async function load(){
            try{
                const datos = await PokemonService(controller.signal)
                setPokemons(datos)

            }catch(error){
                if(active) setError("Error chungo: "+error)
            }finally{
                if(active)setLoading(false)
            }
        }
        load()

        return ()=>{ //se ejecuta cuando se desmonta
            active = false
            controller.abort()
        }
    }, [])

    if(loading) return <div>Cargando pokemons...</div>
    if(error) return <div className="text-red-500">{error}</div>
    if(pokemons.length === 0) return <div>No hay pokemons</div>

    return (
        <>
            {/*error && <div className="text-red-500">{error}</div>*/}
            <ul>
                {pokemons.map(pokemon => <li key={pokemon.name}>{pokemon.name}</li>)}
            </ul>
        </>
    )
}