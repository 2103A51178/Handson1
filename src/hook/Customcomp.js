
import useCounter from "./usecounter";
export default function Customcomp() {
 
    const { count, increment, decrement } = useCounter();
 
    return (
        <>
            <h3>Customcomp</h3>
            <button onClick={decrement}>-</button>
            <h3>Count {count}</h3>
            <button onClick={increment}>+</button>
 
        </>
    )
}