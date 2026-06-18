import React, { useState, useEffect } from "react";
import { LayoutDashboard, FileText, Map, Users, Settings, LogOut, Plus, Edit, Trash2, DownloadCloud, Inbox } from "lucide-react";
import { Link } from "wouter";
import { exportToCSV } from "../utils/csvExport";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("news");
  const [news, setNews] = useState<any[]>([]);

  // Mock Form Submissions
  const mockSubmissions = [
    { id: 101, type: "Service Request", name: "Sunil Perera", email: "sunil@example.com", status: "Pending", date: "2026-06-18" },
    { id: 102, type: "General Inquiry", name: "Kamali Silva", email: "kamali@company.lk", status: "Resolved", date: "2026-06-17" },
    { id: 103, type: "Training Registration", name: "Ajith Kumara", email: "ajithk@mail.com", status: "Action Required", date: "2026-06-16" }
  ];

  useEffect(() => {
    fetch('/api/home').then(res => res.json()).then(d => setNews(d.news || []));
  }, []);

  const handleExportForms = () => {
    exportToCSV(mockSubmissions, "vidatha_form_submissions.csv");
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Admin Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-4 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center gap-2 mb-2">
             <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center font-bold">V</div>
             <span className="font-bold text-lg tracking-tight">Vidatha Admin</span>
          </div>
          <div className="text-xs text-slate-400">Logged in as: Super Admin</div>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" isActive={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
            <NavItem icon={<FileText size={18} />} label="News & Events" isActive={activeTab === 'news'} onClick={() => setActiveTab('news')} />
            <NavItem icon={<Map size={18} />} label="Vidatha Centres" isActive={activeTab === 'centres'} onClick={() => setActiveTab('centres')} />
            <NavItem icon={<Inbox size={18} />} label="Form Submissions" isActive={activeTab === 'forms'} onClick={() => setActiveTab('forms')} />
            <NavItem icon={<Users size={18} />} label="Users & Roles" isActive={activeTab === 'users'} onClick={() => setActiveTab('users')} />
            <NavItem icon={<Settings size={18} />} label="System Settings" isActive={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
          </ul>
        </nav>
        
        <div className="p-4 border-t border-slate-800">
          <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition w-full p-2 rounded hover:bg-slate-800">
            <LogOut size={18} />
            <span>Return to Site</span>
          </Link>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center z-10">
          <h2 className="text-xl font-bold text-slate-800 capitalize">{activeTab.replace('-', ' ')} Management</h2>
          <div className="flex gap-4">
             <div className="px-3 py-1 bg-green-100 text-green-800 text-sm font-semibold rounded-full border border-green-200">System Online</div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 bg-slate-50">
          {activeTab === 'news' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-slate-800">All News Items</h3>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium flex items-center gap-2 shadow-sm">
                  <Plus size={16} /> Add New Article
                </button>
              </div>

              <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b text-slate-600 text-sm uppercase tracking-wider">
                      <th className="p-4 font-medium">Title</th>
                      <th className="p-4 font-medium">Date</th>
                      <th className="p-4 font-medium">Status</th>
                      <th className="p-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {news.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/50">
                        <td className="p-4 font-medium text-slate-900">{item.title}</td>
                        <td className="p-4 text-slate-500">{item.date}</td>
                        <td className="p-4">
                           <span className="px-2 py-1 bg-blue-50 text-blue-700 font-medium text-xs rounded border border-blue-100">Published</span>
                        </td>
                        <td className="p-4 text-right">
                          <button className="p-2 text-slate-400 hover:text-blue-600 transition"><Edit size={16} /></button>
                          <button className="p-2 text-slate-400 hover:text-red-600 transition"><Trash2 size={16} /></button>
                        </td>
                      </tr>
                    ))}
                    {news.length === 0 && (
                      <tr><td colSpan={4} className="p-8 text-center text-slate-500">No news articles found.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
              
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex items-start gap-3">
                <div className="text-amber-800">
                  <p className="font-semibold mb-1">Demo Mode Note</p>
                  <p className="text-sm">This is a mock admin dashboard. In a production environment, this would integrate with a headless CMS or full backend database to manage users, roles, translations, and multi-media content across the Vidatha platform.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'forms' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-slate-800">Form Submissions</h3>
                <button 
                  onClick={handleExportForms}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded font-medium flex items-center gap-2 shadow-sm"
                >
                  <DownloadCloud size={16} /> Export to CSV
                </button>
              </div>

              <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b text-slate-600 text-sm uppercase tracking-wider">
                      <th className="p-4 font-medium">Type</th>
                      <th className="p-4 font-medium">Name</th>
                      <th className="p-4 font-medium">Email</th>
                      <th className="p-4 font-medium">Date</th>
                      <th className="p-4 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {mockSubmissions.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/50">
                        <td className="p-4 font-medium text-slate-900">{item.type}</td>
                        <td className="p-4 text-slate-700">{item.name}</td>
                        <td className="p-4 text-slate-500">{item.email}</td>
                        <td className="p-4 text-slate-500">{item.date}</td>
                        <td className="p-4">
                           <span className={`px-2 py-1 font-medium text-xs rounded border ${
                             item.status === 'Resolved' ? 'bg-green-50 text-green-700 border-green-200' : 
                             item.status === 'Pending' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-red-50 text-red-700 border-red-200'
                           }`}>
                             {item.status}
                           </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {activeTab !== 'news' && activeTab !== 'forms' && (
             <div className="flex flex-col items-center justify-center h-full text-slate-400">
               <Settings size={48} className="mb-4 opacity-20" />
               <p className="text-lg font-medium">{activeTab} module is under construction.</p>
             </div>
          )}
        </main>
      </div>
    </div>
  );
}

function NavItem({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <li>
      <button 
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors ${isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
      >
        {icon}
        {label}
      </button>
    </li>
  );
}
