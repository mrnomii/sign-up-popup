import './popup.css';
import React, { useState }  from  'react'
import { IoClose } from "react-icons/io5";


function Popup() {
  const [showModal, setShowModal] = useState(false);
  

  const [isPassword, setIsPassword] = useState(true)
  return (
    <div id='main' >
    <h1>Popup Modal</h1>
    <button className='main-btn' onClick={() => setShowModal(true)}>Sign In</button>
    {showModal &&
      <div id="page">
        <div className="page-btn">
      <button onClick={() => setShowModal(false)}><IoClose /></button>
        </div>
        <div className="page-heading">
      <h1>Sign In</h1>
        </div>
        <form >
        <div className="page-input">
          <div className="input1">
      <input type="Email" placeholder='Email' required/>
          </div>
          <div className="input2">
      <input type={isPassword ? "password" : "text" }placeholder='Password' /> 
      <span onClick={() =>setIsPassword(!isPassword)}> {isPassword ? 'Show' : 'Hide' }</span>
          </div> 
        </div>
        </form>
        <div className="submit-btn">
          <button onClick={() => setShowModal( false)}>Sign In</button>
        </div>
      </div>
      }
    </div>
    
  )
}

export default Popup
