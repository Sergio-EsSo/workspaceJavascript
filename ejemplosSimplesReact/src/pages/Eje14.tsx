import { useCounter } from "../hooks/useCounter";

export default function Eje14(){
    const {cont, incrementar, decrementar} = useCounter()

    return <div>
        <button className="border rounded-2xl bg-blue-400 p-3" onClick={incrementar} onDoubleClick={decrementar}>{cont}</button>
    </div>
}