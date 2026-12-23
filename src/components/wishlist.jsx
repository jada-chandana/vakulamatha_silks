
import React from "react";
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowLeft,
  ShoppingCart,
} from "lucide-react";
import "./wishlist.css";

const money = (n) =>
  "₹" + Number(n || 0).toLocaleString("en-IN");

function Wishlist({
  items = [],
  onRemove,
  onAddToCart,
  onContinueShopping,
  onProductClick,
}) {
  const handleProductClick = (item) => {
    onProductClick?.(item);
  };

  const handleImageError = (event) => {
    event.currentTarget.style.display = "none";
    event.currentTarget.parentElement.classList.add("has-image-error");
  };

  return (
    <section className="wishlist-page">
      <div className="wishlist-container">

        <button
          className="wishlist-back-btn"
          onClick={onContinueShopping}
        >
          <ArrowLeft size={17} />
          Continue Shopping
        </button>

        <div className="wishlist-heading">
          <div>
            <span className="wishlist-eyebrow">
              YOUR PERSONAL COLLECTION
            </span>

            <h1>
              My <em>Wishlist</em>
            </h1>

            <p>
              All the beautiful sarees you've saved, in one place.
            </p>
          </div>

          <div className="wishlist-count">
            <Heart size={18} />
            <span>
              {items.length} {items.length === 1 ? "Item" : "Items"}
            </span>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="wishlist-empty">
            <div className="wishlist-empty-icon">
              <Heart size={42} />
            </div>

            <h2>Your wishlist is waiting for some love!</h2>

            <p>
              You haven't saved any sarees yet. Explore our collection
              and add your favourites here.
            </p>

            <button
              className="wishlist-shop-btn"
              onClick={onContinueShopping}
            >
              <ShoppingBag size={17} />
              Explore Collection
            </button>
          </div>
        ) : (
          <>
            <div className="wishlist-results">
              <span>Saved for later</span>
              <span>{items.length} products</span>
            </div>

            <div className="wishlist-grid">
              {items.map((item) => (
                <article className="wishlist-card" key={item.id}>

                  <div className="wishlist-image-wrapper">

                    <div
                      className="wishlist-card-image wishlist-clickable"
                      onClick={() => handleProductClick(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(event) => {
                        if (
                          event.key === "Enter" ||
                          event.key === " "
                        ) {
                          event.preventDefault();
                          handleProductClick(item);
                        }
                      }}
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="wishlist-product-image"
                          onError={handleImageError}
                        />
                      )}

                      <div className="wishlist-image-placeholder">
                        <span>SVS</span>
                        <small>Sri Vakulamatha Silks</small>
                      </div>
                    </div>

                    <button
                      className="wishlist-remove-btn"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Remove ${item.name} from wishlist`}
                      title="Remove from wishlist"
                    >
                      <Heart size={18} fill="currentColor" />
                    </button>

                  </div>

                  <div className="wishlist-card-content">

                    <span
                      className="wishlist-category wishlist-clickable"
                      onClick={() => handleProductClick(item)}
                    >
                      {item.category || "Traditional Collection"}
                    </span>

                    <h3
                      className="wishlist-clickable"
                      onClick={() => handleProductClick(item)}
                    >
                      {item.name}
                    </h3>

                    {item.color && (
                      <p className="wishlist-color">
                        Colour: {item.color}
                      </p>
                    )}

                    <div className="wishlist-price">
                      {money(item.price)}
                    </div>

                    <button
                      className="wishlist-add-btn"
                      onClick={() => onAddToCart(item)}
                    >
                      <ShoppingCart size={16} />
                      ADD TO BAG
                    </button>

                    <button
                      className="wishlist-remove-text"
                      onClick={() => onRemove(item.id)}
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>

                  </div>
                </article>
              ))}
            </div>
          </>
        )}

      </div>
    </section>
  );
}

export default Wishlist;
