import React from 'react'
import logo from '../assets/png/logo.png'

const Footer = () => {
  return (
    <div className="footer mt-[80px] md:mt-[186px] px-4 sm:px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:justify-between gap-8 md:gap-[74px] mt-[40px] md:mt-[89px] mb-[50px]">

        {/* Logo Section */}
        <div className="text-center md:text-left">
          <img src={logo} alt="Logo" className="w-[140px] sm:w-[179px] h-auto mx-auto md:mx-0" />
          <p className="freight mt-4 sm:mt-[24px] text-[14px] sm:text-[16px]">
            Stop freight fraud before you <br className="hidden md:block" /> book. Built for brokers.
          </p>
        </div>

        {/* Product 1 */}
        <div className="text-center md:text-left">
          <h1 className="product font-semibold text-[16px] sm:text-[18px]">Product</h1>
          <div className="productArea mt-2">
            <p className="mt-2 sm:mt-[20px]">fenderr Verify</p>
            <p className="mt-1 sm:mt-[14px]">fenderr Capacity</p>
            <p className="mt-1 sm:mt-[14px]">Voices</p>
          </div>
        </div>

        {/* Product 2 */}
        <div className="text-center md:text-left">
          <h1 className="product font-semibold text-[16px] sm:text-[18px]">Product</h1>
          <div className="productArea mt-2">
            <p className="mt-2 sm:mt-[20px]">fenderr Verify</p>
            <p className="mt-1 sm:mt-[14px]">fenderr Capacity</p>
            <p className="mt-1 sm:mt-[14px]">Voices</p>
          </div>
        </div>

        {/* Support */}
        <div className="text-center md:text-left">
          <h1 className="product font-semibold text-[16px] sm:text-[18px]">Support</h1>
          <div className="productArea mt-2">
            <p className="mt-2 sm:mt-[20px]">FAQ</p>
            <p className="mt-1 sm:mt-[14px]">Contact</p>
            <p className="mt-1 sm:mt-[14px]">Documentation</p>
          </div>
        </div>

        {/* Newsletter */}
       <div className="text-center md:text-left">
  <h1 className="product font-semibold text-[16px] sm:text-[18px]">Newsletter</h1>
  
  {/* Input + Button wrapper */}
  <div className="mt-4 sm:mt-[23px] relative w-full sm:w-[280px]">
    <input
      type="text"
      placeholder="Enter your email address"
      className="w-full py-[12px] px-[16px] pr-[50px] rounded-[16px] border-[1.5px] border-[rgba(68,89,253,0.30)] bg-[#F8FAFF]"
    />
    <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#4459FD] rounded-full w-[40px] h-[40px] flex items-center justify-center text-white">
      →
    </button>
  </div>
</div>


      </div>
    </div>
  )
}

export default Footer
