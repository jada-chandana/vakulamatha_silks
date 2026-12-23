
import React, { useState } from "react";
import { ArrowLeft, ShieldCheck, Truck } from "lucide-react";
import "./checkout.css";

const money = (n) =>
  "₹" + Number(n || 0).toLocaleString("en-IN");

function CheckoutPage({ cart = [], total = 0, onPlaceOrder, onBack }) {
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone" || name === "pincode") {
      if (!/^\d*$/.test(value)) return;
    }

    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getQuantity = (item) =>
    Number(item.qty ?? item.quantity ?? 1);

  const getImage = (item) =>
    item.image || item.img || item.product?.image || "";

  const handleImageError = (e) => {
    e.currentTarget.style.display = "none";
    e.currentTarget.parentElement.classList.add("checkout-image-error");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cart.length) return;

    onPlaceOrder({
      customer,
      items: cart,
      total,
      payment: "Cash on Delivery",
    });
  };

  return (
    <section className="checkout-page">
      <div className="checkout-container">

        <button type="button" className="back-link" onClick={onBack}>
          <ArrowLeft size={16} />
          Back to shopping bag
        </button>

        <h1>
          Complete Your <em>Order</em>
        </h1>

        <p className="checkout-subtitle">
          Your beautiful saree is just a few steps away.
        </p>

        <div className="checkout-layout">

          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Delivery Details</h2>

            <input
              name="name"
              placeholder="Full name"
              value={customer.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />

            <input
              name="phone"
              type="tel"
              placeholder="10-digit mobile number"
              pattern="[0-9]{10}"
              maxLength={10}
              value={customer.phone}
              onChange={handleChange}
              autoComplete="tel"
              required
            />

            <textarea
              name="address"
              placeholder="House number, street and full address"
              value={customer.address}
              onChange={handleChange}
              autoComplete="street-address"
              required
            />

            <div className="checkout-input-row">
              <input
                name="city"
                placeholder="City"
                value={customer.city}
                onChange={handleChange}
                autoComplete="address-level2"
                required
              />

              <input
                name="pincode"
                placeholder="6-digit PIN code"
                pattern="[0-9]{6}"
                maxLength={6}
                value={customer.pincode}
                onChange={handleChange}
                autoComplete="postal-code"
                required
              />
            </div>

            <h2>Payment Method</h2>

            <div className="cod-option">
              <input type="radio" checked readOnly />
              <div>
                <strong>Cash on Delivery</strong>
                <small>Pay when your order is delivered.</small>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-maroon full place-order-btn"
              disabled={!cart.length}
            >
              Place Order · {money(total)}
            </button>

            <p className="checkout-secure">
              <ShieldCheck size={16} />
              Safe and secure checkout
            </p>
          </form>

          <aside className="checkout-summary">
            <h2>Order Summary</h2>

            {cart.map((item) => {
              const quantity = getQuantity(item);
              const name = item.name || item.product?.name || "Saree";
              const price = Number(item.price ?? item.product?.price ?? 0);
              const image = getImage(item);

              return (
                <div className="checkout-item" key={item.id || item.productId}>

                  <div className="checkout-image-wrapper">
                    {image && (
                      <img
                        src={image}
                        alt={name}
                        onError={handleImageError}
                      />
                    )}

                    <div className="checkout-image-placeholder">
                      <span>SVS</span>
                    </div>
                  </div>

                  <div>
                    <strong>{name}</strong>
                    <small>Qty: {quantity}</small>
                  </div>

                  <b>{money(price * quantity)}</b>
                </div>
              );
            })}

            <div className="checkout-total">
              <span>Total</span>
              <strong>{money(total)}</strong>
            </div>

            <p>
              <Truck size={15} />
              Payment by Cash on Delivery
            </p>
          </aside>

        </div>
      </div>
    </section>
  );
}

export default CheckoutPage;
