import holi from "../assets/holi.svg";
import lyft from "../assets/lyft.svg";
import bird from "../assets/bird.svg";
import stripe from "../assets/stripe.svg";
import aws from "../assets/aws.svg";
import reddit from "../assets/reddit.svg";
import ShopCard from "../components/ShopCard";
import ProductCard from "../components/ProductCard";
import Footer from "../layout/Footer";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import assets from "../assets/hero.png";
import assets2 from "../assets/hero2.jpg";
import assets3 from "../assets/product-cover-5.png";
import assets4 from "../assets/product-cover-2.png";
import assets5 from "../assets/product-cover-3.png";
import assets6 from "../assets/product-cover-4.png";
import assets7 from "../assets/product-cover-1.png";
import assets8 from "../assets/product-cover-6.png";
import assets9 from "../assets/product-cover-7.png";
import assets10 from "../assets/product-cover-8.png";

import Slider from "../components/Slider/Slider";

function HomePage() {

  const categories = useSelector((state) => state.category.categories);

  const topCategories = [...categories]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  return (
    <>
    <main className="w-full">

      {/* HERO / SLIDER */}
      <Slider 
      assets={assets}
        assets2={assets2}
      />

      {/* CLIENTS */}
<section className="mx-auto flex w-[414px] mt-[100px] flex-col items-center gap-[30px] bg-white md:h-[175px] md:w-[1185px] md:flex-row md:justify-between">  
  <div className="flex h-[90px] w-[153px] items-center justify-center md:h-[34px] md:w-[103px]">
    <img
      src={holi}
      alt="Hooli"
      className="h-[90px] w-[153px] md:h-[33.81px] md:w-[102.99px]"
    />
  </div>

  {/* Lyft */}
  <div className="flex h-[165px] w-[139px] items-center justify-center md:h-[59px] md:w-[83px]">
    <img
      src={lyft}
      alt="Lyft"
      className="h-[165px] w-[139px] md:h-[59px] md:w-[83px]"
    />
  </div>

  {/* Bird */}
  <div className="flex h-[120px] w-[152px] items-center justify-center md:h-[75px] md:w-[102px]">
    <img
      src={bird}
      alt="Bird"
      className="h-[120px] w-[152px] md:h-[75px] md:w-[102px]"
    />
  </div>

  {/* Stripe */}
  <div className="flex h-[150px] w-[149px] items-center justify-center md:h-[42px] md:w-[103px]">
    <img
      src={stripe}
      alt="Stripe"
      className="h-[150px] w-[149px] md:h-[42px] md:w-[103px]"
    />
  </div>

  {/* AWS */}
  <div className="flex h-[120px] w-[151px] items-center justify-center md:h-[62px] md:w-[104px]">
    <img
      src={aws}
      alt="AWS"
      className="h-[120px] w-[151px] md:h-[62px] md:w-[104px]"
    />
  </div>

  {/* Reddit */}
  <div className="flex h-[230px] w-[151px] items-center justify-center md:h-[72px] md:w-[76px]">
    <img
      src={reddit}
      alt="Reddit"
      className="h-[230px] w-[151px] md:h-[72px] md:w-[76px]"
    />
  </div>

</section>
<ShopCard />
{/* TOP 5 CATEGORIES */}

<section className="mx-auto flex w-full flex-col items-center gap-[30px] px-[20px] py-[60px] md:w-[1185px]">

  <div className="flex flex-col items-center gap-[10px]">
    <h2 className="font-['Montserrat'] text-[24px] font-bold text-[#252B42]">
      Top Categories
    </h2>

    <p className="font-['Montserrat'] text-[14px] text-[#737373]">
      Discover our most popular categories
    </p>
  </div>

  <div className="grid w-full grid-cols-2 gap-[20px] md:grid-cols-5">

    {topCategories.map((category) => {
      const gender = category.gender === "k" ? "kadin" : "erkek";

      const categoryName = category.code
        .split(":")[1]
        .replaceAll("ı", "i");

      return (
        <Link
          key={category.id}
          to={`/shop/${gender}/${categoryName}/${category.id}`}
          className="flex flex-col items-center gap-[12px]"
        >
          <img
            src={category.img}
            alt={category.title}
            className="h-[180px] w-full rounded-[5px] object-cover md:h-[220px]"
          />

          <h3 className="font-['Montserrat'] text-[16px] font-bold text-[#252B42]">
            {category.title}
          </h3>

          <span className="font-['Montserrat'] text-[13px] text-[#737373]">
            Rating: {category.rating}
          </span>
        </Link>
      );
    })}

  </div>

</section>
{/* PRODUCT SECTION - MOBILE */}

<section className="mx-auto flex w-[343px] flex-col items-center gap-[24px] bg-white pb-[80px] pt-[80px] md:hidden">

  {/* MAIN CONTENT */}
  <div className="flex h-[114px] w-[279px] flex-col items-center gap-[10px]">

    <div className="flex h-[114px] w-[261px] flex-col items-center gap-[10px]">

      <h3 className="text-center font-['Montserrat'] text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252B42]">
        Featured Products
      </h3>

      <p className="text-center font-['Montserrat'] text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
        The best products for your style
      </p>

    </div>

  </div>

  {/* PRODUCTS */}
  <div className="flex h-[2730px] w-[295px] flex-col gap-[30px]">

    <ProductCard
      image={assets3}
      title="Classic Jacket"
      category="Clothing"
      oldPrice="$64.99"
      price="$54.99"
    />

    <ProductCard
      image={assets4}
      title="Summer Dress"
      category="Women"
      oldPrice="$59.99"
      price="$49.99"
    />

    <ProductCard
      image={assets5}
      title="Casual Shirt"
      category="Men"
      oldPrice="$44.99"
      price="$39.99"
    />

    <ProductCard
      image={assets6}
      title="Leather Bag"
      category="Accessories"
      oldPrice="$79.99"
      price="$69.99"
    />

    <ProductCard
      image={assets7}
      title="Sport Shoes"
      category="Shoes"
      oldPrice="$89.99"
      price="$74.99"
    />

  </div>

  {/* LOAD MORE */}
  <button
    type="button"
    className="flex h-[52px] w-[261px] items-center justify-center gap-[10px] rounded-[5px] border border-[#23A6F0] px-[40px] py-[15px] font-['Montserrat'] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-[#23A6F0]"
  >
    LOAD MORE PRODUCTS
  </button>

</section>


{/* DESKTOP PRODUCTS */}
{/* PRODUCT SECTION - DESKTOP */}

<section className="mx-auto hidden h-[1241px] w-[1124px] flex-col items-center gap-[24px] bg-white pb-[80px] pt-[80px] md:flex">

  {/* MAIN CONTENT */}

  <div className="flex h-[102px] w-[692px] flex-col items-center gap-[10px]">

    <h2 className="font-['Montserrat'] text-center text-[20px] font-normal leading-[30px] tracking-[0.2px] text-[#737373]">
      Featured Products
    </h2>

    <h3 className="font-['Montserrat'] text-center text-[24px] font-bold leading-[32px] tracking-[0.1px] text-[#252B42]">
      BESTSELLER PRODUCTS
    </h3>

    <p className="font-['Montserrat'] text-center text-[14px] font-normal leading-[20px] tracking-[0.2px] text-[#737373]">
      The best products for your style
    </p>

  </div>


  {/* PRODUCTS */}

  <div className="flex h-[879px] mt-[20px] w-[1115px] flex-col gap-[30px]">

    {/* ROW 1 */}

    <div className="flex h-[400px] w-[1035px] gap-[30px]">

      <ProductCard
        image={assets3}
        title="Graphic Design"
        category="English Department"
        oldPrice="$16.48"
        price="$6.48"
      />

      <ProductCard
        image={assets4}
        title="Graphic Design"
        category="English Department"
        oldPrice="$16.48"
        price="$6.48"
      />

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

    </div>


    {/* ROW 2 */}

    <div className="flex h-[400px] w-[1035px] gap-[30px]">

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
        image={assets8}
        title="Graphic Design"
        category="English Department"
        oldPrice="$16.48"
        price="$6.48"
      />

      <ProductCard
        image={assets10}
        title="Graphic Design"
        category="English Department"
        oldPrice="$16.48"
        price="$6.48"
      />

      <ProductCard
        image={assets9}
        title="Graphic Design"
        category="English Department"
        oldPrice="$16.48"
        price="$6.48"
      />

    </div>

  </div>


  {/* LOAD MORE */}

  <button
    type="button"
    className="flex h-[52px] w-[300px] items-center justify-center gap-[10px] rounded-[5px] border border-[#23A6F0] px-[40px] py-[15px] font-['Montserrat'] text-[14px] font-bold leading-[22px] tracking-[0.2px] text-[#23A6F0]"
  >
    LOAD MORE PRODUCTS
  </button>

</section>

</main>
    <Footer />
    </>

  );
}

export default HomePage;