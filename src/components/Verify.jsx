import React from 'react'
import background1 from "../assets/png/background1.png"
import background2 from "../assets/png/background2.png"
import background3 from "../assets/png/background3.png"
import background4 from "../assets/png/background4.png"
import background5 from "../assets/png/background5.png"
import background6 from "../assets/png/background6.png"

const Verify = () => {
  const data = [
    { id:1, img:background1 },
    { id:2, img:background2 },
    { id:3, img:background3 },
    { id:4, img:background4 },
    { id:5, img:background5 },
    { id:6, img:background6 },
  ]

  return (
    <div className='bg-[#F8FAFF] mt-[80px] md:mt-[144px] px-4 sm:px-6'>
      {/* Title */}
      <h1 className='verify text-center md:text-left mt-[60px] md:mt-[125px] text-[24px] sm:text-[28px] md:text-[36px] font-bold max-w-[900px] mx-auto'>
        Verify a carrier in minutes end-to-end.
      </h1>

      <p className='complete text-center md:text-left mt-4 md:mt-[32px] text-[14px] sm:text-[16px] max-w-[900px] mx-auto'>
        Complete identity and authorization verification in one secure flow.
      </p>

      {/* Image Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-[30px] mt-8 md:mt-[64px] max-w-[900px] mx-auto pb-20'>
        {data.map((item, index) => (
          <img key={item.id} src={item.img} alt={`verify-${index}`} className='max-w-[220px] sm:max-w-[260px] md:max-w-[300px] w-auto h-auto mx-auto rounded-lg shadow-sm' />
        ))}
      </div>
    </div>
  )
}

export default Verify
