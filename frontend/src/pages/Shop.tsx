import { useState } from "react"
import { products } from "../data/products"
import ProductCard from "../components/ProductCard"

function Shop(){
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All')
    const [sort, setSort] = useState('default')
   
    const filteredProducts = products.filter((product) => {
        const AllSearch =
            product.name.toLowerCase().includes(search.toLowerCase()) ||
            product.category.toLowerCase().includes(search.toLowerCase())

        const AllCategory =
            category === 'All' || product.category === category

        return AllSearch && AllCategory
    })

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sort === 'ascending') {
            return a.price - b.price
        }

        if (sort === 'descending') {
            return b.price - a.price
        }

        return 0
    })


    return(
        <section className="page">
            <div className="shop__header">
                <h1 className="page__title">OUR COLLECTION</h1>
                <p className="page__description">
                    Discover our premium automotive accessories.
                </p>
            </div>

            <div className="shop__search">
                <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                />
            </div>

            <div className="shop__toolbar">
                <div className="shop__categories">
                {['All', 'Interior', 'Electronics', 'Care'].map((item) => (
                    <button
                    key={item}
                    type="button"
                    className={category === item ? 'active' : ''}
                    onClick={() => setCategory(item)}
                    >
                        {item === 'All' ? 'ALL PRODUCTS' : item.toUpperCase()}
                    </button>
                ))}
            </div>

            <div className="shop__sort">
                <label htmlFor="price-sort">SORT BY:</label>
                <select value={sort} onChange={(event) => setSort(event.target.value)}>
                    <option value="default">Default sorting</option>
                    <option value="ascending">Price: Low to High</option>
                    <option value="descending">Price: High to Low</option>
                </select>
                
            </div>
            </div>
            

            <p className="shop__count">
                {sortedProducts.length} PRODUCTS FOUND
            </p>

            <div className="shop__grid">
                {sortedProducts.length > 0 ? (
                    sortedProducts.map((product) =>(
                        <ProductCard
                        key={product.id}
                        product={product}/>
                    ))
                ) : (
                    <p className="shop__empty">
                        No products found
                    </p>
                )}
            </div>
        </section>
    )
}

export default Shop