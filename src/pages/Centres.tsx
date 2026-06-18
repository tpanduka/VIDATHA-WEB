import { useState, useEffect, useMemo, useRef } from "react";
import { 
  Search, 
  MapPin, 
  Phone, 
  Building, 
  Mail, 
  SlidersHorizontal, 
  Navigation, 
  ExternalLink, 
  Building2, 
  Compass, 
  Grid,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { vidathaCentres, sriLankaProvinces, VidathaCentre } from "../data/centresData";

// Geolocation markers for the 25 Districts of Sri Lanka
const DISTRICT_MAP_NODES = [
  { name: "Jaffna", lat: 9.6615, lng: 80.0255 },
  { name: "Kilinochchi", lat: 9.3803, lng: 80.3992 },
  { name: "Mannar", lat: 8.9810, lng: 79.9044 },
  { name: "Vavuniya", lat: 8.7542, lng: 80.4982 },
  { name: "Mullaitivu", lat: 9.2671, lng: 80.8144 },
  { name: "Anuradhapura", lat: 8.3114, lng: 80.4037 },
  { name: "Polonnaruwa", lat: 7.9403, lng: 81.0186 },
  { name: "Trincomalee", lat: 8.5873, lng: 81.2152 },
  { name: "Batticaloa", lat: 7.7102, lng: 81.6924 },
  { name: "Ampara", lat: 7.2994, lng: 81.6775 },
  { name: "Kurunegala", lat: 7.4863, lng: 80.3647 },
  { name: "Puttalam", lat: 8.0330, lng: 79.8256 },
  { name: "Matale", lat: 7.4675, lng: 80.6186 },
  { name: "Kandy", lat: 7.2906, lng: 80.6337 },
  { name: "Nuwara Eliya", lat: 6.9497, lng: 80.7891 },
  { name: "Kegalle", lat: 7.2514, lng: 80.3464 },
  { name: "Ratnapura", lat: 6.6828, lng: 80.3992 },
  { name: "Badulla", lat: 6.9934, lng: 81.0550 },
  { name: "Moneragala", lat: 6.8732, lng: 81.3503 },
  { name: "Colombo", lat: 6.9271, lng: 79.8612 },
  { name: "Gampaha", lat: 7.0873, lng: 79.9926 },
  { name: "Kalutara", lat: 6.5854, lng: 79.9607 },
  { name: "Galle", lat: 6.0535, lng: 80.2210 },
  { name: "Matara", lat: 5.9549, lng: 80.5550 },
  { name: "Hambantota", lat: 6.1248, lng: 81.1185 }
];

export default function Centres() {
  const [centres, setCentres] = useState<VidathaCentre[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProvince, setSelectedProvince] = useState<string>("All");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("All");
  const [selectedOfficeType, setSelectedOfficeType] = useState<string>("All");
  const [activeCentre, setActiveCentre] = useState<VidathaCentre | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Load from server API route (unified source of truth)
  useEffect(() => {
    fetch('/api/centres')
      .then(res => {
        if (!res.ok) throw new Error("API fail");
        return res.json();
      })
      .then((data: VidathaCentre[]) => {
        if (data && data.length > 0) {
          setCentres(data);
          setActiveCentre(data[0]); // Default first item
        } else {
          // Fallback to static data
          setCentres(vidathaCentres);
          setActiveCentre(vidathaCentres[0]);
        }
      })
      .catch(() => {
        // Safe robust fallback
        setCentres(vidathaCentres);
        setActiveCentre(vidathaCentres[0]);
      });
  }, []);

  // Update district selection logic if Province changes
  const handleProvinceChange = (provinceName: string) => {
    setSelectedProvince(provinceName);
    setSelectedDistrict("All"); // Reset district on province change
  };

  // Get list of districts available in the selected province
  const availableDistricts = useMemo(() => {
    if (selectedProvince === "All") {
      return Array.from(new Set(centres.map(c => c.district))).sort();
    }
    const prov = sriLankaProvinces.find(p => p.name === selectedProvince);
    return prov ? prov.districts : [];
  }, [selectedProvince, centres]);

  // Comprehensive multi-filter application
  const filteredCentres = useMemo(() => {
    return centres.filter(centre => {
      const matchesSearch = 
        centre.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        centre.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
        centre.divisionalSecretariat.toLowerCase().includes(searchTerm.toLowerCase()) ||
        centre.address.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesProvince = selectedProvince === "All" || centre.province === selectedProvince;
      const matchesDistrict = selectedDistrict === "All" || centre.district === selectedDistrict;
      const matchesOfficeType = selectedOfficeType === "All" || centre.officeType === selectedOfficeType;

      return matchesSearch && matchesProvince && matchesDistrict && matchesOfficeType;
    });
  }, [centres, searchTerm, selectedProvince, selectedDistrict, selectedOfficeType]);

  // Synchronize active selected centre when filter reduces list
  useEffect(() => {
    if (filteredCentres.length > 0) {
      // If the current active centre is not in the filtered list, switch to the first element of filters
      if (!filteredCentres.some(c => c.id === activeCentre?.id)) {
        setActiveCentre(filteredCentres[0]);
      }
    } else {
      setActiveCentre(null);
    }
  }, [filteredCentres, activeCentre]);

  // Convert real GPS coordinates of centers to draw beautiful dots on our dynamic interactive SVG Map!
  // Latitude limits roughly 5.8 to 10.0 N, Longitude limits 79.4 to 82.0 E for Sri Lanka
  const getMappedPixelCoords = (lat: number, lng: number) => {
    // Sri Lanka precise geographic bounding box
    const minLng = 79.5;
    const maxLng = 82.0;
    const minLat = 5.8;
    const maxLat = 9.9;

    // Safely clamp to boundaries ensuring no pins break the UI
    const clampedLng = Math.max(minLng, Math.min(maxLng, lng));
    const clampedLat = Math.max(minLat, Math.min(maxLat, lat));

    const x = ((clampedLng - minLng) / (maxLng - minLng)) * 100;
    const y = (1 - (clampedLat - minLat) / (maxLat - minLat)) * 100;

    return { x, y };
  };

  // Calculate the centre density counters for map tooltip decoration
  const getCentresCountInDistrict = (districtName: string) => {
    return centres.filter(c => c.district.toLowerCase() === districtName.toLowerCase()).length;
  };

  return (
    <div id="centres-page" className="bg-slate-50 min-h-screen text-slate-800 font-sans">
      
      {/* Premium Hero Section */}
      <section id="hero-section" className="relative overflow-hidden bg-slate-900 pt-24 pb-20 px-6 md:px-12 border-b border-slate-800 text-center text-white">
        {/* Abstract Background Accents */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-950 to-black opacity-90 z-0"></div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"></div>
        
        <div className="relative max-w-4xl mx-auto z-10 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4"
          >
            <Compass className="w-3.5 h-3.5 animate-spin-slow text-emerald-400" />
            Interactive Geolocation Dashboard
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4"
          >
            Explore Vidatha Centres
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-300 md:text-lg max-w-2xl leading-relaxed font-normal"
          >
            A high-fidelity national program transferring science and technology to grassroot communities. Discover and connect with contact officers across Sri Lanka.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-slate-400 bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 backdrop-blur-sm"
          >
            <div>
              <span className="block font-sans text-2xl font-bold text-emerald-400">{centres.length}</span>
              <span className="text-xs uppercase tracking-wider text-slate-500">Structured Centres</span>
            </div>
            <div className="border-r border-slate-700"></div>
            <div>
              <span className="block font-sans text-2xl font-bold text-blue-400">9</span>
              <span className="text-xs uppercase tracking-wider text-slate-500">Provinces Served</span>
            </div>
            <div className="border-r border-slate-700"></div>
            <div>
              <span className="block font-sans text-2xl font-bold text-indigo-400">25</span>
              <span className="text-xs uppercase tracking-wider text-slate-500">Districts Connected</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Section Controls & Workspace */}
      <section id="centres-workspace" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Dynamic Filters Control Panel */}
        <div id="filter-panel" className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 mb-8">
          <div className="flex flex-col gap-6">
            
            {/* Row 1: Search & Type Toggle */}
            <div className="flex flex-col lg:flex-row gap-4 items-stretch justify-between">
              
              {/* Search Element */}
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-3.5 text-slate-400" size={18} />
                <input 
                  type="text" 
                  id="search-input"
                  placeholder="Identify centres by name, secretariat, district, address..." 
                  className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition text-sm text-slate-700"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3.5 top-3 text-xs bg-slate-100 hover:bg-slate-200 text-slate-500 px-2 py-1 rounded"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Office Type Selector */}
              <div className="flex bg-slate-100/80 p-1 rounded-xl border border-slate-200/50">
                <button
                  onClick={() => setSelectedOfficeType("All")}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${selectedOfficeType === "All" ? "bg-white text-slate-800 shadow" : "text-slate-500 hover:text-slate-800"}`}
                >
                  All Types
                </button>
                <button
                  onClick={() => setSelectedOfficeType("VRC")}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${selectedOfficeType === "VRC" ? "bg-white text-emerald-600 shadow" : "text-slate-500 hover:text-emerald-500"}`}
                >
                  Resource Centres (VRC)
                </button>
                <button
                  onClick={() => setSelectedOfficeType("DVO")}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${selectedOfficeType === "DVO" ? "bg-white text-indigo-600 shadow" : "text-slate-500 hover:text-indigo-500"}`}
                >
                  District Offices (DVO)
                </button>
              </div>

            </div>

            {/* Row 2: Province & District Cascading Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Province Dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Filter by Province</label>
                <div className="relative">
                  <select
                    id="province-select"
                    className="w-full px-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-500 text-sm font-medium text-slate-700 transition appearance-none cursor-pointer"
                    value={selectedProvince}
                    onChange={(e) => handleProvinceChange(e.target.value)}
                  >
                    <option value="All">All Island Provinces</option>
                    {sriLankaProvinces.map(p => (
                      <option key={p.code} value={p.name}>{p.name} Province</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-4 border-l border-slate-200 pl-2 pointer-events-none text-slate-400">
                    <SlidersHorizontal size={14} />
                  </div>
                </div>
              </div>

              {/* District Dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Filter by District</label>
                <div className="relative">
                  <select
                    id="district-select"
                    className="w-full px-4 py-3 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-500 text-sm font-medium text-slate-700 transition appearance-none cursor-pointer"
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                  >
                    <option value="All">All Districts in {selectedProvince === "All" ? "Sri Lanka" : selectedProvince}</option>
                    {availableDistricts.map(dist => (
                      <option key={dist} value={dist}>{dist} District</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-4 border-l border-slate-200 pl-2 pointer-events-none text-slate-400">
                    <SlidersHorizontal size={14} />
                  </div>
                </div>
              </div>

            </div>

            {/* Filter Badge Summaries */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-slate-400 font-medium">Applied Criteria:</span>
                <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-semibold">
                  Province: {selectedProvince}
                </span>
                <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-semibold">
                  District: {selectedDistrict}
                </span>
                <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-semibold">
                  Office Type: {selectedOfficeType === "All" ? "All VRC & DVO" : selectedOfficeType}
                </span>
                {searchTerm && (
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 rounded-full font-semibold">
                    Keyword: "{searchTerm}"
                  </span>
                )}
              </div>
              <span className="text-slate-500 font-medium">
                Found <strong className="text-emerald-600 font-bold">{filteredCentres.length}</strong> active matches
              </span>
            </div>

          </div>
        </div>

        {/* 3-Column Interactive Layout Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Column A: List of matches (35% width, md:col-span-4) */}
          <div id="centres-list-panel" className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-md flex flex-col max-h-[800px] overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Grid className="w-4 h-4 text-slate-500" />
                <h2 className="font-bold text-slate-700 text-sm uppercase tracking-wider">Results List</h2>
              </div>
              <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded text-xs font-bold">
                {filteredCentres.length} Centres
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
              <AnimatePresence mode="popLayout">
                {filteredCentres.map((centre) => {
                  const isActive = activeCentre?.id === centre.id;
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      key={centre.id}
                      onClick={() => setActiveCentre(centre)}
                      className={`p-4 rounded-xl cursor-pointer transition-all border ${
                        isActive 
                          ? "bg-slate-900 border-slate-950 text-white shadow-lg shadow-slate-900/10" 
                          : "bg-white hover:bg-slate-50 border-slate-200/80 text-slate-800"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          centre.officeType === "DVO" 
                            ? "bg-indigo-500 text-white" 
                            : "bg-emerald-500 text-white"
                        }`}>
                          {centre.officeType}
                        </span>
                        <span className={`text-[10px] font-semibold tracking-wider uppercase ${isActive ? "text-slate-400" : "text-slate-400"}`}>
                          {centre.district}
                        </span>
                      </div>

                      <h3 className={`font-bold mt-2 text-sm leading-snug ${isActive ? "text-white" : "text-slate-900"}`}>
                        {centre.name}
                      </h3>

                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-3">
                        <MapPin size={12} className={isActive ? "text-slate-400" : "text-slate-400"} />
                        <span className={`truncate max-w-[220px] ${isActive ? "text-slate-300" : "text-slate-500"}`}>
                          {centre.divisionalSecretariat} Division
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {filteredCentres.length === 0 && (
                <div className="py-16 text-center text-slate-400">
                  <Building2 className="w-12 h-12 mx-auto mb-3 opacity-30 text-slate-500" />
                  <p className="text-sm font-medium">No Vidatha centres found.</p>
                  <p className="text-xs text-slate-400 mt-1">Try relaxing filters or changing keywords.</p>
                </div>
              )}
            </div>
          </div>

          {/* Column B: Interactive SVG Sri Lanka Map Canvas (45% width, md:col-span-5) */}
          <div id="centres-map-panel" className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xl p-6 flex flex-col justify-between items-stretch min-h-[500px] text-slate-900 relative overflow-hidden">
            
            {/* Absolute Ambient Background Glows */}
            <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-emerald-50 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-indigo-50 rounded-full blur-[60px]"></div>

            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 z-10">
              <div>
                <h3 className="font-bold text-xs uppercase tracking-widest text-emerald-600">Sri Lanka Radar</h3>
                <p className="text-[10px] text-slate-500">Tactile District Hotspot Interface</p>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-full border border-slate-200 text-[10px] text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Active Geocoder Connected</span>
              </div>
            </div>

            {/* Main Interactive Map Stage */}
            <div 
              ref={containerRef}
              className="relative w-full max-w-[320px] mx-auto aspect-[25/41] my-6 flex items-center justify-center z-10 rounded-xl bg-slate-50/50 border border-slate-200 overflow-hidden"
            >
              <svg 
                viewBox="0 0 100 100" 
                className="absolute inset-0 w-full h-full text-emerald-100 pointer-events-none select-none scale-[1.05]"
                fill="currentColor"
                stroke="#6ee7b7"
                strokeWidth="0.4"
                style={{ filter: "drop-shadow(0 4px 6px rgba(16, 185, 129, 0.2))" }}
              >
                <path d="M 45 6 C 51 5, 52 14, 55 17 C 58 19, 66 26, 68 31 C 72 38, 77 41, 78 48 C 80 54, 76 61, 71 67 C 68 71, 62 76, 58 81 C 55 83, 49 84, 45 84 C 38 84, 38 78, 38 76 C 38 71, 35 68, 34 65 C 32 60, 31 54, 31 46 C 30 38, 34 32, 34 26 C 34 20, 38 10, 45 6 Z" />
              </svg>

              {/* Dynamic Coordinate PIN Markers mapped accurately to selected District nodes */}
              {DISTRICT_MAP_NODES.map((node) => {
                const isHovered = hoveredNode === node.name;
                const isSelected = selectedDistrict.toLowerCase() === node.name.toLowerCase();
                const density = getCentresCountInDistrict(node.name);
                
                // Only style active glowing indicator if density > 0 or district is matched
                if (density === 0) return null;
                
                const coords = getMappedPixelCoords(node.lat, node.lng);

                return (
                  <motion.div
                    key={node.name}
                    className="absolute cursor-pointer"
                    style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                    whileHover={{ scale: 1.2 }}
                    onMouseEnter={() => setHoveredNode(node.name)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onClick={() => {
                      setSelectedDistrict(node.name);
                      // Auto extract the province for cascading matches
                      const matchingProv = sriLankaProvinces.find(p => p.districts.includes(node.name));
                      if (matchingProv) {
                        setSelectedProvince(matchingProv.name);
                      }
                    }}
                  >
                    {/* Ring animation */}
                    <div className="relative -ml-3 -mt-3 flex items-center justify-center">
                      <div className={`absolute w-6 h-6 rounded-full opacity-25 animate-ping ${
                        isSelected ? "bg-emerald-400" : "bg-slate-300"
                      }`}></div>
                      
                      {/* Pulse circle core with count of centres inside that district */}
                      <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-bold transition-all shadow-md ${
                        isSelected 
                          ? "bg-emerald-600 border-emerald-500 text-white scale-110 z-30 ring-4 ring-emerald-500/30" 
                          : "bg-white border-slate-300 text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300"
                      }`}>
                        {density}
                      </div>

                      {/* Tooltip Overlay */}
                      {(isHovered || isSelected) && (
                        <div className="absolute bottom-7 bg-white border border-slate-200 text-slate-800 rounded px-2.5 py-1 whitespace-nowrap text-[10px] font-semibold text-center z-40 shadow-xl pointer-events-none">
                          <span className="block font-bold">{node.name}</span>
                          <span className="text-slate-500">{density} Active Centres</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Map individual PIN Markers for the exact matched centres if a single district is selected! */}
              {selectedDistrict !== "All" && filteredCentres.map((c) => {
                // Safely handle missing coordinates 
                if (typeof c.lat !== 'number' || typeof c.lng !== 'number') return null;
                
                const isCentreActive = activeCentre?.id === c.id;
                const localCoords = getMappedPixelCoords(c.lat, c.lng);

                return (
                  <motion.div
                    key={`pin-${c.id}`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="absolute z-20"
                    style={{ left: `${localCoords.x}%`, top: `${localCoords.y}%` }}
                    onClick={(e) => {
                      e.stopPropagation(); // Stop bubble selector
                      setActiveCentre(c);
                    }}
                  >
                    <div className="relative -ml-1.5 -mt-1.5 cursor-pointer group">
                      <span className={`absolute inline-flex rounded-full h-3 h-3 ${isCentreActive ? "bg-amber-400 animate-ping" : "bg-emerald-400"}`}></span>
                      <span className={`relative inline-flex rounded-full h-3 w-3 border border-white ${isCentreActive ? "bg-amber-500 scale-125" : "bg-emerald-500 group-hover:bg-amber-400"}`}></span>
                      
                      {/* Interactive Micro Tooltip on Hover */}
                      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white px-2 py-0.5 rounded text-[8px] font-medium border border-slate-200 whitespace-nowrap hidden group-hover:block z-30 pointer-events-none text-slate-800 shadow-lg">
                        {c.divisionalSecretariat} Office
                      </div>
                    </div>
                  </motion.div>
                );
              })}

            </div>

            {/* Tactile Directions Legend */}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-center text-xs mt-3 z-10 text-slate-600">
              <span className="text-slate-500">
                {selectedDistrict === "All" 
                  ? "💡 Click any district circle node density counter to zoom and filter." 
                  : `🎯 Displaying coordinates mapped precisely for ${selectedDistrict} District centres.`}
              </span>
              {selectedDistrict !== "All" && (
                <button
                  onClick={() => handleProvinceChange("All")}
                  className="block mx-auto mt-1 text-emerald-600 hover:text-emerald-500 font-bold transition"
                >
                  Reset Map Back To All-Island
                </button>
              )}
            </div>

          </div>

          {/* Column C: Detailed Information Pane (40% width, md:col-span-3) */}
          <div id="centres-details-panel" className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {activeCentre ? (
                <motion.div
                  key={activeCentre.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 flex flex-col justify-between h-full min-h-[480px]"
                >
                  <div>
                    {/* Office type styled status header */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        activeCentre.officeType === "DVO" 
                          ? "bg-indigo-50 text-indigo-700 border border-indigo-100" 
                          : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                      }`}>
                        {activeCentre.officeType === "DVO" ? "District Office (DVO)" : "Resource Centre (VRC)"}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold uppercase">
                        {activeCentre.province}
                      </span>
                    </div>

                    {/* Centre Title */}
                    <h2 className="text-xl font-bold text-slate-900 leading-snug mb-4">
                      {activeCentre.name}
                    </h2>

                    {/* Division and Coordinates */}
                    <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-xl border border-slate-100 mb-6 text-xs text-slate-500">
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Secretariat</span>
                        <strong className="text-slate-700 font-bold">{activeCentre.divisionalSecretariat}</strong>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">District</span>
                        <strong className="text-slate-700 font-bold">{activeCentre.district}</strong>
                      </div>
                    </div>

                    {/* Contact details blocks */}
                    <div className="space-y-4">
                      
                      {/* Physical Address */}
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
                          <MapPin size={16} />
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Location Address</span>
                          <p className="text-xs text-slate-600 leading-normal mt-0.5">
                            {activeCentre.address}
                          </p>
                        </div>
                      </div>

                      {/* Phone Contact */}
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
                          <Phone size={16} />
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Telephone Line</span>
                          <a 
                            href={`tel:${activeCentre.phone}`}
                            className="text-xs text-emerald-600 hover:text-emerald-700 font-bold transition mt-0.5 block"
                          >
                            {activeCentre.phone}
                          </a>
                        </div>
                      </div>

                      {/* Email Address */}
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
                          <Mail size={16} />
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">E-Mail Inbox</span>
                          <a 
                            href={`mailto:${activeCentre.email}`}
                            className="text-xs text-emerald-600 hover:text-emerald-700 font-bold transition mt-0.5 block truncate max-w-[180px]"
                            title={activeCentre.email}
                          >
                            {activeCentre.email}
                          </a>
                        </div>
                      </div>

                      {/* Officer In Charge Profile */}
                      {activeCentre.officerName && (
                        <div className="bg-slate-50 rounded-xl border border-slate-100 p-4 mt-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                            <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Authorized Officer</span>
                          </div>
                          <span className="block text-xs font-bold text-slate-800">{activeCentre.officerName}</span>
                          <span className="block text-[10px] text-slate-400 font-semibold mt-0.5">{activeCentre.designation || "Science & Technology Officer"}</span>
                        </div>
                      )}

                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="pt-6 border-t border-slate-100 mt-6 space-y-2">
                    
                    {/* Google Maps directions URL */}
                    <a
                      href={`https://www.google.com/maps?q=${activeCentre.lat},${activeCentre.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-sm"
                    >
                      <Navigation size={14} />
                      Open Google Maps
                      <ExternalLink size={12} className="opacity-80" />
                    </a>

                    <div className="text-center text-[10px] text-slate-400 flex items-center justify-center gap-1">
                      <Info size={10} />
                      <span>GPS: {activeCentre.lat.toFixed(5)}, {activeCentre.lng.toFixed(5)}</span>
                    </div>

                  </div>
                </motion.div>
              ) : (
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 flex flex-col items-center justify-center text-center h-full min-h-[480px]">
                  <Building className="w-16 h-16 text-slate-200 mb-4" />
                  <h3 className="font-bold text-slate-700">No Centre Selected</h3>
                  <p className="text-slate-400 text-xs mt-2 max-w-[200px]">
                    Select a matching centre from the list to explore details.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </section>

    </div>
  );
}
