import { useState } from 'react'
import './App.css'

function App() {

  const [email , setEmail] = useState("")
  const [password , setPassword] = useState("")

  const handelLogin =()=>{
    if(email === "murad356@mail.com" , password === '123456'){
      localStorage.setItem('isAuth' , true)
      localStorage.setItem('elmail' , email)
      alert('login duzdur')
      
    }
    else{
      alert('login sehvdir')
    }
    
    setEmail("");
    setPassword("");
    console.log(email , password)
  }
  return (
    <>
      <div className="container">
        <div className="container-box">
            <input type="email"
              placeholder='email'
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
            <input type="password"
              placeholder='password'
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />
            <button onClick={handelLogin}  >Göndər</button>
        </div>
      </div>
    </>
  )
}

export default App
