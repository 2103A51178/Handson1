import { useContext } from "react"
import { userDetailsContext } from "./Contexcomp";
 
 
 
export default function Dummycomp() {
    const userDetails = useContext(userDetailsContext);
    return (
        <>
            <h3>Dummycomp</h3>
            <p>
                Name : {userDetails.name}
                Age : {userDetails.age}
                email : {userDetails.email}
 
            </p>
        </>
    )
}