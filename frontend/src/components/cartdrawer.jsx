
import React from "react";
import "./cartDrawer.css";

const CartDrawer = ({
  drawer,
  cart = [],
  wishlist = [],
  products = [],
  cartTotal = 0,
  onClose,
  onChangeQty,
  onRemoveCart,
  onRemoveWishlist,
  onCheckout,
  onAddToCart,
  onProductClick,
}) => {
  if (!drawer) return null;

  const isCart = drawer === "cart";

  const getProduct = (item) => {
    if (item.product) return item.product;

    return (
      products.find(
        (product) =>
          product.id === item.id ||
          product.id === item.productId
      ) || item
    );
  };

  const getQuantity = (item) =>
    item.qty || item.quantity || 1;

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  const handleProductClick = (product) => {
    if (onProductClick && product) {
      onProductClick(product);
    }
  };

  const handleKeyDown = (event, product) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleProductClick(product);
    }
  };

  const renderImage = (product) => (
    <div className="cart-item-image-wrap">
      {product.image || product.img ? (
        <img
          src={product.image || product.img}
          alt={product.name || "Saree"}
          className="cart-item-image"
          onError={(event) => {
            event.currentTarget.style.display = "none";
            event.currentTarget.parentElement.classList.add(
              "cart-image-error"
            );
          }}
        />
      ) : null}

      <div className="cart-image-placeholder">
        <span>SVS</span>
        <small>Sri Vakulamatha Silks</small>
      </div>
    </div>
  );

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside
        className="cart-drawer"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cart-drawer-header">
          <div>
            <span className="cart-eyebrow">
              SRI VAKULAMATHA SILKS
            </span>

            <h2>
              {isCart ? "Your Shopping Bag" : "Your Wishlist"}
            </h2>

            <p>
              {isCart
                ? `${cart.length} item(s) in your bag`
                : `${wishlist.length} saved item(s)`}
            </p>
          </div>

          <button
            type="button"
            className="cart-close-btn"
            onClick={onClose}
            aria-label="Close drawer"
          >
            ×
          </button>
        </div>

        <div className="cart-drawer-tabs">
          <button
            type="button"
            className={isCart ? "active" : ""}
            onClick={() => onAddToCart?.("open-cart")}
          >
            Shopping Bag
          </button>

          <button
            type="button"
            className={!isCart ? "active" : ""}
            onClick={() => onAddToCart?.("open-wishlist")}
          >
            Wishlist
          </button>
        </div>

        <div className="cart-drawer-items">
          {isCart ? (
            cart.length > 0 ? (
              cart.map((item) => {
                const product = getProduct(item);
                const quantity = getQuantity(item);

                return (
                  <div className="cart-item" key={item.id || product.id}>
                    <div
                      className="cart-item-clickable"
                      onClick={() => handleProductClick(product)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(event) =>
                        handleKeyDown(event, product)
                      }
                    >
                      {renderImage(product)}

                      <div className="cart-item-details">
                        <h3>{product.name}</h3>

                        {product.category && (
                          <p className="cart-item-category">
                            {product.category}
                          </p>
                        )}

                        <strong>{formatPrice(product.price)}</strong>
                      </div>
                    </div>

                    <div className="cart-item-actions">
                      <div className="cart-quantity">
                        <button
                          type="button"
                          onClick={() => onChangeQty?.(item.id, -1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>

                        <span>{quantity}</span>

                        <button
                          type="button"
                          onClick={() => onChangeQty?.(item.id, 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-remove-btn"
                        onClick={() => onRemoveCart?.(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="cart-empty">
                <span>🛍️</span>
                <h3>Your shopping bag is empty</h3>
                <p>
                  Explore our beautiful collection of traditional sarees.
                </p>
                <button type="button" onClick={onClose}>
                  Continue Shopping
                </button>
              </div>
            )
          ) : wishlist.length > 0 ? (
            wishlist.map((item) => {
              const product = getProduct(item);

              return (
                <div className="cart-item" key={item.id || product.id}>
                  <div
                    className="cart-item-clickable"
                    onClick={() => handleProductClick(product)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) =>
                      handleKeyDown(event, product)
                    }
                  >
                    {renderImage(product)}

                    <div className="cart-item-details">
                      <h3>{product.name}</h3>
                      <strong>{formatPrice(product.price)}</strong>
                    </div>
                  </div>

                  <div className="wishlist-item-actions">
                    <button
                      type="button"
                      className="wishlist-add-btn"
                      onClick={() => onAddToCart?.(item)}
                    >
                      Add to Bag
                    </button>

                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() => onRemoveWishlist?.(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="cart-empty">
              <span>♡</span>
              <h3>Your wishlist is empty</h3>
              <p>
                Save your favourite sarees here and find them whenever
                you need.
              </p>
              <button type="button" onClick={onClose}>
                Explore Collection
              </button>
            </div>
          )}
        </div>

        {isCart && cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <strong>{formatPrice(cartTotal)}</strong>
            </div>

            <p className="cart-shipping-note">
              Shipping charges, if applicable, will be calculated
              during order processing.
            </p>

            <button
              type="button"
              className="cart-checkout-btn"
              onClick={onCheckout}
            >
              Proceed to Checkout
              <span>→</span>
            </button>

            <button
              type="button"
              className="cart-continue-btn"
              onClick={onClose}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
