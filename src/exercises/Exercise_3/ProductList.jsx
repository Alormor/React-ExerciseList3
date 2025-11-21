import Item from "./Item"

export default function ProductList({products}){
    return(
        <ul>
            {products.map(product => (
                <Item key={product.id} name={product.name} price={product.price}/>
            ))}
        </ul>
    )
}