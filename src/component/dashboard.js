import Service from "./service"
export default function Dashboard({name}){
    return(
        <div>
            <Service name={name}/>
        </div>
    )
}