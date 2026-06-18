import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export function SuccessStories() {
  const [stories, setStories] = useState<any>(null);
  const [expandedStoryId, setExpandedStoryId] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/success-stories")
      .then((res) => res.json())
      .then((data) => setStories(data));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Success Stories
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Discover how Vidatha has transformed local businesses and empowered entrepreneurs across the country.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories?.map((item: any, index: number) => {
            const isExpanded = expandedStoryId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setExpandedStoryId(isExpanded ? null : item.id)}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-200 overflow-hidden cursor-pointer flex flex-col transition-all duration-300 transform"
              >
                <div className="h-48 relative overflow-hidden shrink-0 bg-slate-100">
                  <img
                    src={index % 2 === 0 ? "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400&h=300" : "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&q=80&w=400&h=300"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
                    Success Story
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="text-sm font-medium tracking-wide text-amber-600 mb-2 uppercase">{item.date}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-700 transition-colors">{item.title}</h3>
                  <div className={`text-slate-600 transition-all duration-300 ${isExpanded ? '' : 'line-clamp-4'} mb-4`}>
                    <p className="whitespace-pre-wrap">{item.summary}</p>
                  </div>
                  
                  <div className="mt-auto pt-4 text-amber-600 font-medium text-sm flex items-center gap-1 group-hover:text-amber-800 transition-colors border-t border-slate-100">
                    {isExpanded ? 'Show less' : 'Read full story'} <ArrowRight size={14} className={`transform transition-transform ${isExpanded ? '-rotate-90' : 'group-hover:translate-x-1'}`} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
