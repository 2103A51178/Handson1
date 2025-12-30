import { useEffect, useState } from "react";

export default function Productcomp() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
      });
  }, []);

  return (
    <>
      <h3>Products</h3>

      {products.map(product => (
        <li key={product.id}>
          {product.title}
        </li>
      ))}
    </>
  );
}
