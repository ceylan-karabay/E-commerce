
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ChevronRight,
  ChevronDown,
  Grid2X2,
  List,
} from "lucide-react";

import Footer from "../layout/Footer";
import ProductCard from "../components/ProductCard";

import { fetchProducts } from "../redux/actions/productThunks";
import {
  setFilter,
  setSort,
} from "../redux/actions/productActions";

import assets from "../assets/hero2.jpg";
import assets1 from "../assets/card-cover-5.png";
import assets2 from "../assets/card-cover-7.png";
import assets3 from "../assets/card-cover-8.png";
import assets4 from "../assets/card-cover-9.png";

import holi from "../assets/holi.svg";
import lyft from "../assets/lyft.svg";
import bird from "../assets/bird.svg";
import stripe from "../assets/stripe.svg";
import aws from "../assets/aws.svg";
import reddit from "../assets/reddit.svg";

// SORT OPTIONS
const sortOptions = [
  { label: "Price: Low to High", value: "price:asc" },
  { label: "Price: High to Low", value: "price:desc" },
  { label: "Rating: Low to High", value: "rating:asc" },
  { label: "Rating: High to Low", value: "rating:desc" },
];

// CATEGORY CARD
function CategoryCard({
  image,
  title = "CLOTHS",
  items = "5 Items",
}) {
  return (
    <div className="flex h-[300px] w-[332px] shrink-0 md:h-[184px] md:w-[225px]">
      <div className="relative h-[300px] w-[332px] overflow-hidden bg-white md:h-[184px] md:w-[225px]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#21212140]" />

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
  const dispatch = useDispatch();
  const { categoryId } = useParams();

  // REDUX
  const productList = useSelector(
    (state) => state.product.productList
  );

  const total = useSelector(
    (state) => state.product.total
  );

  const limit = useSelector(
    (state) => state.product.limit
  );

  const fetchState = useSelector(
    (state) => state.product.fetchState
  );

  const filter = useSelector(
    (state) => state.product.filter
  );

  const sort = useSelector(
    (state) => state.product.sort
  );

  const categories = useSelector(
    (state) => state.category.categories
  );

  // LOCAL STATES
  const [filterInput, setFilterInput] = useState(filter || "");
  const [sortOption, setSortOption] = useState(sort || "");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // PAGINATION
  const totalPages = Math.ceil(total / limit);

  // CATEGORY NAME
  const getCategoryName = (product) => {
    return (
      categories.find(
        (category) => category.id === product.category_id
      )?.title || "Products"
    );
  };

  const getProductUrl = (product) => {
  const category = categories.find(
    (item) => item.id === product.category_id
  );

  if (!category) {
    return `/shop/product/${createSlug(product.name)}/${product.id}`;
  }

  const [gender, categorySlug] = category.code.split(":");

  return `/shop/${gender === "k" ? "kadin" : "erkek"}/${categorySlug}/${category.id}/${createSlug(product.name)}/${product.id}`;
};

  // FILTER BUTTON
  const handleFilter = () => {
    dispatch(setFilter(filterInput.trim()));
    dispatch(setSort(sortOption));
    setCurrentPage(1);
    setIsSortOpen(false);
  };

  // FETCH PRODUCTS
  useEffect(() => {
    const params = {
      limit,
      offset: (currentPage - 1) * limit,
    };

    if (categoryId) {
      params.category = categoryId;
    }

    if (filter) {
      params.filter = filter;
    }

    if (sort) {
      params.sort = sort;
    }

    dispatch(fetchProducts(params));
  }, [
    dispatch,
    categoryId,
    currentPage,
    limit,
    filter,
    sort,
  ]);

  // RESET PAGE WHEN CATEGORY CHANGES
  useEffect(() => {
    setCurrentPage(1);
  }, [categoryId]);

  // RESET INPUTS WHEN REDUX FILTERS CHANGE
  useEffect(() => {
    setFilterInput(filter || "");
  }, [filter]);

  useEffect(() => {
    setSortOption(sort || "");
  }, [sort]);

  // SORT LABEL
  const selectedSortLabel =
    sortOptions.find(
      (item) => item.value === sortOption
    )?.label || "Sort";

    const createSlug = (text) => {
  return text
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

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
      <section className="flex h-[1628px] w-full flex-col bg-[#FAFAFA] md:hidden">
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
      <section className="hidden w-full justify-center bg-white md:flex">
        <div className="flex w-[1185px] items-center justify-between gap-[15px] py-[40px]">
          <CategoryCard image={assets} />
          <CategoryCard image={assets1} />
          <CategoryCard image={assets2} />
          <CategoryCard image={assets3} />
          <CategoryCard image={assets4} />
        </div>
      </section>

      {/* MOBILE FILTER ROW */}
      <section className="flex w-full flex-col items-center gap-[16px] bg-white py-[24px] md:hidden">

        {/* SEARCH INPUT */}
        <input
          type="text"
          value={filterInput}
          onChange={(e) => setFilterInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleFilter();
          }}
          placeholder="Search products..."
          className="h-[40px] w-[252px] rounded-[5px] border border-[#DDDDDD] px-[12px] font-['Montserrat'] text-[13px] outline-none"
        />

        {/* SORT + FILTER */}
        <div className="flex h-[50px] w-[252px] items-center gap-[15px]">

          {/* SORT SELECT */}
          <div className="relative h-[50px] w-[141px] shrink-0">
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex h-[50px] w-[141px] items-center justify-between rounded-[5px] border border-[#DDDDDD] bg-[#F9F9F9] px-[12px]"
            >
              <span className="font-['Montserrat'] text-[12px] text-[#737373]">
                {selectedSortLabel}
              </span>

              <ChevronDown className="h-[14px] w-[8px] text-[#737373]" />
            </button>

            {isSortOpen && (
              <div className="absolute left-0 top-[55px] z-20 flex w-[180px] flex-col gap-[12px] rounded-[5px] border border-[#DDDDDD] bg-white p-[12px] shadow-md">
                {sortOptions.map((item) => (
                  <button
                    key={item.value}
                    onClick={() => {
                      setSortOption(item.value);
                      setIsSortOpen(false);
                    }}
                    className="text-left font-['Montserrat'] text-[12px] text-[#737373]"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* FILTER BUTTON */}
          <button
            onClick={handleFilter}
            className="flex h-[50px] w-[94px] shrink-0 items-center justify-center rounded-[5px] bg-[#23A6F0]"
          >
            <span className="font-['Montserrat'] text-[14px] font-bold text-white">
              Filter
            </span>
          </button>
        </div>
      </section>

      {/* DESKTOP FILTER ROW */}
      <section className="hidden w-full justify-center bg-white md:flex">
        <div className="flex min-h-[100px] w-full max-w-[1185px] items-center justify-between gap-[20px] px-[15px]">

          {/* SHOWING RESULTS */}
          <p className="shrink-0 font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
            Showing all {total} results
          </p>

          {/* RIGHT CONTROLS */}
          <div className="flex items-center gap-[15px]">

            {/* SEARCH INPUT */}
            <input
              type="text"
              value={filterInput}
              onChange={(e) => setFilterInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleFilter();
              }}
              placeholder="Search products..."
              className="h-[50px] w-[180px] rounded-[5px] border border-[#DDDDDD] px-[12px] font-['Montserrat'] text-[13px] outline-none"
            />

            {/* VIEWS */}
            <div className="flex h-[50px] items-center gap-[10px]">
              <label className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-[#737373]">
                Views:
              </label>

              <button
                type="button"
                className="flex h-[46px] w-[46px] items-center justify-center rounded-[5px] border border-[#ECECEC]"
              >
                <Grid2X2 className="h-[14px] w-[14px] text-[#252B42]" />
              </button>

              <button
                type="button"
                className="flex h-[46px] w-[46px] items-center justify-center rounded-[5px] border border-[#ECECEC]"
              >
                <List className="h-[16px] w-[16px] text-[#737373]" />
              </button>
            </div>

            {/* SORT SELECT */}
            <div className="relative h-[50px] w-[141px] shrink-0">
              <button
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="flex h-[50px] w-[141px] items-center justify-between rounded-[5px] border border-[#DDDDDD] bg-[#F9F9F9] px-[12px]"
              >
                <span className="font-['Montserrat'] text-[12px] text-[#737373]">
                  {selectedSortLabel}
                </span>

                <ChevronDown className="h-[14px] w-[8px] text-[#737373]" />
              </button>

              {isSortOpen && (
                <div className="absolute left-0 top-[55px] z-20 flex w-[180px] flex-col gap-[12px] rounded-[5px] border border-[#DDDDDD] bg-white p-[12px] shadow-md">
                  {sortOptions.map((item) => (
                    <button
                      key={item.value}
                      onClick={() => {
                        setSortOption(item.value);
                        setIsSortOpen(false);
                      }}
                      className="text-left font-['Montserrat'] text-[13px] text-[#737373]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* FILTER BUTTON */}
            <button
              onClick={handleFilter}
              className="flex h-[50px] w-[94px] shrink-0 items-center justify-center rounded-[5px] bg-[#23A6F0]"
            >
              <span className="font-['Montserrat'] text-[14px] font-bold leading-[24px] tracking-[0.2px] text-white">
                Filter
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* MOBILE PRODUCT LIST */}
      <section className="mt-[50px] flex w-full flex-col items-center gap-[30px] md:hidden">
        {fetchState === "FETCHING" ? (
          <div className="flex flex-col items-center justify-center gap-[15px] py-[40px]">
            <div className="h-[40px] w-[40px] animate-spin rounded-full border-[4px] border-[#E6E6E6] border-t-[#23A6F0]" />

            <p className="font-['Montserrat'] text-[14px] text-[#737373]">
              Loading products...
            </p>
          </div>
        ) : fetchState === "FAILED" ? (
          <p className="py-[40px] font-['Montserrat'] text-[14px] text-red-500">
            Products could not be loaded.
          </p>
        ) : productList.length === 0 ? (
          <p className="py-[40px] font-['Montserrat'] text-[14px] text-[#737373]">
            No products found.
          </p>
        ) : (
          productList.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              to={getProductUrl(product)}
              image={product.images?.[0]?.url}
              title={product.name}
              category={getCategoryName(product)}
              oldPrice=""
              price={`₺${Number(product.price).toFixed(2)}`}
            />
          ))
        )}
      </section>

      {/* DESKTOP PRODUCT LIST */}
      <section className="hidden w-full justify-center bg-white md:flex">
        <div className="grid w-full max-w-[1185px] grid-cols-4 gap-x-[30px] gap-y-[30px] px-[15px] py-[30px]">

          {fetchState === "FETCHING" ? (
            <div className="col-span-4 flex flex-col items-center justify-center gap-[15px] py-[40px]">
              <div className="h-[40px] w-[40px] animate-spin rounded-full border-[4px] border-[#E6E6E6] border-t-[#23A6F0]" />

              <p className="font-['Montserrat'] text-[14px] text-[#737373]">
                Loading products...
              </p>
            </div>
          ) : fetchState === "FAILED" ? (
            <p className="col-span-4 py-[40px] text-center font-['Montserrat'] text-[14px] text-red-500">
              Products could not be loaded.
            </p>
          ) : productList.length === 0 ? (
            <p className="col-span-4 py-[40px] text-center font-['Montserrat'] text-[14px] text-[#737373]">
              No products found.
            </p>
          ) : (
            productList.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                to={getProductUrl(product)}
                image={product.images?.[0]?.url}
                title={product.name}
                category={getCategoryName(product)}
                oldPrice=""
                price={`₺${Number(product.price).toFixed(2)}`}
              />
            ))
          )}
        </div>
      </section>

      {/* PAGINATION */}
      {totalPages > 0 && (
        <section className="mx-auto mt-[48px] flex h-[74px] w-fit items-center justify-center rounded-[6.73px] border-[1.35px] border-[#BDBDBD] bg-white shadow-[0px_2px_4px_0px_#0000001A]">
          <ul className="flex h-[74px] items-center">

            {/* PREVIOUS */}
            <li className="flex h-[74px] items-center justify-center border-r border-[#BDBDBD] bg-[#F3F3F3] px-[15px]">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
                className="font-['Montserrat'] text-[14px] font-bold text-[#23A6F0] disabled:text-[#BDBDBD]"
              >
                Previous
              </button>
            </li>

            {/* PAGE NUMBERS */}
            {Array.from(
              { length: Math.min(totalPages, 3) },
              (_, index) => {
                let page;

                if (currentPage <= 2) {
                  page = index + 1;
                } else if (currentPage >= totalPages - 1) {
                  page = totalPages - 2 + index;
                } else {
                  page = currentPage - 1 + index;
                }

                if (page < 1 || page > totalPages) {
                  return null;
                }

                return (
                  <li
                    key={page}
                    className={`flex h-[74px] items-center justify-center border-r border-[#BDBDBD] px-[20px] ${
                      currentPage === page
                        ? "bg-[#23A6F0]"
                        : "bg-white"
                    }`}
                  >
                    <button
                      onClick={() => setCurrentPage(page)}
                      className={`font-['Montserrat'] text-[14px] font-bold ${
                        currentPage === page
                          ? "text-white"
                          : "text-[#23A6F0]"
                      }`}
                    >
                      {page}
                    </button>
                  </li>
                );
              }
            )}

            {/* NEXT */}
            <li className="flex h-[74px] items-center justify-center bg-[#F3F3F3] px-[20px]">
              <button
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
                className="font-['Montserrat'] text-[14px] font-bold text-[#23A6F0] disabled:text-[#BDBDBD]"
              >
                Next
              </button>
            </li>
          </ul>
        </section>
      )}

      {/* CLIENTS */}
      <section className="mx-auto mt-[100px] flex w-full flex-col items-center gap-[30px] bg-white md:mt-[60px] md:h-[175px] md:w-[1185px] md:flex-row md:justify-between">

        {/* Hooli */}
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

      {/* FOOTER */}
      <Footer />
    </>
  );
}

export default ShopPage;
