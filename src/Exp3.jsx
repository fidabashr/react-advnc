// import { useState } from "react";
// function App(){
    
// const[page,setPage]=useState(1)
// const products = [
//     { id: 1, name: "Black Abaya", price: 2500, category: "Abayas" },
//     { id: 2, name: "White Dress", price: 1800, category: "Dresses" },
//     { id: 3, name: "Blue Abaya", price: 3000, category: "Abayas" },
//     { id: 4, name: "Long Skirt", price: 1200, category: "Skirts" },
//     { id: 5, name: "Pink Dress", price: 2200, category: "Dresses" },
//     { id: 6, name: "Brown Abaya", price: 1500, category: "Abayas" }
//   ];
// const perPage=2;
// const TotalPage=Math.ceil(products.length/perPage)
// const startIndex=(page-1)*perPage
// const prd=products.slice(startIndex,startIndex+perPage)
// return (
//     <div>
//         {prd.map((product)=>(
//             <div key={product.id}>
//             <h1>{product.name}</h1>
//             <h2>{product.price}</h2>
//             </div>
//         ))}
//         <button disabled={page===1} onClick={()=>setPage(page-1)}>Prev</button>
//         <button disabled={page===TotalPage} onClick={()=>setPage(page+1)}>Next</button>
//     </div>
// )
// }
// export default App

// import { useState } from "react";
// function App(){
// const [page,setPage]=useState(1)
// const [search,setSearch]=useState("")
// const [sort,setSort]=useState("")
// const [category,setCategory]=useState("All")
// const products = [
//     { id: 1, name: "Black Abaya", price: 2500, category: "Abayas" },
//     { id: 2, name: "White Dress", price: 1800, category: "Dresses" },
//     { id: 3, name: "Blue Abaya", price: 3000, category: "Abayas" },
//     { id: 4, name: "Long Skirt", price: 1200, category: "Skirts" },
//     { id: 5, name: "Pink Dress", price: 2200, category: "Dresses" },
//     { id: 6, name: "Brown Abaya", price: 1500, category: "Abayas" }
//   ];
//   //search
// const Sprd=products.filter((product)=>product.name.toLowerCase().includes(search.toLowerCase()))
// //filter
// const filtered=Sprd.filter((product)=>category==="All"?true:product.category===category)
// //sort
// const sortedPrd=[...filtered].sort((a,b)=>
// {
//     if(sort==="low"){
//         return  a.price-b.price
//     }
//     if(sort==="high"){
//         return b.price-a.price
//     }
//     return 0;
// }
//    )
// const perPage=2;
// const TotalPage=Math.ceil(sortedPrd.length/perPage)
// const startIndex=(page-1)*perPage
// const prd=sortedPrd.slice(startIndex,startIndex+perPage)

// return(
//     <div>
//         <input value={search} onChange={(e)=>{setSearch(e.target.value); setPage(1)}
//         }/>
//         <select value={category} onChange={(e)=>{setCategory(e.target.value); setPage(1)}}>
//              <option value={"All"}>All</option>
//              <option value={"Abayas"}>Abaya</option>
//              <option value={"Dresses"}>Dress</option>
//             <option value={"Skirts"}>Skirt</option>
//         </select>
//         <select value={sort} onChange={(e)=>{setSort(e.target.value); setPage(1)}}>

//             <option value={""}>Default</option>
//             <option value={"low"}>Low to high</option>
//         <option value={"high"}>High to Low</option>
//         </select>

//         {prd.map((product)=>(
//             <div key={product.id}>
//             <h1>{product.name}</h1>
//             <p>{product.price}</p>
//             </div>
//         ))}
//          <button disabled={page===1} onClick={()=>setPage(page-1)}>Prev</button>
//      <button disabled={page===TotalPage || TotalPage===0} onClick={()=>setPage(page+1)}>Next</button>

//     </div>
// )

// }
// export default App

// import { useState } from "react";
// function App(){
// const [page,setPage]=useState(1);
// const [sort,setSort]=useState("")
// const [category,setCategory]=useState("All")
// const [search,setSearch]=useState("")


// const products = [
//     { id: 1, name: "Black Abaya", price: 2500, category: "Abayas" },
//     { id: 2, name: "White Dress", price: 1800, category: "Dresses" },
//     { id: 3, name: "Blue Abaya", price: 3000, category: "Abayas" },
//     { id: 4, name: "Long Skirt", price: 1200, category: "Skirts" },
//     { id: 5, name: "Pink Dress", price: 2200, category: "Dresses" },
//     { id: 6, name: "Brown Abaya", price: 1500, category: "Abayas" }
//   ];

//   //sort
//   const sorted=products.sort((a,b)=>{
//     if(sort==="low"){
//         return a.price-b.price
//     }
//     if(sort==="high"){
//         return b.price-a.price
//     }
//     return 0
//   })

//   //pagination
// const perPage=2;
// const TotalPages=Math.ceil((products.length/perPage))
// const startIndex=(page-1)*perPage
// const Prd=products.slice(startIndex,startIndex+perPage)
// return(
//     <div>
//         <select value={sort} onChange={(e)=>{setSort(e.target.value); setPage(1)}}><option>Default</option>
//         <option value={"low"}>Low to high</option>
//         <option value={"high"}>High to low</option></select>
//         {Prd.map((product)=>(
//             <div key={product.id}>
//               <h1>{product.name}</h1>
//               <h2>{product.price}</h2>
//               <h3>{product.category}</h3>
//             </div>
//         ))}
        

//         <button disabled={page===1} onClick={()=>setPage(page-1)}>Prev</button>
//         <button disabled={page===TotalPages} onClick={()=>setPage(page+1)}>Next</button>
//     </div>
// )
// }
// export default App

