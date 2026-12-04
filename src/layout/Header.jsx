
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

// SEPET BUTONU VE DROPDOWN


function CartButton({ cart = [], isCartOpen, setIsCartOpen, mobile = false }) {
  const cartCount = cart.reduce(
    (total, item) => total + item.count,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) =>
      total + item.product.price * item.count,
    0
  );

  const formatPrice = (price) =>
    price.toLocaleString("tr-TR", {
      style: "currency",
      currency: "TRY",
    });

  return (
    <div className={mobile ? "static" : "relative"}>
      <button
        type="button"
        aria-label="Sepetim"
        aria-expanded={isCartOpen}
        onClick={() => setIsCartOpen(!isCartOpen)}
        className="relative text-[#23A6F0]"
      >
        <ShoppingCart size={mobile ? 24 : 18} />

        {cartCount > 0 && (
          <span className="absolute -right-3 -top-3 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#23A6F0] px-1 text-[10px] font-bold text-white">
            {cartCount}
          </span>
        )}
      </button>

      {isCartOpen && (
       <div
        className={`absolute top-[35px] z-[100] w-[calc(100vw-24px)] max-w-[470px] overflow-hidden rounded-md border border-[#E8E8E8] bg-white shadow-lg ${
          mobile
            ? "right-[-20px]"
            : "right-0"
        }`}
      >
          {/* BAŞLIK */}
          <div className="flex items-center justify-between border-b border-[#E8E8E8] px-5 py-4">
            <h3 className="text-[18px] font-bold text-[#252B42]">
              Sepetim ({cartCount} Ürün)
            </h3>

            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Sepeti kapat"
              className="text-[#737373]"
            >
              <X size={20} />
            </button>
          </div>

          {/* ÜRÜNLER */}
          {cart.length === 0 ? (
            <p className="px-6 py-8 text-center text-[14px] text-[#737373]">
              Sepetiniz henüz boş.
            </p>
          ) : (
            <div className="flex max-h-[350px] flex-col overflow-y-auto">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 border-b border-[#E8E8E8] px-5 py-4"
                >
                  <img
                    src={item.product.images?.[0]?.url}
                    alt={item.product.name}
                    className="h-[95px] w-[80px] shrink-0 rounded-md border border-[#E8E8E8] object-contain"
                  />

                  <div className="flex min-w-0 flex-col gap-2">
                    <span className="break-words text-[14px] font-bold text-[#252B42]">
                      {item.product.name}
                    </span>

                    <span className="text-[12px] text-[#737373]">
                      Beden: {item.product.size || "Tek Ebat"}
                    </span>

                    <span className="text-[12px] text-[#737373]">
                      Adet: {item.count}
                    </span>

                    <span className="text-[15px] font-bold text-[#E77C40]">
                      {formatPrice(item.product.price * item.count)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TOPLAM VE BUTONLAR */}
          {cart.length > 0 && (
            <div className="border-t border-[#E8E8E8] px-5 py-4">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[14px] font-bold text-[#252B42]">
                  Toplam
                </span>

                <span className="text-[16px] font-bold text-[#E77C40]">
                  {formatPrice(cartTotal)}
                </span>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <Link
                  to="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="flex h-[46px] flex-1 items-center justify-center rounded-md border border-[#E8E8E8] text-[13px] font-bold text-[#252B42] transition-colors hover:bg-[#F5F5F5]"
                >
                  Sepete Git
                </Link>

                <Link
                  to="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="flex h-[46px] flex-1 items-center justify-center rounded-md bg-[#E77C40] text-[13px] font-bold text-white transition-colors hover:bg-[#D66A30]"
                >
                  Siparişi Tamamla
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}


function Header() {
  const categories =
  useSelector((state) => state.category.categories) || [];

const cart =
  useSelector((state) => state.shoppingCart.cart) || [];

  const user = useSelector(
    (state) => state.client.user
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);

  const womenCategories = categories.filter(
    (category) => category.gender === "k"
  );

  const menCategories = categories.filter(
    (category) => category.gender === "e"
  );

  const gravatarUrl = user?.email
    ? `https://www.gravatar.com/avatar/${md5(
        user.email.trim().toLowerCase()
      )}?d=identicon&s=80`
    : "";

  const toggleCategory = (category) => {
    setOpenCategory(
      openCategory === category ? null : category
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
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
            <img src={assets3} alt="Facebook" className="h-[16px] w-[16px]" />
            <img src={assets4} alt="Instagram" className="h-[16px] w-[16px]" />
            <img src={assets5} alt="Twitter" className="h-[16px] w-[16px]" />
            <img src={assets6} alt="Youtube" className="h-[16px] w-[16px]" />
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className="mt-[20px] flex h-[104px] w-full shrink-0 items-center justify-between px-[35px] md:h-[58px] md:px-[60px]">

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

            <Link
              to="/"
              className="font-['Montserrat'] text-[14px] font-bold text-[#737373]"
            >
              Home
            </Link>

            {/* SHOP DROPDOWN */}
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
                <ChevronDown size={14} strokeWidth={2} />
              </button>

              {isShopOpen && (
                <div className="absolute left-0 top-[30px] z-50 flex w-max bg-white shadow-lg">

                  {/* PRODUCTS */}
                  <div className="flex w-[153px] shrink-0 flex-col gap-[20px] px-[25px] pb-[48px] pt-[48px]">
                    <button
                      type="button"
                      onClick={() => toggleCategory("products")}
                      className="flex h-[24px] w-[103px] items-center justify-between font-['Montserrat'] text-[16px] font-bold text-[#252B42]"
                    >
                      <span>Products</span>
                      <ChevronDown
                        size={14}
                        className={openCategory === "products" ? "rotate-180" : ""}
                      />
                    </button>

                    {openCategory === "products" && (
                      <div className="flex w-[100px] flex-col gap-[10px]">
                        <Link to="/products" className="text-[14px] font-bold text-[#737373]">
                          All Products
                        </Link>
                        <Link to="/new-arrivals" className="text-[14px] font-bold text-[#737373]">
                          New Arrivals
                        </Link>
                        <Link to="/best-sellers" className="text-[14px] font-bold text-[#737373]">
                          Best Sellers
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* WOMEN */}
                  <div className="flex w-[153px] shrink-0 flex-col gap-[20px] px-[25px] pb-[48px] pt-[48px]">
                    <button
                      type="button"
                      onClick={() => toggleCategory("women")}
                      className="flex h-[24px] w-[103px] items-center justify-between font-['Montserrat'] text-[16px] font-bold text-[#252B42]"
                    >
                      <span>Women</span>
                      <ChevronDown
                        size={14}
                        className={openCategory === "women" ? "rotate-180" : ""}
                      />
                    </button>

                    {openCategory === "women" && (
                      <div className="flex w-[100px] flex-col gap-[10px]">
                        {womenCategories.map((category) => {
                          const categoryName = category.code
                            .split(":")[1]
                            .replaceAll("ı", "i");

                          return (
                            <Link
                              key={category.id}
                              to={`/shop/kadin/${categoryName}/${category.id}`}
                              onClick={() => setIsShopOpen(false)}
                              className="text-[14px] font-bold text-[#737373]"
                            >
                              {category.title}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* MEN */}
                  <div className="flex w-[153px] shrink-0 flex-col gap-[20px] px-[25px] pb-[48px] pt-[48px]">
                    <button
                      type="button"
                      onClick={() => toggleCategory("men")}
                      className="flex h-[24px] w-[103px] items-center justify-between font-['Montserrat'] text-[16px] font-bold text-[#252B42]"
                    >
                      <span>Men</span>
                      <ChevronDown
                        size={14}
                        className={openCategory === "men" ? "rotate-180" : ""}
                      />
                    </button>

                    {openCategory === "men" && (
                      <div className="flex w-[100px] flex-col gap-[10px]">
                        {menCategories.map((category) => {
                          const categoryName = category.code
                            .split(":")[1]
                            .replaceAll("ı", "i");

                          return (
                            <Link
                              key={category.id}
                              to={`/shop/erkek/${categoryName}/${category.id}`}
                              onClick={() => setIsShopOpen(false)}
                              className="text-[14px] font-bold text-[#737373]"
                            >
                              {category.title}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* ACCESSORIES */}
                  <div className="flex w-[153px] shrink-0 flex-col gap-[20px] px-[25px] pb-[48px] pt-[48px]">
                    <button
                      type="button"
                      onClick={() => toggleCategory("accessories")}
                      className="flex h-[24px] w-[103px] items-center justify-between font-['Montserrat'] text-[16px] font-bold text-[#252B42]"
                    >
                      <span>Accessories</span>
                      <ChevronDown
                        size={14}
                        className={openCategory === "accessories" ? "rotate-180" : ""}
                      />
                    </button>

                    {openCategory === "accessories" && (
                      <div className="flex w-[100px] flex-col gap-[10px]">
                        <Link to="/accessories/bags" className="text-[14px] font-bold text-[#737373]">Bags</Link>
                        <Link to="/accessories/belts" className="text-[14px] font-bold text-[#737373]">Belts</Link>
                        <Link to="/accessories/hats" className="text-[14px] font-bold text-[#737373]">Hats</Link>
                        <Link to="/accessories/scarves" className="text-[14px] font-bold text-[#737373]">Scarves</Link>
                        <Link to="/accessories/jewelry" className="text-[14px] font-bold text-[#737373]">Jewelry</Link>
                        <Link to="/accessories/watches" className="text-[14px] font-bold text-[#737373]">Watches</Link>
                        <Link to="/accessories/sunglasses" className="text-[14px] font-bold text-[#737373]">Sunglasses</Link>
                      </div>
                    )}
                  </div>

                  {/* HELP */}
                  <div className="flex h-[368px] w-[153px] shrink-0 flex-col gap-[20px] px-[25px] pb-[48px] pt-[48px]">
                    <h5 className="h-[24px] w-[103px] font-['Montserrat'] text-[16px] font-bold text-[#252B42]">
                      Help
                    </h5>

                    <div className="flex h-[228px] w-[100px] flex-col gap-[10px]">
                      <Link to="/contact" className="text-[14px] font-bold text-[#737373]">Contact Us</Link>
                      <Link to="/shipping" className="text-[14px] font-bold text-[#737373]">Shipping</Link>
                      <Link to="/returns" className="text-[14px] font-bold text-[#737373]">Returns</Link>
                      <Link to="/faq" className="text-[14px] font-bold text-[#737373]">FAQ</Link>
                      <Link to="/size-guide" className="text-[14px] font-bold text-[#737373]">Size Guide</Link>
                      <Link to="/privacy-policy" className="text-[14px] font-bold text-[#737373]">Privacy Policy</Link>
                      <Link to="/terms" className="text-[14px] font-bold text-[#737373]">Terms</Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/about" className="font-['Montserrat'] text-[14px] font-bold text-[#737373]">
              About
            </Link>

            <Link to="/blog" className="font-['Montserrat'] text-[14px] font-bold text-[#737373]">
              Blog
            </Link>

            <Link to="/contact" className="font-['Montserrat'] text-[14px] font-bold text-[#737373]">
              Contact
            </Link>

            <Link to="/team" className="font-['Montserrat'] text-[14px] font-bold text-[#737373]">
              Team
            </Link>

            <Link to="/pages" className="font-['Montserrat'] text-[14px] font-bold text-[#737373]">
              Pages
            </Link>
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-[20px] md:flex">
            {user?.email ? (
              <div className="relative flex items-center gap-2">
          <img
            src={gravatarUrl}
            alt="User avatar"
            className="h-8 w-8 rounded-full"
          />

          <span className="font-['Montserrat'] text-[14px] font-bold text-[#23A6F0]">
            {user.name}
          </span>

          <div className="group relative">
            <button
              type="button"
              className="flex items-center text-[#737373]"
            >
              <ChevronDown size={16} />
            </button>

            <div className="absolute right-0 top-full z-50 hidden w-[160px] flex-col rounded-md border border-[#E8E8E8] bg-white py-2 shadow-lg group-hover:flex">
              <Link
                to="/previous-orders"
                className="px-4 py-3 text-sm font-semibold text-[#252B42] hover:bg-[#F5F5F5]"
              >
                Siparişlerim
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-3 text-left text-sm font-semibold text-[#737373] hover:bg-[#F5F5F5]"
              >
                Logout
              </button>
            </div>
          </div>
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

            <CartButton
              cart={cart}
              isCartOpen={isCartOpen}
              setIsCartOpen={setIsCartOpen}
            />

            <button
              type="button"
              aria-label="Wishlist"
              className="text-[#23A6F0]"
            >
              <Heart size={18} />
            </button>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="relative flex items-center gap-[24px] md:hidden">
            <button type="button" aria-label="Search">
              <Search size={24} />
            </button>

            <CartButton
              cart={cart}
              isCartOpen={isCartOpen}
              setIsCartOpen={setIsCartOpen}
              mobile
            />

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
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

              <Link
              to="/previous-orders"
              onClick={() => setIsMenuOpen(false)}
              className="text-sm font-bold text-[#23A6F0]"
            >
              Siparişlerim
            </Link>

              <button
                type="button"
                onClick={handleLogout}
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
