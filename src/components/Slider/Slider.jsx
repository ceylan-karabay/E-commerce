import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";

function Slider({ assets, assets2 }) {
  const swiperRef = useRef(null);

  return (
<div className="mx-auto h-[904px] w-[388px] md:mt-[50px] md:h-[622px] md:w-[calc(100%-118px)] md:max-w-[1292px] md:rounded-[20px]">
    <Swiper
  onSwiper={(swiper) => {
    swiperRef.current = swiper;
  }}
  slidesPerView={1}
  spaceBetween={0}
  className="h-full w-full"
>
        {/* ================================================= */}
        {/* SLIDE 1 */}
        {/* ================================================= */}

       <SwiperSlide className="h-full w-full">

<section className="relative mx-auto flex h-full w-full overflow-hidden rounded-[20px] bg-[linear-gradient(90deg,#96E9FB_0%,#ABECD6_100%)] md:mx-0 md:w-full">            
  
  
  {/* DESKTOP ROW */}
            {/* ================================================= */}

<div className="hidden md:flex md:h-full md:w-full md:flex-row md:items-center md:justify-between md:pl-[15.95%] md: tr">           
  


    {/* ================================================= */}
              {/* LEFT COLUMN */}
              {/* ================================================= */}

<div className="flex h-auto w-[42.4%] shrink-0 flex-col gap-[30px]">                
  <h5 className="font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#2A7CC7]">
                  SUMMER 2020
                </h5>

                {/* H1 */}
                <h1 className="font-['Montserrat'] text-[58px] font-bold leading-[80px] tracking-[0.2px] text-[#252B42]">
                  NEW
                  <br />
                  COLLECTION
                </h1>

                {/* H4 */}
                <h4 className="font-['Montserrat'] text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#737373]">
                  We know how large objects
                  <br />
                  will act, but things on a
                  <br />
                  small scale.
                </h4>

                {/* BUTTON */}
                <button
                  type="button"
                  className="flex h-[62px] w-[221px] items-center justify-center gap-[10px] rounded-[5px] bg-[#23A6F0] px-[40px] py-[15px] font-['Montserrat'] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white outline-none"
                >
                  SHOP NOW
                </button>

              </div>


              {/* ================================================= */}
              {/* RIGHT COLUMN */}
              {/* ================================================= */}

<div className="relative flex h-full min-w-0 flex-1 items-center justify-center overflow-visible">  
<div className="relative h-[560px] w-full max-w-[760px] overflow-visible">
    {/* BIG WHITE CIRCLE */}
<div className="absolute left-1/2 top-1/2 h-[65%] w-[65%] max-h-[500px] max-w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
    {/* SMALL LEFT WHITE CIRCLE */}
<div className="absolute left-[8%] top-[8%] h-[80px] w-[80px] rounded-full bg-white" />
    {/* WOMAN */}
    <img
  src={assets}
  alt="New collection"
  className="absolute left-1/2 top-1/2 h-auto w-[95%] max-w-[760px] -translate-x-1/2 -translate-y-1/2 object-contain"
/>

    {/* LEFT PURPLE DOT */}
<div className="absolute left-[11%] top-[70%] h-[15px] w-[15px] rounded-full bg-[#977DF4]" />
    {/* RIGHT PURPLE DOT */}
<div className="absolute right-[8%] top-[27%] h-[15px] w-[15px] rounded-full bg-[#977DF4]" />
    {/* RIGHT WHITE CIRCLE */}
<div className="absolute right-[11%] top-[46%] h-[31px] w-[31px] rounded-full bg-white" />
  </div>

</div>

            </div>


            {/* ================================================= */}
            {/* MOBILE CONTENT */}
            {/* ================================================= */}

<div className="flex h-[902px] w-full flex-col items-center gap-[66px] pt-[80px] md:hidden">              {/* TEXT */}

              <div className="flex w-full flex-col items-center gap-[32.78px]">

                <h5 className="text-center font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#2A7CC7]">
                  SUMMER 2020
                </h5>

                <h1 className="w-[268px] text-center font-['Montserrat'] text-[40px] font-bold leading-[50px] tracking-[0.2px] text-[#252B42]">
                  NEW
                  <br />
                  COLLECTION
                </h1>

                <p className="w-[291px] text-center font-['Montserrat'] text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#737373]">
                  We know how large objects
                  will act, but things on a
                  small scale.
                </p>

                <button
                  type="button"
                  className="flex h-[62px] w-[221px] items-center justify-center gap-[10px] rounded-[5px] bg-[#23A6F0] px-[40px] py-[15px] font-['Montserrat'] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white outline-none"
                >
                  SHOP NOW
                </button>

              </div>


              {/* IMAGE AREA */}

<div className="relative mx-auto flex h-[453px] w-full shrink-0 items-center justify-center">                {/* BIG WHITE CIRCLE */}

                <div className="absolute left-[47px] top-[20px] z-0 h-[294px] w-[294px] rounded-full bg-white" />

                {/* WOMAN */}

                <img
                  src={assets}
                  alt="New collection"
                  className="absolute left-[-55px] top-[25px] z-10 h-[433px] w-[460px] max-w-none"
                />

                {/* LEFT PURPLE DOT */}

                <div className="absolute left-[10px] top-[300px] z-20 h-[9px] w-[9px] rounded-full bg-[#977DF4]" />

                {/* RIGHT WHITE DOT */}

                <div className="absolute right-[50px] top-[155px] z-20 h-[18px] w-[18px] rounded-full bg-white" />

                {/* SMALL PURPLE DOT */}

                <div className="absolute right-[45px] top-[48px] z-20 h-[9px] w-[9px] rounded-full bg-[#977DF4]" />

                {/* SMALL WHITE CIRCLE */}

                <div className="absolute left-[-1px] top-[35px] z-20 h-[47px] w-[47px] rounded-full bg-white" />

              </div>

            </div>


            {/* ================================================= */}
            {/* LEFT ARROW */}
            {/* ================================================= */}

            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => swiperRef.current?.slidePrev()}
              className="absolute left-[8px] top-[500px] z-30 flex h-[44px] w-[44px] items-center justify-center text-white outline-none md:left-[25px] md:top-1/2 md:-translate-y-1/2"
            >
              <ChevronLeft
                size={38}
                strokeWidth={1.5}
              />
            </button>


            {/* ================================================= */}
            {/* RIGHT ARROW */}
            {/* ================================================= */}

            <button
              type="button"
              aria-label="Next slide"
              onClick={() => swiperRef.current?.slideNext()}
              className="absolute right-[8px] top-[500px] z-30 flex h-[44px] w-[44px] items-center justify-center text-white outline-none md:right-[25px] md:top-1/2 md:-translate-y-1/2"
            >
              <ChevronRight
                size={38}
                strokeWidth={1.5}
              />
            </button>

          </section>

        </SwiperSlide>


        {/* ================================================= */}
        {/* SLIDE 2 */}
        {/* ================================================= */}

        <SwiperSlide className="h-full w-full">

          <section className="relative flex h-full w-full overflow-hidden rounded-[20px] bg-white">

            {/* HERO IMAGE */}

           {/* HERO IMAGE */}

<img
  src={assets2}
  alt="Multicolored tie-dye sweater"
  className="absolute inset-0 h-full w-full rounded-[20px] object-cover object-[53%_center]"
/>

{/* ================================================= */}
{/* DESKTOP CONTENT */}
{/* ================================================= */}

<div className="relative z-10 hidden w-full -translate-x-[280px] flex-col items-center pt-[clamp(120px,14vw,100px)] md:flex">

  <div className="flex w-full flex-col items-center gap-[32.78px]">

    <h5 className="text-center font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-white">
      SUMMER 2026
    </h5>

    <h1 className="w-[300px] text-center font-['Montserrat'] text-[40px] font-bold leading-[50px] tracking-[0.2px] text-white">
      MULTICOLORED
      <br />
      TIE-DYE
      <br />
      SWEATER
    </h1>

    <p className="w-[291px] text-center font-['Montserrat'] text-[20px] font-normal leading-[30px] tracking-[0.2px] text-white">
      We know how large objects
      will act, but things on a
      small scale.
    </p>

    <button
      type="button"
      className="flex h-[62px] w-[221px] items-center justify-center gap-[10px] rounded-[5px] bg-[#23A6F0] px-[40px] py-[15px] font-['Montserrat'] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
    >
      SHOP NOW
    </button>

  </div>

</div>


{/* ================================================= */}
{/* MOBILE CONTENT */}
{/* ================================================= */}

<div className="relative z-10 flex w-full flex-col items-center pt-[80px] md:hidden">

  <div className="flex w-full flex-col items-center gap-[32.78px]">

    <h5 className="text-center font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-white">
      SUMMER 2026
    </h5>

    <h1 className="w-[300px] text-center font-['Montserrat'] text-[40px] font-bold leading-[50px] tracking-[0.2px] text-white">
      MULTICOLORED
      <br />
      TIE-DYE
      <br />
      SWEATER
    </h1>

    <p className="w-[291px] text-center font-['Montserrat'] text-[20px] font-normal leading-[30px] tracking-[0.2px] text-white">
      We know how large objects
      will act, but things on a
      small scale.
    </p>

    <button
      type="button"
      className="flex h-[62px] w-[221px] items-center justify-center gap-[10px] rounded-[5px] bg-[#23A6F0] px-[40px] py-[15px] font-['Montserrat'] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-white"
    >
      SHOP NOW
    </button>

  </div>

</div>

            {/* ================================================= */}
            {/* LEFT ARROW */}
            {/* ================================================= */}

            <button
  type="button"
  aria-label="Previous slide"
  onClick={() => swiperRef.current?.slidePrev()}
  className="absolute left-[8px] top-1/2 z-30 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center text-white outline-none md:left-[25px]"
>
  <ChevronLeft
    size={38}
    strokeWidth={1.5}
  />
</button>

            {/* ================================================= */}
            {/* RIGHT ARROW */}
            {/* ================================================= */}
<button
  type="button"
  aria-label="Next slide"
  onClick={() => swiperRef.current?.slideNext()}
  className="absolute right-[8px] top-1/2 z-30 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center text-white outline-none md:right-[25px]"
>
  <ChevronRight
    size={38}
    strokeWidth={1.5}
  />
</button>

          </section>

        </SwiperSlide>

      </Swiper>

    </div>
    
  );
}

export default Slider;