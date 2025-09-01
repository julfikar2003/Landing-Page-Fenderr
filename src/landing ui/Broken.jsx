import React from 'react'
import fan from "../assets/png/fan.png"
import goal from "../assets/png/goal.png"
import julfi1 from "../assets/png/julfi1.png"
import julfi2 from "../assets/png/julfi2.png"
import julfi3 from "../assets/png/julfi3.png"

const Broken = () => {
  const data = [
    {
      id: 1,
      img: julfi1,
      title: "4x",
      description: "Increase in fraud (2023)"
    },
    {
      id: 2,
      img: goal,
    },
    {
      id: 3,
      img: julfi2,
      title: "$500M+",
      description: "Industry losses"
    },
    {
      id: 4,
      img: goal
    },
    {
      id: 5,
      img: julfi3,
      title: "Daily",
      description: "New fraud attempts"
    },
  ]

  return (
    <div className='px-6'>
      {/* Top Section */}
      <div className='flex justify-center mt-[80px] md:mt-[135px]'>
        <button className='broken px-[20px] py-[12px] text-center'>
          Broker-first. Stops fraud and impersonation.
        </button>
      </div>

      <h1 className='stop text-center mt-6 md:mt-8'>
        Stop freight fraud before you book.
      </h1>

      <p className='fender text-center mt-4 md:mt-6'>
        fenderr Verify confirms a carrier is who they say they are — bank account owner, 
        ID match, selfie match, SSN match (consent-based) — plus MC/authority and insurance checks in one flow.
      </p>

      {/* Buttons */}
      <div className='flex flex-col sm:flex-row justify-center gap-4 md:gap-[24px] mt-6 md:mt-8'>
        <button className='sept'>Start Verifying (Sept 2025)</button>
        <button className='early'>Start Waitlist (Early 2026)</button>
      </div>

      {/* Image */}
      <img src={fan} alt="" className='w-full mt-8 md:mt-12' />

      {/* Problem Section */}
      <div className='text-center'>
        <button className='problem mt-[80px] md:mt-[144px]'>The Problem</button>
      </div>

      <h1 className='double text-center mt-6'>
        Double-brokering and identity fraud are exploding.
      </h1>

      <p className='industry text-center mt-4 md:mt-6'>
        Industry reports show freight fraud more than quadrupled in 2023, with $500M+ in losses. 
        Bad actors hijack MC numbers, spoof identities, and vanish with your freight.
      </p>

      {/* Stats Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 md:gap-[80px] mt-[60px] md:mt-[97px] max-w-[900px] mx-auto text-center'>
        {data.map((item) => (
          <div key={item.id}>
            <img src={item.img} alt="" className='mx-auto' />
            <h1 className="mt-[12px] md:mt-[19px] text-[#2D3B61] font-[Satoshi] text-[24px] md:text-[30px] font-black leading-[32px] md:leading-[36px]">
              {item.title}
            </h1>
            <p className='mt-[8px] md:mt-[12px] text-[var(--sub-paragraph,#474E59)] font-poppins text-[14px] md:text-[16px] font-normal leading-[160%]'>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Broken
