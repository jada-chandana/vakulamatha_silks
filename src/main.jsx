
import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Menu, Search, ShoppingBag, Heart, ChevronDown, ArrowRight, X,
  MapPin, Phone, Instagram, Sparkles, SlidersHorizontal, Plus, Minus,
  Trash2, Check, Truck, ShieldCheck, Gift
} from "lucide-react";
import "./styles.css";

const products = [
  {
    id: 1,
    name: "Kanchipuram Bridal Silk",
    category: "Silk Sarees",
    price: 2499,
    oldPrice: 2999,
    color: "pink cream",
    tag: "Bestseller",
    tone: "cream",
    fabric: "Pure silk",
    work: "Traditional zari",
    image: "/saree_1.jpg"
  },
  {
    id: 2,
    name: "Banarasi Heritage Weave",
    category: "Banarasi",
    price: 2199,
    oldPrice: 2499,
    color: "cream blue",
    tag: "New arrival",
    tone: "cream",
    fabric: "Art silk",
    work: "Gold zari weave",
    image: "/saree4.jpg"
  },
  {
    id: 3,
    name: "Soft Cotton Classic",
    category: "Cotton Sarees",
    price: 2299,
    oldPrice: 2499,
    color: "lavender",
    tag: "Everyday elegance",
    tone: "lavender",
    fabric: "Cotton",
    work: "Woven border",
    image: "/saree_3.png"
  },
  {
    id: 4,
    name: "Violet Temple Border",
    category: "Silk Sarees",
    price: 2999,
    oldPrice: 3499,
    color: "Violet",
    tag: "Festive pick",
    tone: "violet",
    fabric: "Silk blend",
    work: "Temple zari border",
    image: "/saree_6.webp"
  },
  {
    id: 5,
    name: "Peacock Blue Elegance",
    category: "Designer Sarees",
    price: 4599,
    oldPrice: 5999,
    color: "Peacock Blue",
    tag: "Limited edition",
    tone: "blue",
    fabric: "Georgette",
    work: "Embroidered motifs",
    image: "/saree_9.webp"
  },
  {
    id: 6,
    name: "Sunset Kuppadam Saree",
    category: "Cotton Sarees",
    price: 2799,
    oldPrice: 3299,
    color: "parrot green",
    tag: "Handpicked",
    tone: "green",
    fabric: "Cotton silk",
    work: "Contrast border",
    image: "/saree5.jpg"
  },
  {
    id: 7,
    name: "Classic Maroon Checks",
    category: "Traditional",
    price: 3299,
    oldPrice: 4199,
    color: "Maroon",
    tag: "Traditional favourite",
    tone: "maroon",
    fabric: "Silk cotton",
    work: "Checks and zari",
    image: "/saree_11.jpg"
  },
  {
    id: 8,
    name: "Pastel Garden Designer",
    category: "Designer Sarees",
    price: 3899,
    oldPrice: 4899,
    color: "Pastel Pink",
    tag: "New arrival",
    tone: "pink",
    fabric: "Chiffon",
    work: "Floral embroidery",
    image: "/saree2.jpg"
  }
];

const categories = [
  "All Sarees",
  "Silk Sarees",
  "Banarasi",
  "Cotton Sarees",
  "Designer Sarees",
  "Traditional"
];

const money = (n) => "₹" + n.toLocaleString("en-IN");

