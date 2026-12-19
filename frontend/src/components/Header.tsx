import './Header.css'

function Header(){
    return (
        <header className="header">
            <a href="/" className="header__logo">THE FOURTH RING</a>

            <nav className="header__nav">
                <a href="/">Home</a>
                <a href="/shop">Shop</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
            </nav>
        </header>
    )
}

export default Header