import React from 'react'
import { ImStarFull } from 'react-icons/im'
import img from '../assets/—Pngtree—white headphones_16100209.png'

const SingleCard = () => {
  return (
    <>
    <div className="singleProduct1">
                  <img className=' w-[295px] h-[298px] rounded-[20px]' src={img} alt="" />
                  <h2 className='mt-4 mb-2'>T-SHIRT WITH TAPE DETAILS</h2>
                  <div className='flex gap-[5px] text-[#FFC633]' >
                    <ImStarFull /><ImStarFull /><ImStarFull /><ImStarFull />
                    <p className='ml-[13px] text-[#000000] font-normal text-[14px]'>4.5/5</p>
                  </div>
                  <h2 className='font-bold text-[24px] text-[#000000]'>$240</h2>
                </div> 
    </>
  )
}

export default SingleCard