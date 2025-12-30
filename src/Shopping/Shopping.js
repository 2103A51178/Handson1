import { useEffect, useState } from "react"
 
import axios from "axios"
 
export default function Shopping() {
 
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("")
 
    useEffect(() => {
        axios.get("https://fakestoreapi.com/products/categories")
            .then(response => setCategories(response.data));
 
        axios.get("https://fakestoreapi.com/products/")
            .then(response => setProducts(response.data));
    }
        , [])
    console.log(categories);
    console.log(products);
 
    function handleCategoryChange(event) {
        setSelectedCategory(event.target.value)
    }
 
    const filteredProducts = selectedCategory ? products.filter((product) => product.category === selectedCategory) : products;
    console.log(filteredProducts)
    return (
        <>
            <div className="container">
                <h2 className="text-center"><i class="bi bi-shop me-2"></i>Shopping App</h2>
                <div className="mb-3">
                    <select className="form-select" onChange={handleCategoryChange}>
                        <option value="" >ALL CATEGORIES</option>
                        {categories.map((category, index) => (
                            <option value={category} key={index}>{category.toUpperCase()}</option>
                        ))}
                    </select>
                </div>
                <div className="row">
                    {filteredProducts.map((product => (
                        <div className="col-md-3 mb-3" key={product.id}>
                            <div className="card h-100">
                                <img
                                    src={product.image}
                                    className="card-img-top"
                                    style={{ height: "200px", objectFit: "contain" }}
                                />
                                <div className="card-body">
                                    <h5 className="card-title">{product.title}</h5>
                                    <p className="card-text">${product.price}</p>
                                    <button className="btn btn-primary"><i class="bi bi-cart-plus me-2"></i>Add to Cart</button>
                                </div>
                            </div>
                        </div>
                    )))}
                </div>
 
            </div>
 
        </>
    )
}