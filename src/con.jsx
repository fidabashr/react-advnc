import {useContext,createContext} from 'react';
const user=createContext()
function App(){
const userr=useContext(user);
return <h1>Hello {userr}</h1>
}
function Middle(){
   return <App/>
}
function Cntx(){
return(
    <user.Provider value="fida">
        <Middle/>
    </user.Provider>
)
}
export default Cntx