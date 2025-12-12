import React from 'react'

const age=[18,19,20,21,22,23,24,25];

const CommonSelect = ({label,name,id,value,onChange}) => {
  return (
    <div>
      <label>{label}</label>
      <select name={name} id={id} onChange={onChange}>
       {
        age.map((ag,index)=><option key={index} value={ag}>{ag}</option>)
       }
      </select>
    </div>
  )
}

export default CommonSelect
