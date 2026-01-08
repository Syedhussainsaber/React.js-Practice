import React, { useContext } from 'react'
import ProductCard from '../ProductCard/ProductCard'
import { ProductsContext } from '../../contexts/ProductsContext'

const Products = () => {

    const products = useContext(ProductsContext); 

  return (
    <div>
 {
        products?.map((product) => {
          return <ProductCard product={product}/>
        })
      }
    </div>
  )
}

export default Products