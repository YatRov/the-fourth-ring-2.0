import { useParams } from "react-router-dom"
import { products } from "../data/products"
import { useContext} from "react"
import { CartContext } from "../context/CartContext"

function ProductDetails() {
    const { id } = useParams()
    const product = products.find(
        (product) => product.id === Number(id)
    )

    const cart = useContext(CartContext)

    if(!product) {
        return (
            <section className="page">
                <h1 className="page__title">PRODUCT NOT FOUND</h1>
            </section>
        )
    }
    
    return (
        <section className="page">
            <h1 className="page__title">PRODUCT DETAILS</h1>

            <p>{product.category}</p>
            <p>{product.description}</p>
            <p>${product.price.toFixed(2)}</p>

            <img src={product.image} alt={product.name} />
            <button type="button" onClick={() => cart?.addToCart(product)}>
                ADD TO CART
            </button>
        </section>
    )
}

export default ProductDetails