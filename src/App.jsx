import './App.css';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Layout from './components/Layout/Layout';
import { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard/ProductCard';
import Products from './components/Products/Products';




function App() {

  const [activeTab, setActiveTab] = useState("about");

  const [count, setCount] = useState(0);



  const handleClick = (tabValue) => {
    setActiveTab(tabValue)
  }





  useEffect(() => {
    if (activeTab === "about") {
      setActiveTab("contact");
    } else {
      setActiveTab("about")
    }

    // fetchProducts();

    console.log(activeTab, count);

  }, [])


  return (
    <>

      <ul >
        <li onClick={(e) => handleClick("about")}>About</li>
        <li onClick={(e) => handleClick("contact")}>Contact</li>
      </ul>

      {count}
      <button onClick={() => setCount(count + 1)}>Count</button>

      {
        activeTab === "about" && <About />
      }

      {
        activeTab === "contact" && <Contact />
      }

     <Products/>

    </>
  )
}

export default App

