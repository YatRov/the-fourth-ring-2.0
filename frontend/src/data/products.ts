export interface Product {
    id: number
    name: string
    category: string
    price: number
    description: string
    image: string 
}

export const products: Product[] = [ //test
      { 
        id: 1,
        name: 'Premium Floor Mats',
        category: 'Interior',
        price: 249.99,
        description: 'Premium protection and elegant interior finish.',
        image: '/images/products/floor-mats.jpg'
    },
    {
        id: 2,
        name: 'LED Interior Lighting',
        category: 'Electronics',
        price: 179.99,
        description: 'Modern ambient lighting for your vehicle.',
        image: '/images/products/led-lighting.jpg'
    },
    {
        id: 3,
        name: 'Trunk Organizer',
        category: 'Interior',
        price: 129.99,
        description: 'Keep your trunk clean and organized.',
        image: '/images/products/trunk-organizer.jpg'
    },
    {
        id: 4,
        name: 'Premium Phone Mount',
        category: 'Electronics',
        price: 89.99,
        description: 'A practical and elegant phone holder.',
        image: '/images/products/phone-mount.jpg'
    },
    {
        id: 5,
        name: 'Car Detailing Kit',
        category: 'Care',
        price: 149.99,
        description: 'Everything you need for everyday car care.',
        image: '/images/products/detailing-kit.jpg'
    },
    {
        id: 6,
        name: 'Portable Tire Inflator',
        category: 'Electronics',
        price: 219.99,
        description: 'Compact and convenient tire inflation.',
        image: '/images/products/tire-inflator.jpg'
    }
]