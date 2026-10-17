import { BrowserRouter,Routes,Route,useNavigate } from "react-router-dom";
function Dashbrd(){
    return <h1>This is a Dashbrd</h1>
}
function Login(){
const navigate=useNavigate()

return (
    <div>
        <input/>
        <input/>
        <button onClick={()=>navigate("/dashbrd")}>Click</button>
    </div>
)
}
function App(){
return(
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Login/>}/>
         <Route path="/dashbrd" element={<Dashbrd/>}/>
        

        </Routes></BrowserRouter>
)
}
export default App