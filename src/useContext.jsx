import { BrowserRouter,Routes,Route,Link,useParams } from "react-router-dom";
const Products=[{
    id:1,
    name:"fida"
},{id:2,name:"siya"}]

function Userr(){
    return (
    <nav>
     <Link to="/user">user</Link>
     <Link to="/user/1">fida</Link>
     <Link to="/user/2">siya</Link>
     </nav>
   
    )
   

}
function Product(){
   const {id}=useParams()
   const user=Products.filter((prd)=>prd.id===id)
   console.log(id)

   return (<h1>{id}</h1>)
  
}
 
function User(){
return(
    <BrowserRouter>
    <Routes>
        <Route path="/user" element={<Userr/>}/>
        <Route path="/user/:id" element={<Product/>}/>
        </Routes></BrowserRouter>
)
}
export default User