import React, { useState } from 'react'
import CommonForm from '../globalform/CommonForm'
import { RegisterConfig } from '../config/RegisterConfig'

const RegisterForm = () => {

    const[registerData,setRegisterData]=useState({
        firstname:'',
        email:'',
        password:''
    })

    const handleRegister=(event)=>{
        event.preventDefault();
        console.log(registerData)
    }

  return (
    <div>
        <h2>Register form</h2>
      <CommonForm formcontrol={RegisterConfig} formData={registerData} setFormData={setRegisterData} onHandleSubmit={handleRegister} buttonText='Register'/>
    </div>
  )
}

export default RegisterForm
