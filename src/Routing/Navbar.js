 
 
import { Link } from "react-router-dom";
 
 
export default function Navbar() {
    return (
        <>
            <nav>
                <Link to={"/Home"}>Home  | </Link>
                <Link to={"/Contact"}>Contact  | </Link>
                <Link to={"/About"}>About   </Link>
            </nav>
        </>
    )
}