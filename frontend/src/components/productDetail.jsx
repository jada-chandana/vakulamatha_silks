
import React, { useState } from "react";
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
} from "lucide-react";
import "./productDetails.css";

const money = (n) =>
  "₹" + Number(n || 0).toLocaleString("en-IN");

function ProductDetails({
  product,
  onBack,
  onAddToCart,
  isWishlisted,
  onToggleWish,
}) {
  const images = product.images?.length
    ? product.images
    : product.image
      ? [product.image]
      : [];

  const [activeImage, setActiveImage] = useState(images[0] || "");

  // Reset gallery when another product is opened
  React.useEffect(() => {
    setActiveImage(images[0] || "");
  }, [product.id]);

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  return (
    <main className="product-details-page">
      <div className="product-details-container">

        <button className="details-back" onClick={onBack}>
          <ArrowLeft size={19} />
          Back to collection
        </button>

        <div className="details-layout">

          {/* IMAGE GALLERY */}
          <section className="details-gallery">
            <div className="details-main-image">
              {activeImage ? (
                <img src={activeImage} alt={product.name} />
              ) : (
                <div className="details-no-image">
                  Image coming soon
                </div>
              )}

              <button
                className={
                  isWishlisted
                    ? "details-wishlist active"
                    : "details-wishlist"
                }
                onClick={onToggleWish}
                aria-label="Toggle wishlist"
              >
                <Heart
                  size={21}
                  fill={isWishlisted ? "currentColor" : "none"}
                />
              </button>
            </div>

            <div className="details-thumbnails">
              {images.map((image, index) => (
                <button
                  key={`${product.id}-${index}`}
                  className={
                    activeImage === image
                      ? "details-thumbnail selected"
                      : "details-thumbnail"
                  }
                  onClick={() => setActiveImage(image)}
                >
                  <img src={image} alt={`${product.name} view ${index + 1}`} />
                </button>
              ))}
            </div>
          </section>

          {/* PRODUCT INFORMATION */}
          <section className="details-information">

            <span className="details-category">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <p className="details-description">
              Discover the elegance of traditional Indian sarees
              with beautiful craftsmanship from Sri Vakulamatha Silks.
            </p>

            <div className="details-price">
              <strong>{money(product.price)}</strong>
              {product.oldPrice > product.price && (
                <>
                  <del>{money(product.oldPrice)}</del>
                  <span>{discount}% OFF</span>
                </>
              )}
            </div>

            <div className="details-divider" />

            <h3>Product information</h3>

            <div className="details-specification">
              <span>Fabric</span>
              <strong>{product.fabric || "Not specified"}</strong>
            </div>

            <div className="details-specification">
              <span>Colour</span>
              <strong>{product.color}</strong>
            </div>

            <div className="details-specification">
              <span>Work</span>
              <strong>{product.work || "Traditional design"}</strong>
            </div>

            <div className="details-specification">
              <span>Category</span>
              <strong>{product.category}</strong>
            </div>

            <div className="details-benefits">
              <div>
                <Truck size={20} />
                <span>Delivery information available at checkout</span>
              </div>
              <div>
                <ShieldCheck size={20} />
                <span>Traditional collection from SVS</span>
              </div>
            </div>

            <button
              className="details-add-cart"
              onClick={() => onAddToCart(product)}
            >
              <ShoppingBag size={19} />
              ADD TO BAG
            </button>

          </section>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
