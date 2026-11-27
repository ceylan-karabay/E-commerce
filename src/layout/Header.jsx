import { useState } from "react";
import { useSelector } from "react-redux";
import md5 from "md5";
import { Link } from "react-router-dom";
import {
  Menu,
  Search,
  ShoppingCart,
  Heart,
  X,
  ChevronDown,
} from "lucide-react";

import assets from "../assets/telefon.svg";
import assets2 from "../assets/email.svg";
import assets3 from "../assets/facebook.svg";
import assets4 from "../assets/instagram.svg";
import assets5 from "../assets/twitter.svg";


import assets6 from "../assets/youtube.svg";

function Header() {

  const user = useSelector((state) => state.client.user);

const gravatarUrl = user?.email
  ? `https://www.gravatar.com/avatar/${md5(
      user.email.trim().toLowerCase()
    )}?d=identicon&s=80`
  : "";


  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);

  const toggleCategory = (category) => {
    setOpenCategory(
      openCategory === category ? null : category
    );
  };

  return (
    <header className="flex w-full flex-col bg-white">

      {/* TOP BAR */}
      <div className="hidden h-[58px] w-full items-center justify-between bg-[#252B42] px-[60px] font-['Montserrat'] md:flex">

        <div className="flex items-center gap-[30px]">

          <div className="flex items-center gap-[10px]">
            <img
              src={assets}
              alt="Phone Icon"
              className="h-[16px] w-[16px]"
            />

            <span className="text-[12px] font-bold text-white">
              (225) 555-0118
            </span>
          </div>

          <div className="flex items-center gap-[10px]">
            <img
              src={assets2}
              alt="Email Icon"
              className="h-[16px] w-[16px]"
            />

            <span className="text-[12px] font-bold text-white">
              michelle.rivera@example.com
            </span>
          </div>

        </div>

        <span className="text-[12px] font-bold text-white">
          Follow Us and get a chance to win 80% off
        </span>

        <div className="flex items-center gap-[10px]">

          <span className="text-[12px] font-bold text-white">
            Follow Us:
          </span>

          <div className="flex items-center gap-[10px]">
            <img
              src={assets3}
              alt="Facebook"
              className="h-[16px] w-[16px]"
            />

            <img
              src={assets4}
              alt="Instagram"
              className="h-[16px] w-[16px]"
            />

            <img
              src={assets5}
              alt="Twitter"
              className="h-[16px] w-[16px]"
            />

            <img
              src={assets6}
              alt="Youtube"
              className="h-[16px] w-[16px]"
            />
          </div>

        </div>
      </div>

      {/* MAIN HEADER */}
      <div className="flex h-[104px] w-full mt-[20px] shrink-0 items-center justify-between px-[35px] md:h-[58px] md:w-full md:px-[60px]">

        {/* LOGO */}
        <Link
          to="/"
          className="flex items-center text-[24px] font-bold leading-[32px] text-[#252B42] md:h-[58px] md:w-[187px]"
        >
          Bandage
        </Link>

        <div className="flex items-center gap-[20px] md:h-[58px] md:w-[1155px] md:justify-between">

          {/* DESKTOP NAV */}
          <nav className="hidden items-center gap-[15px] md:flex md:h-[25px] md:w-[361px]">

            {/* HOME */}
            <Link
              to="/"
              className="font-['Montserrat'] text-[14px] font-bold text-[#737373]"
            >
              Home
            </Link>

            {/* SHOP */}
            <div className="relative">

              <button
                type="button"
                onClick={() => {
                  setIsShopOpen(!isShopOpen);
                  setOpenCategory(null);
                }}
                className="flex items-center gap-[5px] font-['Montserrat'] text-[14px] font-bold text-[#737373]"
              >
                <span>Shop</span>

                <ChevronDown
                  size={14}
                  strokeWidth={2}
                />
              </button>

          {isShopOpen && (
  <div className="absolute left-0 top-[30px] z-50 flex w-max bg-white">

   <div className="flex w-[153px] shrink-0 flex-col gap-[20px] px-[25px] pb-[48px] pt-[48px]">

  <button
    type="button"
    onClick={() => toggleCategory("products")}
    className="flex h-[24px] w-[103px] shrink-0 items-center justify-between font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]"
  >
    <span>Products</span>

    <ChevronDown
      size={14}
      className={
        openCategory === "products"
          ? "rotate-180"
          : ""
      }
    />
  </button>

  {openCategory === "products" && (
    <div className="flex w-[100px] flex-col gap-[10px]">

      <Link
        to="/products"
        className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]"
      >
        All Products
      </Link>

      <Link
        to="/new-arrivals"
        className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]"
      >
        New Arrivals
      </Link>

      <Link
        to="/best-sellers"
        className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]"
      >
        Best Sellers
      </Link>

    </div>
  )}

