import { BrowserRouter,Routes,Route,Link, Outlet } from "react-router-dom";
function Product(){
    return(
        <>
         <h1>Products</h1>
         <Link to="review">Review</Link>
         <Link to ="rating">Rating</Link>
         <Outlet/>
         </>
       
    )
}
function Review(){
    return <h1>Review</h1>
}
function Rating(){
    return <h1>Rating</h1>
}
function App(){
 return(
    <BrowserRouter>
    <Routes>
        <Route path="/products" element={<Product/>}>
        <Route path="review" element={<Review/>}/>
        <Route path="rating" element={<Rating/>}/>
        </Route>
        </Routes></BrowserRouter>
 )
}
export default App