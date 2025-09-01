import React from 'react'

const Ready = () => {
  return (
    <div
      className="
        max-w-[1200px] mx-auto 
        mt-[100px] md:mt-[170px] 
        mb-[100px] md:mb-[170px] 
        text-center 
        px-6 py-12 sm:py-16 md:p-[102px] 
        rounded-[24px]
        border-[1.5px] border-[rgba(194,202,254,0.57)]
        bg-[linear-gradient(180deg,rgba(99,156,255,0.30)_-78.3%,#fff_100%)]
      "
    >
      {/* Title */}
      <h1 className="ready text-[26px] sm:text-[32px] md:text-[40px] font-bold">
        Ready to stop freight fraud?
      </h1>

      {/* Subtitle */}
      <p className="thousands mt-4 sm:mt-6 text-[14px] sm:text-[16px]">
        Join thousands of brokers protecting their business with fenderr.
      </p>

      {/* Buttons */}
      <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row justify-center gap-4 sm:gap-[24px]">
        <button className="Start px-6 sm:px-[40px] py-[16px] sm:py-[22px]">
          Start Verifying (Sept 2025)
        </button>
        <button className="Waitlist px-6 sm:px-[32px] py-[16px] sm:py-[22px]">
          Start Waitlist (Early 2026)
        </button>
      </div>
    </div>
  )
}

export default Ready
