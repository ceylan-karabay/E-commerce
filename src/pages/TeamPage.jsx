
import React from "react";

import user1 from "../assets/user1.png";
import user2 from "../assets/user2.png";
import user3 from "../assets/user3.png";

import assets4 from "../assets/instagramblack.png";

const teamMembers = [
  {
    name: "Gökhan Özdemir",
    profession: "Project Manager",
    image: user3,
  },
  {
    name: "Ceylan Karabay",
    profession: "Full Stack Developer",
    image: user1,
  },
  {
    name: "Team Member",
    profession: "Developer",
    image: user2,
  },
];

function TeamPage() {
  return (
    <main className="flex w-full flex-col items-center bg-white px-6 py-[80px]">

      {/* TITLE */}
      <div className="mb-[48px] flex w-full flex-col items-center text-center">
        <h1 className="text-[24px] font-bold leading-[32px] text-[#252B42]">
          Meet Our Team
        </h1>

        <p className="mt-[10px] max-w-[320px] text-[12px] leading-[16px] text-[#737373]">
          Problems trying to resolve the conflict between
          the two major realms of Classical physics:
          Newtonian mechanics
        </p>
      </div>

      {/* TEAM CARDS */}
      <div className="flex w-full max-w-[1050px] flex-col items-center gap-[30px] md:flex-row md:justify-center">

        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="flex w-full max-w-[300px] flex-col bg-white"
          >
            <img
              src={member.image}
              alt={member.name}
              className="h-[200px] w-full object-cover"
            />

            <div className="flex h-[125px] flex-col items-center justify-center gap-[10px]">

              <h2 className="text-[14px] font-bold text-[#252B42]">
                {member.name}
              </h2>

              <p className="text-[12px] font-bold text-[#737373]">
                {member.profession}
              </p>

              {/* SOCIAL MEDIA */}
              <div className="flex h-[50px] w-[242px] items-center justify-center gap-[34px] px-[10px]">

                <span className="text-[24px] font-bold text-[#335BF5]">
                  X
                </span>

                <span className="text-[24px] font-bold text-[#335BF5]">
                  f
                </span>

                <img
                  src={assets4}
                  alt="Instagram"
                  className="h-[24px] w-[24px] object-contain brightness-0 saturate-100"
                  style={{ filter: "brightness(0) saturate(100%) invert(29%) sepia(98%) saturate(2147%) hue-rotate(220deg) brightness(101%) contrast(101%)" }}
                />

                <span className="text-[24px] font-bold text-[#335BF5]">
                  in
                </span>

              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default TeamPage;