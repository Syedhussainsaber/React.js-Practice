import React from 'react'

const ProductCard = ({ product }) => {
    return (
        <div key={product.id}>
            <h3>
                {product.title}
            </h3>
            <p>{product.description}</p>
        </div>
    )
}

export default ProductCard