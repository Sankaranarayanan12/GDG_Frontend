import { useSearchParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import hotelsData from "../Data/hotels"; 
import "../index.css";

const Hotels = () => {
  const [searchParams] = useSearchParams();
  const city = searchParams.get("city")?.toLowerCase() || "";
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const guests = searchParams.get("guests");

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true); // skeleton loader
  const [sort, setSort] = useState("");
  const [filters, setFilters] = useState({
    amenities: [],
    propertyType: [],
    minPrice: 0,
    maxPrice: 10000
  });
  const [view, setView] = useState("grid"); // "grid" or "list"

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      let filtered = hotelsData;

// City filter
if (city) filtered = filtered.filter(h => h.city.toLowerCase() === city.toLowerCase());

// Price filter
filtered = filtered.filter(h => h.price >= filters.minPrice && h.price <= filters.maxPrice);

// Amenities filter
if (filters.amenities.length) {
  filtered = filtered.filter(h =>
    filters.amenities.every(a =>
      h.amenities.map(am => am.toLowerCase()).includes(a.toLowerCase())
    )
  );
}

// Property type filter
if (filters.propertyType.length) {
  filtered = filtered.filter(h =>
    filters.propertyType.some(t => t.toLowerCase() === (h.type || "").toLowerCase())
  );
}

// Sorting
if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

setHotels(filtered);
setLoading(false); // done loading
    }, 500);

    return () => clearTimeout(timer);
  }, [city, filters, sort]);

  const toggleFilter = (type, value) => {
    setFilters(prev => {
      const arr = prev[type];
      if (arr.includes(value)) {
        return { ...prev, [type]: arr.filter(v => v !== value) };
      } else {
        return { ...prev, [type]: [...arr, value] };
      }
    });
  };

  // Skeleton loader UI
  if (loading) {
    return (
      <div className="hotels-container">
        <h1>Hotels in {city || "All Locations"}</h1>
        <div className="hotels-grid">
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="hotel-card skeleton">
              <div className="hotel-image skeleton-box"></div>
              <div className="hotel-card-content">
                <div className="skeleton-box" style={{ width: "70%" }}></div>
                <div className="skeleton-box" style={{ width: "50%" }}></div>
                <div className="skeleton-box" style={{ width: "40%", marginTop: "1rem" }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="hotels-container">
      <h1>Hotels in {city || "All Locations"}</h1>

      {/* Filters and Sorting */}
      <div className="filters-container">
        {/* Sort */}
        <div className="filter-card">
          <label>Sort By:</label>
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="">Default</option>
            <option value="price-low">Price: Low → High</option>
            <option value="price-high">Price: High → Low</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        {/* Price Range */}
        <div className="filter-card">
          <label>Price Range:</label>
          <div className="price-inputs">
            <input
              type="number"
              value={filters.minPrice}
              onChange={e =>
                setFilters(prev => ({ ...prev, minPrice: Number(e.target.value) }))
              }
              placeholder="Min"
            />
            <span>-</span>
            <input
              type="number"
              value={filters.maxPrice}
              onChange={e =>
                setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))
              }
              placeholder="Max"
            />
          </div>
        </div>

        {/* Amenities */}
        <div className="filter-card">
          <label>Amenities:</label>
          <div className="checkbox-group">
            {["WiFi", "Pool", "Parking", "AC"].map(a => (
              <label key={a} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.amenities.includes(a)}
                  onChange={() => toggleFilter("amenities", a)}
                />
                {a}
              </label>
            ))}
          </div>
        </div>

        {/* Property Type */}
        <div className="filter-card">
          <label>Property Type:</label>
          <div className="checkbox-group">
            {["Hotel", "Resort", "Apartment"].map(t => (
              <label key={t} className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.propertyType.includes(t)}
                  onChange={() => toggleFilter("propertyType", t)}
                />
                {t}
              </label>
            ))}
          </div>
        </div>

        {/* Grid/List Toggle */}
        <div className="filter-card view-toggle">
          <button
            onClick={() => setView("grid")}
            className={view === "grid" ? "active" : ""}
          >
            Grid View
          </button>
          <button
            onClick={() => setView("list")}
            className={view === "list" ? "active" : ""}
          >
            List View
          </button>
        </div>
      </div>

      {/* Hotel Cards */}
      <div className={view === "grid" ? "hotels-grid" : "hotels-list"}>
        {hotels.map(h => (
          <div key={h.id} className="hotel-card">
            <img src={h.image} alt={h.name} loading="lazy" />
            <div className="hotel-card-content">
              <h2>{h.name}</h2>
              <p className="capitalize">{h.city}</p>
              <div className="hotel-card-footer">
                <span>₹{h.price} / night</span>
                <span>⭐ {h.rating}</span>
              </div>
              <Link to={`/hotels/${h.id}?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}>
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hotels;
