import {useContext,createContext} from 'react'
const user=createContext()
function Profile(){
const username=useContext(user)
return <h1>Hello {username}</h1>
}
function Middle(){
return <Profile/>
}
function App(){
return <user.Provider value={"fida"}>
    <Middle/>
    </user.Provider>
}
export default App