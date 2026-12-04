
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useHistory } from "react-router-dom";
import { createOrder } from "../redux/actions/orderThunks";
import {
  Plus,
  Pencil,
  Trash2,
  Info,
  CreditCard,
} from "lucide-react";

import {
  fetchAddressList,
  createAddress,
  updateAddress,
  deleteAddress,
} from "../redux/actions/addressThunks";

import {
  fetchCreditCards,
  createCreditCard,
  updateCreditCard,
  deleteCreditCard,
} from "../redux/actions/cardThunks";
import {
  setAddress,
  setPayment,
  setCart,
} from "../redux/actions/shoppingCartActions";


const cities = [
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Amasya",
  "Ankara", "Antalya", "Artvin", "Aydın", "Balıkesir",
  "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur",
  "Bursa", "Çanakkale", "Çankırı", "Çorum", "Denizli",
  "Diyarbakır", "Edirne", "Elazığ", "Erzincan", "Erzurum",
  "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari",
  "Hatay", "Isparta", "Mersin", "İstanbul", "İzmir",
  "Kars", "Kastamonu", "Kayseri", "Kırklareli", "Kırşehir",
  "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa",
  "Kahramanmaraş", "Mardin", "Muğla", "Muş", "Nevşehir",
  "Niğde", "Ordu", "Rize", "Sakarya", "Samsun",
  "Siirt", "Sinop", "Sivas", "Tekirdağ", "Tokat",
  "Trabzon", "Tunceli", "Şanlıurfa", "Uşak", "Van",
  "Yozgat", "Zonguldak", "Aksaray", "Bayburt", "Karaman",
  "Kırıkkale", "Batman", "Şırnak", "Bartın", "Ardahan",
  "Iğdır", "Yalova", "Karabük", "Kilis", "Osmaniye",
  "Düzce",
];

const emptyForm = {
  title: "",
  name: "",
  surname: "",
  phone: "",
  city: "",
  district: "",
  neighborhood: "",
  address: "",
};

const emptyCardForm = {
  card_no: "",
  expire_month: "",
  expire_year: "",
  name_on_card: "",
};

