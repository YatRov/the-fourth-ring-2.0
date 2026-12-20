import { products } from "../data/products"
import ProductCard from "../components/ProductCard"

function Shop(){
    return(
        <section className="page">
            <div className="shop__header">
                <h1 className="page__title">OUR COLLECTION</h1>
                <p className="page__description">
                    Discover our premium automotive accessories.
                </p>
            </div>
            
            <div className="shop__grid">
                {products.map((product) => (
                    <ProductCard 
                    key={product.id}
                    product={product}
                    />
                ))}
            </div>
        </section>
    )
}

export default Shop