import { Link } from "wouter";
import { Search, Menu, Globe, AlertCircle, X } from "lucide-react";
import React, { useState, useEffect } from "react";
import { cn } from "../../lib/utils";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lang, setLang] = useState("EN");
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    // Update the html lang attribute
    document.documentElement.lang = lang.toLowerCase();
  }, [lang]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim()) {
        setIsSearching(true);
        fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`)
          .then(res => res.json())
          .then(data => {
            setSearchResults(data.results || []);
            setIsSearching(false);
          })
          .catch(() => setIsSearching(false));
      } else {
        setSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Vidatha", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Vidatha Centres", path: "/centres" },
    { name: "Incubation Centres", path: "/incubation" },
    { name: "Success Stories", path: "/success-stories" },
    { name: "Technology Repository", path: "/repository" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      {/* Top Bar for Accessibility and Language */}
      <div className="bg-blue-900 text-white py-1 px-4 text-xs font-medium flex justify-between items-center sm:px-6 lg:px-8">
        <div className="flex items-center space-x-4">
          <button className="hover:text-blue-200 transition-colors flex items-center gap-1">
            <AlertCircle size={14} /> High Contrast
          </button>
          <div className="hidden sm:flex items-center space-x-2">
            <span>Font Size:</span>
            <button className="px-1 hover:bg-blue-800 rounded">A-</button>
            <button className="px-1 hover:bg-blue-800 rounded">A</button>
            <button className="px-1 hover:bg-blue-800 rounded">A+</button>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Globe size={14} className="mr-1" />
          <button onClick={() => setLang("SI")} className={cn("px-2 hover:text-white transition-colors", lang === "SI" ? "font-bold text-white" : "text-blue-300")}>සිංහල</button>
          <span className="text-blue-500">|</span>
          <button onClick={() => setLang("TA")} className={cn("px-2 hover:text-white transition-colors", lang === "TA" ? "font-bold text-white" : "text-blue-300")}>தமிழ்</button>
          <span className="text-blue-500">|</span>
          <button onClick={() => setLang("EN")} className={cn("px-2 hover:text-white transition-colors", lang === "EN" ? "font-bold text-white" : "text-blue-300")}>English</button>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="w-full px-4 sm:px-6 lg:px-8 2xl:px-12 relative">
        <div className="flex justify-between items-center h-20 gap-4 xl:gap-8">
          <div className="flex-shrink-0 flex items-center gap-3">
             <img 
               src="https://i.ibb.co/5XgDGk9F/Chat-GPT-Image-Jun-15-2026-02-34-54-AM-3.png" 
               alt="Vidatha Logo" 
               className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-blue-50 shadow-md transition-all duration-700 hover:scale-110 hover:rotate-[360deg]"
             />
             <div className="flex flex-col min-w-0">
               <span className="font-bold text-lg md:text-xl leading-tight text-gray-900 truncate">Vidatha Programme</span>
               <span className="text-[10px] md:text-xs text-gray-500 font-medium hidden lg:block truncate">Empowering Rural Enterprise</span>
               <span className="text-[10px] md:text-xs text-blue-600 font-semibold hidden lg:block truncate pt-0.5">Ministry of Science and Technology</span>
             </div>
          </div>

          {!isSearchActive ? (
            <>
              <div className="hidden lg:flex flex-1 justify-center space-x-4 lg:space-x-6 xl:space-x-8 overflow-hidden">
                 {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.path}
                      className="text-[13px] xl:text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors whitespace-nowrap"
                    >
                      {link.name}
                    </Link>
                 ))}
              </div>

              <div className="hidden md:flex items-center gap-2 xl:gap-4 flex-shrink-0">
                 <button onClick={() => setIsSearchActive(true)} aria-label="Search" className="text-gray-500 hover:text-blue-600 transition-colors p-2 hidden xl:block">
                   <Search size={20} />
                 </button>
                 <Link href="/contact" className="bg-blue-600 hover:bg-blue-700 text-white px-4 xl:px-5 py-2 xl:py-2.5 rounded-md text-sm font-semibold transition-colors shadow-sm whitespace-nowrap">
                   Contact Us
                 </Link>
              </div>
            </>
          ) : (
            <div className="flex-1 flex justify-end items-center animate-in fade-in slide-in-from-right-8 duration-300">
              <form onSubmit={handleSearchSubmit} className="relative w-full max-w-2xl px-4 flex items-center">
                <Search size={20} className="absolute left-8 lg:left-12 text-gray-400" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search resources, news, success stories..."
                  className="w-full bg-slate-50 border-2 border-blue-200 focus:border-blue-500 rounded-full py-3 px-12 lg:px-14 outline-none text-slate-800 transition-all font-medium"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute right-16 lg:right-20 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-full text-sm font-semibold transition-colors">
                  Search
                </button>
                <button 
                  type="button" 
                  onClick={() => setIsSearchActive(false)}
                  className="absolute right-6 lg:right-8 text-gray-400 hover:text-slate-700 p-2"
                >
                  <X size={20} />
                </button>
                {searchQuery.trim() !== "" && (
                  <div className="absolute top-16 left-4 lg:left-8 right-4 lg:right-8 bg-white shadow-2xl rounded-xl border border-slate-200 p-4 z-50 max-h-[70vh] overflow-y-auto">
                    {isSearching ? (
                      <div className="p-4 text-center text-slate-500 font-medium">Searching our repository...</div>
                    ) : searchResults.length > 0 ? (
                      <div className="flex flex-col gap-3">
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Search Results ({searchResults.length})</div>
                        {searchResults.map((res: any) => (
                          <Link 
                            key={res.id} 
                            href={res.link} 
                            className="p-3 bg-slate-50 hover:bg-blue-50 rounded-lg transition border border-slate-100 flex flex-col gap-1 group block"
                            onClick={() => setIsSearchActive(false)}
                          >
                            <div className="flex items-center gap-2">
                              <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">{res.type}</span>
                              <span className="font-semibold text-slate-800 group-hover:text-blue-700 transition">{res.title}</span>
                            </div>
                            <span className="text-xs text-slate-500 line-clamp-1">{res.description}</span>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 text-center text-slate-500 font-medium">No results found for "{searchQuery}"</div>
                    )}
                  </div>
                )}
              </form>
            </div>
          )}

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-4">
             <button onClick={() => setIsSearchActive(!isSearchActive)} aria-label="Search" className="text-gray-500">
               <Search size={20} />
             </button>
             <button
               onClick={() => setIsMenuOpen(!isMenuOpen)}
               className="text-gray-500 hover:text-blue-600"
             >
                <Menu size={24} />
             </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-3 py-3">
               <Link href="/contact" className="w-full block text-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors">
                 Contact Vidatha Centre
               </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
