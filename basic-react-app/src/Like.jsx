import { useState } from "react"

export default function Like() {
    let [Islike, setIslike] = useState(false)
    let togg = () => {
        setIslike(!Islike)
    };
  

      return ( <div>
         <h4 onClick={togg}>
            {Islike ? (
              <i className="fa-solid fa-heart"></i>
            ): (
                <i className="fa-regular fa-heart"></i>

            )

           
            }
           
         
         
         
         
          </h4>
         
         
         </div>
           )
        }