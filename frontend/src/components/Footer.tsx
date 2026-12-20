import './Footer.css'

function Footer(){
    
    return(
        <footer className='footer'>
            <div className='footer__main'>
                <div className='footer__brand'>
                    <h2>THE FOURTH RING</h2>
                    <p>Premium Automotive Accessories</p>
                </div>

                <div className='footer__links'>
                    <h3>EXPLORE</h3>
                    <a href='/'>Home</a>
                    <a href='/shop'>Shop</a>
                    <a href='/about'>About</a>
                    <a href='/contact'>Contact</a>
                </div>

                <div className='footer__contact'>
                    <h3>CONTACT</h3>
                    <p>Get in touch with us.</p>
                    <a href='mailto:contact@thefourthring.com'>
                        contact@thefourthring.com
                    </a>
                </div>
            </div>

            <div className='footer__bottom'>
                <p>© 2026 THE FOURTH RING. All rights reserved.</p>
                <p>BUILT FOR AUTOMOTIVE ENTHUSIASTS.</p>
            </div>
        </footer>
    )
}

export default Footer;