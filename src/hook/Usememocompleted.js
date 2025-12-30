 
 
import { useMemo, useState } from "react"
 
 
export default function Memoocomp() {
    const [count, setCount] = useState(0);
 
 
    function expensiveCalculation() {
        console.log("Calculating........");
        return 8912374981372*8789124123;
    }
 
    const memoizedValue = useMemo(
        () => expensiveCalculation(),[]
    )
   
 
    return (
        <>
            <h3>COunt is : {count} </h3>
            <p> Result : {memoizedValue}</p>
 
            <button onClick={
                () => setCount(count => count + 1)
            }>increment</button>
 
 
        </>
    )
}