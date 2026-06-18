import React, { useState } from "react";
import { Search, Filter, Cpu, Leaf, Zap, Droplets, ArrowRight } from "lucide-react";

const technologies = [
  {
    id: 1,
    title: "Low-Cost Mushroom Cultivation",
    category: "Agriculture",
    icon: <Leaf className="w-6 h-6 text-green-500" />,
    description: "A complete method for cultivating oyster mushrooms using locally available agricultural waste."
  },
  {
    id: 2,
    title: "Solar-Powered Water Pumping",
    category: "Energy",
    icon: <Zap className="w-6 h-6 text-yellow-500" />,
    description: "An affordable setup for off-grid water pumping, reducing agricultural fuel dependencies."
  },
  {
    id: 3,
    title: "Coconut Shell Charcoal Briquettes",
    category: "Manufacturing",
    icon: <Cpu className="w-6 h-6 text-slate-500" />,
    description: "Technology to convert waste coconut shells into high-value charcoal briquettes for export."
  },
  {
    id: 4,
    title: "Banana Fiber Extraction",
    category: "Textiles",
    icon: <Droplets className="w-6 h-6 text-blue-500" />,
    description: "Simple machinery and process guidelines for extracting fine fibers from banana pseudostems."
  },
  {
    id: 5,
    title: "Fruit Pulp Preservation",
    category: "Food Processing",
    icon: <Leaf className="w-6 h-6 text-orange-500" />,
    description: "Extended shelf-life techniques for local fruits like mango and papaya, minimizing seasonal waste."
  },
  {
    id: 6,
    title: "Organic Fertilizer Production",
    category: "Agriculture",
    icon: <Leaf className="w-6 h-6 text-green-500" />,
    description: "Standardized composting and liquid fertilizer formulation from municipal and farm waste."
  }
];

const categories = ["All categories", "Agriculture", "Energy", "Manufacturing", "Textiles", "Food Processing"];

export function Repository() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All categories");

  const filteredTech = technologies.filter(tech => {
    const matchesSearch = tech.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tech.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All categories" || tech.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-16 pb-16">
      {/* Header section */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
            Technology Repository
          </h1>
          <p className="text-lg sm:text-xl text-blue-200 max-w-3xl mx-auto">
            Explore ready-to-transfer technologies developed by national research institutes, 
            tailored for small and medium enterprises (SMEs) to scale and innovate.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-xl shadow-md p-6 sm:p-8 flex flex-col md:flex-row gap-4 justify-between items-center relative z-10 border border-slate-100">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search technologies..." 
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap gap-2 w-full md:w-auto items-center">
            <Filter className="text-slate-400 w-5 h-5 mr-1" />
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  activeCategory === cat 
                  ? "bg-blue-600 text-white" 
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTech.map(tech => (
            <div key={tech.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow flex flex-col group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                  {tech.icon}
                </div>
                <div>
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-1 rounded">
                    {tech.category}
                  </span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                {tech.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                {tech.description}
              </p>
              
              <button className="mt-auto flex items-center justify-center gap-2 w-full py-3 px-4 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-lg text-slate-700 font-semibold transition-colors group-hover:text-blue-700">
                View Details
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
          
          {filteredTech.length === 0 && (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-20 bg-white rounded-2xl border border-slate-200 border-dashed">
              <p className="text-slate-500 font-medium">No technologies found matching your criteria.</p>
              <button 
                onClick={() => { setSearchQuery(""); setActiveCategory("All categories"); }}
                className="mt-4 text-blue-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
