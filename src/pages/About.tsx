import { Milestone, Users, Target } from "lucide-react";

export default function About() {
  return (
    <div className="bg-white">
      <div className="bg-blue-900 py-20 px-4 sm:px-6 lg:px-8 text-white text-center">
        <h1 className="text-4xl font-bold mb-4">About Vidatha Programme</h1>
        <p className="text-xl text-blue-100 max-w-3xl mx-auto">Connecting rural communities with science and technology for sustainable economic growth.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="bg-blue-50 border border-blue-100 p-10 rounded-3xl relative overflow-hidden">
            <Target className="absolute -right-6 -top-6 w-32 h-32 text-blue-100 opacity-50" />
            <h2 className="text-2xl font-bold text-blue-900 mb-4 relative z-10">Our Vision</h2>
            <p className="text-lg text-blue-800 leading-relaxed font-medium relative z-10">
              "To be the premier national network empowering rural communities through science, technology and innovation to achieve sustainable prosperity."
            </p>
          </div>
          <div className="bg-green-50 border border-green-100 p-10 rounded-3xl relative overflow-hidden">
             <Milestone className="absolute -right-6 -top-6 w-32 h-32 text-green-100 opacity-50" />
            <h2 className="text-2xl font-bold text-green-900 mb-4 relative z-10">Our Mission</h2>
            <p className="text-lg text-green-800 leading-relaxed font-medium relative z-10">
              "To facilitate technology transfer, foster entrepreneurship, and promote grassroots innovation through a district-level service network, transforming local resources into value-added products."
            </p>
          </div>
        </div>

        {/* Objectives */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Strategic Objectives</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Promote technology transfer to rural communities",
              "Support SMEs and entrepreneurs",
              "Encourage innovation and value addition",
              "Facilitate commercialization of appropriate technologies",
              "Strengthen district-level science and technology services",
              "Build partnerships with universities and industry"
            ].map((obj, i) => (
              <div key={i} className="flex items-start gap-4 p-6 border rounded-xl hover:shadow-md transition bg-white">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">
                  {i + 1}
                </div>
                <p className="font-semibold text-gray-800">{obj}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Organizational Structure Placeholder */}
        <div className="bg-gray-50 rounded-3xl p-12 text-center border mb-24">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Organizational Structure</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">The Vidatha Programme operates through a structured network from the Ministry level down to district and divisional centres.</p>
          <div className="bg-white border rounded-xl p-8 max-w-4xl mx-auto border-dashed border-gray-300">
            <p className="text-gray-500 font-medium">[ Interactive Organizational Chart Visualization ]</p>
          </div>
        </div>

        {/* Ministry and Vidatha Programme Contact Information */}
        <div className="bg-white border rounded-3xl p-12 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Role of Vidatha & Ministry Support</h2>
            <p className="text-gray-600 max-w-2xl text-lg mb-4">
              As a regional STI hub network, Vidatha is the primary bridge connecting rural entrepreneurs with national scientific capabilities. Our centres are strategically located to identify local resources and upgrade them through technology.
            </p>
            <p className="text-gray-600 max-w-2xl text-lg">
              <strong>Ministry Contact:</strong><br/>
              Ministry of Science, Technology and Research<br/>
              3rd Floor, Sethsiripaya Stage II, Battaramulla.<br/>
              Tel: +94 11 2879 388
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
