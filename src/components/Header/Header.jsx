import { useEffect, useMemo, useRef, useState } from "react";
import "./Header.css";

/*
  Hick's Law: القوائم المنسدلة فقط للتصنيفات التي لها تصنيفات فرعية حقيقية.
  Brands و Limited Editions روابط مباشرة بدون سهم.
*/
const categories = [
  {
    label: "Makeup",
    href: "#makeup",
    children: ["Face", "Eyes", "Lips", "Brushes & Tools"],
  },
  {
    label: "Skincare",
    href: "#skincare",
    children: ["Cleansers", "Moisturizers", "Serums", "Sunscreen"],
  },
  {
    label: "Haircare",
    href: "#haircare",
    children: ["Shampoo", "Conditioner", "Hair Masks", "Styling"],
  },
  {
    label: "Perfume",
    href: "#perfume",
    children: ["Women", "Men", "Unisex", "Body Mists"],
  },
  { label: "Brands", href: "#brands" },
  { label: "Limited Editions", href: "#limited-editions" },
];

const popularSearches = [
  "Skincare",
  "Makeup",
  "Perfume",
  "Sunscreen",
  "Mascara",
  "Lip Gloss",
];

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// كل تصنيف فرعي له رابطه الخاص بدل الإشارة لنفس الرابط
const childHref = (category, child) => `${category.href}-${slugify(child)}`;

function Icon({ name, size = 22 }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const paths = {
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="7.2" />
        <path d="m16.2 16.2 4.3 4.3" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 21c.5-4.2 3.2-6.3 7.5-6.3s7 2.1 7.5 6.3" />
      </>
    ),
    heart: (
      <path d="M20.8 8.8c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z" />
    ),
    sparkle: (
      <>
        <path d="m12 2 1.6 5.1a5 5 0 0 0 3.3 3.3L22 12l-5.1 1.6a5 5 0 0 0-3.3 3.3L12 22l-1.6-5.1a5 5 0 0 0-3.3-3.3L2 12l5.1-1.6a5 5 0 0 0 3.3-3.3L12 2Z" />
        <circle cx="19" cy="5" r="1.5" />
      </>
    ),
    bag: (
      <>
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    truck: (
      <>
        <path d="M2 5h12v12H2zM14 9h4l4 4v4h-8z" />
        <circle cx="6" cy="19" r="2" />
        <circle cx="18" cy="19" r="2" />
      </>
    ),
    chevron: <path d="m7 10 5 5 5-5" />,
    arrow: <path d="M7 17 17 7M7 7h10v10" />,
  };

  return <svg {...props}>{paths[name]}</svg>;
}

const normalize = (value = "") =>
  value.trim().replace(/\s+/g, " ").toLocaleLowerCase("en");

