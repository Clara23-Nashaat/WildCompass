import { useState } from "react";
import "./Checkout.css";

function Checkout({ lang = "en", subtotal = 1500, onBack, onCompleteOrder }) {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [billingAddress, setBillingAddress] = useState("same");
  const [saveInfo, setSaveInfo] = useState(false);

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  const shippingCost = 90;
  const total = subtotal + shippingCost;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onCompleteOrder) {
      onCompleteOrder({
        paymentMethod,
        billingAddress,
        total,
        ...(paymentMethod === "kashier" && {
          cardDetails: { cardNumber, cardName, expiryDate, cvv }
        })
      });
    } else {
      alert(
        lang === "ar"
          ? "تم تأكيد طلبك بنجاح!"
          : "Order placed successfully!"
      );
    }
  };

  return (
    <section className="wc-checkout-page">
      <form className="wc-checkout-container" onSubmit={handleSubmit}>
        {/* العمود الشمال: بيانات التواصل والشحن */}
        <div className="wc-checkout-left">
          {/* Contact */}
          <div className="wc-checkout-block">
            <h2 className="wc-checkout-heading">
              {lang === "ar" ? "بيانات التواصل" : "Contact"}
            </h2>
            <input
              type="text"
              className="wc-checkout-input"
              placeholder={
                lang === "ar"
                  ? "البريد الإلكتروني أو رقم الموبايل"
                  : "Email or mobile phone number"
              }
              required
            />
          </div>

          {/* Delivery */}
          <div className="wc-checkout-block">
            <h2 className="wc-checkout-heading">
              {lang === "ar" ? "التوصيل" : "Delivery"}
            </h2>

            <div className="wc-floating-field">
              <label>{lang === "ar" ? "الدولة / المنطقة" : "Country/Region"}</label>
              <select defaultValue="Egypt" className="wc-checkout-select">
                <option value="Egypt">Egypt</option>
              </select>
            </div>

            <div className="wc-checkout-row-2">
              <input
                type="text"
                className="wc-checkout-input"
                placeholder={
                  lang === "ar"
                    ? "الاسم الأول (اختياري)"
                    : "First name (optional)"
                }
              />
              <input
                type="text"
                className="wc-checkout-input"
                placeholder={lang === "ar" ? "اسم العائلة" : "Last name"}
                required
              />
            </div>

            <input
              type="text"
              className="wc-checkout-input"
              placeholder={lang === "ar" ? "العنوان" : "Address"}
              required
            />

            <input
              type="text"
              className="wc-checkout-input"
              placeholder={
                lang === "ar"
                  ? "الشقة، الدور، إلخ (اختياري)"
                  : "Apartment, suite, etc. (optional)"
              }
            />

            <div className="wc-checkout-row-3">
              <input
                type="text"
                className="wc-checkout-input"
                placeholder={lang === "ar" ? "المدينة" : "City"}
                required
              />
              <div className="wc-floating-field">
                <label>{lang === "ar" ? "المحافظة" : "Governorate"}</label>
                <select defaultValue="Cairo" className="wc-checkout-select">
                  <option value="Cairo">Cairo</option>
                  <option value="Alexandria">Alexandria</option>
                  <option value="Giza">Giza</option>
                </select>
              </div>
              <input
                type="text"
                className="wc-checkout-input"
                placeholder={
                  lang === "ar"
                    ? "الرمز البريدي (اختياري)"
                    : "Postal code (optional)"
                }
              />
            </div>

            <input
              type="tel"
              className="wc-checkout-input"
              placeholder={lang === "ar" ? "رقم الهاتف" : "Phone"}
              required
            />

            <label className="wc-checkout-checkbox">
              <input
                type="checkbox"
                checked={saveInfo}
                onChange={(e) => setSaveInfo(e.target.checked)}
              />
              <span>
                {lang === "ar"
                  ? "حفظ هذه البيانات للمرة القادمة"
                  : "Save this information for next time"}
              </span>
            </label>
          </div>

          {/* Shipping method */}
          <div className="wc-checkout-block">
            <h2 className="wc-checkout-heading">
              {lang === "ar" ? "طريقة الشحن" : "Shipping method"}
            </h2>
            <div className="wc-shipping-box">
              <span>CAIRO, ALEXANDRIA</span>
              <strong>E£{shippingCost.toFixed(2)}</strong>
            </div>
          </div>
        </div>

        {/* العمود اليمين: الدفع والملخص */}
        <div className="wc-checkout-right">
          <div className="wc-payment-card">
            <h2 className="wc-checkout-heading">
              {lang === "ar" ? "الدفع" : "Payment"}
            </h2>
            <p className="wc-payment-sub">
              {lang === "ar"
                ? "جميع المعاملات آمنة ومشفرة."
                : "All transactions are secure and encrypted."}
            </p>

            <div className="wc-radio-group">
              <label
                className={`wc-radio-option ${
                  paymentMethod === "kashier" ? "active" : ""
                }`}
              >
                <div className="wc-radio-top">
                  <input
                    type="radio"
                    name="payment"
                    value="kashier"
                    checked={paymentMethod === "kashier"}
                    onChange={() => setPaymentMethod("kashier")}
                  />
                  <span>
                    Pay with Card, Wallet and Installment via Kashier
                  </span>
                </div>
                <div className="wc-card-badges">
                  <span className="wc-badge visa">VISA</span>
                  <span className="wc-badge mc">●●</span>
                  <span className="wc-badge more">+3</span>
                </div>

                {paymentMethod === "kashier" && (
                  <div
                    className="wc-card-fields"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="text"
                      className="wc-checkout-input"
                      placeholder={
                        lang === "ar" ? "رقم البطاقة" : "Card number"
                      }
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      maxLength={19}
                      required
                    />
                    <input
                      type="text"
                      className="wc-checkout-input"
                      placeholder={
                        lang === "ar" ? "الاسم على البطاقة" : "Name on card"
                      }
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      required
                    />
                    <div className="wc-checkout-row-2">
                      <input
                        type="text"
                        className="wc-checkout-input"
                        placeholder={
                          lang === "ar"
                            ? "تاريخ الانتهاء (MM/YY)"
                            : "Expiry (MM/YY)"
                        }
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                        maxLength={5}
                        required
                      />
                      <input
                        type="text"
                        className="wc-checkout-input"
                        placeholder="CVV"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        maxLength={4}
                        required
                      />
                    </div>
                  </div>
                )}
              </label>

              <label
                className={`wc-radio-option ${
                  paymentMethod === "cod" ? "active" : ""
                }`}
              >
                <div className="wc-radio-top">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />
                  <span>
                    {lang === "ar"
                      ? "الدفع عند الاستلام (COD)"
                      : "Cash on Delivery (COD)"}
                  </span>
                </div>
              </label>
            </div>

            <h3 className="wc-billing-heading">
              {lang === "ar" ? "عنوان الفاتورة" : "Billing address"}
            </h3>

            <div className="wc-radio-group">
              <label
                className={`wc-radio-option ${
                  billingAddress === "same" ? "active" : ""
                }`}
              >
                <div className="wc-radio-top">
                  <input
                    type="radio"
                    name="billing"
                    value="same"
                    checked={billingAddress === "same"}
                    onChange={() => setBillingAddress("same")}
                  />
                  <span>
                    {lang === "ar"
                      ? "نفس عنوان الشحن"
                      : "Same as shipping address"}
                  </span>
                </div>
              </label>

              <label
                className={`wc-radio-option ${
                  billingAddress === "different" ? "active" : ""
                }`}
              >
                <div className="wc-radio-top">
                  <input
                    type="radio"
                    name="billing"
                    value="different"
                    checked={billingAddress === "different"}
                    onChange={() => setBillingAddress("different")}
                  />
                  <span>
                    {lang === "ar"
                      ? "استخدام عنوان فاتورة مختلف"
                      : "Use a different billing address"}
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* ملخص السعر */}
          <div className="wc-checkout-summary">
            <div className="wc-summary-row">
              <span>{lang === "ar" ? "المجموع الفرعي" : "Subtotal"}</span>
              <strong>E£{subtotal.toFixed(2)}</strong>
            </div>
            <div className="wc-summary-row">
              <span>{lang === "ar" ? "الشحن" : "Shipping"}</span>
              <strong>E£{shippingCost.toFixed(2)}</strong>
            </div>
            <div className="wc-summary-row total">
              <span>{lang === "ar" ? "الإجمالي" : "Total"}</span>
              <strong>E£{total.toFixed(2)}</strong>
            </div>
          </div>

          <button type="submit" className="wc-pay-now-btn">
            {lang === "ar" ? "ادفع الآن" : "Pay now"}
          </button>

          {onBack && (
            <button
              type="button"
              className="wc-checkout-back-link"
              onClick={onBack}
            >
              {lang === "ar" ? "رجوع للسلة" : "Back to Cart"}
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default Checkout;