function App() {
  const [category, setCategory] = useState("All Sarees");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [drawer, setDrawer] = useState("");
  const [selected, setSelected] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState("");

  const visibleProducts = useMemo(() => {
    let list = products.filter((p) => {
      const matchesCategory =
        category === "All Sarees" || p.category === category;

      const searchText = query.trim().toLowerCase();

      const matchesSearch =
        !searchText ||
        [
          p.name,
          p.color,
          p.category,
          p.fabric,
          p.work
        ].some((value) =>
          value.toLowerCase().includes(searchText)
        );

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") {
      list = [...list].sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [category, query, sort]);

  const cartCount = cart.reduce((n, item) => n + item.qty, 0);
  const cartTotal = cart.reduce(
    (n, item) => n + item.price * item.qty,
    0
  );

  const showNotice = (message) => {
    setNotice(message);
    window.clearTimeout(showNotice.timer);
    showNotice.timer = window.setTimeout(() => {
      setNotice("");
    }, 2500);
  };

  const addToCart = (product) => {
    setCart((old) =>
      old.some((item) => item.id === product.id)
        ? old.map((item) =>
            item.id === product.id
              ? { ...item, qty: item.qty + 1 }
              : item
          )
        : [...old, { ...product, qty: 1 }]
    );

    setSelected(null);
    setDrawer("cart");
    showNotice("Added to your bag");
  };

  const changeQty = (id, amount) => {
    setCart((old) =>
      old.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + amount) }
          : item
      )
    );
  };

  const removeCart = (id) => {
    setCart((old) => old.filter((item) => item.id !== id));
    showNotice("Item removed from bag");
  };

  const toggleWish = (id) => {
    const alreadyAdded = wishlist.includes(id);

    setWishlist((old) =>
      alreadyAdded
        ? old.filter((item) => item !== id)
        : [...old, id]
    );

    showNotice(
      alreadyAdded
        ? "Removed from wishlist"
        : "Added to wishlist"
    );
  };

  const closeMobileMenu = () => setMobileMenu(false);

  const openCollections = () => {
    setDrawer("");
    document.getElementById("collections")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <div className="site-shell">

      {/* HEADER */}
      <header className="header">

        <button
          className="icon-btn mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Menu"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <a className="brand" href="#home" aria-label="Sri Vakulamatha Silks home">
          <img
            className="header-logo"
            src="/svs-circular-logo.webp"
            alt="Sri Vakulamatha Silks - Lord Venkateswara Swamy"
          />
        </a>

        <nav className={mobileMenu ? "nav open" : "nav"}>
          <a href="#home" onClick={closeMobileMenu}>Home</a>
          <a href="#collections" onClick={closeMobileMenu}>Collections</a>
          <a href="#story" onClick={closeMobileMenu}>Our Story</a>
          <a href="#contact" onClick={closeMobileMenu}>Contact</a>
        </nav>

        <div className="header-actions">

          <label className="search-box">
            <Search size={17} />

            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                document.getElementById("collections")?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
              placeholder="Search sarees..."
              aria-label="Search sarees"
            />

            {query && (
              <button
                className="icon-btn"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </label>

          <button
            className="icon-btn"
            aria-label="Wishlist"
            onClick={() => setDrawer("wishlist")}
          >
            <Heart />
            <span className="count">{wishlist.length}</span>
          </button>

          <button
            className="icon-btn bag-btn"
            aria-label="Shopping bag"
            onClick={() => setDrawer("cart")}
          >
            <ShoppingBag />
            <span className="count">{cartCount}</span>
          </button>

        </div>
      </header>
      <div className="founder-banner">
  <span>FOUNDER</span>
  <strong>Daggubati Venkateswarlu</strong>
  <small>Sri Vakulamatha Silks</small>
</div>

      <main>

        {/* HERO */}
        <section className="hero" id="home">

          <div className="hero-pattern"></div>

          <div className="hero-copy">
            <p className="eyebrow gold">
              ✦ YOUR TRADITION, OUR PASSION ✦
            </p>

            <h1>
              Weaving <em>tradition</em>
              <br />
              into every moment.
            </h1>

            <p className="hero-desc">
              Discover sarees that celebrate heritage,
              craftsmanship and the beauty of every occasion.
            </p>

            <div className="hero-buttons">
              <a className="btn btn-gold" href="#collections">
                Explore collection <ArrowRight size={17} />
              </a>

              <a className="text-link" href="#story">
                Our story <ArrowRight size={15} />
              </a>
            </div>

            <div className="hero-note">
              <span className="note-line"></span>
              <span>Traditional & designer saree collections</span>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-frame">
              <img
                src="/saree_1.jpg"
                alt="Sri Vakulamatha Silks saree collection"
              />

              <div className="frame-caption">
                <span>THE HERITAGE EDIT</span>
                <b>Timeless silk. Modern grace.</b>
              </div>
            </div>

            <div className="round-stamp">
              <span>HANDPICKED</span>
              <b>✦</b>
              <span>WITH LOVE</span>
            </div>
          </div>

          <div className="hero-bottom">
            SRI VAKULAMATHA SILKS
            <span>✦</span>
            DARSI, ANDHRA PRADESH
          </div>

        </section>

        {/* TRUST STRIP */}
        <section className="trust-strip">

          <div>
            <Sparkles />
            <span>
              <b>Curated collections</b>
              <small>Handpicked for every occasion</small>
            </span>
          </div>

          <div>
            <ShieldCheck />
            <span>
              <b>Quality you can trust</b>
              <small>Thoughtful selection</small>
            </span>
          </div>

          <div>
            <Truck />
            <span>
              <b>Careful delivery</b>
              <small>From our store to your home</small>
            </span>
          </div>

          <div>
            <Gift />
            <span>
              <b>Gift-worthy elegance</b>
              <small>Make every moment special</small>
            </span>
          </div>

        </section>

        {/* COLLECTIONS */}
        <section className="section collection-section" id="collections">

          <div className="section-heading">

            <div>
              <p className="eyebrow">A WORLD OF WEAVES</p>
              <h2>Shop our <em>collections</em></h2>
              <p className="muted">
                Find the perfect drape for every celebration
                and everyday moment.
              </p>
            </div>

            <div className="heading-side">
              EST. WITH DEVOTION <span>✦</span>
            </div>

          </div>

          {/* CATEGORY FILTER */}
          <div className="category-pills">
            {categories.map((c) => (
              <button
                key={c}
                className={category === c ? "pill active" : "pill"}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* PRODUCT TOOLBAR */}
          <div className="product-toolbar">

            <span>
              {visibleProducts.length} beautiful drapes
            </span>

            <label>
              <SlidersHorizontal size={15} />

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>

              <ChevronDown size={14} />
            </label>

          </div>

          {/* PRODUCT GRID */}
          <div className="product-grid">

            {visibleProducts.map((p) => (

              <article className="product-card" key={p.id}>

                <div
                  className={"product-image " + p.tone}
                  onClick={() => setSelected(p)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") setSelected(p);
                  }}
                >

                  <img src={p.image} alt={p.name} loading="lazy" />

                  <span className="product-tag">{p.tag}</span>

                  <button
                    className={
                      wishlist.includes(p.id)
                        ? "wish-btn wished"
                        : "wish-btn"
                    }
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWish(p.id);
                    }}
                    aria-label="Add to wishlist"
                  >
                    <Heart
                      size={17}
                      fill={
                        wishlist.includes(p.id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                  <button
                    className="quick-view"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelected(p);
                    }}
                  >
                    Quick view <ArrowRight size={14} />
                  </button>

                </div>

                <div className="product-info">

                  <div className="product-meta">
                    {p.category} <span>✦</span> {p.color}
                  </div>

                  <h3 onClick={() => setSelected(p)}>
                    {p.name}
                  </h3>

                  <div className="price-row">
                    <b>{money(p.price)}</b>
                    <del>{money(p.oldPrice)}</del>
                    <span>
                      {Math.round((1 - p.price / p.oldPrice) * 100)}% off
                    </span>
                  </div>

                </div>

              </article>

            ))}

          </div>

          {visibleProducts.length === 0 && (
            <div className="empty-state">
              <Search size={30} />
              <h3>No sarees found</h3>
              <p>Try another search or category.</p>

              <button
                className="btn btn-maroon"
                onClick={() => {
                  setQuery("");
                  setCategory("All Sarees");
                }}
              >
                View all sarees
              </button>
            </div>
          )}

        </section>

        {/* HERITAGE */}
        <section className="heritage" id="story">

          <div className="heritage-image">
            <img
              src="/saree_10.webp"
              alt="Sri Vakulamatha Silks traditional saree"
              loading="lazy"
            />
          </div>

          <div className="heritage-copy">

            <p className="eyebrow gold">ROOTED IN TRADITION</p>

            <h2>
              A saree is more
              <br />
              than an outfit. <em>It's a legacy.</em>
            </h2>

            <p>
              At Sri Vakulamatha Silks, we bring together
              traditional charm and designer elegance.
              From festive celebrations to everyday grace,
              find a drape that feels like it was chosen just for you.
            </p>

            <a href="#collections" className="btn btn-outline">
              Discover our sarees <ArrowRight size={16} />
            </a>
<div className="founder-info">
  
  <h3>Daggubati Venkateswarlu</h3>
  <p className="brand-signature">Sri Vakulamatha Silks</p>
</div>
          </div>

        </section>

        {/* QUOTE */}
        <section className="quote-band">
          <span>“</span>
          <p>Every thread tells a story. Every drape makes a memory.</p>
          <small>SRI VAKULAMATHA SILKS</small>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">

          <div>
            <p className="eyebrow">COME SAY HELLO</p>
            <h2>Visit our <em>store</em></h2>
            <p className="muted">
              We would love to help you find your perfect saree.
            </p>
          </div>

          <div className="contact-card">

            <div>
              <MapPin />
              <span>
                <b>Visit us</b>
                <small>
                  Darsi, Kurichedu Road,
                  <br />
                 Coffee Break Backside,Venchar.
                </small>
              </span>
            </div>

            <div>
              <Phone />
              <span>
                <b>Call us</b>
                <small>9398114679</small>
              </span>
            </div>

            <a
              className="btn btn-maroon"
              href="https://chat.whatsapp.com/Blf4kIaRrsg4MfhVkKwSLt?s=sw&p=i&iam=2"
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp <ArrowRight size={16} />
            </a>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-brand">
          <img
            className="footer-logo"
            src="/svs-circular-logo.webp"
            alt="Sri Vakulamatha Silks logo"
          />
          <b>SRI VAKULAMATHA SILKS</b>
          <small>Your tradition, our passion.</small>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#collections">Collections</a>
          <a href="#story">Our story</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="social">
          <a href="#contact" aria-label="Instagram">
            <Instagram />
          </a>
        </div>

        <p>
          © 2026 Sri Vakulamatha Silks · Darsi. All rights reserved.
        </p>

      </footer>

      {/* NOTIFICATION */}
      {notice && (
        <div className="toast">
          <Check size={17} />
          {notice}
        </div>
      )}

      {/* CART AND WISHLIST DRAWER */}
      {drawer && (

        <div className="overlay" onClick={() => setDrawer("")}>

          <aside
            className="drawer"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="drawer-head">
              <h3>
                {drawer === "cart"
                  ? "Your shopping bag"
                  : "Your wishlist"}
              </h3>

              <button
                className="icon-btn"
                onClick={() => setDrawer("")}
                aria-label="Close drawer"
              >
                <X />
              </button>
            </div>

            {drawer === "cart" ? (

              cart.length === 0 ? (

                <div className="drawer-empty">
                  <ShoppingBag size={35} />
                  <h4>Your bag is waiting</h4>
                  <p>Discover a saree that speaks to you.</p>

                  <button
                    className="btn btn-maroon"
                    onClick={openCollections}
                  >
                    Explore sarees
                  </button>
                </div>

              ) : (

                <>
                  <div className="drawer-items">

                    {cart.map((item) => (

                      <div className="drawer-item" key={item.id}>

                        <img src={item.image} alt={item.name} />

                        <div className="drawer-item-info">
                          <b>{item.name}</b>
                          <small>{item.color}</small>
                          <strong>{money(item.price)}</strong>

                          <div className="qty">

                            <button
                              onClick={() => changeQty(item.id, -1)}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={13} />
                            </button>

                            <span>{item.qty}</span>

                            <button
                              onClick={() => changeQty(item.id, 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus size={13} />
                            </button>

                            <button
                              className="remove"
                              onClick={() => removeCart(item.id)}
                              aria-label="Remove item"
                            >
                              <Trash2 size={14} />
                            </button>

                          </div>
                        </div>

                      </div>

                    ))}

                  </div>

                  <div className="drawer-total">

                    <div>
                      <span>Subtotal</span>
                      <b>{money(cartTotal)}</b>
                    </div>

                    <small>
                      Shipping and taxes calculated at checkout.
                    </small>

                    <button
                      className="btn btn-maroon full"
                      onClick={() =>
                        showNotice(
                          "Demo only — checkout will be connected in the next phase."
                        )
                      }
                    >
                      Proceed to checkout <ArrowRight size={16} />
                    </button>

                  </div>
                </>

              )

            ) : (

              <div className="drawer-items">

                {products
                  .filter((p) => wishlist.includes(p.id))
                  .map((item) => (

                    <div className="drawer-item" key={item.id}>

                      <img src={item.image} alt={item.name} />

                      <div className="drawer-item-info">
                        <b>{item.name}</b>
                        <strong>{money(item.price)}</strong>

                        <button
                          className="mini-link"
                          onClick={() => addToCart(item)}
                        >
                          Add to bag
                        </button>
                      </div>

                    </div>

                  ))}

                {wishlist.length === 0 && (
                  <div className="drawer-empty">
                    <Heart size={35} />
                    <h4>No favourites yet</h4>
                    <p>Tap the heart on a saree to save it here.</p>
                  </div>
                )}

              </div>

            )}

          </aside>

        </div>

      )}

      {/* PRODUCT QUICK VIEW */}
      {selected && (

        <div
          className="overlay"
          onClick={() => setSelected(null)}
        >

          <div
            className="quick-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close icon-btn"
              onClick={() => setSelected(null)}
              aria-label="Close product details"
            >
              <X />
            </button>

            <img src={selected.image} alt={selected.name} />

            <div className="modal-info">

              <p className="eyebrow">{selected.category}</p>

              <h2>{selected.name}</h2>

              <p className="muted">
                {selected.fabric} · {selected.work}
              </p>

              <p className="modal-price">
                {money(selected.price)}
                <del>{money(selected.oldPrice)}</del>
              </p>

              <p className="muted">
                Color: {selected.color}
              </p>

              <p className="modal-note">
                Product details and availability shown here are demo content.
              </p>

              <button
                className="btn btn-maroon full"
                onClick={() => addToCart(selected)}
              >
                Add to bag <ShoppingBag size={16} />
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
