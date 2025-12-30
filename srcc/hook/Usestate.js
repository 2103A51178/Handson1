 
import { useEffect, useState } from "react"
 
export default function Statecomp() {
 
    //2
    const [inputRef, setInputRef] = useState("");//S

    useEffect(()=>{
        console.log(inputRef);
    },[inputRef])
 
    function handleinputChange(event){
        setInputRef(event.target.value);//S
    }
    return (
        <>
            <input
                value={inputRef}
                type="text"
                onChange={handleinputChange}
 
            />
        </>
    )
}
 