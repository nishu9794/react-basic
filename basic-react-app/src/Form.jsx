import { useState } from "react"

export default function Form(){

    let [formData, setFormData]= useState({
        fullname: "",
        user: "",
    });
    let upp=(event)=>{

setFormData((curDtaa)=>{
     
    return{...curDtaa,[event.target.name]:event.target.value};
});
    }
   
    
 let handl=(event)=>{
    event.preventDefault();
    console.log(formData)
    setFormData({
        fullname: "",
        user: "",
    })

 }
  
    return(
        <form action="" onSubmit={handl}>
<label htmlFor="fullname"> full name</label>
<input type="text" id="fullname"onChange={upp} value={formData.fullname} placeholder="full name" name="fullname" />

<br /> <br />
<label htmlFor="user"> username</label>
<input type="text" id="user"onChange={upp} value={formData.user} placeholder="user" name="user" />

<br /> <br />
<button> submit</button>

        </form>
    )
}