import React, { useState } from 'react'

const DemoForm = () => {
const[formdata,setFormdata]=useState({
    name:'',
    email:''
})



const handleOnChange=(event)=>{
    console.log(event.target.value)
    const{name,value}=event.target;
    setFormdata({
        ...formdata,
        [name]:value
    })
}
console.log(formdata);

  return (
    <div>
        <form>
      <input
      name='name'
      id='name'
      placeholder='Enter the name'
      onChange={handleOnChange}
      />
      <input
      type='email'
      name='email'
      id='email'
      placeholder='Enter your email'
      onChange={handleOnChange}
      />
      </form>
    </div>
  )
}

export default DemoForm

