import { CheckCircle2, ChevronRight, Download } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const serviceCategories = [
    {
      title: "Technology Transfer",
      description: "Transferring appropriate technologies to rural communities to enhance productivity and value addition.",
      features: ["Appropriate technology promotion", "Product/process improvement", "Demonstration programmes", "Technical manuals"],
      color: "bg-blue-50 border-blue-200",
      textColor: "text-blue-800"
    },
    {
      title: "Entrepreneurship Development",
      description: "Identifying potential entrepreneurs and guiding them from business idea to market readiness.",
      features: ["Business idea development", "Packaging & branding support", "Business registration guidance", "Market linkages"],
      color: "bg-orange-50 border-orange-200",
      textColor: "text-orange-800"
    },
    {
      title: "Training Programmes",
      description: "Capacity building for SMEs, youth, and communities through targeted skill development.",
      features: ["Technical training", "SME capacity building", "Quality & standards training", "ICT awareness"],
      color: "bg-green-50 border-green-200",
      textColor: "text-green-800"
    }
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 border-b">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Providing a comprehensive suite of science, technology, and business support services to empower rural enterprises.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-3 gap-8">
          {serviceCategories.map((service, idx) => (
            <div key={idx} className={`rounded-2xl border p-8 flex flex-col h-full ${service.color}`}>
              <h2 className={`text-2xl font-bold mb-4 ${service.textColor}`}>{service.title}</h2>
              <p className="text-gray-700 mb-8 flex-grow">{service.description}</p>
              
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <CheckCircle2 className={`w-5 h-5 flex-shrink-0 mt-0.5 ${service.textColor}`} />
                    <span className="text-gray-800 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`mt-auto w-full py-3 px-4 bg-white border border-gray-200 hover:border-gray-300 rounded-lg font-semibold flex items-center justify-center gap-2 shadow-sm transition`}>
                View Details <ChevronRight size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Resources Section in Services */}
        <div className="mt-24 bg-gray-900 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 opacity-20 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="relative z-10 md:w-2/3">
            <h2 className="text-3xl font-bold mb-4">Technology Repository & Resources</h2>
            <p className="text-gray-300 mb-8 text-lg">Access our centralized repository of technical manuals, standard operating procedures, and product development guides.</p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2">
                <Download size={18} /> Download Manuals
              </button>
              <button className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition">
                Browse Repository
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
