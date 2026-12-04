
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";
import { toast } from "react-toastify";

import { fetchOrders } from "../redux/actions/orderThunks";

function PreviousOrdersPage() {
  const dispatch = useDispatch();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    const getOrders = async () => {
      try {
        const data = await dispatch(fetchOrders());
        setOrders(data);
      } catch (error) {
        toast.error("Siparişleriniz yüklenemedi.");
      } finally {
        setLoading(false);
      }
    };

    getOrders();
  }, [dispatch]);

  const formatDate = (date) => {
    return new Date(date).toLocaleString("tr-TR");
  };

  if (loading) {
    return <div className="p-10 text-center">Siparişler yükleniyor...</div>;
  }

  return (
    <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-8 px-4 py-10">
      <div>
        <h1 className="text-2xl font-bold text-[#252B42]">
          Siparişlerim
        </h1>
        <p className="mt-2 text-sm text-[#737373]">
          Geçmiş siparişlerinizi buradan görüntüleyebilirsiniz.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-lg border p-8 text-center">
          <p className="text-[#737373]">
            Henüz bir siparişiniz bulunmuyor.
          </p>
          <Link to="/" className="mt-4 inline-block text-[#23A6F0]">
            Alışverişe Başla
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="overflow-hidden rounded-lg border border-[#E8E8E8]"
            >
              <div className="grid grid-cols-2 gap-4 bg-[#F8F8F8] p-4 sm:grid-cols-4">
                <div>
                  <p className="text-xs text-[#737373]">Sipariş No</p>
                  <p className="mt-1 font-bold">#{order.id}</p>
                </div>

                <div>
                  <p className="text-xs text-[#737373]">Sipariş Tarihi</p>
                  <p className="mt-1 text-sm font-semibold">
                    {formatDate(order.order_date)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#737373]">Ürün Sayısı</p>
                  <p className="mt-1 font-semibold">
                    {order.products.reduce(
                      (total, product) => total + product.count,
                      0
                    )}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#737373]">Toplam Tutar</p>
                  <p className="mt-1 font-bold text-[#23A6F0]">
                    {Number(order.price).toFixed(2)} TL
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4">
                <p className="text-sm font-semibold text-[#252B42]">
                  Sipariş Detayları
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setExpandedOrder(
                      expandedOrder === order.id ? null : order.id
                    )
                  }
                  className="flex items-center gap-2 text-sm font-semibold text-[#23A6F0]"
                >
                  {expandedOrder === order.id ? "Gizle" : "Detayları Gör"}
                  {expandedOrder === order.id ? (
                    <ChevronUp size={18} />
                  ) : (
                    <ChevronDown size={18} />
                  )}
                </button>
              </div>

              {expandedOrder === order.id && (
                <div className="flex flex-col gap-4 border-t p-4">
                  <div className="flex flex-col gap-2 text-sm">
                    <p>
                      <strong>Adres ID:</strong> {order.address_id}
                    </p>
                    <p>
                      <strong>Kart Sahibi:</strong> {order.card_name}
                    </p>
                    <p>
                      <strong>Kart:</strong> **** **** ****{" "}
                      {String(order.card_no).slice(-4)}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <h3 className="font-bold text-[#252B42]">
                      Sipariş Edilen Ürünler
                    </h3>

                    {order.products.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center gap-4 border-b pb-3"
                      >
                        <img
                          src={product.images?.[0]?.url}
                          alt={product.name}
                          className="h-20 w-20 rounded-md object-contain"
                        />

                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                          <p className="font-semibold">{product.name}</p>
                          <p className="text-sm text-[#737373]">
                            {product.description}
                          </p>
                          <p className="text-sm">
                            Adet: {product.count}
                          </p>
                          <p className="font-bold text-[#23A6F0]">
                            {Number(product.price).toFixed(2)} TL
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PreviousOrdersPage;
