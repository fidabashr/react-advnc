import { BrowserRouter,Routes,Route,useParams, Link } from "react-router-dom";
const users = [
  { id: 1, name: "Amina" },
  { id: 2, name: "Sara" },
  { id: 3, name: "Maya" }
];
function Peeps(){
return (
<>
<h1>List</h1>
    {users.map((user)=>(<Link to={`/users/${user.id}`}>{user.name}</Link>))}
    </>

)
    


}function Pdtls(){
 const {id}=useParams()
 const user=users.find(u=>u.id===Number(id))
 return (<>
 
    <h1>user id :{user.id} </h1>
    <h1>user: {user.name}</h1>
    </>
 

 )

}
function Prdct(){
return (
    <BrowserRouter>
    <Routes>
        <Route path="/users" element={<Peeps/>}/>
        <Route path="/users/:id" element={<Pdtls/>}/>
    </Routes>
    </BrowserRouter>
)
}
export default Prdct