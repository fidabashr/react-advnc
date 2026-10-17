
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";


function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {

    axios.get(
      `http://localhost:3000/products/${id}`
    )
    .then(response => {
      setProduct(response.data);
    });

  }, [id]);

  if (!product) {
    return <p>Loading...</p>;
  }

  return (
    <div>

      <h1>{product.title}</h1>

      <p>{product.price}</p>

    </div>
  );
}
function Product(){
    <BrowserRouter>
    <Routes>
        <Route path="/products/:id" element={<ProductDetails/>}/></Routes></BrowserRouter>
}
export default Product