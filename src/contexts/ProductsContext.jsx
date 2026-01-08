import { useContext, createContext, useEffect, useState } from "react";



export const ProductsContext = createContext();



const ProductsProvider = ({children}) => {

  const [products, setProducts] = useState([]);


  const fetchProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      console.log(data);
      setProducts(data?.products);
    }
    catch (err) {
      console.log('Error Fetching the API data');
    }
  }


  useEffect(() => {
    fetchProducts()
  }, [])


return <>
<ProductsContext.Provider value={products}>
    {children}
</ProductsContext.Provider>
</>
}


export default ProductsProvider;

// export const useProducts = () => {
//     return useContext(ProductsContext)
// }