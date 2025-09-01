import React from 'react'
import frame1 from "../assets/png/frame1.png"
import frame2 from "../assets/png/frame2.png"
import frame3 from "../assets/png/frame3.png"
import frame4 from "../assets/png/frame4.png"
import frame5 from "../assets/png/frame5.png"

const What = () => {
  const data = [
    {
      id: 1,
      img: frame1,
      title: "Bank Account Ownership",
      description: "Are you paying the real company owner?"
    },
    {
      id: 2,
      img: frame2,
      title: "ID + Selfie Match",
      description: "Live face = ID holder."
    },
    {
      id: 3,
      img: frame3,
      title: "Authority & Insurance",
      description: "FMCSA/DOT authority, insurance on file."
    },
    {
      id: 4,
      img: frame4,
      title: "Change Alerts",
      description: "Get pinged when risk profile moves."
    },
    {
      id: 5,
      img: frame5,
      title: "SSN Match (with consent)",
      description: "Identity consistency; no hard pulls."
    },
  ]

  return (
    <div className='px-6 sm:px-10'>
      {/* Title */}
      <div className='mt-[100px] sm:mt-[170px] max-w-[900px] mx-auto text-center'>
        <h1 className='what text-[24px] sm:text-[32px] md:text-[40px] font-bold'>What We Check</h1>
        <p className='check mt-[20px] sm:mt-[30px] text-[14px] sm:text-[16px]'>
          Comprehensive verification beyond basic database lookups.
        </p>
      </div>

      {/* Grid */}
      <div className='price grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[24px] mt-[40px] sm:mt-[64px] max-w-[1100px] mx-auto'>
        {data.map((item) => (
          <div key={item.id} className='text-center sm:text-left'>
            <img src={item.img} alt={item.title} className='mx-auto sm:mx-0' />
            <h1 className='title mt-[16px] sm:mt-[24px] text-[18px] sm:text-[20px] font-semibold'>
              {item.title}
            </h1>
            <p className='description mt-[8px] sm:mt-[12px] text-[14px] sm:text-[15px] leading-[1.5]'>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default What
