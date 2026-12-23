
import React from "react";
import {
  CheckCircle,
  Package,
  MapPin,
  Phone,
  CreditCard,
  ShoppingBag,
} from "lucide-react";
import "./OrderSuccess.css";

const money = (n) =>
  "₹" + Number(n || 0).toLocaleString("en-IN");

function OrderSuccess({ order, onContinue }) {
  if (!order) return null;

  const customer = order.customer || {};
  const items = order.items || [];

  const getQuantity = (item) =>
    Number(item.qty ?? item.quantity ?? 1);

  return (
    <section className="order-success">
      <div className="success-content">

        <div className="success-icon-wrapper">
          <CheckCircle size={65} className="success-icon" />
        </div>

        <p className="eyebrow">SRI VAKULAMATHA SILKS</p>

        <span className="success-label">ORDER CONFIRMED</span>

        <h1>
          Thank You for Your <em>Order!</em>
        </h1>

        <p className="success-message">
          Your order has been placed successfully.
          We appreciate your shopping with us.
        </p>

        <div className="success-details">

          <div className="success-order-id">
            <Package size={20} />
            <div>
              <small>YOUR ORDER ID</small>
              <h3>{order.id || "Order confirmed"}</h3>
            </div>
          </div>

          <div className="success-divider" />

          <h4>Delivery Details</h4>

          <div className="success-info-row">
            <span><MapPin size={16} /> Customer</span>
            <strong>{customer.name}</strong>
          </div>

          <div className="success-info-row">
            <span><Phone size={16} /> Mobile</span>
            <strong>{customer.phone}</strong>
          </div>

          {customer.address && (
            <div className="success-info-row address-row">
              <span><MapPin size={16} /> Address</span>
              <strong>
                {customer.address}, {customer.city} - {customer.pincode}
              </strong>
            </div>
          )}

          <div className="success-info-row">
            <span><CreditCard size={16} /> Payment</span>
            <strong>{order.payment || "Cash on Delivery"}</strong>
          </div>

          {items.length > 0 && (
            <>
              <div className="success-divider" />

              <h4>Order Items</h4>

              <div className="success-items">
                {items.map((item, index) => (
                  <div
                    className="success-item"
                    key={item.id || item.productId || index}
                  >
                    <span>
                      {item.name || item.product?.name || "Saree"}
                      <small> × {getQuantity(item)}</small>
                    </span>

                    <strong>
                      {money(
                        Number(item.price ?? item.product?.price ?? 0) *
                        getQuantity(item)
                      )}
                    </strong>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="success-total">
            <span>Order Total</span>
            <strong>{money(order.total)}</strong>
          </div>

        </div>

        <button
          className="success-continue-btn"
          onClick={onContinue}
        >
          <ShoppingBag size={17} />
          Continue Shopping
        </button>

        <p className="success-footer-note">
          Thank you for choosing Sri Vakulamatha Silks.
        </p>

      </div>
    </section>
  );
}

export default OrderSuccess;
