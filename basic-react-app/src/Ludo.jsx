import { useState } from "react"

export default function Ludo(){
let [move,setMove]= useState({bule: 0, green: 0, yellow: 0, red:0})
let bl=()=>{
    move.bule+= 1;
    setMove({...move})
}
let gr=()=>{
    move.green+= 1;
    setMove({...move})
}
let yl=()=>{
    move.yellow+= 1;
    setMove({...move})
}
let rd=()=>{
    move.red+= 1;
    setMove({...move})
}



    return(
         <div>
<p>game begin!!</p>
<div className="board">
    <p> bule = {move.bule}</p>
    <button style= {{backgroundColor:"bule"}}  onClick={bl}>click</button>
    <p> green = {move.green}</p>
    <button style= {{backgroundColor:"green"}}  onClick={gr}>click</button>
    <p> yellow ={move.yellow}</p>
    <button style= {{backgroundColor:"yellow"}}  onClick={yl}>click</button>
    <p> red = {move.red}</p>
    <button  style= {{backgroundColor:"red"}}  onClick={rd}>click</button>
</div>




         </div>
    )
}