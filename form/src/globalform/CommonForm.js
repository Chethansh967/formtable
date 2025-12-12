import React from 'react'
import CommonInput from '../commoninput/CommonInput';
import CommonSelect from '../commoninput/CommonSelect';
import { type } from '@testing-library/user-event/dist/type';

const formTypes={
    INPUT:'input',
    SELECT:'select',
    TEXTAREA:'textarea'
}



const CommonForm = ({formcontrol=[],formData,setFormData,buttonText,onHandleSubmit}) => {
 const renderFormElement=(getCurrentElement)=>{
      let content=null;

      switch (getCurrentElement?.componentType) {
        case formTypes.INPUT:
            content=<CommonInput label={getCurrentElement.label} name={getCurrentElement.name} id={getCurrentElement.id} placeholder={getCurrentElement.placeholder}
             value={formData[getCurrentElement.name]}
             onChange={(event)=>setFormData({
                ...formData,
                [event.target.name]:event.target.value
             }
             )}
             type={getCurrentElement.type}
            />
            break;
      case formTypes.SELECT:
        content=<CommonSelect label={getCurrentElement.label} name={getCurrentElement.name} id={getCurrentElement.id}
        value={formData[getCurrentElement.name]}
        onChange={(event)=>setFormData({
            ...formData,
            [event.target.name]:event.target.value
        })}
        />
        break;
        default:
            break;
      }
      return content;
 }
 
 
    return (
    <div>
      <form onSubmit={onHandleSubmit}>

        {
            formcontrol?.length?formcontrol.map(singleFormData=>renderFormElement(singleFormData)):null
        }
        <div>
            <button type='submit'>{buttonText || 'Submit'}</button>
        </div>
      </form>
    </div>
  )
}

export default CommonForm
