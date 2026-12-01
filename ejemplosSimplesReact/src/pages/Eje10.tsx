// crea un componente de react que convierta una temp de Celsius a Fahrenheit
// F = C* (9/5) +32
// pasara 30ºC por defente cuando no se le pasen los grados
// mostrara el rojo cuando se loe pase un valor incorrecto < -273ºC
// usa el componente en varios ejemplos

interface Props{
    cels: number
}
function ConversorGrados({cels}: Props){
    const fahr = cels * 9 / 5 +32
    return <div style={{color: cels < -273 ? "red":"green"}}>
        {cels}ºC son {fahr}ºF
    </div>
}
export default function  Eje10(){
    return <>
        <ConversorGrados cels={30}/>
        <ConversorGrados cels={-300}/>
    </>
}