
import Footer from "../layout/Footer";

import assets4 from "../assets/instagramblack.png";

import assets7 from "../assets/product-cover-9.png";

function ContactPage() {
  return (
    <>
      <main className="w-full bg-white">

        {/* MOBILE CONTACT */}
        <section className="mx-auto flex w-full flex-col items-center bg-white pb-[80px] pt-[80px] md:hidden">

          {/* ROW */}
          <div className="flex w-full flex-col items-center gap-[40px]">

            {/* MAIN CONTENT */}
            <div className="flex h-[590px] w-full flex-col items-center gap-[40px]">

              {/* HEADINGS */}
              <div className="flex w-full flex-col items-center gap-[35px]">

                <h5 className="h-[24px] w-[108px] text-center font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]">
                  CONTACT US
                </h5>

                <h1 className="h-[100px] w-[331px] text-center font-['Montserrat'] text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252B42]">
                  Get in touch today!
                </h1>

                <p className="h-[120px] w-[277px] text-center font-['Montserrat'] text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#737373]">
                  We know how large objects will act, but things on a small scale just do not act that way.
                </p>

              </div>

              {/* PHONE AND FAX */}
              <div className="flex w-[242px] flex-col items-center gap-[20px]">

                <div className="flex h-[32px] w-full items-center justify-center">
                  <p className="whitespace-nowrap font-['Montserrat'] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252B42]">
                    Phone : +451 215 215
                  </p>
                </div>

                <div className="flex h-[32px] w-full items-center justify-center">
                  <p className="whitespace-nowrap font-['Montserrat'] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252B42]">
                    Fax : +451 215 215
                  </p>
                </div>

              </div>

           
            
     
                {/* SOCIAL MEDIA */}
                <div className="flex h-[50px] w-[242px] items-center justify-center gap-[34px] px-[10px]">
                <span className="text-[24px] font-bold text-[#252B42]">X</span>

                <span className="text-[24px] font-bold text-[#252B42]">f</span>

                <img
                    src={assets4}
                    alt="Instagram"
                    className="h-[24px] w-[24px] rounded-[6px] object-contain"
                />

                <span className="text-[24px] font-bold text-[#252B42]">in</span>
                </div>

            </div>

            
           {/* CONTACT IMAGE */}
                    <div className="h-[440px] w-[387px] overflow-hidden rounded-[30px]">
                    <img
                        src={assets7}
                        alt="Contact Image"
                        className="h-full w-full object-cover"
                    />
                    </div>

          </div>
        </section>
        {/* DESKTOP CONTACT */}
<section className="hidden w-full bg-white md:flex md:items-center md:justify-center">
  <div className="mx-auto flex min-h-[520px] w-full max-w-[1050px] items-center justify-between px-[20px]">

    {/* LEFT CONTENT */}
    <div className="flex w-[370px] flex-col items-start">

      <h5 className="mb-[28px] font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]">
        CONTACT US
      </h5>

      <h1 className="mb-[24px] w-[350px] font-['Montserrat'] text-[36px] font-bold leading-[50px] tracking-[0.2px] text-[#252B42]">
        Get in touch today!
      </h1>

      <p className="mb-[22px] w-[330px] font-['Montserrat'] text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
        We know how large objects will act,
        but things on a small scale just do not act that way.
      </p>

      {/* PHONE */}
      <p className="mb-[12px] font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]">
        Phone ; +451 215 215
      </p>

      {/* FAX */}
      <p className="mb-[24px] font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]">
        Fax : +451 215 215
      </p>

      {/* SOCIAL MEDIA */}
      <div className="flex h-[30px] items-center gap-[24px]">

        <span className="text-[20px] font-bold text-[#252B42]">X</span>

        <span className="flex h-[20px] w-[20px] items-center justify-center bg-[#252B42] text-[16px] font-bold text-white">
          f
        </span>

        <img
          src={assets4}
          alt="Instagram"
          className="h-[22px] w-[22px] object-contain "
        />

        <span className="text-[18px] font-bold text-[#252B42]">in</span>

      </div>

    </div>

  

      {/* CONTACT IMAGE */}
   
<img
  src={assets7}
  alt="Contact Image"
  className="relative z-10 h-[440px] w-[400px] rounded-[30px] object-cover"
/>

  </div>
</section>

      </main>

      <Footer />
    </>
  );
}

export default ContactPage;