function CreateOrderPage() {
  const dispatch = useDispatch();

  const history = useHistory();
const [cardCvv, setCardCvv] = useState("");
const [isOrdering, setIsOrdering] = useState(false);

  // REDUX STATE
  const addressList = useSelector(
    (state) => state.client.addressList
  );

  const creditCards = useSelector(
    (state) => state.client.creditCards
  );

  const cart = useSelector(
    (state) => state.shoppingCart.cart
  );

  // STEP STATE
  const [step, setStep] = useState(1);

  // ADDRESS STATE
  const [sameAddress, setSameAddress] = useState(true);
  const [shippingAddressId, setShippingAddressId] = useState(null);
  const [billingAddressId, setBillingAddressId] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [isSaving, setIsSaving] = useState(false);

  // CARD STATE
  const [selectedCardId, setSelectedCardId] = useState(null);
  const [showCardForm, setShowCardForm] = useState(false);
  const [editingCardId, setEditingCardId] = useState(null);
  const [isSavingCard, setIsSavingCard] = useState(false);
  const [cardFormData, setCardFormData] = useState(emptyCardForm);

  // FETCH ADDRESSES
  useEffect(() => {
    dispatch(fetchAddressList());
  }, [dispatch]);

  // SELECT FIRST ADDRESS BY DEFAULT
  useEffect(() => {
    if (addressList.length > 0) {
      setShippingAddressId(
        (current) => current ?? addressList[0].id
      );

      setBillingAddressId(
        (current) => current ?? addressList[0].id
      );
    }
  }, [addressList]);

  // FETCH CARDS WHEN PAYMENT STEP OPENS
  useEffect(() => {
    if (step === 2) {
      dispatch(fetchCreditCards());
    }
  }, [dispatch, step]);

  // SELECT FIRST CARD BY DEFAULT
  useEffect(() => {
    if (creditCards.length > 0 && selectedCardId === null) {
      setSelectedCardId(creditCards[0].id);
    }
  }, [creditCards, selectedCardId]);

  // ORDER SUMMARY
  const selectedProducts = cart.filter(
    (item) => item.checked
  );

  const productTotal = selectedProducts.reduce(
    (total, item) =>
      total + Number(item.product.price) * item.count,
    0
  );

  const shippingTotal = 0;
  const discount = 0;
  const grandTotal = productTotal + shippingTotal - discount;

  // ==================================
  // ADDRESS FUNCTIONS
  // ==================================

  const openAddForm = () => {
    setEditingAddressId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (address) => {
    setEditingAddressId(address.id);

    setFormData({
      title: address.title || "",
      name: address.name || "",
      surname: address.surname || "",
      phone: address.phone || "",
      city: address.city || "",
      district: address.district || "",
      neighborhood: address.neighborhood || "",
      address: address.address || "",
    });

    setShowForm(true);
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddressSubmit = async (event) => {
    event.preventDefault();
    setIsSaving(true);

    try {
      if (editingAddressId) {
        await dispatch(
          updateAddress({
            ...formData,
            id: editingAddressId,
          })
        );

        toast.success("Adres güncellendi.");
      } else {
        await dispatch(createAddress(formData));

        toast.success("Adres eklendi.");
      }

      setShowForm(false);
      setFormData(emptyForm);
      setEditingAddressId(null);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Adres işlemi başarısız."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteAddress = async (addressId) => {
    try {
      await dispatch(deleteAddress(addressId));

      if (shippingAddressId === addressId) {
        setShippingAddressId(null);
      }

      if (billingAddressId === addressId) {
        setBillingAddressId(null);
      }

      toast.success("Adres silindi.");
    } catch (error) {
      toast.error("Adres silinemedi.");
    }
  };

  const handleContinue = () => {
    if (!shippingAddressId) {
      toast.error("Lütfen teslimat adresi seçin.");
      return;
    }

    if (!sameAddress && !billingAddressId) {
      toast.error("Lütfen fatura adresi seçin.");
      return;
    }

    dispatch(
      setAddress({
        shippingAddressId,
        billingAddressId: sameAddress
          ? shippingAddressId
          : billingAddressId,
      })
    );

    setStep(2);
  };

  // ==================================
  // CARD FUNCTIONS
  // ==================================

  const openAddCardForm = () => {
    setEditingCardId(null);
    setCardFormData(emptyCardForm);
    setShowCardForm(true);
  };

  const openEditCardForm = (card) => {
    setEditingCardId(card.id);

    setCardFormData({
      card_no: card.card_no || "",
      expire_month: String(card.expire_month || ""),
      expire_year: String(card.expire_year || ""),
      name_on_card: card.name_on_card || "",
    });

    setShowCardForm(true);
  };

  const handleCardInputChange = (event) => {
    const { name, value } = event.target;

    setCardFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCardSubmit = async (event) => {
    event.preventDefault();
    setIsSavingCard(true);

    const cardNumber = cardFormData.card_no.replace(/\s/g, "");

    if (!/^\d{16}$/.test(cardNumber)) {
      toast.error("Kart numarası 16 haneli olmalıdır.");
      setIsSavingCard(false);
      return;
    }

    const cardData = {
      card_no: cardNumber,
      expire_month: Number(cardFormData.expire_month),
      expire_year: Number(cardFormData.expire_year),
      name_on_card: cardFormData.name_on_card.trim(),
    };

    try {
      if (editingCardId) {
        await dispatch(
          updateCreditCard({
            ...cardData,
            id: editingCardId,
          })
        );

        toast.success("Kart bilgileri güncellendi.");
      } else {
        await dispatch(createCreditCard(cardData));

        toast.success("Kart başarıyla eklendi.");
      }

      setShowCardForm(false);
      setEditingCardId(null);
      setCardFormData(emptyCardForm);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Kart işlemi başarısız."
      );
    } finally {
      setIsSavingCard(false);
    }
  };

  const handleDeleteCard = async (cardId) => {
    try {
      await dispatch(deleteCreditCard(cardId));

      if (selectedCardId === cardId) {
        setSelectedCardId(null);
        dispatch(setPayment({}));
      }

      toast.success("Kart silindi.");
    } catch (error) {
      toast.error("Kart silinemedi.");
    }
  };

  const handleSelectCard = (cardId) => {
    setSelectedCardId(cardId);

    const selectedCard = creditCards.find(
      (card) => card.id === cardId
    );

    if (selectedCard) {
      dispatch(setPayment(selectedCard));
    }
  };

  const handleBackToAddress = () => {
    setStep(1);
  };

  
const handlePaymentContinue = async () => {
  if (!shippingAddressId) {
    toast.error("Lütfen teslimat adresi seçin.");
    setStep(1);
    return;
  }

  if (!selectedCardId) {
    toast.error("Lütfen bir kredi kartı seçin.");
    return;
  }

  if (!/^\d{3,4}$/.test(cardCvv)) {
    toast.error("Lütfen geçerli bir CVV girin.");
    return;
  }

  if (selectedProducts.length === 0) {
    toast.error("Sepetinizde seçili ürün bulunmuyor.");
    return;
  }

  const selectedCard = creditCards.find(
    (card) => card.id === selectedCardId
  );

  if (!selectedCard) {
    toast.error("Seçilen kart bulunamadı.");
    return;
  }

  const orderDate = new Date(
    Date.now() - new Date().getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 19);

  const orderData = {
    address_id: Number(shippingAddressId),
    order_date: orderDate,
    card_no: Number(selectedCard.card_no),
    card_name: selectedCard.name_on_card,
    card_expire_month: Number(selectedCard.expire_month),
    card_expire_year: Number(selectedCard.expire_year),
    card_ccv: Number(cardCvv),
    price: Number(grandTotal.toFixed(2)),
    products: selectedProducts.map((item) => ({
      product_id: Number(item.product.id),
      count: Number(item.count),
      detail: item.product.name || "",
    })),
  };

  setIsOrdering(true);

  try {
    const response = await dispatch(createOrder(orderData));

    // Redux sepetini temizle
    dispatch(setCart([]));
    dispatch(setPayment({}));
    dispatch(setAddress({}));

    // LocalStorage sepetini temizle
    localStorage.removeItem("cart");

    // Geçici ödeme bilgilerini temizle
    setCardCvv("");
    setSelectedCardId(null);

    toast.success(
      `Tebrikler! Siparişiniz oluşturuldu. Sipariş numaranız: ${response.id}`,
      { autoClose: 5000 }
    );

    // Sipariş detay sayfasına yönlendirme
    history.push(`/order-detail/${response.id}`, {
      order: response,
      orderData,
    });
   
  } catch (error) {
    console.error("Order error:", error);

    toast.error(
      error.response?.data?.message ||
        "Sipariş oluşturulamadı. Lütfen tekrar deneyin."
    );
  } finally {
    setIsOrdering(false);
  }
};


  // ==================================
  // ADDRESS CARD COMPONENT
  // ==================================

  const renderAddressCard = (address, type) => {
    const selectedId =
      type === "shipping"
        ? shippingAddressId
        : billingAddressId;

    const setSelectedId =
      type === "shipping"
        ? setShippingAddressId
        : setBillingAddressId;

    return (
      <div
        key={address.id}
        className={`flex flex-col gap-3 rounded-[8px] border p-4 ${
          selectedId === address.id
            ? "border-[#23A6F0] bg-[#F4FAFE]"
            : "border-[#E8E8E8] bg-white"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name={`${type}-address`}
              checked={selectedId === address.id}
              onChange={() => setSelectedId(address.id)}
              className="accent-[#23A6F0]"
            />

            <span className="font-semibold text-[#252B42]">
              {address.title}
            </span>
          </label>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openEditForm(address)}
              className="text-sm text-[#23A6F0]"
            >
              <Pencil size={14} />
            </button>

            <button
              type="button"
              onClick={() => handleDeleteAddress(address.id)}
              className="text-sm text-red-500"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1 text-sm text-[#737373]">
          <p className="font-semibold text-[#252B42]">
            {address.name} {address.surname}
          </p>

          <p>{address.phone}</p>

          <p>
            {address.neighborhood}, {address.district} / {address.city}
          </p>

          <p>{address.address}</p>
        </div>
      </div>
    );
  };

  // ==================================
  // PAGE
  // ==================================

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-5 py-8 lg:flex-row lg:items-start">

      {/* LEFT CONTENT */}
      <div className="flex min-w-0 flex-1 flex-col gap-5">

        {/* STEPS */}
        <div className="grid grid-cols-2 overflow-hidden rounded-[6px] border border-[#E8E8E8]">

          {/* STEP 1 */}
          <div
            className={`flex min-h-[75px] items-center gap-3 border-b-2 p-4 ${
              step === 1
                ? "border-[#23A6F0] bg-white"
                : "border-transparent bg-[#FAFAFA]"
            }`}
          >
            <span className="text-2xl font-bold text-[#F3A712]">
              1
            </span>

            <div>
              <h2
                className={`font-bold ${
                  step === 1
                    ? "text-[#23A6F0]"
                    : "text-[#737373]"
                }`}
              >
                Adres Bilgileri
              </h2>

              <p className="text-xs text-[#737373]">
                Teslimat ve fatura adresi
              </p>
            </div>
          </div>

          {/* STEP 2 */}
          <div
            className={`flex min-h-[75px] items-center gap-3 border-b-2 p-4 ${
              step === 2
                ? "border-[#23A6F0] bg-white"
                : "border-transparent bg-[#FAFAFA]"
            }`}
          >
            <span className="text-2xl font-bold text-[#F3A712]">
              2
            </span>

            <div>
              <h2
                className={`font-bold ${
                  step === 2
                    ? "text-[#23A6F0]"
                    : "text-[#737373]"
                }`}
              >
                Ödeme Seçenekleri
              </h2>

              <p className="text-xs text-[#737373]">
                Banka veya kredi kartı
              </p>
            </div>
          </div>
        </div>

        {/* ================================== */}
        {/* ADDRESS STEP */}
        {/* ================================== */}

        {step === 1 && (
          <>
            {/* INFO */}
            <div className="flex gap-3 rounded-[6px] border border-[#E8E8E8] p-4 text-sm text-[#737373]">
              <Info
                size={18}
                className="shrink-0 text-[#F3A712]"
              />

              <p>
                Kurumsal faturalı alışveriş yapmak için fatura
                adresi olarak kayıtlı kurumsal adresinizi
                seçebilirsiniz.
              </p>
            </div>

            {/* ADDRESS SECTION */}
            <section className="flex flex-col gap-5 rounded-[6px] border border-[#E8E8E8] p-5">

              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-[#252B42]">
                  Teslimat Adresi
                </h2>

                <label className="flex cursor-pointer items-center gap-2 text-sm text-[#737373]">
                  <input
                    type="checkbox"
                    checked={sameAddress}
                    onChange={(event) =>
                      setSameAddress(event.target.checked)
                    }
                    className="h-4 w-4 accent-[#23A6F0]"
                  />

                  Faturamı Aynı Adrese Gönder
                </label>
              </div>

              {/* ADD ADDRESS */}
              <button
                type="button"
                onClick={openAddForm}
                className="flex min-h-[110px] w-full flex-col items-center justify-center gap-2 rounded-[6px] border border-dashed border-[#BDBDBD] text-[#737373] hover:border-[#23A6F0] hover:text-[#23A6F0] sm:w-[240px]"
              >
                <Plus size={25} />

                <span className="text-sm font-semibold">
                  Yeni Adres Ekle
                </span>
              </button>

              {/* ADDRESS FORM */}
              {showForm && (
                <form
                  onSubmit={handleAddressSubmit}
                  className="flex flex-col gap-4 rounded-[6px] border border-[#E8E8E8] bg-[#FAFAFA] p-4"
                >
                  <h3 className="font-bold text-[#252B42]">
                    {editingAddressId
                      ? "Adresi Düzenle"
                      : "Yeni Adres"}
                  </h3>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      ["title", "Adres Başlığı"],
                      ["name", "Ad"],
                      ["surname", "Soyad"],
                      ["phone", "Telefon"],
                    ].map(([name, label]) => (
                      <input
                        key={name}
                        name={name}
                        value={formData[name]}
                        onChange={handleInputChange}
                        placeholder={label}
                        required
                        className="h-[45px] rounded-[5px] border border-[#D6D6D6] bg-white px-3 outline-none focus:border-[#23A6F0]"
                      />
                    ))}

                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="h-[45px] rounded-[5px] border border-[#D6D6D6] bg-white px-3 outline-none focus:border-[#23A6F0]"
                    >
                      <option value="">Şehir Seçin</option>

                      {cities.map((city) => (
                        <option
                          key={city}
                          value={city.toLowerCase()}
                        >
                          {city}
                        </option>
                      ))}
                    </select>

                    <input
                      name="district"
                      value={formData.district}
                      onChange={handleInputChange}
                      placeholder="İlçe"
                      required
                      className="h-[45px] rounded-[5px] border border-[#D6D6D6] bg-white px-3 outline-none focus:border-[#23A6F0]"
                    />

                    <input
                      name="neighborhood"
                      value={formData.neighborhood}
                      onChange={handleInputChange}
                      placeholder="Mahalle"
                      required
                      className="h-[45px] rounded-[5px] border border-[#D6D6D6] bg-white px-3 outline-none focus:border-[#23A6F0]"
                    />
                  </div>

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Açık adres"
                    required
                    rows={3}
                    className="rounded-[5px] border border-[#D6D6D6] bg-white p-3 outline-none focus:border-[#23A6F0]"
                  />

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="rounded-[5px] bg-[#23A6F0] px-6 py-3 font-bold text-white disabled:opacity-60"
                    >
                      {isSaving
                        ? "Kaydediliyor..."
                        : "Adresi Kaydet"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="rounded-[5px] border border-[#D6D6D6] px-6 py-3 text-[#737373]"
                    >
                      Vazgeç
                    </button>
                  </div>
                </form>
              )}

              {/* SHIPPING ADDRESSES */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {addressList.map((address) =>
                  renderAddressCard(address, "shipping")
                )}
              </div>

              {/* BILLING ADDRESSES */}
              {!sameAddress && (
                <div className="flex flex-col gap-4 border-t border-[#E8E8E8] pt-5">
                  <h3 className="font-bold text-[#252B42]">
                    Fatura Adresi
                  </h3>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {addressList.map((address) =>
                      renderAddressCard(address, "billing")
                    )}
                  </div>
                </div>
              )}
            </section>
          </>
        )}

        {/* ================================== */}
        {/* PAYMENT STEP */}
        {/* ================================== */}

        {step === 2 && (
          <section className="flex flex-col gap-5 rounded-[6px] border border-[#E8E8E8] p-5">

            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-[#252B42]">
                Kart Bilgileri
              </h2>

              <CreditCard
                className="text-[#23A6F0]"
                size={24}
              />
            </div>

            <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-[#252B42]">
          Kart Güvenlik Kodu (CVV)
        </label>

        <input
          type="password"
          inputMode="numeric"
          maxLength={4}
          value={cardCvv}
          onChange={(event) =>
            setCardCvv(event.target.value.replace(/\D/g, ""))
          }
          placeholder="CVV"
          className="h-[45px] w-full rounded-[5px] border border-[#D6D6D6] px-3 outline-none focus:border-[#23A6F0] sm:w-[180px]"
        />
      </div>

            {/* ADD CARD */}
            <button
              type="button"
              onClick={openAddCardForm}
              className="flex min-h-[100px] w-full flex-col items-center justify-center gap-2 rounded-[6px] border border-dashed border-[#BDBDBD] text-[#737373] hover:border-[#23A6F0] hover:text-[#23A6F0] sm:w-[240px]"
            >
              <Plus size={25} />

              <span className="text-sm font-semibold">
                Yeni Kart Ekle
              </span>
            </button>

            {/* CARD FORM */}
            {showCardForm && (
              <form
                onSubmit={handleCardSubmit}
                className="flex flex-col gap-4 rounded-[6px] border border-[#E8E8E8] bg-[#FAFAFA] p-4"
              >
                <h3 className="font-bold text-[#252B42]">
                  {editingCardId
                    ? "Kartı Düzenle"
                    : "Yeni Kredi Kartı"}
                </h3>

                <input
                  name="name_on_card"
                  value={cardFormData.name_on_card}
                  onChange={handleCardInputChange}
                  placeholder="Kart Üzerindeki İsim"
                  required
                  className="h-[45px] rounded-[5px] border border-[#D6D6D6] bg-white px-3 outline-none focus:border-[#23A6F0]"
                />

                <input
                  name="card_no"
                  type="text"
                  inputMode="numeric"
                  maxLength={16}
                  minLength={16}
                  value={cardFormData.card_no}
                  onChange={handleCardInputChange}
                  placeholder="Kart Numarası"
                  required
                  className="h-[45px] rounded-[5px] border border-[#D6D6D6] bg-white px-3 outline-none focus:border-[#23A6F0]"
                />

                <div className="grid grid-cols-2 gap-3">
                  <input
                    name="expire_month"
                    type="number"
                    min="1"
                    max="12"
                    value={cardFormData.expire_month}
                    onChange={handleCardInputChange}
                    placeholder="Ay (AA)"
                    required
                    className="h-[45px] rounded-[5px] border border-[#D6D6D6] bg-white px-3 outline-none focus:border-[#23A6F0]"
                  />

                  <input
                    name="expire_year"
                    type="number"
                    min={new Date().getFullYear()}
                    value={cardFormData.expire_year}
                    onChange={handleCardInputChange}
                    placeholder="Yıl (YYYY)"
                    required
                    className="h-[45px] rounded-[5px] border border-[#D6D6D6] bg-white px-3 outline-none focus:border-[#23A6F0]"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={isSavingCard}
                    className="rounded-[5px] bg-[#23A6F0] px-6 py-3 font-bold text-white disabled:opacity-60"
                  >
                    {isSavingCard
                      ? "Kaydediliyor..."
                      : "Kartı Kaydet"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowCardForm(false)}
                    className="rounded-[5px] border border-[#D6D6D6] px-6 py-3 text-[#737373]"
                  >
                    Vazgeç
                  </button>
                </div>
              </form>
            )}

            {/* SAVED CARDS */}
            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-[#252B42]">
                Kayıtlı Kartlarım
              </h3>

              {creditCards.length === 0 ? (
                <p className="text-sm text-[#737373]">
                  Henüz kayıtlı kartınız bulunmuyor.
                </p>
              ) : (
                creditCards.map((card) => (
                  <div
                    key={card.id}
                    className={`flex flex-col gap-3 rounded-[8px] border p-4 ${
                      selectedCardId === card.id
                        ? "border-[#23A6F0] bg-[#F4FAFE]"
                        : "border-[#E8E8E8] bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <label className="flex cursor-pointer items-center gap-3">
                        <input
                          type="radio"
                          name="credit-card"
                          checked={selectedCardId === card.id}
                          onChange={() =>
                            handleSelectCard(card.id)
                          }
                          className="accent-[#23A6F0]"
                        />

                        <CreditCard
                          size={22}
                          className="text-[#23A6F0]"
                        />

                        <span className="font-semibold text-[#252B42]">
                          {card.name_on_card}
                        </span>
                      </label>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openEditCardForm(card)}
                          className="text-[#23A6F0]"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteCard(card.id)}
                          className="text-red-500"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-[#737373]">
                      •••• •••• •••• {card.card_no.slice(-4)}
                    </p>

                    <p className="text-sm text-[#737373]">
                      Son Kullanma:{" "}
                      {String(card.expire_month).padStart(2, "0")}/
                      {card.expire_year}
                    </p>
                  </div>
                ))
              )}
            </div>

            {/* PAYMENT ACTIONS */}
            <div className="flex flex-wrap gap-3 border-t border-[#E8E8E8] pt-5">
              <button
                type="button"
                onClick={handleBackToAddress}
                className="rounded-[5px] border border-[#D6D6D6] px-6 py-3 text-[#737373]"
              >
                Geri Dön
              </button>

              
          <button
            type="button"
            onClick={handlePaymentContinue}
            disabled={isOrdering}
            className="rounded-[5px] bg-[#23A6F0] px-6 py-3 font-bold text-white hover:bg-[#168BCC] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isOrdering
              ? "Sipariş Oluşturuluyor..."
              : "Ödemeyi Onayla"}
          </button>

            </div>
          </section>
        )}
      </div>

      {/* ================================== */}
      {/* RIGHT ORDER SUMMARY */}
      {/* ================================== */}

      <aside className="flex w-full flex-col gap-4 lg:sticky lg:top-5 lg:w-[280px] lg:shrink-0">
        <div className="flex flex-col gap-4 rounded-[6px] border border-[#E8E8E8] p-5">

          <h2 className="text-lg font-bold text-[#252B42]">
            Sipariş Özeti
          </h2>

          <div className="flex justify-between text-sm text-[#737373]">
            <span>Ürün Toplamı</span>
            <span>{productTotal.toFixed(2)} TL</span>
          </div>

          <div className="flex justify-between text-sm text-[#737373]">
            <span>Kargo Toplamı</span>
            <span>{shippingTotal.toFixed(2)} TL</span>
          </div>

          <div className="flex justify-between text-sm text-[#737373]">
            <span>İndirim</span>

            <span className="text-[#F3A712]">
              -{discount.toFixed(2)} TL
            </span>
          </div>

          <div className="border-t border-[#E8E8E8] pt-4">
            <div className="flex justify-between font-bold text-[#252B42]">
              <span>Toplam</span>

              <span className="text-[#F3A712]">
                {grandTotal.toFixed(2)} TL
              </span>
            </div>
          </div>

          {/* ADDRESS STEP BUTTON */}
          {step === 1 && (
            <button
              type="button"
              onClick={handleContinue}
              className="h-[48px] rounded-[5px] bg-[#23A6F0] font-bold text-white hover:bg-[#168BCC]"
            >
              Kaydet ve Devam Et
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}

export default CreateOrderPage;
