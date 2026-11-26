import { ChevronRight, ChevronDown, Grid2X2, List } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import Footer from "../layout/Footer";

import ProductCard from "../components/ProductCard";
import assets from "../assets/hero2.jpg";
import assets1 from "../assets/card-cover-5.png";
import assets2 from "../assets/card-cover-7.png";
import assets3 from "../assets/card-cover-8.png";
import assets4 from "../assets/card-cover-9.png";
import assets5 from "../assets/product-cover-4.png";
import assets6 from "../assets/product-cover-5.png";
import assets7 from "../assets/product-cover-6.png";
import assets8 from "../assets/product-cover-7.png";

import holi from "../assets/holi.svg";
import lyft from "../assets/lyft.svg";
import bird from "../assets/bird.svg";
import stripe from "../assets/stripe.svg";
import aws from "../assets/aws.svg";
import reddit from "../assets/reddit.svg";




function CategoryCard({ image, title = "CLOTHS", items = "5 Items" }) {
  return (
    <div className="flex h-[300px] w-[332px] md:h-[184px] md:w-[225px] shrink-0">
      <div className="relative h-[300px] w-[332px] md:h-[184px] md:w-[225px] overflow-hidden bg-white">
        <img
          src={image}
          alt={title}
          className="h-[300px] w-[331px] md:h-[184px] md:w-[225px] object-cover"
        />

        <div className="absolute left-0 top-0 h-[300px] w-[331px] md:h-[184px] md:w-[225px] bg-[#21212140]" />

        <div className="absolute left-0 top-1/2 flex w-full -translate-y-1/2 flex-col items-center">
          <h6 className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-white">
            {title}
          </h6>

          <p className="font-['Montserrat'] text-[12px] font-bold leading-[24px] text-white">
            {items}
          </p>
        </div>
      </div>
    </div>
  );
}



