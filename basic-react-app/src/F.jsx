// import axios from "axios";
// import { useState } from "react"

// export default function F(){

// let [fa , setFa] = useState({
// name : "",
// pass : "",

// });

// let cli = (event)=>{
//    setFa((curdata)=>{

//     return {...curdata,[event.target.name]:[ event.target.value]}
//    });




// }

// let sumbir = ( event )=>{

// event.preventDefault();
// console.log(fa)
// // setFa ({
// //     name : "",
// //     pass : "",
    

// // })
// axios.post("https://jsonplaceholder.typicode.com/users",fa)
// .then((respo)=>{
//  console.log(respo.data)
// })
// }
//  const hand =( event)=>{
//     event.preventDefault();
//     axios.put("https://jsonplaceholder.typicode.com/users/1",fa)
//     .then((respo)=>{
//      console.log(respo.data)
//     })
// //  const delet=(event)=>{
// //     event.preventDefault();
// //  axios.delete("https://jsonplaceholder.typicode.com/users/1")
// //     .then((respo)=>{
// //      console.log(respo.data)
// //     })

//  }

//  }

//     return(   


// <>
// <form action=""onSubmit={sumbir}  >
// <h1>name</h1>
// <input type="text" name="name" id="name" value={fa.name} onChange={cli} /> <br /> <br />

// <input type="password" name="pass" id="pass" value={fa.pass} onChange={cli}/>

//  <button > submit</button>
//  <button onClick={hand}> update</button>

// </form>




// </>

//     )



