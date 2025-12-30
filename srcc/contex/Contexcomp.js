import { createContext } from "react"
import Dummycomp from "./Dummycomp";
 
export const userDetailsContext=createContext();
 
export default function Contexcomp(){
    const user={
        name:"geeta",
        age:20,
        email:"geeta@gmail.com"
    }
 
    return(
        <>
            <userDetailsContext.Provider value={user}>
                <Dummycomp/>
 
            </userDetailsContext.Provider>
 
           
        </>
    )
}