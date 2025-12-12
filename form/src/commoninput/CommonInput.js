import React from 'react'

const CommonInput = ({label,onChange,type,name,id,value,placeholder}) => {
  return (
    <div>
      <label>{label}</label>
      <input
      name={name}
      type={type || 'text'}
      id={id}
      placeholder={placeholder || 'Enter value here'}
      value={value}
      onChange={onChange}
      />
    </div>
  )
}

export default CommonInput