</div>


    {/* COLUMN 2 - WOMEN */}
    <div className="flex w-[153px] shrink-0 flex-col gap-[20px] px-[25px] pb-[48px] pt-[48px]">

  <button
    type="button"
    onClick={() => toggleCategory("women")}
    className="flex h-[24px] w-[103px] shrink-0 items-center justify-between font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]"
  >
    <span>Women</span>

    <ChevronDown
      size={14}
      className={
        openCategory === "women"
          ? "rotate-180"
          : ""
      }
    />
  </button>

  {openCategory === "women" && (
    <div className="flex w-[100px] flex-col gap-[10px]">

      <Link to="/women/clothing" className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
        Clothing
      </Link>

      <Link to="/women/dresses" className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
        Dresses
      </Link>

      <Link to="/women/tops" className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
        Tops
      </Link>

      <Link to="/women/jeans" className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
        Jeans
      </Link>

      <Link to="/women/jackets" className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
        Jackets
      </Link>

      <Link to="/women/shoes" className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
        Shoes
      </Link>

      <Link to="/women/accessories" className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
        Accessories
      </Link>

    </div>
  )}

</div>


    {/* COLUMN 3 - MEN */}
   <div className="flex w-[153px] shrink-0 flex-col gap-[20px] px-[25px] pb-[48px] pt-[48px]">

  <button
    type="button"
    onClick={() => toggleCategory("men")}
    className="flex h-[24px] w-[103px] shrink-0 items-center justify-between font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]"
  >
    <span>Men</span>

    <ChevronDown
      size={14}
      className={
        openCategory === "men"
          ? "rotate-180"
          : ""
      }
    />
  </button>

  {openCategory === "men" && (
    <div className="flex w-[100px] flex-col gap-[10px]">

      <Link to="/men/clothing" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Clothing
      </Link>

      <Link to="/men/t-shirts" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        T-Shirts
      </Link>

      <Link to="/men/shirts" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Shirts
      </Link>

      <Link to="/men/jeans" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Jeans
      </Link>

      <Link to="/men/jackets" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Jackets
      </Link>

      <Link to="/men/shoes" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Shoes
      </Link>

      <Link to="/men/accessories" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Accessories
      </Link>

    </div>
  )}

</div>


    {/* COLUMN 4 - ACCESSORIES */}
    <div className="flex w-[153px] shrink-0 flex-col gap-[20px] px-[25px] pb-[48px] pt-[48px]">

  <button
    type="button"
    onClick={() => toggleCategory("accessories")}
    className="flex h-[24px] w-[103px] shrink-0 items-center justify-between font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]"
  >
    <span>Accessories</span>

    <ChevronDown
      size={14}
      className={
        openCategory === "accessories"
          ? "rotate-180"
          : ""
      }
    />
  </button>

  {openCategory === "accessories" && (
    <div className="flex w-[100px] flex-col gap-[10px]">

      <Link to="/accessories/bags" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Bags
      </Link>

      <Link to="/accessories/belts" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Belts
      </Link>

      <Link to="/accessories/hats" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Hats
      </Link>

      <Link to="/accessories/scarves" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Scarves
      </Link>

      <Link to="/accessories/jewelry" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Jewelry
      </Link>

      <Link to="/accessories/watches" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Watches
      </Link>

      <Link to="/accessories/sunglasses" className="h-[24px] w-[100px] font-['Montserrat'] text-[14px] font-bold leading-[24px] text-[#737373]">
        Sunglasses
      </Link>

    </div>
  )}

