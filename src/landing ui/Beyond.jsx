import React from 'react';
import row from "../assets/png/row.png";
import body from "../assets/png/Body.png";
import note from "../assets/png/note.png";
import overlay1 from "../assets/png/overlay1.png";
import overlay2 from "../assets/png/overlay2.png";
import overlay3 from "../assets/png/overlay3.png";
import overlay4 from "../assets/png/overlay4.png";

const Beyond = () => {
  const overlay = [
    {
      id: 1,
      img: overlay1,
      title: "Carrier consent is required for every verification.",
    },
    {
      id: 2,
      img: overlay2,
      title: "Bank check is read-only — proves ownership; no money movement.",
    },
    {
      id: 3,
      img: overlay3,
      title: "PII is encrypted in transit and at rest; strict retention & deletion policies.",
    },
    {
      id: 4,
      img: overlay4,
      title: "Clear audit trail for every verification.",
    },
  ];

  return (
    <div className="max-w-[900px] mx-auto mt-[120px] md:mt-[247px] px-6">
      {/* Heading */}
      <h1 className="beyond text-center md:text-left">
        Beyond database lookups.
      </h1>
      <p className="see mt-[16px] md:mt-[24px] text-center md:text-left">
        See how fenderr compares to typical monitoring tools.
      </p>

      {/* Images Section */}
      <div className="mt-[32px] md:mt-[40px] space-y-4">
        <img src={row} alt="row comparison" className="w-full" />
        <img src={body} alt="body comparison" className="w-full" />
      </div>

      <div className="mt-[20px] md:mt-[24px]">
        <img src={note} alt="note" className="w-full" />
      </div>

      {/* Safety Section */}
      <h1 className="serious mt-[80px] md:mt-[123px] text-center md:text-left">
        Serious about safety.
      </h1>
      <p className="every mt-[16px] md:mt-[24px] text-center md:text-left">
        Every verification is secure, compliant, and auditable.
      </p>

      {/* Overlay Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] md:gap-[24px] mt-[40px] md:mt-[64px]">
        {overlay.map((item) => (
          <div
            key={item.id}
            className="overlay flex items-start gap-[12px] md:gap-[16px] p-4 rounded-xl shadow-sm bg-white"
          >
            <img
              src={item.img}
              alt="overlay icon"
              className="w-[48px] h-[48px] md:w-[64px] md:h-[64px] p-[10px] md:p-[23px] flex-shrink-0"
            />
            <h1 className="text-sm md:text-base leading-relaxed">{item.title}</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Beyond;
