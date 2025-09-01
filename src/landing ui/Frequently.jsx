import React from 'react'
import accordions1 from '../assets/png/accordions1.png'
import accordions2 from '../assets/png/accordions2.png'
import accordions3 from '../assets/png/accordions3.png'
import accordions4 from '../assets/png/accordions4.png'
import accordions5 from '../assets/png/accordions5.png'
import accordions6 from '../assets/png/accordions6.png'
import accordions7 from '../assets/png/accordions7.png'

const Frequently = () => {
  const accordions = [
    { id: 1, img: accordions1 },
    { id: 2, img: accordions2 },
    { id: 3, img: accordions3 },
    { id: 4, img: accordions4 },
    { id: 5, img: accordions5 },
    { id: 6, img: accordions6 },
    { id: 7, img: accordions7 },
  ]

  return (
    <div className="max-w-[1200px] mx-auto mt-[120px] md:mt-[223px] px-4 sm:px-6 text-center">
      {/* Title */}
      <h1 className="frequently text-[28px] sm:text-[36px] md:text-[44px] font-bold leading-[1.3]">
        Frequently <br className="sm:hidden" /> Asked Questions
      </h1>

      <p className="know mt-4 sm:mt-[24px] text-[14px] sm:text-[16px]">
        Everything you need to know about fenderr.
      </p>

      {/* Accordions */}
      <div className="mt-6 sm:mt-8">
        {accordions.map((item) => (
          <img
            key={item.id}
            src={item.img}
            alt=""
            className="mx-auto mt-[18px] sm:mt-[22px] w-full max-w-[900px] rounded-lg shadow-sm"
          />
        ))}
      </div>
    </div>
  )
}

export default Frequently