</div>


    {/* COLUMN 5 - HELP */}
    <div className="flex h-[368px] w-[153px] shrink-0 flex-col gap-[20px] px-[25px] pb-[48px] pt-[48px]">

      <h5 className="h-[24px] w-[103px] shrink-0 font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]">
        Help
      </h5>

      <div className="flex h-[228px] w-[100px] flex-col gap-[10px]">

        <Link
          to="/contact"
          className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]"
        >
          Contact Us
        </Link>

        <Link
          to="/shipping"
          className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]"
        >
          Shipping
        </Link>

        <Link
          to="/returns"
          className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]"
        >
          Returns
        </Link>

        <Link
          to="/faq"
          className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]"
        >
          FAQ
        </Link>

        <Link
          to="/size-guide"
          className="h-[24px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]"
        >
          Size Guide
        </Link>

        <Link
          to="/privacy-policy"
          className="h-[35px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]"
        >
          Privacy Policy
        </Link>

        <Link
          to="/terms"
          className="h-[30px] w-[100px] shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]"
        >
          Terms
        </Link>

      </div>
    </div>

  </div>
)}
            </div>

            {/* ABOUT */}
           <Link
         to="/about"
        className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-center text-[#737373]"
         >
        About
      </Link>

            {/* BLOG */}
          <Link
       to="/blog"
        className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-center text-[#737373]"
        >
       Blog
     </Link>

            {/* CONTACT */}
            <Link
              to="/contact"
              className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-center text-[#737373]"
            >
              Contact
            </Link>
              {/* TEAM */}
            <Link 
            to="/team"
            className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-center text-[#737373]"
            >
              Team
            </Link>

            {/* PAGES */}
            <Link
              to="/pages"
              className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-center text-[#737373]"
            >
              Pages
            </Link>

          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-[20px] md:flex">

            {user?.email ? (
            <div className="flex items-center gap-2">
              <img
                src={gravatarUrl}
                alt="User avatar"
                className="h-8 w-8 rounded-full"
              />

              <span className="font-['Montserrat'] text-[14px] font-bold text-[#23A6F0]">
                {user.name}
              </span>

              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem("token");
                  localStorage.removeItem("user");
                  window.location.href = "/";
                }}
                className="text-[12px] font-bold text-[#737373]"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="font-['Montserrat'] text-[14px] font-bold text-[#23A6F0]"
            >
              Login / Register
            </Link>
          )}
            <button
              type="button"
              aria-label="Search"
              className="text-[#23A6F0]"
            >
              <Search size={18} />
            </button>

            <button
              type="button"
              aria-label="Shopping cart"
              className="text-[#23A6F0]"
            >
              <ShoppingCart size={18} />
            </button>

            <button
              type="button"
              aria-label="Wishlist"
              className="text-[#23A6F0]"
            >
              <Heart size={18} />
            </button>

          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-[24px] md:hidden">

            <button
              type="button"
              aria-label="Search"
            >
              <Search size={24} />
            </button>

            <button
              type="button"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={24} />
            </button>

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>

          </div>

        </div>
      </div>

      
{/* MOBILE MENU */}
{isMenuOpen && (
  <nav className="flex flex-col items-center gap-[30px] pb-[60px] pt-[20px] md:hidden">

    {user?.email ? (
      <div className="flex items-center gap-3">
        <img
          src={gravatarUrl}
          alt="User avatar"
          className="h-10 w-10 rounded-full"
        />

        <span className="font-bold text-[#23A6F0]">
          {user.name}
        </span>

        <button
          type="button"
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/";
          }}
          className="text-sm font-bold text-[#737373]"
        >
          Logout
        </button>
      </div>
    ) : (
      <Link
        to="/login"
        className="text-[20px] font-bold text-[#23A6F0]"
      >
        Login / Register
      </Link>
    )}

    <Link to="/" className="text-[30px] leading-[45px] text-[#737373]">
      Home
    </Link>

    <Link to="/products" className="text-[30px] leading-[45px] text-[#737373]">
      Product
    </Link>

    <Link to="/pricing" className="text-[30px] leading-[45px] text-[#737373]">
      Pricing
    </Link>

    <Link to="/contact" className="text-[30px] leading-[45px] text-[#737373]">
      Contact
    </Link>

    <Link to="/team" className="text-[30px] leading-[45px] text-[#737373]">
      Team
    </Link>

    <Link to="/about" className="text-[30px] leading-[45px] text-[#737373]">
      About
    </Link>

  </nav>
)}


    </header>
  );
}

export default Header;