
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  Eye,
  Star,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import Footer from "../layout/Footer";
import holi from "../assets/holi.svg";
import lyft from "../assets/lyft.svg";
import bird from "../assets/bird.svg";
import stripe from "../assets/stripe.svg";
import aws from "../assets/aws.svg";
import reddit from "../assets/reddit.svg";
import productImage from "../assets/product-cover-5.png";
import assets5 from "../assets/product-cover-4.png";
import assets6 from "../assets/product-cover-5.png";
import assets7 from "../assets/product-cover-6.png";
import assets8 from "../assets/product-cover-3.png";


function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("#23A6F0");

  const images = [productImage, productImage];

  return (
    <>
      <main className="w-full bg-white">

        {/* BREADCRUMB */}
        <section className="flex h-[92px] w-full items-center bg-[#FAFAFA] px-[24px] md:mx-0">
          <div className="flex items-center gap-[15px]">
            <span className="font-['Montserrat'] text-[14px] font-bold text-[#252B42]">
              Home
            </span>
            <ChevronRight size={16} className="text-[#BDBDBD]" />
            <span className="font-['Montserrat'] text-[14px] font-bold text-[#737373]">
              Shop
            </span>
          </div>
        </section>

        
{/* PRODUCT DETAIL */}
<section className="w-full bg-[#FAFAFA] px-[33px] pb-[48px] md:px-0">
  <div className="mx-auto flex w-full flex-col items-center md:w-[650px] md:flex-row md:items-start md:justify-center md:gap-[36px]">

    {/* PRODUCT IMAGES */}
   <div className="flex w-[348px] shrink-0 flex-col gap-[16px] md:w-[316px]">
      {/* MAIN IMAGE */}
     <div className="relative h-[277px] w-[348px] overflow-hidden md:h-[282px] md:w-[316px]">
        <img
          src={images[selectedImage]}
          alt="Product"
          className="h-full w-full object-contain"
        />

        <button
          type="button"
          onClick={() =>
            setSelectedImage(
              (selectedImage + images.length - 1) % images.length
            )
          }
          className="absolute left-[12px] top-1/2 -translate-y-1/2 text-white"
        >
          <ChevronLeft size={28} />
        </button>

        <button
          type="button"
          onClick={() =>
            setSelectedImage((selectedImage + 1) % images.length)
          }
          className="absolute right-[12px] top-1/2 -translate-y-1/2 text-white"
        >
          <ChevronRight size={28} />
        </button>
      </div>

      {/* THUMBNAILS */}
      <div className="flex gap-[10px]">
        {images.map((image, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setSelectedImage(index)}
            className={`h-[75px] w-[75px] overflow-hidden md:h-[46px] md:w-[62px] ${
          selectedImage === index ? "border-2 border-[#23A6F0]" : ""
        }`}
          >
            <img
              src={image}
              alt={`Product ${index + 1}`}
              className="h-full w-full object-contain"
            />
          </button>
        ))}
      </div>
    </div>

    {/* PRODUCT INFORMATION */}
    <div className="mt-[24px] flex w-[348px] shrink-0 flex-col md:mt-[7px] md:w-[279px]">

      {/* TITLE */}
      <h1 className="ml-[24px] mt-[11px] h-[30px] font-['Montserrat'] text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#252B42] md:ml-0 md:mt-0">
        Floating Phone
      </h1>

      {/* RATING */}
      <div className="ml-[24px] mt-[12px] flex h-[24px] w-[221px] items-center gap-[10px] md:ml-0">
        <div className="flex h-[22px] items-center gap-[5px]">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              size={18}
              fill="#F3CD03"
              stroke="#F3CD03"
            />
          ))}
        </div>

        <span className="whitespace-nowrap font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
          10 Reviews
        </span>
      </div>

      {/* PRICE */}
      <h2 className="ml-[24px] mt-[20px] h-[32px] w-[108px] font-['Montserrat'] text-center text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252B42] md:ml-0">
        $1,139.33
      </h2>

      {/* AVAILABILITY */}
      <div className="ml-[24px] mt-[5px] flex h-[24px] w-[159px] items-center gap-[5px] md:ml-0">
        <span className="whitespace-nowrap font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
          Availability :
        </span>

        <span className="whitespace-nowrap font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#23A6F0]">
          In Stock
        </span>
      </div>

      {/* DESCRIPTION */}
      <div className="mt-[24px] flex w-[348px] shrink-0 flex-col md:mt-[7px] md:w-[279px]">
      <p className="ml-[24px] mt-[32px] h-[100px] w-[271px] font-['Montserrat'] text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#858585] md:ml-0 md:w-[279px]">
        Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.
      </p>
      </div>

      {/* DIVIDER */}
      <div className="ml-[29px] mt-[16px] h-[1px] w-[283px] bg-[#BDBDBD] md:ml-0 md:w-[279px]" />

      {/* PRODUCT COLORS */}
      <div className="ml-[-9px] mt-[20px] flex h-[30px] w-[150px] shrink-0 items-center gap-[10px] md:ml-0 md:mt-[18px]">

        {[
          "#23A6F0",
          "#2DC071",
          "#E77C40",
          "#252B42",
        ].map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => setSelectedColor(color)}
            aria-label={`Select ${color} color`}
            className={`h-[30px] w-[30px] shrink-0 rounded-full ${
              selectedColor === color
                ? "ring-2 ring-offset-2 ring-[#252B42]"
                : ""
            }`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>

      {/* PRODUCT ACTIONS */}
      <div className="ml-[-9px] mt-[30px] flex h-[44px] w-[298px] shrink-0 items-center gap-[10px] md:ml-0 md:mt-[40px]">

        <button
          type="button"
          className="flex h-[44px] w-[148px] shrink-0 items-center justify-center rounded-[5px] bg-[#23A6F0] px-[20px] py-[10px]"
        >
          <span className="whitespace-nowrap font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-white">
            Select Options
          </span>
        </button>

        <button
          type="button"
          aria-label="Add to favorites"
          className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border border-[#E8E8E8] bg-white"
        >
          <Heart size={20} strokeWidth={1} color="#252B42" />
        </button>

        <button
          type="button"
          aria-label="Add to cart"
          className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border border-[#E8E8E8] bg-white"
        >
          <ShoppingCart size={19} strokeWidth={1.5} color="#252B42" />
        </button>

        <button
          type="button"
          aria-label="View product"
          className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border border-[#E8E8E8] bg-white"
        >
          <Eye size={18} strokeWidth={1.5} color="#252B42" />
        </button>
      </div>
    </div>
  </div>
</section>


        {/* DESCRIPTION - NEXT STEP */}
      </main>
      {/* PRODUCT LIST */}
       <section className="mt-[50px] flex w-full flex-col items-center bg-[#FAFAFA] md:hidden">

  <h3 className="h-[32px] w-[324px] text-center font-['Montserrat'] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252B42]">
    BESTSELLER PRODUCTS
  </h3>

  <div className="ml-[10px] mt-[30px] h-[1px] w-[331px] bg-[#ECECEC]" />

  <div className="mt-[30px] flex flex-col items-center gap-[30px]">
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
  </div>

</section>
 {/* DESKTOP PRODUCT LIST */}
<section className="hidden w-full flex-col items-center bg-[#FAFAFA] md:flex">

  <h3 className="h-[32px] w-[324px] text-center font-['Montserrat'] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252B42]">
    BESTSELLER PRODUCTS
  </h3>

  <div className="mt-[16px] h-[1px] w-[1185px] bg-[#ECECEC]" />

  <div className="grid w-[1185px] grid-cols-4 gap-x-[30px] gap-y-[30px] py-[30px]">

    {Array.from({ length: 4 }, (_, index) => {
      const productImages = [assets5, assets6, assets7, assets8];

      return (
        <ProductCard
          key={index}
          image={productImages[index]}
          title="Graphic Design"
          category="English Department"
          oldPrice="$16.48"
          price="$6.48"
        />
      );
    })}

  </div>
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

      <Footer />
    </>
  );
}

export default ProductDetailPage;