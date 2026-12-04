
import { useDispatch, useSelector } from "react-redux";
import { Link, useHistory } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, Store } from "lucide-react";
import { toast } from "react-toastify";




import {
  increaseCartItem,
  decreaseCartItem,
  removeFromCart,
  toggleCartItem,
} from "../redux/actions/shoppingCartActions";

function ShoppingCartPage() {
 const dispatch = useDispatch();
  const history = useHistory();

  const cart = useSelector((state) => state.shoppingCart.cart);

  const formatPrice = (price) =>
    new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: "TRY",
    }).format(Number(price) || 0);

  // Ürünleri mağaza ID'sine göre grupla
  const groupedCart = Object.values(
    cart.reduce((groups, item) => {
      const storeId = item.product.store_id;

      if (!groups[storeId]) {
        groups[storeId] = {
          storeId,
          items: [],
        };
      }

      groups[storeId].items.push(item);

      return groups;
    }, {})
  );

  // Seçili ürünlerin toplamı
  const selectedTotal = cart.reduce((total, item) => {
    return item.checked
      ? total + item.product.price * item.count
      : total;
  }, 0);

  // Sipariş özeti
  const shippingPrice = 0;
  const discount = 0;
  const grandTotal = selectedTotal + shippingPrice - discount;

  const cartCount = cart.reduce((total, item) => total + item.count, 0);

  // Sepet boşsa
  if (cart.length === 0) {
    return (
      <section className="flex min-h-[500px] flex-col items-center justify-center gap-[20px] px-[24px]">
        <ShoppingBag size={56} className="text-[#737373]" />

        <h2 className="text-[24px] font-bold text-[#252B42]">
          Your shopping cart is empty
        </h2>

        <p className="text-center text-[14px] text-[#737373]">
          You haven't added any products to your cart yet.
        </p>

        <Link
          to="/shop"
          className="bg-[#23A6F0] px-[30px] py-[15px] text-[14px] font-bold text-white"
        >
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="w-full px-[20px] py-[40px] md:px-[60px] md:py-[80px]">
      <div className="mx-auto flex w-full max-w-[1185px] flex-col gap-[28px]">
        {/* Page Header */}
        <div className="flex flex-col gap-[10px]">
          <h1 className="text-[24px] font-bold text-[#252B42] md:text-[32px]">
            Shopping Cart
          </h1>

          <p className="text-[14px] text-[#737373]">
            {cartCount} products in your cart
          </p>
        </div>

        {/* Store Groups + Order Summary */}
        <div className="flex flex-col gap-[24px] lg:flex-row lg:items-start">
          {/* Left: Store Groups */}
          <div className="flex min-w-0 flex-1 flex-col gap-[24px]">
            {groupedCart.map((group) => (
              <div
                key={group.storeId}
                className="flex flex-col border border-[#E8E8E8]"
              >
                {/* Store Header */}
                <div className="flex items-center gap-[12px] border-b border-[#E8E8E8] bg-[#FAFAFA] px-[16px] py-[16px] md:px-[24px]">
                  <Store size={20} className="text-[#23A6F0]" />

                  <h2 className="text-[15px] font-bold text-[#252B42]">
                    Mağaza #{group.storeId}
                  </h2>

                  <span className="text-[12px] text-[#737373]">
                    ({group.items.length} ürün)
                  </span>
                </div>

                {/* Mobile Products */}
                <div className="flex flex-col md:hidden">
                  {group.items.map((item) => {
                    const product = item.product;
                    const image = product.images?.[0]?.url;

                    return (
                      <div
                        key={product.id}
                        className="flex flex-col gap-[16px] border-b border-[#E8E8E8] p-[16px] last:border-b-0"
                      >
                        <div className="flex items-center gap-[12px]">
                          <input
                            type="checkbox"
                            checked={item.checked}
                            onChange={() =>
                              dispatch(toggleCartItem(product.id))
                            }
                            className="h-[18px] w-[18px] shrink-0 accent-[#23A6F0]"
                          />

                          <div className="flex h-[90px] w-[75px] shrink-0 items-center justify-center bg-[#F5F5F5]">
                            {image ? (
                              <img
                                src={image}
                                alt={product.name}
                                className="h-full w-full object-contain"
                              />
                            ) : (
                              <ShoppingBag className="text-[#BDBDBD]" />
                            )}
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col gap-[8px]">
                            <h3 className="text-[14px] font-bold text-[#252B42]">
                              {product.name}
                            </h3>

                            <span className="text-[12px] text-[#737373]">
                              {formatPrice(product.price)}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              dispatch(removeFromCart(product.id))
                            }
                            className="shrink-0 text-[#E74040]"
                            aria-label="Remove product"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-[12px]">
                            <button
                              type="button"
                              onClick={() =>
                                dispatch(decreaseCartItem(product.id))
                              }
                              disabled={item.count <= 1}
                              className="flex h-[32px] w-[32px] items-center justify-center rounded-full border border-[#E8E8E8] disabled:opacity-40"
                            >
                              <Minus size={14} />
                            </button>

                            <span className="min-w-[20px] text-center text-[14px] font-bold">
                              {item.count}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                dispatch(increaseCartItem(product.id))
                              }
                              className="flex h-[32px] w-[32px] items-center justify-center rounded-full border border-[#E8E8E8]"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <span className="text-[14px] font-bold text-[#23A6F0]">
                            {formatPrice(product.price * item.count)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Desktop Products */}
                <div className="hidden md:block">
                  <div className="grid grid-cols-[40px_minmax(200px,1fr)_120px_150px_130px_40px] items-center gap-[16px] bg-[#FAFAFA] px-[24px] py-[14px] text-[12px] font-bold text-[#737373]">
                    <div></div>
                    <div>PRODUCT</div>
                    <div>PRICE</div>
                    <div className="text-center">QUANTITY</div>
                    <div>TOTAL</div>
                    <div></div>
                  </div>

                  {group.items.map((item) => {
                    const product = item.product;
                    const image = product.images?.[0]?.url;

                    return (
                      <div
                        key={product.id}
                        className="grid grid-cols-[40px_minmax(200px,1fr)_120px_150px_130px_40px] items-center gap-[16px] border-t border-[#E8E8E8] px-[24px] py-[20px]"
                      >
                        <input
                          type="checkbox"
                          checked={item.checked}
                          onChange={() =>
                            dispatch(toggleCartItem(product.id))
                          }
                          className="h-[18px] w-[18px] accent-[#23A6F0]"
                        />

                        <div className="flex items-center gap-[16px]">
                          <div className="flex h-[85px] w-[70px] shrink-0 items-center justify-center bg-[#F5F5F5]">
                            {image ? (
                              <img
                                src={image}
                                alt={product.name}
                                className="h-full w-full object-contain"
                              />
                            ) : (
                              <ShoppingBag className="text-[#BDBDBD]" />
                            )}
                          </div>

                          <div className="flex flex-col gap-[8px]">
                            <h3 className="text-[14px] font-bold text-[#252B42]">
                              {product.name}
                            </h3>

                            <span className="text-[12px] text-[#737373]">
                              Product ID: {product.id}
                            </span>
                          </div>
                        </div>

                        <span className="text-[14px] text-[#252B42]">
                          {formatPrice(product.price)}
                        </span>

                        <div className="flex items-center justify-center gap-[12px]">
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(decreaseCartItem(product.id))
                            }
                            disabled={item.count <= 1}
                            className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#E8E8E8] disabled:opacity-40"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="min-w-[20px] text-center text-[14px] font-bold">
                            {item.count}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              dispatch(increaseCartItem(product.id))
                            }
                            className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#E8E8E8]"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <span className="text-[14px] font-bold text-[#23A6F0]">
                          {formatPrice(product.price * item.count)}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            dispatch(removeFromCart(product.id))
                          }
                          className="text-[#E74040]"
                          aria-label="Remove product"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Order Summary */}
          <aside className="flex w-full flex-col gap-[20px] border border-[#E8E8E8] p-[24px] lg:sticky lg:top-[30px] lg:w-[350px] lg:shrink-0">
            <h2 className="text-[20px] font-bold text-[#252B42]">
              Order Summary
            </h2>

            <div className="flex flex-col gap-[18px]">
              <div className="flex items-center justify-between gap-[12px]">
                <span className="text-[14px] text-[#737373]">
                  Products Total
                </span>

                <span className="text-[14px] font-semibold text-[#252B42]">
                  {formatPrice(selectedTotal)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-[12px]">
                <span className="text-[14px] text-[#737373]">
                  Shipping
                </span>

                <span className="text-[14px] font-semibold text-[#252B42]">
                  {formatPrice(shippingPrice)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-[12px]">
                <span className="text-[14px] text-[#737373]">
                  Discount
                </span>

                <span className="text-[14px] font-semibold text-[#E74040]">
                  -{formatPrice(discount)}
                </span>
              </div>
            </div>

            <div className="border-t border-[#E8E8E8] pt-[20px]">
              <div className="flex items-center justify-between gap-[12px]">
                <span className="text-[16px] font-bold text-[#252B42]">
                  Grand Total
                </span>

                <span className="text-[20px] font-bold text-[#23A6F0]">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>

            <button
        type="button"
        onClick={() => {
          const selectedItems = cart.filter((item) => item.checked);

          if (selectedItems.length === 0) {
            toast.error("Lütfen sipariş vermek için ürün seçin.");
            return;
          }

          history.push("/create-order");
        }}
        className="w-full bg-[#23A6F0] px-[20px] py-[15px] text-[14px] font-bold text-white transition-colors hover:bg-[#1B8BCB]"
      >
        Create Order
      </button>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default ShoppingCartPage;
