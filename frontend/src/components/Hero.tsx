import './Hero.css'
function Hero(){
    return(
        <section className="hero">
            <video 
            className='hero__video'
            autoPlay
            muted
            loop
            playsInline
            >
                <source src='/videos/hero.mp4' type='video/mp4'></source>
            </video>
            <div className="hero__overplay"></div>

            <div className="hero__content">
                <p className="hero__subtitle">
                    PREMIUM AUTOMOTIVE ACCESSORIES
                </p>

                <h1 className="hero__title">
                    DRIVEN BY DETAIL
                </h1>

                <p className="hero__description">
                    Discover a new standard of automotive excellence.
                </p>

                <a href="/shop" className="hero__button">
                    EXPLORE COLLECTION
                </a>
            </div>
        </section>
    )
}

export default Hero;