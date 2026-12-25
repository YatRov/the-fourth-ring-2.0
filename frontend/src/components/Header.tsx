import './Header.css'
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { ShoppingCart } from 'lucide-react'

function Header(){
    const cart = useContext(CartContext)

    const cartCount = cart?.items.reduce(
        (total, item) => total + item.quantity,
        0
    ) ?? 0

    return (
        <header className="header">
            <Link to="/" className="header__logo">THE FOURTH RING</Link>

            <nav className="header__nav">
                <Link to="/">Home</Link>
                <Link to="/shop">Shop</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/cart" className='header__cart'>
                    <ShoppingCart size={20} />
                    <span className="header__cart-count">{cartCount}</span>
                </Link>
            </nav>
        </header>
    )
}

export default Header