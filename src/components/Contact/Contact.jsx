import React, {useContext} from 'react'
import { ProductsContext } from '../../contexts/ProductsContext'

const Contact = () => {

    const products = useContext(ProductsContext);

  return (
    <div>Contact Page

        {
            products[0]?.title
        }
    </div>
  )
}


export default Contact