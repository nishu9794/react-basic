import { useState } from "react"

export default function Count(){
    let [ count, setCount]= useState(0);
     let incount =()=>{
        setCount(count+1)
    }

    return( 
        <div>
count = {count}
<button onClick={incount}>click</button>
        </div>
    )
}