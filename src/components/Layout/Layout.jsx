import React from 'react'
import Navbar from '../Navbar/Navbar'

function Layout({children}) {

  // const isDisplayNavbar = true;

  const fruits = [{
    name: "syed"
  }, {
    name: "rahul"
  }, {
    name: "shubham"
  }];


  return (
    <>
{
fruits?.map((elm, index)=> (<div key={index}>{elm.name}</div>)
)
}
    </>
  )
}

export default Layout