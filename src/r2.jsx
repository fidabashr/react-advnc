import { BrowserRouter,Routes,Route,Link, useParams ,useNavigate } from "react-router-dom";
function Product(){
    return(
<nav>
    <Link to="/product/1">Iphone</Link>
    <Link to="/product/2">Airpod</Link>
    <Link to="/product/3">Mac</Link>
</nav>
    )

}
function Prd(){
const {id}=useParams()
const navigate=useNavigate()
return <div><h1> Product {id}</h1>
<button onClick={()=>navigate(-1)}>Prev</button>
</div>
}
function App(){
return(
    <BrowserRouter>
    <Routes>
        <Route path="/product" element={<Product/>}/>
        <Route path="/product/:id" element={<Prd/>}/>
        </Routes></BrowserRouter>
)
}
export default App