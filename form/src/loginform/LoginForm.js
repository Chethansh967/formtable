import React, { useState } from 'react'
import CommonForm from '../globalform/CommonForm'
import { loginFormControls } from '../config/Config'

const LoginForm = () => {
     const[loginFormData,setloginFormData]=useState({
        email:'',
        password:'',
        age:''
     })

     const onHandleSubmit=(event)=>{
        event.preventDefault();
        console.log(loginFormData.age)

     }
console.log(loginFormData)
  return (
    <div>
      <h3>LoginForm</h3>
      <CommonForm formcontrol={loginFormControls} formData={loginFormData} setFormData={setloginFormData}
        buttonText={'Login'}
        onHandleSubmit={onHandleSubmit}
      />
    </div>
  )
}

export default LoginForm
