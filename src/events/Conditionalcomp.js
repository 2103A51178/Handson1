 

 
import { useState } from "react";
import Jobapplication from "./Jobapplication";
 
 
export default function COnditioncomp() {
 
    const [age,setAge]=useState(20);
   
 
 
    return (
        <>
            <h3>Welcome to conditional component</h3>
            <input
                type="number"
                value={age}
                placeholder="Enetr your age"
                onChange={(event)=>{setAge(event.target.value)}}
            />
 
 
            {age>=18?<Jobapplication />:<h2 style={{color:"red"}}>Your age is below 18 . Not Allowed to Apply for this job</h2>}
           
 
        </>
    )
}
 