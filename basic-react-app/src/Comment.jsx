import { useState } from "react"

export default function Comment(){

let [data, setData]= useState({
    fullname: "",
    text: "",
    rating: "5",
})

let handelInput =(event)=>{
setData((cr)=>{
    return {...cr,[event.target.name]:event.target.value}
})
}
let sub=(event)=>{
event.preventDefault();
 console.log(data)
setData({
    fullname: "",
    text: "",
    rating: "5",
})
}

    return(
        <form action=""onSubmit={sub}>
<input type="text" name="fullname" id="" value={data.fullname} onChange={handelInput} placeholder="enter name" />  <br />
 <textarea name="text" placeholder="about" id="" value={data.text} onChange={handelInput}></textarea><br /> <br />
 <input type="num"min={1} max={5} name="rating" id="" value={data.rating} onChange={handelInput} /><br /> <br />
 <button>submit</button>




        </form>
    )
}