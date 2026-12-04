import { useLocation, useParams, Link } from "react-router-dom";

function OrderDetailPage() {
  const { id } = useParams();
  const location = useLocation();

  const order = location.state?.order;
  const orderData = location.state?.orderData;

  if (!order) {
    return (
      <div className="flex flex-col items-center gap-4 p-10">
        <h2 className="text-xl font-bold">
          Sipariş bilgisi bulunamadı.
        </h2>
        <Link to="/" className="text-[#23A6F0]">
          Ana Sayfaya Dön
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[900px] flex-col gap-6 px-4 py-10">
      <h1 className="text-2xl font-bold text-[#252B42]">
        Sipariş Detayı
      </h1>

      <div className="flex flex-col gap-3 rounded-lg border border-[#E8E8E8] p-6">
        <p>
          <strong>Sipariş Numarası:</strong> {id}
        </p>

        <p>
          <strong>Sipariş Tarihi:</strong> {order.order_date}
        </p>

        <p>
          <strong>Adres ID:</strong> {order.address_id}
        </p>

        <p>
          <strong>Ödenen Tutar:</strong> {order.price} TL
        </p>
      </div>

      <div className="rounded-lg border border-[#E8E8E8] p-6">
        <h2 className="mb-4 font-bold text-[#252B42]">
          Sipariş Edilen Ürünler
        </h2>

        {orderData?.products?.map((product, index) => (
          <div
            key={index}
            className="flex justify-between border-b py-3"
          >
            <span>{product.detail}</span>
            <span>Adet: {product.count}</span>
          </div>
        ))}
      </div>

      <Link
        to="/"
        className="w-fit rounded-[5px] bg-[#23A6F0] px-6 py-3 font-bold text-white"
      >
        Alışverişe Devam Et
      </Link>
    </div>
  );
}

export default OrderDetailPage;