export default function Header({ cartCount = 0, onSaleClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const closeButtonRef = useRef(null);

  const suggestions = useMemo(() => {
    const query = normalize(searchValue);

    if (!query) return popularSearches.slice(0, 4);

    return [
      ...categories.map((category) => category.label),
      ...categories.flatMap((category) => category.children ?? []),
    ]
      .filter((item) => normalize(item).includes(query))
      .slice(0, 6);
  }, [searchValue]);

  // Hysteresis: حدّان مختلفان (20 / 80) لمنع الاهتزاز عند تغيّر ارتفاع الهيدر
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled((current) => (y > 80 ? true : y < 20 ? false : current));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Escape يغلق البحث والقائمة المنسدلة (لمستخدمي الكيبورد)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setActiveCategory(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };

    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const submitSearch = (value = searchValue) => {
    const query = value.trim();
    if (!query) return;

    // نرسل عبارة البحث لباقي التطبيق لربطها لاحقاً بصفحة المنتجات.
    window.dispatchEvent(new CustomEvent("shop-search", { detail: { query } }));

    setSearchValue(query);
    setSearchOpen(false);
    setDrawerOpen(false);
  };

  const selectSuggestion = (suggestion) => {
    setSearchValue(suggestion);
    submitSearch(suggestion);
  };

  const closeMegaMenuOnBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setActiveCategory(null);
    }
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""} `}>
        <div className="announcement-bar ">
          <div className="announcement-content ">
            <Icon name="truck" size={19} />
            <span>
              <span className="text-brand">$5</span> delivery &amp;{" "}
              <span className="text-brand">cash on delivery</span> across
              Lebanon &amp; <span className="text-brand">100%</span> authentic
            </span>
          </div>
        </div>

        {/* Main header */}
        <div className="header-main">
          <div className="header-brand">
            <button
              className="header-menu-button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
            >
              <Icon name="menu" size={25} />
            </button>
            <a href="/" className="header-logo" aria-label="Snapaholic Shop">
              <img
                src="/snapaholic-logo.svg"
                alt="Snapaholic Shop"
                className="header-logo"
              />
              {""}
            </a>
          </div>

          {/* Desktop search */}
          <div className="search-wrapper desktop-search">
            <form
              className="header-search"
              onSubmit={(event) => {
                event.preventDefault();
                submitSearch();
              }}
            >
              <input
                type="search"
                value={searchValue}
                onChange={(event) => {
                  setSearchValue(event.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                placeholder="Search for products, brands..."
                aria-label="Search products and brands"
              />
              <button type="submit" aria-label="Search">
                <Icon name="search" size={21} />
              </button>
            </form>

            {searchOpen && (
              <>
                <button
                  type="button"
                  className="search-dismiss"
                  tabIndex={-1}
                  aria-label="Close search suggestions"
                  onClick={() => setSearchOpen(false)}
                />

                <div className="search-suggestions">
                  <p className="suggestions-heading">
                    {searchValue.trim() ? "Suggestions" : "Popular searches"}
                  </p>

                  {suggestions.length ? (
                    suggestions.map((item) => (
                      <button
                        type="button"
                        key={item}
                        className="suggestion-item"
                        onClick={() => selectSuggestion(item)}
                      >
                        <Icon name="search" size={16} />
                        <span>{item}</span>
                        <Icon name="arrow" size={14} />
                      </button>
                    ))
                  ) : (
                    <p className="no-suggestions">
                      No matching categories found.
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="header-actions">
            <button
              className="header-icon mobile-search-button"
              aria-label="Open search"
              onClick={() => setSearchOpen((current) => !current)}
            >
              <Icon name="search" />
            </button>

            <button className="header-icon" aria-label="My account">
              <Icon name="user" />
            </button>

            <div className="ai-chat-menu">
              <button
                className="header-icon ai-chat-button"
                aria-label="AI Beauty Chat"
                aria-haspopup="menu"
              >
                <Icon name="sparkle" />
                <span className="ai-chat-label">AI Beauty</span>
              </button>

              <div className="ai-chat-dropdown" role="menu">
                <div className="ai-chat-heading">
                  <span className="ai-chat-heading-icon">
                    <Icon name="sparkle" size={16} />
                  </span>
                  <div>
                    <strong>AI Beauty</strong>
                    <span>Chat Bot</span>
                  </div>
                </div>

                <button type="button" className="ai-chat-start" role="menuitem">
                  Start a Chat
                </button>

                <div className="ai-chat-prompts">
                  <strong>Try Asking</strong>
                  <button type="button" role="menuitem">
                    Best-selling shampoos and conditioners
                  </button>
                  <button type="button" role="menuitem">
                    Best long-lasting perfumes
                  </button>
                  <button type="button" role="menuitem">
                    Moisturizer for oily, acne-prone skin
                  </button>
                  <button type="button" role="menuitem">
                    Body lotion for dry skin
                  </button>
                </div>
              </div>
            </div>

            <button className="header-icon" aria-label="Wishlist">
              <Icon name="heart" />
            </button>

            <button
              className="header-icon bag-icon ml-2"
              aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            >
              <Icon name="bag" />
              {cartCount > 0 && (
                <span key={cartCount} className="cart-count" aria-hidden="true">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {/* Mobile search */}
        <div className={`mobile-search-panel ${searchOpen ? "visible" : ""}`}>
          <form
            className="header-search"
            onSubmit={(event) => {
              event.preventDefault();
              submitSearch();
            }}
          >
            <input
              type="search"
              value={searchValue}
              onChange={(event) => {
                setSearchValue(event.target.value);
                setSearchOpen(true);
              }}
              placeholder="Search products, brands..."
              aria-label="Search products and brands"
            />
            <button type="submit" aria-label="Search">
              <Icon name="search" />
            </button>
          </form>

          {searchOpen && (
            <>
              <button
                type="button"
                className="search-dismiss"
                tabIndex={-1}
                aria-label="Close search suggestions"
                onClick={() => setSearchOpen(false)}
              />

              <div className="search-suggestions">
                <p className="suggestions-heading">
                  {searchValue.trim() ? "Suggestions" : "Popular searches"}
                </p>

                {suggestions.length ? (
                  suggestions.map((item) => (
                    <button
                      type="button"
                      key={item}
                      className="suggestion-item"
                      onClick={() => selectSuggestion(item)}
                    >
                      <Icon name="search" size={16} />
                      <span>{item}</span>
                      <Icon name="arrow" size={14} />
                    </button>
                  ))
                ) : (
                  <p className="no-suggestions">No matching categories found.</p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Desktop navigation */}
        <nav className="header-navigation" aria-label="Main navigation">
          {categories.map((category) =>
            category.children ? (
              <div
                key={category.label}
                className="nav-item"
                onMouseEnter={() => setActiveCategory(category.label)}
                onMouseLeave={() => setActiveCategory(null)}
                onBlur={closeMegaMenuOnBlur}
              >
                <a
                  href={category.href}
                  onFocus={() => setActiveCategory(category.label)}
                >
                  {category.label}
                  <Icon name="chevron" size={13} />
                </a>

                {activeCategory === category.label && (
                  <div className="mega-menu">
                    <div className="mega-menu-heading">
                      <span>Explore {category.label}</span>
                      <a href={category.href}>
                        View all <Icon name="arrow" size={14} />
                      </a>
                    </div>

                    <div className="mega-menu-links">
                      {category.children.map((child) => (
                        <a key={child} href={childHref(category, child)}>
                          {child}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div key={category.label} className="nav-item">
                <a href={category.href}>{category.label}</a>
              </div>
            ),
          )}

          {/* Serial Position: Sale آخر عنصر */}
          <a href="#on-sale" className="nav-sale" onClick={onSaleClick}>
            Sale
          </a>
        </nav>
      </header>

      {/* Drawer backdrop */}
      <div
        className={`drawer-overlay ${drawerOpen ? "active" : ""}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* Side drawer */}
      <aside
        className={`menu-drawer ${drawerOpen ? "open" : ""}`}
        aria-hidden={!drawerOpen}
      >
        <div className="drawer-header">
          <span>Explore Shop</span>
          <button
            ref={closeButtonRef}
            className="drawer-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
          >
            <Icon name="close" />
          </button>
        </div>

        <nav className="drawer-navigation" aria-label="Shop categories">
          {categories.map((category) =>
            category.children ? (
              <div className="drawer-category" key={category.label}>
                <button
                  className="drawer-category-toggle"
                  onClick={() =>
                    setExpandedCategory(
                      expandedCategory === category.label
                        ? null
                        : category.label,
                    )
                  }
                  aria-expanded={expandedCategory === category.label}
                >
                  <span>{category.label}</span>
                  <span className="drawer-plus">
                    {expandedCategory === category.label ? "−" : "+"}
                  </span>
                </button>

                <div
                  className={`drawer-submenu ${
                    expandedCategory === category.label ? "expanded" : ""
                  }`}
                >
                  {category.children.map((child) => (
                    <a
                      href={childHref(category, child)}
                      key={child}
                      onClick={() => setDrawerOpen(false)}
                    >
                      {child}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <div className="drawer-category" key={category.label}>
                <a
                  href={category.href}
                  className="drawer-category-toggle"
                  onClick={() => setDrawerOpen(false)}
                >
                  <span>{category.label}</span>
                </a>
              </div>
            ),
          )}

          <div className="drawer-category">
            <a
              href="#on-sale"
              className="drawer-category-toggle drawer-sale"
              onClick={() => {
                onSaleClick?.();
                setDrawerOpen(false);
              }}
            >
              <span>Sale</span>
            </a>
          </div>
        </nav>

        <div className="drawer-quick-links">
          <a href="#account" onClick={() => setDrawerOpen(false)}>
            My Account
          </a>
          <a href="#wishlist" onClick={() => setDrawerOpen(false)}>
            My Wishlist
          </a>
          <a href="#cart" onClick={() => setDrawerOpen(false)}>
            Shopping Bag
          </a>
        </div>

        <div className="drawer-footer">
          <p>Beauty starts here.</p>
          <span>SNAPAHOLIC SHOP — COSMETICS &amp; SKIN CARE</span>
        </div>
      </aside>
    </>
  );
}
