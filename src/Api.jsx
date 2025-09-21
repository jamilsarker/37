import {use} from"react"
export default function users({fetchusers}){
const Api=use(fetchusers);
console.log(Api);




  return(
    <div className="card"><h3>Users:{Api.length} </h3></div>
  )
}