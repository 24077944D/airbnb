// ds-page-plan: docs/plans/pages/Airbnb.md 3ab9d9ca3f4112b3b2c594134d8ff833da614cdf27458858464564581d626a59
import { useState, useRef } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Chip } from "@/components/Chip";
import { IconButton } from "@/components/IconButton";
import { Link } from "@/components/Link";
import { Navigation } from "@/components/Navigation";
import { Search } from "@/components/Search";
import { Tabs } from "@/components/Tabs";
import { Text } from "@/components/Text";
import "./HomePage.css";

export default function HomePage() {
  const [favorites, setFavorites] = useState<Record<number, boolean>>({});
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchDestination, setSearchDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [showGuestPopover, setShowGuestPopover] = useState(false);
  const [showEnd, setShowEnd] = useState(false);
  const stayGridRef = useRef<HTMLDivElement>(null);

  const categoryIcons: Record<string, string> = {
    All: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z",
    Homes: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
    Hotels: "M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z",
    Experiences: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
    Services: "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z",
  };

  const reservationData = [
    { id: 1, title: "Modern Loft in Hongdae", status: "UPCOMING", statusColor: "#008A05", code: "HM82KLP91A", thumb: "/images/res-loft.png" },
    { id: 2, title: "Traditional Hanok Stay", status: "COMPLETED", statusColor: "#717171", code: "BK49QWT30Z", thumb: "/images/res-hanok.png" },
    { id: 3, title: "Oceanview Villa, Jeju", status: "CANCELED", statusColor: "#C13515", code: "JJ71MXR84C", thumb: "/images/res-villa.png" },
    { id: 4, title: "tiny house, tiny farm", status: "COMPLETED", statusColor: "#717171", code: "XMPQKAPZ6D", thumb: "/images/bedroom-2-hotel.jpg" },
  ];

  const stayImages = ["/images/stay-villa.jpg", "/images/stay-skyline.png", "/images/stay-groveland.png"];

  const stayData = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: 339,
    rating: 4.91,
    image: stayImages[i % 3],
    category: i < 4 ? "Homes" : i < 7 ? "Hotels" : i < 9 ? "Experiences" : "Services",
  }));

  const filteredStayData = stayData.filter((stay) => {
    if (activeCategory === "All") return true;
    return stay.category === activeCategory;
  });

  const handleSearch = () => {
    if (stayGridRef.current) {
      stayGridRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const totalGuests = adults + children;

  const inspirationDestinations = [
    "Whitstable", "Lyme Regis", "Dungeness", "St Ives", "Oban", "Cork",
    "Galway", "Kinsale", "Portree", "Fort William", "Aviemore", "York",
    "Bath", "Oxford", "Cambridge", "Edinburgh", "Dublin", "Belfast",
    "Cardiff", "Manchester", "Liverpool", "Bristol", "Brighton", "Canterbury",
    "Winchester", "Salisbury", "Exeter", "Plymouth", "Falmouth", "Padstow",
  ];

  const inspirationTabs = [
    "Popular", "Arts & culture", "Beach", "Mountains",
    "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments",
  ];

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const navigateTo = (path: string) => {
    window.location.href = path;
    window.scrollTo(0, 0);
  };

  return (
    <main className="page-Home">
      {/* ── Header ── */}
      <header className="page-Home__header">
        <Navigation
          onSearchClick={() => {}}
          onAnywhereClick={() => {}}
          onAnyWeekClick={() => {}}
          onAddGuestsClick={() => {}}
          onLoginClick={() => {}}
          onHostClick={() => {}}
          onGlobeClick={() => {}}
        />
      </header>

      {/* ── Hero Banner ── */}
      <section className="page-Home__hero">
        <div className="page-Home__hero-overlay" />
        <div className="page-Home__container page-Home__hero-content">
          <h1 className="page-Home__hero-title">Start Your Trip with Airbnb</h1>
          <div className="page-Home__hero-categories">
            {Object.entries(categoryIcons).map(([label, path]) => (
              <div key={label} className="page-Home__hero-category">
                <div className="page-Home__hero-category-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#222222"><path d={path} /></svg>
                </div>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="page-Home__expanded-search">
            <div className="page-Home__search-field">
              <span className="page-Home__search-field-label">Where</span>
              <input
                type="text"
                className="page-Home__search-text-input"
                value={searchDestination}
                onChange={(e) => setSearchDestination(e.target.value)}
                placeholder="Search destinations"
              />
            </div>
            <div className="page-Home__search-divider" />
            <div className="page-Home__search-field">
              <span className="page-Home__search-field-label">Check-in</span>
              <input
                type="date"
                className="page-Home__search-date-input"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                placeholder="Add dates"
              />
            </div>
            <div className="page-Home__search-divider" />
            <div className="page-Home__search-field">
              <span className="page-Home__search-field-label">Check-out</span>
              <input
                type="date"
                className="page-Home__search-date-input"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                placeholder="Add dates"
              />
            </div>
            <div className="page-Home__search-divider" />
            <div className="page-Home__search-field page-Home__search-field--who" onClick={() => setShowGuestPopover(!showGuestPopover)} style={{ cursor: "pointer", position: "relative" }}>
              <span className="page-Home__search-field-label">Who</span>
              <span className="page-Home__search-field-value">{totalGuests > 0 ? `${totalGuests} guest${totalGuests !== 1 ? "s" : ""}` : "Add guests"}</span>
              {showGuestPopover && (
                <div className="page-Home__guest-popover" onClick={(e) => e.stopPropagation()}>
                  <div className="page-Home__guest-row">
                    <div className="page-Home__guest-label">
                      <span className="page-Home__guest-label-title">Adults</span>
                      <span className="page-Home__guest-label-sub">Age 13+</span>
                    </div>
                    <div className="page-Home__guest-controls">
                      <button onClick={() => setAdults(Math.max(1, adults - 1))} disabled={adults === 1}>−</button>
                      <span className="page-Home__guest-count">{adults}</span>
                      <button onClick={() => setAdults(adults + 1)}>+</button>
                    </div>
                  </div>
                  <div className="page-Home__guest-row">
                    <div className="page-Home__guest-label">
                      <span className="page-Home__guest-label-title">Children</span>
                      <span className="page-Home__guest-label-sub">Ages 2–12</span>
                    </div>
                    <div className="page-Home__guest-controls">
                      <button onClick={() => setChildren(Math.max(0, children - 1))} disabled={children === 0}>−</button>
                      <span className="page-Home__guest-count">{children}</span>
                      <button onClick={() => setChildren(children + 1)}>+</button>
                    </div>
                  </div>
                  <button className="page-Home__guest-close" onClick={() => { setShowGuestPopover(false); }}>
                    Close
                  </button>
                </div>
              )}
            </div>
            <button className="page-Home__search-button" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" /></svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── Your Reservations ── */}
      <section className="page-Home__reservations">
        <div className="page-Home__container">
          <h2 className="page-Home__section-title">Your Reservations</h2>
          <div className="page-Home__reservations-viewport">
            <div className="page-Home__reservations-row" style={{ transform: showEnd ? "translateX(-480px)" : "translateX(0)", transition: "transform 0.3s ease" }}>
              {reservationData.map((res) => (
                <div key={res.id} className="page-Home__reservation-card" onClick={() => navigateTo("/listing")} style={{ cursor: "pointer" }}>
                  <div className="page-Home__reservation-body">
                    <img src={res.thumb} alt="" className="page-Home__reservation-thumb" />
                    <div className="page-Home__reservation-info">
                      <p className="page-Home__reservation-status" style={{ color: res.statusColor }}>{res.status}</p>
                      <p className="page-Home__reservation-title">{res.title}</p>
                      <p className="page-Home__reservation-code">Reservation code: {res.code}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {!showEnd && (
              <button className="page-Home__reservation-arrow page-Home__reservation-arrow--right" onClick={() => setShowEnd(true)} aria-label="Next reservation">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
              </button>
            )}
            {showEnd && (
              <button className="page-Home__reservation-arrow page-Home__reservation-arrow--left" onClick={() => setShowEnd(false)} aria-label="Previous reservation">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Stay in Seoul ── */}
      <section className="page-Home__stay-seoul">
        <div className="page-Home__container">
          <h2 className="page-Home__section-title">Stay in Seoul</h2>
          <div className="page-Home__chips">
            <Chip selected={activeCategory === "All"} onClick={() => setActiveCategory("All")}>All</Chip>
            <Chip selected={activeCategory === "Homes"} onClick={() => setActiveCategory("Homes")}>Homes</Chip>
            <Chip selected={activeCategory === "Hotels"} onClick={() => setActiveCategory("Hotels")}>Hotels</Chip>
            <Chip selected={activeCategory === "Experiences"} onClick={() => setActiveCategory("Experiences")}>Experiences</Chip>
            <Chip selected={activeCategory === "Services"} onClick={() => setActiveCategory("Services")}>Services</Chip>
          </div>
          <div className="page-Home__stay-grid" ref={stayGridRef}>
            {filteredStayData.map((stay) => (
              <div key={stay.id} onClick={() => navigateTo("/listing")} style={{ cursor: "pointer" }}>
                <Card
                  variant="default"
                  image={stay.image}
                  title={stay.title}
                  subtitle={stay.subtitle}
                  dates={stay.dates}
                  price={stay.price}
                  rating={stay.rating}
                  isFavorite={!!favorites[stay.id]}
                  onFavoriteClick={() => toggleFavorite(stay.id)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Inspiration ── */}
      <section className="page-Home__inspiration">
        <div className="page-Home__container page-Home__inspiration-inner">
          <h2 className="page-Home__section-title">Inspiration for future getaways</h2>
          <Tabs
            items={inspirationTabs.map((label, i) => ({ id: `insp-${i}`, label, content: "" }))}
            defaultTab="insp-0"
          />
          <div className="page-Home__destination-grid">
            {inspirationDestinations.map((dest) => (
              <Link key={dest} href="#" className="page-Home__dest-link">{dest}</Link>
            ))}
          </div>
          <button className="page-Home__show-more-text">
            Show more
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6" /></svg>
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="page-Home__footer">
        <div className="page-Home__container page-Home__footer-inner">
          <div className="page-Home__footer-columns">
            <div className="page-Home__footer-col">
              <h4>Support</h4>
              <Link href="#" className="page-Home__footer-link">Help Center</Link>
              <Link href="#" className="page-Home__footer-link">AirCover</Link>
              <Link href="#" className="page-Home__footer-link">Anti-discrimination</Link>
              <Link href="#" className="page-Home__footer-link">Disability support</Link>
              <Link href="#" className="page-Home__footer-link">Cancellation options</Link>
              <Link href="#" className="page-Home__footer-link">Report neighborhood concern</Link>
            </div>
            <div className="page-Home__footer-col">
              <h4>Hosting</h4>
              <Link href="#" className="page-Home__footer-link">Airbnb your home</Link>
              <Link href="#" className="page-Home__footer-link">AirCover for Hosts</Link>
              <Link href="#" className="page-Home__footer-link">Hosting resources</Link>
              <Link href="#" className="page-Home__footer-link">Community forum</Link>
              <Link href="#" className="page-Home__footer-link">Hosting responsibly</Link>
              <Link href="#" className="page-Home__footer-link">Airbnb-friendly apartments</Link>
              <Link href="#" className="page-Home__footer-link">Join a free Hosting class</Link>
            </div>
            <div className="page-Home__footer-col">
              <h4>Airbnb</h4>
              <Link href="#" className="page-Home__footer-link">2026 Summer Release</Link>
              <Link href="#" className="page-Home__footer-link">Newsroom</Link>
              <Link href="#" className="page-Home__footer-link">New features</Link>
              <Link href="#" className="page-Home__footer-link">Careers</Link>
              <Link href="#" className="page-Home__footer-link">Investors</Link>
              <Link href="#" className="page-Home__footer-link">Gift cards</Link>
              <Link href="#" className="page-Home__footer-link">Airbnb.org emergency stays</Link>
            </div>
          </div>
          <div className="page-Home__footer-bottom">
            <div className="page-Home__footer-bottom-left">
              <span>© 2026 Airbnb, Inc.</span>
              <span className="page-Home__footer-dot">·</span>
              <Link href="#" className="page-Home__footer-bottom-link">Privacy</Link>
              <span className="page-Home__footer-dot">·</span>
              <Link href="#" className="page-Home__footer-bottom-link">Terms</Link>
              <span className="page-Home__footer-dot">·</span>
              <Link href="#" className="page-Home__footer-bottom-link">Your Privacy Choices</Link>
            </div>
            <div className="page-Home__footer-bottom-right">
              <span>English (US)</span>
              <span className="page-Home__footer-dot">·</span>
              <span>₩ KRW</span>
              <a href="#" className="page-Home__social-icon" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#222"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </a>
              <a href="#" className="page-Home__social-icon" aria-label="X/Twitter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#222"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
              <a href="#" className="page-Home__social-icon" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="#222" stroke="none" /></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

