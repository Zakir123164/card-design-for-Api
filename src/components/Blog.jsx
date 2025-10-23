import React from 'react'

import { ImStarFull } from "react-icons/im";
import SingleCard from './SingleCard';


const Blog = () => {
  return (
    <>
      <div className="Arrivals">
        <div className="container">
           <div className="ArrivalHeading mt-[72px] mb-[55px] text-center text-[48px] font-bold">
            <h1>Headphones</h1>
           </div>
           <div className="Product grid grid-cols-4 gap-6">
              
<SingleCard/>              
<SingleCard/>              
<SingleCard/>              
<SingleCard/>              
<SingleCard/>              
<SingleCard/>              
<SingleCard/>              
<SingleCard/>              
<SingleCard/>              
<SingleCard/>              
<SingleCard/>              
<SingleCard/>   

           </div>      
        </div>
      </div>
    </>
  )
}

export default Blog