function ShopPage() {

  const [isSortOpen, setIsSortOpen] = useState(false);
  return (
    <>
      
{/* SHOP HEADER */}
<div className="flex h-[202px] w-full flex-col pb-[24px] pt-[24px] md:h-[116px] md:flex-row md:items-center md:justify-between md:px-[60px] md:py-0">

  {/* SHOP TITLE */}
  <div className="flex h-[80px] w-full items-center justify-center md:h-auto md:w-auto md:justify-start">
    <h2 className="font-['Montserrat'] text-center text-[24px] font-bold leading-[32px] tracking-[0.1px] md:text-left">
      Shop
    </h2>
  </div>

  {/* BREADCRUMB */}
  <div className="flex h-[44px] w-full items-center justify-center md:h-auto md:w-auto md:justify-end">
    <nav className="flex h-[44px] w-[117px] items-center justify-center gap-[15px] py-[10px] md:justify-end">
      <Link
        to="/"
        className="font-['Montserrat'] text-center text-[14px] font-bold leading-[24px] tracking-[0.2px]"
      >
        Home
      </Link>

      <ChevronRight
        className="h-[20px] w-[20px] shrink-0 text-[#737373]"
        strokeWidth={2.5}
      />

      <h6 className="font-['Montserrat'] text-center text-[14px] font-bold leading-[24px] tracking-[0.2px]">
        Shop
      </h6>
    </nav>
  </div>

</div>


      {/* MOBILE SHOP CARDS */}
      <section className="flex h-[1628px] w-[414px] flex-col bg-[#FAFAFA] md:hidden">
        <div className="mx-auto flex h-[1615px] w-[333px] flex-col gap-[18px] pb-[24px] pt-[24px]">

          {/* ROW 1 */}
          <div className="flex h-[930px] w-[333px] flex-col gap-[15px]">
          <CategoryCard image={assets} />
          <CategoryCard image={assets1} />
          <CategoryCard image={assets2} />
        </div>

          {/* ROW 2 */}
          <div className="flex h-[619px] w-[333px] flex-col gap-[19px]">
          <CategoryCard image={assets3} />
          <CategoryCard image={assets4} />
        </div>

        </div>
        </section>
        {/* DESKTOP SHOP CARDS */}
        <section className="hidden w-full bg-white md:flex md:justify-center">
          <div className="flex w-[1185px] items-center justify-between gap-[15px] py-[40px]">
            <CategoryCard image={assets} />
            <CategoryCard image={assets1} />
            <CategoryCard image={assets2} />
            <CategoryCard image={assets3} />
            <CategoryCard image={assets4} />
          </div>
        </section>
        {/* FILTER ROW */}
        <section className="flex h-[216px] w-[412px] flex-col bg-[#FFFFFF] md:hidden">
          <div className="flex h-[216px] w-[412px] flex-col pb-[24px] pt-[24px]">
            <div className="mx-auto flex h-[168px] w-[252px] flex-col gap-[24px]">
                    {/* Showing all results */}
                    <div className="mx-auto flex h-[24px] w-[168px] items-center gap-[15px] px-[1px]">
                      <p className="h-[24px] w-[166px] font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
                        Showing all 12 results
                      </p>
                    </div>

                    {/* SORT */}
                    <div className="mx-auto flex h-[50px] w-[252px] items-center justify-center gap-[15px] px-[1px]">
                      <label className="h-[24px] w-[53px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
                        Views:
                      </label>

                      {/* GRID BUTTON */}
                      <button className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[5px] border border-[#ECECEC] p-[15px]">
                        <Grid2X2 className="h-[14px] w-[14px] text-[#252B42]" />
                      </button>

                      {/* LIST BUTTON */}
                      <button className=" mx-autoflex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[5px] border border-[#ECECEC] p-[15px]">
                        <List className="h-[16px] w-[16px] text-[#737373]" />
                      </button>
                    </div>
                  {/* SELECT + FILTER ROW */}
            <div className="flex h-[50px] w-[252px] items-center gap-[15px]">

  {/* CUSTOM SELECT */}
  <div className="relative h-[50px] w-[141px] shrink-0">
    <button
        onClick={() => setIsSortOpen(!isSortOpen)}
        className=" flex h-[50px] w-[141px] items-center justify-between rounded-[5px] border border-[#DDDDDD] bg-[#F9F9F9] px-[18px] focus:outline-none"
      >
        <span className="font-['Montserrat'] text-[14px] font-normal leading-[28px] tracking-[0.2px] text-[#737373]">
          Popularity
        </span>

        <ChevronDown className="h-[14px] w-[8px] text-[#737373]" />
      </button>

    {isSortOpen && (
      <div className="absolute left-0 top-[55px] z-10 flex w-[141px] flex-col rounded-[5px] border border-[#DDDDDD] bg-[#F9F9F9] p-[18px]">
        {["List Entry 1", "List Entry 2", "List Entry 3", "List Entry 4", "List Entry 5"].map((item) => (
          <button
            key={item}
            className="h-[16px] w-[89px] text-left font-['Roboto'] text-[15px] font-normal leading-[16px] tracking-[0.1px] text-[#737373]"
            onClick={() => setIsSortOpen(false)}
          >
            {item}
          </button>
        ))}
      </div>
    )}
  </div>

  {/* FILTER BUTTON */}
  <button className="mx-auto flex h-[50px] w-[94px] shrink-0 items-center justify-center rounded-[5px] bg-[#23A6F0] px-[20px] py-[10px]">
    <h6 className="h-[24px] w-[40px] text-center font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-white">
      Filter
    </h6>
  </button>

</div>
</div>

          </div>
        </section>

{/* DESKTOP FILTER ROW */}
<section className="hidden w-full justify-center bg-white md:flex">
  <div className="flex h-[100px] w-[1185px] items-center justify-between px-[30px]">

    {/* SHOWING RESULTS */}
    <p className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
      Showing all 16 results
    </p>

    {/* RIGHT CONTROLS */}
    <div className="mr-[20px] flex items-center gap-[24px]">

      {/* VIEWS */}
      <div className="flex h-[50px] items-center gap-[15px] justify-between px-[235px]">
        <label className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
          Views:
        </label>

        <button className="flex h-[46px] w-[46px] items-center justify-center rounded-[5px] border border-[#ECECEC]">
          <Grid2X2 className="h-[14px] w-[14px] text-[#252B42]" />
        </button>

        <button className="flex h-[46px] w-[46px] items-center justify-center rounded-[5px] border border-[#ECECEC]">
          <List className="h-[16px] w-[16px] text-[#737373]" />
        </button>
      </div>

      {/* SORT */}
      <div className="relative h-[50px] w-[141px] shrink-0">
        <button
          onClick={() => setIsSortOpen(!isSortOpen)}
          className="flex h-[50px] w-[141px] items-center justify-between rounded-[5px] border border-[#DDDDDD] bg-[#F9F9F9] px-[18px]"
        >
          <span className="font-['Montserrat'] text-[14px] text-[#737373]">
            Popularity
          </span>
          <ChevronDown className="h-[14px] w-[8px] text-[#737373]" />
        </button>

        {isSortOpen && (
          <div className="absolute left-0 top-[55px] z-10 flex w-[141px] flex-col rounded-[5px] border border-[#DDDDDD] bg-[#F9F9F9] p-[18px]">
            {["List Entry 1", "List Entry 2", "List Entry 3", "List Entry 4", "List Entry 5"].map((item) => (
              <button
                key={item}
                className="h-[24px] text-left font-['Roboto'] text-[15px] text-[#737373]"
                onClick={() => setIsSortOpen(false)}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* FILTER BUTTON */}
      <button className="flex h-[50px] w-[94px] items-center justify-center rounded-[5px] bg-[#23A6F0]">
        <span className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-white">
          Filter
        </span>
      </button>

    </div>
  </div>
</section>

      {/* PRODUCT LIST */}
        <section className="mt-[50px] flex w-full flex-col items-center gap-[30px] md:hidden">

          <ProductCard
            image={assets5}
            title="Graphic Design"
            category="English Department"
            oldPrice="$16.48"
            price="$6.48"
          />

          <ProductCard
            image={assets6}
            title="Graphic Design"
            category="English Department"
            oldPrice="$16.48"
            price="$6.48"
          />

          <ProductCard
            image={assets7}
            title="Graphic Design"
            category="English Department"
            oldPrice="$16.48"
            price="$6.48"
          />

          <ProductCard
            image={assets8}
            title="Graphic Design"
            category="English Department"
            oldPrice="$16.48"
            price="$6.48"
          />

        </section>

{/* DESKTOP PRODUCT LIST */}
<section className="hidden w-full justify-center bg-white md:flex">
  <div className="grid w-[1185px] grid-cols-4 gap-x-[30px] gap-y-[30px] py-[30px]">

    {Array.from({ length: 16 }, (_, index) => {
      const productImages = [assets5, assets6, assets7, assets8];

      return (
        <ProductCard
          key={index}
          image={productImages[index % 4]}
          title="Graphic Design"
          category="English Department"
          oldPrice="$16.48"
          price="$6.48"
        />
      );
    })}

  </div>
</section>
        {/* PAGINATION */}
        <section className="mx-auto mt-[48px] flex h-[74px] w-[313px] items-center justify-center rounded-[6.73px] border-[1.35px] border-[#BDBDBD] bg-white shadow-[0px_2px_4px_0px_#0000001A]">
           <ul className="flex h-[74px] w-[313px] items-center">
        {/* PREV */}
        <li className="flex h-[74px] w-[84px] shrink-0 items-center justify-center border-r border-[#BDBDBD] bg-[#F3F3F3] px-[25px]">
          <button className="h-[24px] w-[34px] text-center font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#BDBDBD]">
            First
          </button>
        </li>
        {/* PAGE 1 */}
        <li className="flex h-[74px] w-[49px] shrink-0 items-center justify-center border-r border-[#BDBDBD] bg-white">
          <button className="h-[24px] w-[6px] text-center font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23A6F0]">
            1
          </button>
        </li>
        {/* PAGE 2 */}
        <li className="flex h-[74px] w-[49px] shrink-0 items-center justify-center border border-[#E9E9E9] bg-[#23A6F0] px-[20px] py-[25px]">
          <button className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-white">
            2
          </button>
        </li>
        {/* PAGE 3 */}
        <li className="flex h-[74px] w-[49px] shrink-0 items-center justify-center border border-[#E9E9E9] bg-white px-[20px] py-[25px]">
          <button className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23A6F0]">
            3
          </button>
        </li>
        {/* NEXT */}
        <li className="flex h-[74px] w-[82px] shrink-0 items-center justify-center border border-[#BDBDBD] bg-[#F3F3F3] px-[25px]">
          <button className="h-[24px] w-[35px] text-center font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23A6F0]">
            Next
          </button>
        </li>
           </ul>
        </section>

       {/* CLIENTS */}
         <section className="mx-auto mt-[100px] flex w-[414px] flex-col items-center gap-[30px] bg-white md:mt-[60px] md:h-[175px] md:w-[1185px] md:flex-row md:justify-between">

            {/* Hooli */}
            <div className="flex h-[90px] w-[153px] items-center justify-center md:h-[34px] md:w-[103px]">
              <img src={holi} alt="Hooli" className="h-[90px] w-[153px] md:h-[33.81px] md:w-[102.99px]" />
            </div>

            {/* Lyft */}
            <div className="flex h-[165px] w-[139px] items-center justify-center md:h-[59px] md:w-[83px]">
              <img src={lyft} alt="Lyft" className="h-[165px] w-[139px] md:h-[59px] md:w-[83px]" />
            </div>

            {/* Bird */}
            <div className="flex h-[120px] w-[152px] items-center justify-center md:h-[75px] md:w-[102px]">
              <img src={bird} alt="Bird" className="h-[120px] w-[152px] md:h-[75px] md:w-[102px]" />
            </div>

            {/* Stripe */}
            <div className="flex h-[150px] w-[149px] items-center justify-center md:h-[42px] md:w-[103px]">
              <img src={stripe} alt="Stripe" className="h-[150px] w-[149px] md:h-[42px] md:w-[103px]" />
            </div>

            {/* AWS */}
            <div className="flex h-[120px] w-[151px] items-center justify-center md:h-[62px] md:w-[104px]">
              <img src={aws} alt="AWS" className="h-[120px] w-[151px] md:h-[62px] md:w-[104px]" />
            </div>

            {/* Reddit */}
            <div className="flex h-[230px] w-[151px] items-center justify-center md:h-[72px] md:w-[76px]">
              <img src={reddit} alt="Reddit" className="h-[230px] w-[151px] md:h-[72px] md:w-[76px]" />
            </div>

         </section>

        {/* FOOTER */}
        <Footer />
      
    </>
  );
}

export default ShopPage;