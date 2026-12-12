//React.Memo
// import React from "react";
// import {useState,memo} from 'react'
// const Child=memo(function Child({name}){
//     console.log("child rendered")
//     return <h1>Hello {name}</h1>
// })
// function App(){
//     const [count,setCount]=useState(0)
//     return(
//         <> <h1>{count}</h1>
//         <button onClick={()=>setCount(count+1)}>Add</button>
//        <Child name={"fida"}/>
//         </>
       
        
//     )
// }
// export default App

// import { useState ,useMemo} from "react";
// function App(){
//   const [count,setCount]=useState(0);
//  const [name,setName]=useState("")
//   const result=useMemo(()=>{
//    console.log('Calculating')
//    return count*2
//   },[count])
//    return (
//         <>
//             <h1>Count: {count}</h1>
//             <h2>Result: {result}</h2>

//             <button onClick={() => setCount(count + 1)}>
//                 Increase
//             </button>
//             <button onClick={() => setCount(count - 1)}>
//                 Dec
//             </button>
//             <input
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 placeholder="Enter name"
//             />

//             <h2>{name}</h2>
//         </>
//     );
// }
// export default App

// import { useState ,useCallback} from "react";
// function App(){
// const [count,setCount]=useState(0)
// const child=useCallback(()=>{
//   console.log("render")
// })
// return(
//   <>
//   <h1>{count}</h1>
//   <button onClick={()=>setCount(count+1)}>inc</button> <button onClick={child}>rend</button>
//   </>
// )
// }
// export default App

// import React,{useState,useCallback} from "react";
// const Child=React.memo(function Child({onClick}){
//   console.log("child rendered")
//   return(
//     <button onClick={onClick}>Click child</button>
//   )
// })
// function App(){
//   const [count,setCount]=useState(0)
//   const handleClick=useCallback(()=>{
//     console.log("child button clicked")
//   },[])
//   console.log("Parent rendered")

//   return(
//     <>
//     <h1>{count}</h1>
//     <button onClick={()=>setCount(count+1)}>Increase Count</button>
//     <Child onClick={handleClick}/>
//     </>
//   )
// }
// export default App

// import React,{useState,useCallback} from "react";
// const Child=React.memo(function Child({onClick}){
//   console.log("child rendere")
//   return(
//     <button onClick={onClick}>child Click</button>
//   )
// })
// function App(){
// const [count,setCount]=useState(0)
// const handleClick=useCallback(()=>{
// console.log("child button clicked")
// },[])
// console.log("Parent rendered")
// return (
//   <>
//   <h1>{count}</h1>
//   <button onClick={()=>setCount(count+1)}>Increase Count</button>
//   <Child onClick={handleClick}/>
//   </>
// )
// }
// export default App

// import React,{useState,useCallback} from "react";
// const Child=React.memo(function Child({onClick}){
//   console.log("child rendered")
//   return(
//     <button onClick={onClick}>Child click</button>
//   )
// })
// function App(){
// const [count,setCount]=useState(0)
// const handleClick=useCallback(()=>{
// console.log("child clicked")
// },[])
// console.log("parent Clicked")
// return(
//   <>
//   <h1>{count}</h1>
//   <button onClick={()=>setCount(count+1)}>Inc</button>

//   <Child onClick={handleClick}/>
//   </>
// )
// }
// export default App

// import React,{useState,useCallback} from "react";
// const Child=React.memo(function Child({onClick}){
// console.log("child rendered")
// return(
//   <button onClick={onClick}>Child Click</button>
// )
// })
// function App(){
// const [count,setCount]=useState(0)
// const handleClick=useCallback(()=>{
// console.log("child clicked")
// },[])
// console.log("parent clicked")
// return(
//   <>  <h1>{count}</h1>
//   <button onClick={()=>setCount(count+1)}>Inc</button>
// <Child onClick={handleClick}/>
//   </>

// )
// }
// export default App

//Qstn in review

// import { useRef } from "react";
// function App(){
// const input=useRef(0)
//   function handle(){
// input.current++;

//   }
//   function show(){
// alert(input.current)
//   }

//   return(
//     <>
//     <button onClick={handle}>Inc</button>
//     <button onClick={show}>show</button></>
//   )
// }
// export default App

// import {useRef} from 'react';
// function App(){
//   const val=useRef(null)
//   const prev=useRef("")
//   function submit(){
//     console.log(prev.current)
//     prev.current=val.current.value
//   }
// return(
//   <>
//   <input ref={val}/>
//   <button onClick={submit}>Submit</button>
//   </>
// )
// }
// export default App

// import { useRef } from "react";
// function App(){
//   const click=useRef(0)
// return(
//   <>
// <button onClick={()=>click.current++}>Inc</button>
// <button onClick={()=>alert(click.current)}>show</button>
//   </>
// )
// }
// export default App

// import { useRef } from "react";
// function App(){
//   const sub=useRef(false)
//   function handle(){
//     if(sub.current){
//       return}
//    sub.current=true;
//    setTimeout(()=>{
//    alert("submit successfully")
//    sub.current=false
//    },2000) 
//   }
// return(
//   <>
//   <input/>
//   <button onClick={handle}>Submit</button>
//   </>
// )
// }
// export default App

// import { useState,useEffect } from "react";
// function App(){
//   const [count,setCount]=useState(0)
//   const [running,setRunning]=useState(null)
// useEffect(()=>{
// if(!running){
//   return
// }
// setInterval(()=>{
// setCount(count+1)
// },300)
// },[count])
// function start(){
//   setRunning(true)
// }
// function stop(){
//    setRunning(false)
// }
// return(
//   <>
//   <h1>{count}</h1>
//   <button onClick={start}>Start</button>
//   <button onClick={stop}>Stop</button>
//   </>
// )
// }
// export default App


