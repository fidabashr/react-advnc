// import {useState,useEffect} from 'react'
// function App(){
// const [data,setData]=useState([])
// useEffect(()=>{
// async function exp(){
//     const response=await fetch("http://localhost:3000/products")
//     const result=await response.json()
//     setData(result)
   
// } exp()
// },

// [])
// return(
//     <div>
//         <ul>{data.map((dd)=>(<li key={dd.id}>{dd.name}</li>))}</ul>
//     </div>
// )
// }
// export default App

// function App(){
// fetch("http://localhost:3000/products/2")
// .then((data)=>data.json())
// .then((result)=>console.log(result))
// return <h1>Products</h1>
// }
// export default App

// function App(){
// async function addProduct() {
//     const response=await fetch("http://localhost:3000/products",{
//         method:"POST",
//         headers:{
//             "Content-Type":"application/json"
//         },
//         body:JSON.stringify({
//             name:"Hijab",
//             price: 800,
//             stock:15
//         })
//     })
//     const data =await response.json();
//     console.log(data)
// }
// addProduct()
// return(
//    <h1>Product</h1>
// )
// }
// export default App

// function App(){
// async function  UpdateProducts() {
//     const response=await fetch("http://localhost:3000/products/1",{
//         method:"PUT",
//         headers:{

//         },
//         body:JSON.stringify({
//             name:"Premium Abaya",
//             price:3500,
//             stock:10
//         })

//     })
//     const data=await response.json();
//     console.log(data)
    
// }
// UpdateProducts()
// }
// export default App

// function App(){
// async function update(){
//     const response=await fetch("http://localhost:3000/products/1",{
//         method:"PATCH",
//         headers:{"Content-Type":"application/json"},
//         body:JSON.stringify({
//             stock:20
//         })

//     })
//     const data=await response.json();
//     console.log(data)
// }
// update()
// }
// export default App

// function App(){
// async function User(){
//     const response=await fetch("http://localhost:3000/products/1")
//     const data=response.json()
//     console.log(data)
// }User()
// return(
//     <h1>Product</h1>
// )
// }
// export default App

// function App(){
// async function User() {
//     const response=await fetch("http://localhost:3000/products",{
//         method:"POST",
//         headers:{
//             "Content-Type":"application/json"
//         },
//         body:JSON.stringify({
//             name:"Abaya",
//             price:3000,
//             stoct:15
//         })
//     })
//     const data=await response.json()
//     console.log(data)

// }
// User()
// return(
//     <h1>P</h1>
// )
// }
// export default App