import React,{useState} from 'react'
const Child=React.memo(function Child({name}){
    console.log("Child rendered")
    return(
        <h1>Hello {name}</h1>
    )
})
function Counter(){
    const [count,setCount]=useState(0)
    return(
        <div> <h1>{count}</h1>
        <button onClick={()=>setCount(count+1)}>Inc</button>
        <Child name="Fida"/>
        </div>
       
        
    )
}
export default Counter