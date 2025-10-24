import React from 'react'
import { IoMdHome } from 'react-icons/io'
import { Link } from 'react-router'

const Allproducts = () => {
  return (
    <>
    <div className='flex gap-2px text-[20px] mt-[10px] mb-[20px] ml-[20px]'>
      <Link className='mt-[5px]' to="/"><IoMdHome /></Link>
      <span>/</span>
      <Link to={"/Allproducts"}>Allproducts</Link>
    </div>
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    </>
  )
}

export default Allproducts