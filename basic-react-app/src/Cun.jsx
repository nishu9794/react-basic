import { useEffect, useState } from "react"

export default function Cun(){
    let [ ct, setCt]= useState(0);
    let btn =()=>{
        setCt((cur)=>
            cur+1
        )
    }
 useEffect( function p(){
    console.log("side effect active")
 },[])
    return(
        <div>
            count = {ct}
            <button onClick={btn}>+1</button>
        </div>
    )
}