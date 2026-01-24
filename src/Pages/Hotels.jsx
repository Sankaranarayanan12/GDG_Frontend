import { useSearchParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import hotelsData from "../Data/hotels"; 

const Hotels = () => {
  const [searchParams] = useSearchParams();
  const city = searchParams.get("city")?.toLowerCase() || "";
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const guests = searchParams.get("guests");

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("");
  const [filters, setFilters] = useState({
    amenities: [],
    propertyType: [],
    minPrice: 0,
    maxPrice: 10000
  });
  const [view, setView] = useState("grid");

  useEffect(() => {
    const timer = setTimeout(() => {
      let filtered = [...hotelsData];

      if (city) filtered = filtered.filter(h => h.city.toLowerCase() === city);
      filtered = filtered.filter(h => h.price >= filters.minPrice && h.price <= filters.maxPrice);

      if (filters.amenities.length) {
        filtered = filtered.filter(h =>
          filters.amenities.every(a => h.amenities.map(am => am.toLowerCase()).includes(a.toLowerCase()))
        );
      }

      if (filters.propertyType.length) {
        filtered = filtered.filter(h =>
          filters.propertyType.some(t => t.toLowerCase() === (h.type || "").toLowerCase())
        );
      }

      if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
      if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
      if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

      setHotels(filtered);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [city, filters, sort]);

  const toggleFilter = (type, value) => {
    setFilters(prev => {
      const arr = prev[type];
      const updated = arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value];
      return { ...prev, [type]: updated };
    });
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="h-10 w-64 bg-gray-200 rounded-lg animate-pulse mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
              <div className="h-48 bg-gray-200 animate-pulse"></div>
              <div className="p-6 space-y-3">
                <div className="h-6 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
                <div className="h-10 bg-gray-200 rounded w-full animate-pulse mt-4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-black text-gray-900 mb-8 capitalize">
        Hotels in {city || "All Locations"}
      </h1>

      {/* Filters and Sorting Bar */}
      <div className="flex flex-col lg:flex-row gap-6 mb-10">
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Sort */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Sort By</label>
            <select 
              className="w-full bg-transparent font-bold text-gray-700 outline-none"
              value={sort} 
              onChange={e => setSort(e.target.value)}
            >
              <option value="">Default</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>

          {/* Price Range */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Price Range</label>
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                className="w-full text-sm font-bold outline-none" 
                value={filters.minPrice}
                onChange={e => setFilters(prev => ({ ...prev, minPrice: Number(e.target.value) }))}
              />
              <span className="text-gray-300">-</span>
              <input 
                type="number" 
                className="w-full text-sm font-bold outline-none" 
                value={filters.maxPrice}
                onChange={e => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
              />
            </div>
          </div>

          {/* Amenities */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 col-span-1 sm:col-span-2">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Amenities</label>
            <div className="flex flex-wrap gap-4">
              {["WiFi", "Pool", "Parking", "AC"].map(a => (
                <label key={a} className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 accent-brand"
                    checked={filters.amenities.includes(a)}
                    onChange={() => toggleFilter("amenities", a)}
                  />
                  <span className="text-sm font-bold text-gray-600 group-hover:text-brand transition-colors">{a}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex bg-gray-200 p-1 rounded-2xl self-start lg:self-center">
          <button 
            onClick={() => setView("grid")}
            className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${view === 'grid' ? 'bg-white shadow-md text-brand' : 'text-gray-500'}`}
          >Grid</button>
          <button 
            onClick={() => setView("list")}
            className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${view === 'list' ? 'bg-white shadow-md text-brand' : 'text-gray-500'}`}
          >List</button>
        </div>
      </div>

      {/* Hotel Display Area */}
      <div className={view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" : "flex flex-col gap-6"}>
        {hotels.map(h => (
          <div key={h.id} className={`bg-white rounded-[2rem] overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex ${view === 'list' ? 'flex-col md:flex-row' : 'flex-col'}`}>
            <div className={view === 'list' ? 'md:w-80 h-64 md:h-auto overflow-hidden' : 'h-56 overflow-hidden'}>
              <img src={h.image} alt={h.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
            </div>
            
            <div className="p-6 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-xl font-black text-gray-800">{h.name}</h2>
                <span className="bg-yellow-50 text-yellow-700 px-2 py-1 rounded-lg text-sm font-black">⭐ {h.rating}</span>
              </div>
              <p className="text-gray-500 font-medium mb-4 capitalize">📍 {h.city}</p>
              
              <div className="mt-auto flex items-center justify-between border-t border-gray-50 pt-4">
                <div>
                  <span className="text-2xl font-black text-brand">₹{h.price}</span>
                  <span className="text-gray-400 text-xs font-bold uppercase ml-1">/ night</span>
                </div>
                <Link 
                  to={`/hotels/${h.id}?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}
                  className="bg-brand hover:bg-brand-hover text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-brand/20 transition-all active:scale-95"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {hotels.length === 0 && (
        <div className="text-center py-20">
          <p className="text-2xl font-bold text-gray-400">No hotels found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Hotels;