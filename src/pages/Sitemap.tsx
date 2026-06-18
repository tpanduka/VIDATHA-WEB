import React from "react";
import { Map, Link2 } from "lucide-react";
import { Link } from "wouter";

export function SiteMap() {
  const sections = [
    {
      title: "Main Navigation",
      links: [
        { name: "Home", path: "/" },
        { name: "About Vidatha", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Vidatha Centres", path: "/centres" },
        { name: "Contact Us", path: "/contact" },
      ]
    },
    {
      title: "Resources & Information",
      links: [
        { name: "Technology Repository", path: "/repository" },
        { name: "Success Stories", path: "/success-stories" },
        { name: "Incubation Centres", path: "/incubation" },
        { name: "Events & Exhibitions", path: "/events" },
        { name: "Media Centre", path: "/media" },
        { name: "Resource Centre", path: "/resources" },
      ]
    },
    {
      title: "Legal & Accessibility",
      links: [
        { name: "Privacy Policy", path: "/privacy" },
        { name: "Accessibility Statement", path: "/accessibility" },
        { name: "Sitemap", path: "/sitemap" },
      ]
    },
    {
      title: "Administration",
      links: [
        { name: "Admin Dashboard", path: "/admin" },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Map className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Sitemap</h1>
          <p className="text-xl text-slate-600">
            Navigate through all sections of the Vidatha Programme portal.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-xl font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2 flex items-center gap-2">
                  <Link2 className="text-blue-500 w-5 h-5" /> {section.title}
                </h2>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.path}
                        className="text-slate-600 hover:text-blue-600 hover:underline transition-colors flex flex-col"
                      >
                        {link.name}
                        <span className="text-xs text-slate-400 font-mono mt-0.5">{link.path}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
}
