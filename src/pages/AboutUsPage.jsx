
import React from "react";
import Footer from "../layout/Footer";
import user1 from "../assets/user1.png";
import user2 from "../assets/user2.png";
import user3 from "../assets/user3.png";
import assets7 from "../assets/technology.png";
import assets4 from "../assets/about.png";

import instagram from "../assets/instagramblack.png";

import holi from "../assets/holi.svg";
import lyft from "../assets/lyft.svg";
import bird from "../assets/bird.svg";
import stripe from "../assets/stripe.svg";
import aws from "../assets/aws.svg";
import reddit from "../assets/reddit.svg";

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

const statistics = [
  { number: "15K", label: "Happy Customers" },
  { number: "150K", label: "Monthly Visitors" },
  { number: "15", label: "Countries Worldwide" },
  { number: "100+", label: "Top Partners" },
];

function AboutUsPage() {
  return (
    <main className="flex w-full flex-col bg-white">

      {/* HERO SECTION */}
      <section className="flex w-full flex-col items-center px-6 pb-[50px] pt-[60px] md:min-h-[450px] md:flex-row md:justify-center md:gap-[80px] md:px-[10%] md:py-[50px]">

        <div className="flex w-full max-w-[400px] flex-col items-center text-center md:items-start md:text-left">

          <p className="mb-[20px] text-[10px] font-bold text-[#252B42]">
            ABOUT COMPANY
          </p>

          <h1 className="text-[32px] font-bold leading-[40px] text-[#252B42]">
            ABOUT US
          </h1>

          <p className="mt-[20px] max-w-[280px] text-[13px] leading-[20px] text-[#737373] md:max-w-[350px]">
            We know how large objects will act,
            but things on a small scale
          </p>

          <button className="mt-[24px] h-[40px] w-[120px] rounded-[4px] bg-[#23A6F0] text-[11px] font-bold text-white">
            Get Quote Now
          </button>
        </div>

   
        <div className="mt-[40px] flex h-[280px] w-full max-w-[350px] items-center justify-center rounded-full bg-[#FFE9EA] md:mt-0 md:h-[350px] md:w-[350px] md:shrink-0">
            <img
              src={assets7}
              alt="Hero"
              className="h-full w-full rounded-full object-cover"
            />  
        </div>

      </section>

      {/* PROBLEMS SECTION */}
      <section className="flex w-full flex-col items-center gap-[20px] px-6 py-[45px] md:flex-row md:justify-center md:gap-[60px] md:px-[10%]">

        <div className="flex w-full max-w-[300px] flex-col">
          <p className="mb-[12px] text-[11px] font-bold text-[#E74040]">
            Problems trying
          </p>

          <h2 className="text-[16px] font-bold leading-[24px] text-[#252B42]">
            Met minim Mollie non desert
            Alamo est sit cliquey dolor do
            met sent.
          </h2>
        </div>

        <p className="w-full max-w-[350px] text-[12px] leading-[18px] text-[#737373]">
          Problems trying to resolve the conflict between
          the two major realms of Classical physics:
          Newtonian mechanics
        </p>

      </section>

      {/* STATISTICS */}
      <section className="flex w-full flex-col items-center justify-center gap-[55px] py-[55px] md:flex-row md:gap-[70px] md:py-[65px]">

        {statistics.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-[8px]"
          >
            <h2 className="text-[36px] font-bold text-[#252B42]">
              {item.number}
            </h2>

            <p className="text-[11px] font-bold text-[#737373]">
              {item.label}
            </p>
          </div>
        ))}

      </section>

      {/* VIDEO SECTION */}
        <section className="flex w-full flex-col items-center px-6 py-[50px]">

        <div className="relative flex h-[220px] w-full max-w-[900px] items-center justify-center overflow-hidden rounded-[12px] md:h-[400px]">

            <img
            src={assets4}
            alt="Video"
            className="absolute inset-0 h-full w-full object-cover"
            />

            {/* PLAY BUTTON */}
            <div className="relative z-10 flex h-[65px] w-[65px] items-center justify-center rounded-full bg-[#23A6F0]">
            <span className="ml-[4px] text-[25px] text-white">
                ▶
            </span>
            </div>

        </div>

        </section>

      {/* TEAM SECTION */}
      <section className="flex w-full flex-col items-center px-6 py-[65px]">

        <div className="mb-[50px] flex flex-col items-center text-center">
          <h2 className="text-[24px] font-bold text-[#252B42]">
            Meet Our Team
          </h2>

          <p className="mt-[12px] max-w-[320px] text-[11px] leading-[16px] text-[#737373]">
            Problems trying to resolve the conflict between
            the two major realms of Classical physics:
            Newtonian mechanics
          </p>
        </div>

        <div className="flex w-full max-w-[1050px] flex-col items-center gap-[30px] md:flex-row md:justify-center">

          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="flex w-full max-w-[300px] flex-col items-center"
            >
              <img
                src={member.image}
                alt={member.name}
                className="h-[230px] w-full object-cover"
              />

              <div className="flex h-[120px] flex-col items-center justify-center gap-[10px]">
                <h3 className="text-[14px] font-bold text-[#252B42]">
                  {member.name}
                </h3>

                <p className="text-[12px] font-bold text-[#737373]">
                  {member.profession}
                </p>

                <div className="flex items-center gap-[18px]">
                  <span className="text-[18px] font-bold text-[#335BF5]">
                    X
                  </span>

                  <span className="text-[20px] font-bold text-[#335BF5]">
                    f
                  </span>

                  <img
                    src={instagram}
                    alt="Instagram"
                    className="h-[18px] w-[18px] object-contain"
                    style={{
                      filter:
                        "brightness(0) saturate(100%) invert(29%) sepia(98%) saturate(2147%) hue-rotate(220deg) brightness(101%) contrast(101%)",
                    }}
                  />

                  <span className="text-[16px] font-bold text-[#335BF5]">
                    in
                  </span>
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* CLIENTS SECTION */}
      <section className="flex w-full flex-col items-center bg-[#FAFAFA] px-6 py-[65px]">

        <h2 className="text-center text-[22px] font-bold text-[#252B42]">
          Big Companies Are Here
        </h2>

        <p className="mt-[12px] max-w-[300px] text-center text-[11px] leading-[16px] text-[#737373]">
          Problems trying to resolve the conflict between
          the two major realms of Classical physics:
          Newtonian mechanics
        </p>

        <div className="mt-[40px] flex w-full max-w-[900px] flex-wrap items-center justify-center gap-x-[35px] gap-y-[35px] md:justify-between">

          {[holi, lyft, bird, stripe, aws, reddit].map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt="Company logo"
              className="h-[35px] w-[65px] object-contain"
            />
          ))}

        </div>
      </section>
      <Footer />

    </main>
  );
}

export default AboutUsPage;
