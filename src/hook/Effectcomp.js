import { useEffect, useState } from "react"
export function Effectcomp() {
    //data fetched 1at time
    const [categories, setCategories] = useState([]);
 
    useEffect(() => {
        fetch("https://fakestoreapi.com/products/categories")
            .then(res => res.json())
            .then(res => {
                setCategories(res);
            })
    },
        [])
    console.log(categories)
 
    return (
        <>
            <h3>Effectcomp</h3>
        </>
    )
}
 