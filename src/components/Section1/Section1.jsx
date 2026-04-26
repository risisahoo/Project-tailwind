import React from 'react'
import Navbar from './Navbar'
import Center from './Center'
import Page1Content from './Page1Content'

function Section1() {
  return (
    <div className='h-screen w-full  bg-amber-50'>
      <h4>This is Navbar</h4>
        <Navbar/>
        {/* <Page1Content/> */}
        {/* <Center/> */}
    </div>
  )
}

export default Section1