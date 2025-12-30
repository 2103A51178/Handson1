import { useEffect, useState } from "react"
 
export function Functionalcomp() {
 
    const [count, setCount] = useState(0);
 
    useEffect(() => {
        console.log("Component Did Update")
    }, [count])
 
    return (
        <div>
            <h2>I'm from Functional based Compnent</h2>
            <p>Count is : {count}</p>
            <button
                onClick={() => setCount(count => count + 1)}
            >increment</button>
        </div>
    )
}