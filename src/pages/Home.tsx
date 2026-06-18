import { Link } from "wouter";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, MapPin, Lightbulb, GraduationCap, Building2, Atom, TestTube } from "lucide-react";
import React, { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [expandedNewsId, setExpandedNewsId] = useState<number | null>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 250]);

  useEffect(() => {
    fetch('/api/home')
      .then(res => res.json())
      .then(d => setData(d));
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <motion.section 
        id="hero-section" 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden bg-blue-900 text-white py-24 md:py-32 px-4 sm:px-8 min-h-[600px] flex flex-col justify-center items-center"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <motion.img 
            style={{ y }}
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-[120%] object-cover -mt-[10%]"
          />
          <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/40"></div>
        </div>

        {/* Background Graphic */}
        <div className="absolute inset-0 opacity-20 hidden lg:block">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-400 rounded-full mix-blend-overlay filter blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8 bg-black/30 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-2 text-cyan-300 font-medium tracking-wide text-sm bg-blue-800/80 backdrop-blur-sm w-max px-3 py-1 rounded-full border border-blue-400/30">
                <Atom size={16} /> NATIONAL INNOVATION INITIATIVE
              </div>
              <h1 id="hero-headline" className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight drop-shadow-md">
                Empowering Communities through Science, Technology and Innovation
              </h1>
              <h2 className="text-lg md:text-xl font-bold tracking-[0.2em] text-cyan-100 uppercase drop-shadow-sm mt-4">
                Ministry of Science and Technology
              </h2>
              <p className="text-lg md:text-xl text-gray-100 max-w-2xl leading-relaxed drop-shadow-md mt-6">
                Vidatha connects communities, entrepreneurs, SMEs and innovators with practical technologies, training, incubation support and commercialization opportunities across Sri Lanka.
              </p>
              
              <div id="hero-buttons" className="flex flex-wrap gap-4 pt-4">
                <Link 
                  href="/centres"
                  className="bg-white text-blue-900 px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg flex items-center gap-2 group"
                >
                  <MapPin size={18} className="group-hover:-translate-y-1 transition-transform" /> Find Your Vidatha Centre
                </Link>
                <Link 
                  href="/services"
                  className="bg-blue-600 hover:bg-blue-500 border border-blue-500 text-white px-6 py-3 rounded-md font-semibold transition-all duration-300 hover:scale-105 flex items-center gap-2 group"
                >
                  Explore Services <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20 hover:bg-white/20 transition cursor-default">
                    <TestTube className="w-10 h-10 text-cyan-300 mb-4" />
                    <h3 className="font-bold text-lg mb-2">Technology Transfer</h3>
                    <p className="text-sm text-blue-100">Access to standard operating procedures and technical manuals.</p>
                  </div>
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400&h=300" alt="Lab" className="rounded-2xl object-cover h-40 w-full shadow-lg" loading="lazy" />
                </div>
                <div className="space-y-4">
                  <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400&h=300" alt="Agriculture" className="rounded-2xl object-cover h-40 w-full shadow-lg" loading="lazy" />
                  <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20 hover:bg-white/20 transition cursor-default">
                    <Lightbulb className="w-10 h-10 text-yellow-400 mb-4" />
                    <h3 className="font-bold text-lg mb-2">SME Support</h3>
                    <p className="text-sm text-blue-100">Incubating grassroots innovations to market-ready products.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100">
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">{data?.stats?.centres || '260'}+</div>
            <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Vidatha Centres</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">{data?.stats?.districts || '25'}</div>
            <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Districts Covered</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">{data?.stats?.entrepreneurs || '15K'}+</div>
            <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Entrepreneurs Supported</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-600 mb-2">{data?.stats?.technologies || '120'}+</div>
            <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">Technologies Transferred</div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Featured Services</h2>
            <p className="mt-4 text-lg text-gray-600">Access targeted support for appropriate technologies, SME development, and rural enterprise innovation across our district network.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<TestTube className="w-8 h-8 text-blue-600" />}
              title="Technology Transfer"
              desc="Appropriate technology promotion, product/process improvement, and demonstration programmes for rural industries."
            />
            <ServiceCard 
              icon={<Lightbulb className="w-8 h-8 text-yellow-500" />}
              title="Entrepreneurship Development"
              desc="Guidance on business idea development, packaging, branding, and standard business registration processes."
            />
            <ServiceCard 
              icon={<GraduationCap className="w-8 h-8 text-green-600" />}
              title="Training Programmes"
              desc="Technical capacity building, SME awareness, IT skills, and quality standards training."
            />
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800">
              View All Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">Latest News & Events</h2>
              <p className="mt-2 text-gray-600">Updates from the Vidatha Programme and district centres.</p>
            </div>
            <Link href="/events" className="hidden md:block text-blue-600 font-semibold hover:underline">View All News</Link>
          </div>
          
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
            {data?.news?.map((item: any, index: number) => {
              const isExpanded = expandedNewsId === item.id;
              
              return (
              <motion.div 
                key={item.id} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setExpandedNewsId(isExpanded ? null : item.id)}
                className={`group border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow flex flex-col cursor-pointer snap-center shrink-0 w-[85vw] sm:w-[60vw] md:w-[400px] bg-gray-50`}
              >
                <div className="h-48 relative overflow-hidden shrink-0 bg-gray-300">
                  <img 
                    src={index % 2 === 0 ? "https://i.ibb.co/SwNYG416/715456103-1310544784592108-4681560332156420333-n.jpg" : "https://i.ibb.co/tr4PwsY/716537738-1310544754592111-9121471392946577441-n.jpg"} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className={`p-6 flex flex-col justify-start flex-grow ${isExpanded ? '' : 'h-64'}`}>
                  <div className="text-sm font-semibold tracking-wide text-blue-600 mb-2 uppercase">{item.date}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <div className={`text-gray-600 transition-all duration-300 ${isExpanded ? '' : 'line-clamp-4'}`}>
                    <p className="whitespace-pre-wrap">{item.summary}</p>
                  </div>
                  <div className="mt-auto pt-4 text-blue-600 font-medium text-sm flex items-center gap-1 group-hover:text-blue-800 transition-colors">
                    {isExpanded ? 'Show less' : 'Read more'} <ArrowRight size={14} className={`transform transition-transform ${isExpanded ? '-rotate-90' : 'group-hover:translate-x-1'}`} />
                  </div>
                </div>
              </motion.div>
            )})}
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition group">
      <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-50 transition border border-gray-100">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{desc}</p>
    </div>
  );
}
