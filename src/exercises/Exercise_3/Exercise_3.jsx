import ProductList from "./ProductList";

export default function Exercise_3() {
    const products = [
        { id: 1, name: "T-Shirt", price: 15.99 },
        { id: 2, name: "Trousers", price: 25.50 },
        { id: 3, name: "Shoes", price: 45.00 },
        { id: 4, name: "Cap", price: 12.75 },
        { id: 5, name: "Jacket", price: 59.99 }
    ];

    return (
    <div id="e3" className='exercises'>
        <h1>Exercise 3</h1>
        <ProductList products={products}/>
    </div>
    )
}