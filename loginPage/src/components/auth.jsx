import React from "react";
import { useState } from 'react';
import './auth.css'
export default function AuthForm(){
  const [isLogin,setLogin]=useState(true);
  return(
    <div className="container">
      <div className="form-container">
        <div className="form-toggle">
          <button className={isLogin ? 'active' :""} onClick={()=>setLogin(true)}>login</button>
          <button className={!isLogin ? 'active' : ""}onClick={()=>setLogin(false)}>signup</button>
        </div>
        {
          isLogin ? <>
          <div className="form">
            <h2>login form</h2>
            <input type="email" placeholder="email" />
            <input type="password" placeholder="password"/>
            <a href="#">Forgot password</a>
            <button>Login</button>
            <p>Not a member? <a href="#" onClick={()=>setLogin(false)}>Signup now</a></p>
          </div>
          </>:<>
           <div className="form">
          <h2>Signup form</h2>
            <input type="email" placeholder="email" />
            <input type="password" placeholder="password"/>
            <input type="password" placeholder="confirm password"/>
            <button>signup</button>
            </div>
          </>
        }
      </div>
    </div>
  )
}