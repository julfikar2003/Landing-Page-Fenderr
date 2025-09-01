import React from 'react';
import Tik from '../assets/png/Tik.png';

const BeFirst = () => {
  return (
    <div className="max-w-[1200px] mx-auto mt-[80px] md:mt-[120px] flex flex-col md:flex-row justify-between items-start gap-12 px-6">
      {/* Form Section */}
      <div className="w-full md:w-[527px] rounded-[24px] border border-[#DBE5FF] bg-gradient-to-b from-white to-[#F8FAFF] shadow-md p-[24px] md:p-[32px]">
        <form>
          {/* Heading */}
          <h1 className="be">Be first in line.</h1>
          <p className="join">
            Join the waitlist for early access to pre-vetted capacity.
          </p>

          {/* Name fields */}
          <div className="flex flex-col md:flex-row gap-[16px] mt-[24px] md:mt-[32px]">
            <div className="flex-1">
              <label htmlFor="firstname" className="text-[14px] font-medium text-[#1B2945]">
                First Name
              </label>
              <input
                type="text"
                id="firstname"
                value="John"
                className="w-full py-[11px] px-[13px] mt-[8px] md:mt-[12px] border border-[#DBE5FF] rounded-[8px] text-[16px] text-[#1B2945]"
              />
            </div>
            <div className="flex-1">
              <label htmlFor="lastname" className="text-[14px] font-medium text-[#1B2945]">
                Last Name
              </label>
              <input
                type="text"
                id="lastname"
                value="Smith"
                className="w-full py-[11px] px-[13px] mt-[8px] md:mt-[12px] border border-[#DBE5FF] rounded-[8px] text-[16px] text-[#1B2945]"
              />
            </div>
          </div>

          {/* Work Email */}
          <div className="mt-[20px] md:mt-[25px]">
            <label className="text-[14px] font-medium text-[#1B2945]">Work Email</label>
            <input
              type="email"
              value="john@company.com"
              className="w-full py-[11px] px-[13px] mt-[8px] md:mt-[12px] border border-[#DBE5FF] rounded-[8px] text-[16px] text-[#1B2945]"
            />
          </div>

          {/* Company + MC */}
          <div className="flex flex-col md:flex-row gap-[16px] mt-[24px] md:mt-[32px]">
            <div className="flex-1">
              <label className="text-[14px] font-medium text-[#1B2945]">Company</label>
              <input
                type="text"
                value="Company Name"
                className="w-full py-[11px] px-[13px] mt-[8px] md:mt-[12px] border border-[#DBE5FF] rounded-[8px] text-[16px] text-[#1B2945]"
              />
            </div>
            <div className="flex-1">
              <label className="text-[14px] font-medium text-[#1B2945]">MC#</label>
              <input
                type="text"
                value="123456"
                className="w-full py-[11px] px-[13px] mt-[8px] md:mt-[12px] border border-[#DBE5FF] rounded-[8px] text-[16px] text-[#1B2945]"
              />
            </div>
          </div>

          {/* Monthly Loads + Phone */}
          <div className="flex flex-col md:flex-row gap-[16px] mt-[24px] md:mt-[32px]">
            <div className="flex-1">
              <label className="text-[14px] font-medium text-[#1B2945]">Monthly Loads</label>
              <input
                type="text"
                value="50"
                className="w-full py-[11px] px-[13px] mt-[8px] md:mt-[12px] border border-[#DBE5FF] rounded-[8px] text-[16px] text-[#1B2945]"
              />
            </div>
            <div className="flex-1">
              <label className="text-[14px] font-medium text-[#1B2945]">Phone (optional)</label>
              <input
                type="text"
                value="(555) 123-4567"
                className="w-full py-[11px] px-[13px] mt-[8px] md:mt-[12px] border border-[#DBE5FF] rounded-[8px] text-[16px] text-[#1B2945]"
              />
            </div>
          </div>

          {/* Radio buttons */}
          <div className="mt-[24px] md:mt-[30px]">
            <label className="flex items-center space-x-2">
              <input type="radio" name="waitlist" className="custom-radio" />
              <span className="text-[16px] text-[#1B2945]">Interested in Verify (Sept 2025)</span>
            </label>
          </div>
          <div className="mt-[8px] md:mt-[12px]">
            <label className="flex items-center space-x-2">
              <input type="radio" name="waitlist" className="custom-radio" />
              <span className="text-[16px] text-[#1B2945]">Capacity waitlist (Early 2026)</span>
            </label>
          </div>

          {/* Button */}
          <button className="w-full py-[11px] mt-[24px] md:mt-[32px] bg-[#1E6FFF] text-white rounded-[8px] font-semibold text-[16px] hover:bg-[#1A5BCC] transition-colors">
            Join the Waitlist
          </button>
        </form>
      </div>

      {/* Right Content */}
      <div className="flex-1 md:ml-[60px] lg:ml-[136px]">
        <h1 className="capacity text-center md:text-left">
          Capacity That's Pre-Vetted At The Identity Level.
        </h1>
        <p className="trusted text-center md:text-left mt-4">
          Every Carrier Is Identity-Verified, So You Get Trusted, Pre-Vetted Partners For Your Loads.
        </p>

        <div className="flex items-start gap-[10px] mt-[32px] md:mt-[46px]">
          <img src={Tik} alt="Checkmark icon" className="w-[20px] h-[20px] md:w-[22px] md:h-[22px] flex-shrink-0 mt-1" />
          <p className="pass">Carriers pass bank ownership + biometric ID + SSN match.</p>
        </div>

        <div className="flex items-start gap-[10px] mt-[28px] md:mt-[43px]">
          <img src={Tik} alt="Checkmark icon" className="w-[20px] h-[20px] md:w-[22px] md:h-[22px] flex-shrink-0 mt-1" />
          <p className="pass">Lane tags, authority/insurance visibility.</p>
        </div>

        <div className="flex items-start gap-[10px] mt-[28px] md:mt-[43px]">
          <img src={Tik} alt="Checkmark icon" className="w-[20px] h-[20px] md:w-[22px] md:h-[22px] flex-shrink-0 mt-1" />
          <p className="pass">One-tap invites to your loads when signals match.</p>
        </div>
      </div>
    </div>
  );
};

export default BeFirst;
