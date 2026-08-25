function ProductCard({ image, title, category, oldPrice, price }) {
  return (
    <div className="flex h-[522px] w-[295px] shrink-0 flex-col md:h-[400px] md:w-[183px]">

      {/* MEDIA */}
      <div className="h-[360px] w-[295px] shrink-0 overflow-hidden md:h-[238px] md:w-[183px]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* CONTENT */}
      <div className="flex h-[162px] w-[295px] flex-col items-center gap-[10px] px-[25px] pb-[35px] pt-[25px] md:w-[183px]">

        <h5 className="font-['Montserrat'] text-center text-[16px] font-bold leading-[24px] tracking-[0.1px] text-[#252B42]">
          {title}
        </h5>

        <span className="font-['Montserrat'] text-center font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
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

      </div>

    </div>
  );
}

export default ProductCard;