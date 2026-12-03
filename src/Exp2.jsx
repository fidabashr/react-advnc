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

import { useState } from "react";
function App(){
  const [count,setCount]=useState(0);
  const [number,setNumber]=useState()
}
export default App