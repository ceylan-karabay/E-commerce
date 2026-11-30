
import { Link } from "react-router-dom";

function ProductCard({
  image,
  title,
  category,
  oldPrice,
  price,
    desktopFullWidth = false,
  to = "/shop",
}) {
  return (
    <Link
      to={to}
      className={`flex h-[522px] w-[295px] shrink-0 flex-col cursor-pointer transition-transform duration-200 hover:-translate-y-1 md:h-[400px] ${
      desktopFullWidth ? "md:w-full" : "md:w-[183px]"
    }`}
    >
      {/* MEDIA */}
      <div
        className={`h-[360px] w-[295px] shrink-0 overflow-hidden md:h-[238px] ${
          desktopFullWidth ? "md:w-full" : "md:w-[183px]"
        }`}
      >
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* CONTENT */}
      <div
        className={`flex h-[162px] w-[295px] flex-col items-center gap-[10px] px-[25px] pb-[35px] pt-[25px] ${
          desktopFullWidth ? "md:w-full" : "md:w-[183px]"
        }`}
      >
        <h5 className="text-center font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]">
          {title}
        </h5>

        <span className="text-center font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
          {category}
        </span>

        <div className="flex h-[34px] w-[108px] items-center justify-center gap-[5px] px-[3px] py-[5px]">
          <h5 className="font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#BDBDBD]">
            {oldPrice}
          </h5>

          <h5 className="font-['Montserrat'] text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#23856D]">
            {price}
          </h5>
        </div>

        {/* PRODUCT COLORS */}
        <div className="flex h-[16px] w-[82.23px] items-center gap-[6.08px]">
          <span className="h-[16px] w-[16px] rounded-full bg-[#23A6F0]" />
          <span className="h-[16px] w-[16px] rounded-full bg-[#23856D]" />
          <span className="h-[16px] w-[16px] rounded-full bg-[#E77C40]" />
          <span className="h-[16px] w-[16px] rounded-full bg-[#252B42]" />
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
