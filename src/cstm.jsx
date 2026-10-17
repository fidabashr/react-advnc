import {useState} from 'react';
function useCounter(){
    const [count,setCount]=useState(0)
    const increment=()=>setCount(c=>c+1)
    const decrement=()=>setCount(c=>c-1)
    const reset=()=>setCount(0)
    return {count,increment,decrement,reset}
}
function Counter(){
    const {count,increment,decrement,reset}=useCounter()
    return (
        <div>
        <h1>{count}</h1>
        <button onClick={increment}>Inc</button>
        <button onClick={decrement}>dex</button>
        <button onClick={reset}>reset</button>
        </div>
    )
}
export default Counter
