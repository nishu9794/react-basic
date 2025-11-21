
import "./h.css"
export default function Title({title,des,feat}){
    let style = {backgroundColor : des > 14000 ?"yellow":"pink"}

    return( <> <div className="H" style={style}>  <h3 > {title} </h3>
        <p> price {des}</p>
        <p>{feat}</p>
        {des > 14000 ? <p>"discont 5%"</p>: <a href="">get discount</a>}
        </div>
  
    </>)
   }