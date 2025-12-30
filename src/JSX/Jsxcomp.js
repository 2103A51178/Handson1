import React from "react"
 
 
import styles from "../JSX/Jsxcomp.module.css"
export function Jsxcomp() {
    let name = "Surya"
    return (
        <>
            <h1 style={{ color: "red" }}>JSX Components {2 + 2}</h1>
            <p className={styles.dummy}>Welcome to the JSX session which you were watching</p>
            <button onClick={""}>submit</button>
 
        </>
 
 
    )
}