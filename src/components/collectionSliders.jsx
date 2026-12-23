
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Heart } from "lucide-react";
import "./collectionSliders.css";

const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

function CollectionSlider({
  collection,
  products = [],
  wishlist = [],
  onProductClick,
  onToggleWish,
  onViewAll,
}) {
  const sliderRef = useRef(null);

  const collectionProducts = products.filter((product) =>
    (product.collections || []).includes(collection.name)
  );

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction * sliderRef.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section className="collection-slider-section">
      <div className="collection-slider-heading">
        <div>
          <p className="eyebrow">✦ CURATED FOR YOU ✦</p>
          <h3>{collection.name}</h3>
          <p className="muted">{collection.description}</p>
        </div>

        <div className="collection-slider-actions">
          {collection.name !== "Wholesale Collection" && (
            <>
              <button
                type="button"
                className="slider-arrow"
                onClick={() => scrollSlider(-1)}
                aria-label={`Previous ${collection.name} products`}
              >
                <ChevronLeft />
              </button>

              <button
                type="button"
                className="slider-arrow"
                onClick={() => scrollSlider(1)}
                aria-label={`Next ${collection.name} products`}
              >
                <ChevronRight />
              </button>
            </>
          )}

          <button
            type="button"
            className="collection-view-all"
            onClick={() => onViewAll(collection.name)}
          >
            View all <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {collection.name === "Wholesale Collection" ? (
        <div className="wholesale-banner">
          <div>
            <span className="wholesale-star">✦</span>
            <h4>Looking for sarees in bulk?</h4>
            <p>
              Connect with Sri Vakulamatha Silks for wholesale
              enquiries and bulk purchase details.
            </p>
          </div>

          <a
            href="https://wa.me/919398114679?text=Hello%2C%20I%20am%20interested%20in%20wholesale%20sarees."
            target="_blank"
            rel="noreferrer"
            className="btn btn-gold"
          >
            Enquire on WhatsApp <ArrowRight size={16} />
          </a>
        </div>
      ) : collectionProducts.length > 0 ? (
        <div className="collection-slider-track" ref={sliderRef}>
          {collectionProducts.map((p) => (
            <article className="product-card collection-slide-card" key={p.id}>
              <div
                className={"product-image " + p.tone}
                onClick={() => onProductClick(p)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onProductClick(p);
                  }
                }}
              >
                {p.image && (
                  <img src={p.image} alt={p.name} loading="lazy" />
                )}

                <span className="product-tag">{p.tag}</span>

                <button
                  type="button"
                  className={
                    wishlist.includes(p.id)
                      ? "wish-btn wished"
                      : "wish-btn"
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWish(p.id);
                  }}
                  aria-label="Add to wishlist"
                >
                  <Heart
                    size={17}
                    fill={wishlist.includes(p.id) ? "currentColor" : "none"}
                  />
                </button>

                <button
                  type="button"
                  className="quick-view"
                  onClick={(e) => {
                    e.stopPropagation();
                    onProductClick(p);
                  }}
                >
                  View details <ArrowRight size={14} />
                </button>
              </div>

              <div className="product-info">
                <div className="product-meta">
                  {p.category} <span>✦</span> {p.color}
                </div>

                <h3
                  onClick={() => onProductClick(p)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") onProductClick(p);
                  }}
                >
                  {p.name}
                </h3>

                <div className="price-row">
                  <b>{money(p.price)}</b>
                  <del>{money(p.oldPrice)}</del>
                  {p.oldPrice > 0 && (
                    <span>
                      {Math.round((1 - p.price / p.oldPrice) * 100)}% off
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="collection-empty">
          <p>New sarees will be added to this collection soon.</p>
        </div>
      )}
    </section>
  );
}

export default CollectionSlider;
