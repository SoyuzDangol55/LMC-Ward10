import { useEffect, useState } from "react";
import NavBar from "../Component/Navbar/NavBar";
import { getUpcommingEvent } from "../Services/api";
import "./Events.css";

// Folder where uploaded photos are served from.
// Confirm it by right-clicking an image on https://ward10.lmc.gov.np/events
// -> "Open image in new tab", then copy the address up to the file name.
const IMAGE_BASE = "/api/uploads/";

const PLACEHOLDER = "/event-placeholder.jpg"; // put this file in /public

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getUpcommingEvent();

        setEvents(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Events API Error:", err);
        setError("कार्यक्रमहरू लोड गर्न सकिएन। कृपया पुन: प्रयास गर्नुहोस्।");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  /* ---------- helpers (match the real API fields) ---------- */

  // "2026-05-23" -> "23 May 2026"
  const formatDate = (date) => {
    if (!date) return "";

    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return String(date);

    return parsed.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // "08:00:00" -> "8:00 AM"
  const formatTime = (time) => {
    if (!time) return "";

    const [h, m] = time.split(":");
    const hour = Number(h);
    if (Number.isNaN(hour)) return "";

    const suffix = hour >= 12 ? "PM" : "AM";
    return `${hour % 12 || 12}:${m} ${suffix}`;
  };

  // "23 May 2026 · 8:00 AM – 11:00 AM"
  const getDateText = (event) => {
    if (!event.startDate) return "मिति घोषणा हुन बाँकी";

    const start = formatDate(event.startDate);
    const end =
      event.endDate && event.endDate !== event.startDate
        ? ` – ${formatDate(event.endDate)}`
        : "";

    const time = event.startTime
      ? ` · ${formatTime(event.startTime)}${
          event.endTime ? ` – ${formatTime(event.endTime)}` : ""
        }`
      : "";

    return `${start}${end}${time}`;
  };

  const photoUrl = (photo) => {
    const file = photo?.fileName;
    if (!file) return null;
    if (file.startsWith("http")) return file;
    return `${IMAGE_BASE}${file.replace(/^\/+/, "")}`;
  };

  const getImage = (event) =>
    photoUrl(event.galleryPhotos?.[0]) || PLACEHOLDER;

  const getTitle = (event) => event.title || "शीर्षक उपलब्ध छैन";

  const getDescription = (event) =>
    event.description || "यस कार्यक्रमको थप जानकारी चाँडै उपलब्ध हुनेछ।";

  const getLocation = (event) => event.location || "वडा नं. १०, ललितपुर";

  // Uses the END date, so a long-running event (e.g. weekly market)
  // stays "Upcoming" until it actually finishes.
  const getStatus = (event) => {
    const end = new Date(event.endDate || event.startDate);
    if (Number.isNaN(end.getTime())) return "Upcoming";

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    return end < today ? "Completed" : "Upcoming";
  };

  const statusLabel = (status) =>
    status === "Completed" ? "सम्पन्न" : "आगामी";

  const onImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = PLACEHOLDER;
  };

  return (
    <>
      <NavBar />

      <main className="events-page">
        {/* Hero Section */}
        <section className="events-hero">
          <div className="hero-content">
            <span className="hero-label">
              ललितपुर महानगरपालिका · वडा नं. १०
            </span>

            <h1>
              हाम्रो वडामा
              <br />
              <span>हुने कार्यक्रमहरू</span>
            </h1>

            <p>
              वडा नं. १० मा सञ्चालन हुने सामुदायिक कार्यक्रम,
              अभियान र सार्वजनिक गतिविधिहरूको जानकारी
              एकै ठाउँमा हेर्नुहोस्।
            </p>

            <a href="#event-list" className="hero-button">
              कार्यक्रमहरू हेर्नुहोस् <span>→</span>
            </a>
          </div>

          <div className="hero-decoration">
            <div className="hero-circle">
              <span>१०</span>
              <small>WARD १०</small>
            </div>
          </div>
        </section>

        {/* Events Section */}
        <section className="events-section" id="event-list">
          <div className="section-heading">
            <div>
              <span className="section-label">हाम्रो समुदाय</span>

              <h2>आगामी कार्यक्रमहरू</h2>

              <p>वडा कार्यालयद्वारा आयोजित कार्यक्रमहरू।</p>
            </div>

            <div className="event-count">
              <strong>{events.length}</strong>
              <span>कुल कार्यक्रम</span>
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="events-message">
              <div className="loader"></div>
              <p>लोड हुँदैछ...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="events-message error-message">
              <h3>केही समस्या भयो</h3>
              <p>{error}</p>

              <button onClick={() => window.location.reload()}>
                पुन: प्रयास गर्नुहोस्
              </button>
            </div>
          )}

          {/* Empty */}
          {!loading && !error && events.length === 0 && (
            <div className="events-message">
              <span className="empty-icon">📅</span>

              <h3>कुनै कार्यक्रम उपलब्ध छैन</h3>

              <p>हाल देखाउनका लागि कुनै कार्यक्रम छैन।</p>
            </div>
          )}

          {/* Event Cards */}
          {!loading && !error && events.length > 0 && (
            <div className="events-grid">
              {events.map((event) => {
                const status = getStatus(event);

                return (
                  <article className="event-card" key={event.id}>
                    <div className="event-image">
                      <img
                        src={getImage(event)}
                        alt={getTitle(event)}
                        loading="lazy"
                        onError={onImgError}
                      />

                      <span
                        className={`event-status ${
                          status === "Completed" ? "completed" : ""
                        }`}
                      >
                        {statusLabel(status)}
                      </span>
                    </div>

                    <div className="event-details">
                      <div className="event-date">
                        <span>📅</span>
                        {getDateText(event)}
                      </div>

                      <h3>{getTitle(event)}</h3>

                      <p className="event-description">
                        {getDescription(event)}
                      </p>

                      <div className="event-location">
                        <span>📍</span>
                        {getLocation(event)}
                      </div>

                      <div className="event-card-footer">
                        <span>WARD 10 COMMUNITY</span>

                        <span className="event-arrow">↗</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Bottom Banner */}
        <section className="events-banner">
          <div>
            <span>सम्पर्कमा रहनुहोस्</span>

            <h2>हाम्रो समुदायको हिस्सा बन्नुहोस्।</h2>

            <p>
              वडा नं. १० का नयाँ कार्यक्रम र गतिविधिहरूबारे
              जानकारी लिन वडा कार्यालयमा सम्पर्क गर्नुहोस्।
            </p>
          </div>

          <a href="mailto:ward10@lmc.gov.np">वडा कार्यालयमा सम्पर्क →</a>
        </section>
      </main>

      {/* Footer */}
      <footer className="events-footer">
        <p>© 2026 ललितपुर महानगरपालिका - वडा नं. १०</p>

        <p>सेवा, पारदर्शिता र समृद्धिको लागि।</p>
      </footer>
    </>
  );
}

export default Events;