import { ArrowRight } from "lucide-react";
import React from "react";
import line from "../assets/png/line.png";

const Available = () => {
  return (
    <section className="bg-gradient-to-b from-[#F8FAFF] to-[#F8FAFF] pt-[80px] md:pt-[119px] pb-[80px] md:pb-[119px] mt-[100px] md:mt-[170px] px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row gap-10 md:gap-[80px]">
        {/* Left Section */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="available">What's Available & What's Next.</h1>
          <p className="two mt-4">
            Two products designed to transform how you work with carriers.
          </p>
        </div>

        {/* Right Section */}
        <div className="flex-1 flex flex-col gap-[30px]">
          {/* Card 1 */}
          <div className="shadow-md rounded-2xl p-6 md:p-8 bg-white">
            <p className="September text-end mb-[20px]">
              Available September 2025
            </p>

            <div className="flex items-center gap-4">
              <img src={line} alt="line" className="w-8 md:w-auto" />
              <div>
                <h1 className="fenderr">Fenderr Verify</h1>
                <p className="Broker mt-[4px]">
                  Broker carrier verification
                </p>
              </div>
            </div>

            <p className="complete mt-[20px] text-sm md:text-base">
              Complete carrier verification including bank ownership,
              biometric ID, SSN match, and traditional MC/authority checks
              in one secure flow.
            </p>

            <div className="flex justify-end items-center gap-2 mt-6">
              <h2 className="get">Get Early Access</h2>
              <ArrowRight />
            </div>
          </div>

          {/* Card 2 */}
          <div className="shadow-md rounded-2xl p-6 md:p-8 bg-white">
            <p className="September text-end mb-[20px]">Waitlist Open</p>

            <div className="flex items-center gap-4">
              <img src={line} alt="line" className="w-8 md:w-auto" />
              <div>
                <h1 className="fenderr">Fenderr Capacity</h1>
                <p className="Broker mt-[4px]">
                  Bring vetted capacity to your lanes
                </p>
              </div>
            </div>

            <p className="complete mt-[20px] text-sm md:text-base">
              Connect with pre-verified carriers who have passed our complete
              identity and authorization checks. Coming early 2026.
            </p>

            <div className="flex justify-end items-center gap-2 mt-6">
              <h2 className="get">Join capacity waitlist</h2>
              <ArrowRight />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Available;
