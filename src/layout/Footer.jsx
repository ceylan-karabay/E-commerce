import { Link } from "react-router-dom";
import assets3 from "../assets/facebook.svg";
import assets4 from "../assets/instagram.svg";
import assets5 from "../assets/twitter.svg";

function Footer() {
  return (
    <footer className="w-full">

     {/* FOOTER CONTENT */}
<div className="flex h-[722px] w-full flex-col bg-[#2A7CC7] md:h-[338px]">

 <div
  className="
    mx-auto flex h-full w-full flex-col
    gap-[80px]
    px-[25px] pb-[80px] pt-[80px]

    md:h-[338px]
    md:w-[1050px]
    md:px-0
    md:pb-[80px]
    md:pt-[80px]
  "
>

    {/* ROW */}
  <div
  className="
    flex w-full flex-col gap-[30px]

    md:h-[178px]
    md:w-[1046px]
    md:flex-row
    md:justify-between
    md:gap-0
  "
>

      {/* COLUMN 1 */}
      <div
        className="
          flex h-[146px] w-[238px] flex-col gap-[25px]

          md:h-[146px]
          md:w-[295px]
        "
      >

        <h3 className="font-['Montserrat'] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#FFFFFF]">
          Get In Touch
        </h3>

        <p className="font-['Montserrat'] text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#8EC2F2]">
          the quick fox jumps over the lazy dog
        </p>

        {/* SOCIAL MEDIA */}
        <div className="flex h-[24px] w-[112px] items-center gap-[20px]">

          <img
            src={assets3}
            alt="Facebook"
            className="h-[24px] w-[24px]"
          />

          <img
            src={assets4}
            alt="Instagram"
            className="h-[24px] w-[24px]"
          />

          <img
            src={assets5}
            alt="Twitter"
            className="h-[19.76px] w-[24px]"
          />

        </div>

      </div>


      {/* COLUMN 2 */}
      <div
        className="
          flex h-[178px] w-[241px]
          flex-col gap-[20px]
        "
      >

        <h3 className="font-['Montserrat'] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#FFFFFF]">
          Company Info
        </h3>

        <div className="flex h-[126px] w-[97px] flex-col gap-[10px]">

          <Link
            to="/about"
            className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#8EC2F2]"
          >
            About Us
          </Link>

          <Link
            to="/carrier"
            className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#8EC2F2]"
          >
            Carrier
          </Link>

          <Link
            to="/we-are-hiring"
            className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#8EC2F2]"
          >
            We are hiring
          </Link>

          <Link
            to="/blog"
            className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#8EC2F2]"
          >
            Blog
          </Link>

        </div>

      </div>


      {/* COLUMN 3 */}
      <div
        className="
          flex h-[178px] w-[240px]
          flex-col gap-[20px]
        "
      >

        <h3 className="font-['Montserrat'] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#FFFFFF]">
          Features
        </h3>

        <div className="flex h-[126px] w-[142px] flex-col gap-[10px]">

          <Link
            to="/business-marketing"
            className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#8EC2F2]"
          >
            Business Marketing
          </Link>

          <Link
            to="/user-analytic"
            className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#8EC2F2]"
          >
            User Analytic
          </Link>

          <Link
            to="/live-chat"
            className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#8EC2F2]"
          >
            Live Chat
          </Link>

          <Link
            to="/unlimited-support"
            className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#8EC2F2]"
          >
            Unlimited Support
          </Link>

        </div>

      </div>

    </div>

  </div>

</div>

      {/* BOTTOM BAR */}
      <div className="flex h-[98px] w-full items-center justify-center bg-[#2A7CC7] px-[25px] py-[25px]">

        <div className="flex h-[48px] w-full items-center justify-center">

          <p className="text-center font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#FFFFFF]">
            Made With Love By Figmaland All Right Reserved
          </p>

        </div>

      </div>

    </footer>
  );
}
export default Footer;