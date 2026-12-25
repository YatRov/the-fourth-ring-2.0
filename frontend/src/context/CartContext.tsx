import { createContext, useState } from "react";
import type { Product } from "../data/products"

export interface CartItem extends Product {
    quantity: number
}

interface CartContextType {
    items: CartItem[]
    addToCart: (product: Product) => void
}

export const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({children}: { children: React.ReactNode} ) {
    const [items, setItems] = useState<CartItem[]>([])

    return (
        <CartContext.Provider value={{
            items,
            addToCart: (product) => {
                const existingProduct = items.find(
                    (item) => item.id === product.id
                )

                if (existingProduct) {
                    setItems(items.map((item) =>
                        item.id === product.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ))
                } else {
                    setItems([...items, {...product, quantity: 1}])
                }
            }
        }}>
            {children}
        </CartContext.Provider>
    )
}