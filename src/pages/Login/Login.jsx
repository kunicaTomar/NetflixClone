import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo.png'

const Login = () => {
  const [signState, setSignState] = useState("Sign Up") 
  const handleClick = () => {
  setSignState(signState === "Sign in" ? "Sign up" : "Sign in");
};

  return (
    <div className='login'> 
      <img src={logo} alt=""  className='login-logo'/>
      <div className="login-form">
        <h1>{signState}</h1>
        <form >
          {signState==="Sign up"?<input type="text" placeholder='Your name'/>:<></>}          
          <input type="email" placeholder='Your email'/>
          <input type="password" placeholder='password'/>
          <button>{signState}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">Remember Me</label>
            </div>
            <p>Need help</p>
          </div>

        </form>
        <div className="form-switch">
          {signState==="Sign in"?<p onClick={handleClick}>New to Netflix <span>Sign Up Now</span></p>:<p onClick={handleClick}>Already have account <span>Sign In Now</span></p>}
          
          
        </div>
      </div>
    </div>
  )
}

export default Login