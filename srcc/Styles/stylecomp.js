import Styles from './Styles/style.module.css';

 
export function stylecomp() {
    let name = "Surya"
    return (
        <>
            <h1 style={{ color: "red" }}>Style Components {2 + 2}</h1>
            <h1 className={Styles.dummy}> Introcdutory of External CSS</h1>
            <h2 className={Styles.dummy}> Begining of External CSS</h2>
            <button onClick={""}>submit</button>
        </>
 
 
    )
}