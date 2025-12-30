import { useState } from "react"
 
 
 
export function Usinghook(){
 
            //2
    const [count,setCount]=useState(0);  //store and manupulate data
    //setCount have two jobs
    //1. to update data inside COunt
    //2. to re-render entire component again
    return(
        <>
            <h2>Count : {count} </h2>
 
            <button
            onClick={()=>{setCount(count+1)}}
            >increment</button>
        </>
    )
}