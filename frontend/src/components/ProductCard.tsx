import type { Product } from '../data/products'
import './ProductCard.css'
import { Link } from 'react-router-dom'

interface ProductCardProps {
    product: Product
}

function ProductCard({ product }: ProductCardProps) {
    return (
        <article className='product-name'>
            <div className='product-card__image'>
                <img 
                src={product.image} 
                alt={product.name} 
                loading='lazy'
                />
                <span>{product.category}</span>
            </div>

            <div className='product-card__info'>
                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <div className='product-card__bottom'>
                    <span className='product-card__price'>
                        {product.price.toFixed(2)} zł
                    </span>

                    <Link to={`/product/${product.id}`} className='product-card__button'>
                        VIEW PRODUCT
                    </Link>
                </div>
            </div>
        </article>
    )
}
export default ProductCard