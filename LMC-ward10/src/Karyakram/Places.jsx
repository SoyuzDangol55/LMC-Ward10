import { useEffect, useMemo, useState } from "react";
import NavBar from "../Component/Navbar/NavBar";
import { getPlaces } from "../Services/api";
import "./Places.css";

// Where uploaded photos live. If photos don't show, see the "image URL" step.
const IMAGE_BASE = "/api/uploads/";

// API category names are English; show Nepali labels where we know them.
const CATEGORY_LABELS = {
  "Religious Places": "धार्मिक स्थल",
  "Heritage Sites": "सम्पदा स्थल",
  Parks: "पार्क",
};

function Places() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selected, setSelected] = useState(null); // place shown in popup
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getPlaces();
        setPlaces(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Places API Error:", err);
        setError("स्थानहरू लोड गर्न सकिएन। कृपया पुन: प्रयास गर्नुहोस्।");
      } finally {
        setLoading(false);
      }
    };
    fetchPlaces();
  }, []);

  // Close popup with Escape + lock page scroll while open
  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected]);

  /* ---------- helpers (match the real API fields) ---------- */

  const getCategory = (p) => p.category?.name || "Other";

  const getCategoryLabel = (name) =>
    name === "all" ? "सबै" : CATEGORY_LABELS[name] || name;

  const photoUrl = (photo) => {
    const file = photo?.fileName;
    if (!file) return "/event-placeholder.jpg";
    if (file.startsWith("http")) return file;
    return `${IMAGE_BASE}${file.replace(/^\/+/, "")}`;
  };

  const getCover = (p) => photoUrl(p.photos?.[0]);

  const getMapLink = (p) =>
    p.latitude && p.longitude
      ? `https://www.google.com/maps?q=${p.latitude},${p.longitude}`
      : null;

  const openPlace = (p) => {
    setPhotoIndex(0);
    setSelected(p);
  };

  /* ---------- filters ---------- */

  const categories = useMemo(
    () => ["all", ...new Set(places.map(getCategory))],
    [places]
  );

  const filteredPlaces = useMemo(() => {
    const q = search.trim().toLowerCase();
    return places.filter((p) => {
      const matchCategory =
        activeCategory === "all" || getCategory(p) === activeCategory;
      const matchSearch =
        !q ||
        (p.name || "").toLowerCase().includes(q) ||
        (p.address || "").toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [places, search, activeCategory]);

  const onImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = "/event-placeholder.jpg";
  };

  return (
    <>
      <NavBar />

      <main className="places-page">
        {/* Hero */}
        <section className="places-hero">
          <div className="places-hero-content">
            <span className="places-hero-label">पर्यटन · वडा नं. १०</span>
            <h1>
              दर्शनीय
              <br />
              <span>स्थलहरू</span>
            </h1>
            <p>
              वडा १० का प्रसिद्ध मन्दिर, सम्पदा स्थल र पार्कहरू
              एकै ठाउँमा हेर्नुहोस्।
            </p>
            <a href="#places-list" className="places-hero-button">
              स्थानहरू हेर्नुहोस् <span>→</span>
            </a>
          </div>

          <div className="places-hero-decoration">
            <div className="places-hero-circle">
              <span>📍</span>
              <small>WARD 10</small>
            </div>
          </div>
        </section>

        {/* List */}
        <section className="places-section" id="places-list">
          <div className="places-heading">
            <div>
              <span className="places-label">हाम्रो वडा</span>
              <h2>स्थानहरू</h2>
              <p>मन्दिर, सम्पदा स्थल र पार्कहरूको जानकारी।</p>
            </div>

            <div className="places-count">
              <strong>{filteredPlaces.length}</strong>
              <span>कुल स्थान</span>
            </div>
          </div>

          {!loading && !error && places.length > 0 && (
            <div className="places-toolbar">
              <input
                type="search"
                className="places-search"
                placeholder="स्थान खोज्नुहोस्..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {categories.length > 2 && (
                <div className="places-filters">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={`places-chip ${
                        activeCategory === cat ? "active" : ""
                      }`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      {getCategoryLabel(cat)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {loading && (
            <div className="places-message">
              <div className="places-loader"></div>
              <p>लोड हुँदैछ...</p>
            </div>
          )}

          {!loading && error && (
            <div className="places-message places-error">
              <h3>केही समस्या भयो</h3>
              <p>{error}</p>
              <button onClick={() => window.location.reload()}>
                पुन: प्रयास गर्नुहोस्
              </button>
            </div>
          )}

          {!loading && !error && filteredPlaces.length === 0 && (
            <div className="places-message">
              <span className="places-empty-icon">🗺️</span>
              <h3>कुनै स्थान भेटिएन</h3>
              <p>अर्को खोजी वा वर्ग प्रयास गर्नुहोस्।</p>
            </div>
          )}

          {!loading && !error && filteredPlaces.length > 0 && (
            <div className="places-grid">
              {filteredPlaces.map((place) => (
                <article
                  className="place-card"
                  key={place.id}
                  onClick={() => openPlace(place)}
                  onKeyDown={(e) => e.key === "Enter" && openPlace(place)}
                  tabIndex={0}
                  role="button"
                >
                  <div className="place-image">
                    <img
                      src={getCover(place)}
                      alt={place.name}
                      loading="lazy"
                      onError={onImgError}
                    />
                    <span className="place-category">
                      {getCategoryLabel(getCategory(place))}
                    </span>
                    {place.photos?.length > 1 && (
                      <span className="place-photo-count">
                        🖼 {place.photos.length}
                      </span>
                    )}
                  </div>

                  <div className="place-details">
                    <h3>{place.name}</h3>

                    <p className="place-description">{place.description}</p>

                    <div className="place-location">
                      <span>📍</span>
                      {place.address || "वडा नं. १०, ललितपुर"}
                    </div>

                    <div className="place-card-footer">
                      <span>थप हेर्नुहोस्</span>
                      <span className="place-arrow">↗</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Banner */}
        <section className="places-banner">
          <div>
            <span>भ्रमण गर्नुहोस्</span>
            <h2>हाम्रो वडाको सम्पदा अनुभव गर्नुहोस्।</h2>
            <p>थप जानकारीका लागि वडा कार्यालयमा सम्पर्क गर्नुहोस्।</p>
          </div>
          <a href="mailto:ward10@lmc.gov.np">वडा कार्यालयमा सम्पर्क →</a>
        </section>
      </main>

      <footer className="places-footer">
        <p>© 2026 ललितपुर महानगरपालिका - वडा नं. १०</p>
        <p>सेवा, पारदर्शिता र समृद्धिको लागि।</p>
      </footer>

      {/* Details popup */}
      {selected && (
        <div className="places-modal-backdrop" onClick={() => setSelected(null)}>
          <div
            className="places-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="places-modal-close"
              onClick={() => setSelected(null)}
              aria-label="बन्द गर्नुहोस्"
            >
              ✕
            </button>

            <div className="places-modal-gallery">
              <img
                src={photoUrl(selected.photos?.[photoIndex])}
                alt={selected.photos?.[photoIndex]?.caption || selected.name}
                onError={onImgError}
              />

              {selected.photos?.length > 1 && (
                <div className="places-modal-thumbs">
                  {selected.photos.map((ph, i) => (
                    <button
                      key={ph.id}
                      className={i === photoIndex ? "active" : ""}
                      onClick={() => setPhotoIndex(i)}
                      aria-label={`फोटो ${i + 1}`}
                    >
                      <img src={photoUrl(ph)} alt="" onError={onImgError} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="places-modal-body">
              <span className="place-category static">
                {getCategoryLabel(getCategory(selected))}
              </span>
              <h2>{selected.name}</h2>

              <div className="place-location">
                <span>📍</span>
                {selected.address}
              </div>

              <p className="places-modal-description">
                {selected.description}
              </p>

              {getMapLink(selected) && (
                <a
                  className="places-map-button"
                  href={getMapLink(selected)}
                  target="_blank"
                  rel="noreferrer"
                >
                  नक्सामा हेर्नुहोस् →
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Places;