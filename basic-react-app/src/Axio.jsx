import React, { useEffect, useState } from 'react'
 import axios from 'axios';
function Axio() {
 const [data, setData] = useState([])
    useEffect(()=>{
 axios.get("https://jsonplaceholder.typicode.com/users")
 
 .then((res)=>{
 console.log(res)
 setData(res.data)
 })
 
    },[])
  return (
    <div>{
        data.map((data ,index)=>{
return <h1 key={index}> {data.name} {index}</h1>
        })
        
        }</div>
  )
}

export default Axio