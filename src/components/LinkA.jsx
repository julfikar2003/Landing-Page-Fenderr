import React from 'react'
import socialLink1 from '../assets/png/socialLink1.png'
import socailLink2 from '../assets/png/socailLink2.png'
import socailLink3 from '../assets/png/socailLink3.png'
import socailLink4 from '../assets/png/socailLink4.png'

const LinkA = () => {
  const socailLink = [
    { id: 1, img: socialLink1 },
    { id: 2, img: socailLink2 },
    { id: 3, img: socailLink3 },
    { id: 4, img: socailLink4 },
  ]

  return (
    <div className="link max-w-[1200px] mx-auto px-4 sm:px-6 py-6 bg-[#0075F5] mt-[40px] md:mt-[80px] text-white">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">

        {/* Left */}
        <div className="text-center md:text-left">
          <h1 className="rights text-xs sm:text-sm md:text-base">
            © 2025 fenderr. All rights reserved.
          </h1>
        </div>

        {/* Social icons */}
        <div className="flex justify-center md:justify-start gap-4">
          {socailLink.map((item) => (
            <img
              key={item.id}
              src={item.img}
              alt=""
              className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8"
            />
          ))}
        </div>

        {/* Right links */}
        <div className="flex flex-col sm:flex-row justify-center md:justify-end items-center gap-3 sm:gap-6 md:gap-[30px] text-xs sm:text-sm md:text-base">
          <h1 className="cursor-pointer hover:underline">Privacy Policy</h1>
          <h1 className="cursor-pointer hover:underline">Terms of Conditions</h1>
        </div>

      </div>
    </div>
  )
}

export default LinkA
