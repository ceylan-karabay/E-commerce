import assets from "../assets/shopcard1.png";
import assets2 from "../assets/shopcard2.png";
import assets3 from "../assets/shopcard3.png";


function ShopCard() {
    return (
<main className="w-full">

 <section className="flex h-[1430px] w-full flex-col bg-white md:hidden">

  <div className="mx-auto flex h-full w-[345px] flex-col gap-[15px] pb-[24px] pt-[24px]">

    {/* CARD 1 */}
    <div className="relative h-[556px] w-[345px] shrink-0 overflow-hidden rounded-[20px]">

      {/* MEDIA */}
      <img
        src={assets}
        alt="Shop"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* CARD CONTENT */}
<div className="absolute left-[-1px] top-[318px] flex h-[238px] w-[346px] flex-col items-center bg-[#2D8BC0BF]">
        <h6 className="absolute left-[41px] top-[60px] h-[64px] w-[192px] font-['Montserrat'] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-white">
          Top Product Of the Week
        </h6>

        <button
          type="button"
          className="absolute left-[41.5px] top-[150px] flex h-[52px] w-[198px] items-center justify-center gap-[10px] rounded-[5px] border border-white px-[40px] py-[15px] font-['Montserrat'] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
        >
          SHOP NOW
        </button>

      </div>

    </div>

    {/* CARD 2 */}
    <div className="relative h-[398px] w-[344px] shrink-0 overflow-hidden rounded-[20px]">
      <img
        src={assets2}
        alt="Shop"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* CARD CONTENT */}
        <div className="absolute left-[-1px] top-[160px] flex h-[238px] w-[346px] flex-col items-center bg-[#2D8BC0BF]">

<h6 className="absolute left-[41px] top-[60px] h-[64px] w-[192px] font-['Montserrat'] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-white">          Top Product Of the Week
        </h6>
        <button
          type="button"
          className="absolute left-[41.5px] top-[150px] flex h-[52px] w-[198px] items-center justify-center gap-[10px] rounded-[5px] border border-white px-[40px] py-[15px] font-['Montserrat'] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
        >
          SHOP NOW
        </button>
    </div>
    </div>

    {/* CARD 3 */}
    <div className="relative h-[398px] w-[344px] shrink-0 overflow-hidden rounded-[20px]">
      <img
        src={assets3}
        alt="Shop"
        className="absolute inset-0 h-full w-full object-cover"
      />
        {/* CARD CONTENT */}
        <div className="absolute left-[-1px] top-[160px] flex h-[238px] w-[346px] flex-col items-center bg-[#2D8BC0BF]">
        <h6 className="absolute left-[41px] top-[60px] h-[64px] w-[192px] font-['Montserrat'] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-white">
            Top Product Of the Week
        </h6>
        <button
          type="button"
          className="absolute left-[41.5px] top-[150px] flex h-[52px] w-[198px] items-center justify-center gap-[10px] rounded-[5px] border border-white px-[40px] py-[15px] font-['Montserrat'] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
        >
          SHOP NOW
        </button>
    </div>
   </div>
    </div>
</section>
{/*================================================= */}
{/* DESKTOP */}
{/*================================================= */}

<section className="hidden h-[732px] w-full bg-white md:flex">
  
  <div className="mx-auto flex h-[732px] w-[1185px] gap-[15px] pb-[80px] pt-[80px]">

    {/* CARD 1 */}

    <div className="relative h-[572px] w-[612px] shrink-0 overflow-hidden rounded-[20px]">

      <img
        src={assets}
        alt="Shop"
        className="absolute left-[-1px] top-0 h-[572px] w-[611px] object-cover"
      />

      <div className="absolute left-[-1px] top-[334px] flex h-[238px] w-[420px] flex-col items-center bg-[#2D8BC0BF]">

        <h6 className="absolute top-[60px] font-['Montserrat'] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-white">
          Top Product Of the Week
        </h6>

        <button
          type="button"
          className="absolute left-[66.5px] top-[144px] flex h-[52px] w-[198px] items-center justify-center gap-[10px] rounded-[5px] border border-white px-[40px] py-[15px] font-['Montserrat'] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
        >
          SHOP NOW
        </button>

      </div>

    </div>


    {/* RIGHT COLUMN */}

    <div className="flex h-[572px] w-[558px] shrink-0 flex-col gap-[22px]">

      {/* CARD 2 */}

      <div className="relative h-[261px] w-[558px] shrink-0 overflow-hidden rounded-[20px]">

        <img
          src={assets2}
          alt="Shop"
          className="absolute left-[1px] top-0 h-[261px] w-[557px] object-cover"
        />

        <div className="absolute left-[-1px] top-[108px] flex h-[153px] w-[360px] flex-col items-center bg-[#2D8BC0BF]">

          <h6 className="absolute top-[24px] font-['Montserrat'] text-[20px] font-normal leading-[30px] tracking-[0.2px] text-white">
            Top Product Of the Week
          </h6>

          <button
            type="button"
            className="absolute left-[36.5px] top-[78px] flex h-[52px] w-[198px] items-center justify-center gap-[10px] rounded-[5px] border border-white px-[40px] py-[15px] font-['Montserrat'] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
          >
            SHOP NOW
          </button>

        </div>

      </div>


      {/* CARD 3 */}

      <div className="relative h-[289px] w-[558px] shrink-0 overflow-hidden rounded-[20px]">

        <img
          src={assets3}
          alt="Shop"
          className="absolute left-[1px] top-0 h-[289px] w-[557px] object-cover"
        />

        <div className="absolute left-[-1px] top-[116px] flex h-[173px] w-[347px] flex-col items-center bg-[#2D8BC0BF]">

          <h6 className="absolute top-[24px] font-['Montserrat'] text-[20px] font-normal leading-[30px] tracking-[0.2px] text-white">
            Top Product Of the Week
          </h6>

          <button
            type="button"
            className="absolute left-[36.5px] top-[92px] flex h-[52px] w-[198px] items-center justify-center gap-[10px] rounded-[5px] border border-white px-[40px] py-[15px] font-['Montserrat'] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
          >
            SHOP NOW
          </button>

        </div>

      </div>

    </div>

  </div>

</section>


 </main>

      );
}
export default ShopCard;