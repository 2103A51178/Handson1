import { useState } from "react"
 
 
export default function Eventcomp() {
    const [name, setName] = useState("");
    function handleNameChange(event) {
        setName(event.target.value);
 
    }
    function handleKeydown(event) {
        if (event.key == "ArrowDown") {
            console.log("You pressed Down arrow")
        }
    }
    function handleFocus() {
        console.log("on Focus")
    }
    function handleBlur() {
        console.log("on Blur")
    }
    function handleSubmit(event) {
        event.preventDefault();
        alert("Submitted value is" + name);
        setName("")
    }
 
 
 
    return(
        <>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={name}
                    placeholder="Enter your name"
                    style={{ marginLeft: "3px", padding: "5px", borderRadius: "2px" }}
                    onChange={handleNameChange}
                    onKeyDown={handleKeydown}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                />
                <button type="submit">submit</button>
            </form >
        </>
    )
}