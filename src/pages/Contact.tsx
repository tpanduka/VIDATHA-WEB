import React, { useState } from "react";
import { Link } from "wouter";
import { Mail, MapPin, Phone, MessageSquare, AlertCircle, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    formType: "general_inquiry",
    name: "",
    email: "",
    message: "",
    consent: false
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, requiredAction: "user_submitted_form" }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Submission failed");
      }

      setStatus("success");
      setFormData({ formType: "general_inquiry", name: "", email: "", message: "", consent: false });
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Contact Us</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Get in touch with the Ministry of Science and Technology, or submit inquiries relating to the Vidatha Programme.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Contact Details Panel */}
          <div className="lg:col-span-1 bg-blue-900 rounded-2xl p-8 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <MapPin className="text-blue-300" /> Headquarters
              </h2>
              <div className="space-y-6 text-blue-100">
                <div className="flex items-start gap-4">
                  <MapPin size={24} className="mt-1 opacity-70 flex-shrink-0" />
                  <p>Ministry of Science & Technology,<br/>3rd Floor, Sethsiripaya Stage II,<br/>Battaramulla, Sri Lanka</p>
                </div>
                <div className="flex items-center gap-4">
                  <Phone size={24} className="opacity-70 flex-shrink-0" />
                  <p>+94 11 2879 388</p>
                </div>
                <div className="flex items-center gap-4">
                  <Mail size={24} className="opacity-70 flex-shrink-0" />
                  <p>contact@vidatha.gov.lk</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 bg-blue-800 p-6 rounded-xl">
              <h3 className="font-semibold text-lg mb-2">Need local support?</h3>
              <p className="text-blue-200 text-sm mb-4">Reach out directly to your nearest district Vidatha Centre.</p>
              <Link href="/centres" className="inline-block bg-white text-blue-900 px-4 py-2 rounded-md text-sm font-bold shadow hover:bg-gray-100 transition">
                Find a Centre
              </Link>
            </div>
          </div>

          {/* Contact Form Panel */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-10">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <MessageSquare className="text-blue-600" /> Send an Inquiry
            </h2>
            
            {status === "success" ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center text-green-800">
                <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-green-500" />
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p>Your inquiry has been safely routed to the relevant officers. We will get back to you shortly.</p>
                <button onClick={() => setStatus("idle")} className="mt-6 text-blue-600 font-semibold hover:underline">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {status === "error" && (
                  <div className="bg-red-50 text-red-700 p-4 rounded-lg flex items-start gap-3 border border-red-200">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Inquiry Type *</label>
                    <select 
                      required
                      className="w-full border-slate-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-3"
                      value={formData.formType}
                      onChange={(e) => setFormData({...formData, formType: e.target.value})}
                    >
                      <option value="general_inquiry">General Inquiry</option>
                      <option value="service_request">Service Request</option>
                      <option value="feedback">Website Feedback</option>
                      <option value="training_registration">Training/Event Registration</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                    <input 
                      type="text" 
                      required
                      className="w-full border-slate-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-3"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
                  <input 
                    type="email" 
                    required
                    className="w-full border-slate-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-3"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Your Message *</label>
                  <textarea 
                    rows={5}
                    required
                    className="w-full border-slate-300 rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 bg-slate-50 border p-3"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Provide details about your request..."
                  ></textarea>
                </div>

                <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <input 
                    type="checkbox" 
                    id="consent"
                    required
                    checked={formData.consent}
                    onChange={(e) => setFormData({...formData, consent: e.target.checked})}
                    className="mt-1 text-blue-600 focus:ring-blue-500 rounded border-slate-300 w-4 h-4"
                  />
                  <label htmlFor="consent" className="text-sm text-slate-600 leading-relaxed">
                    <strong>Privacy Notice & Consent:</strong> I agree that my submitted data will be handled securely and utilized by the Vidatha Programme solely for addressing this inquiry.
                  </label>
                </div>

                <button 
                  type="submit" 
                  disabled={status === "loading"}
                  className="w-full bg-blue-600 text-white font-bold text-lg py-4 rounded-xl shadow-md hover:bg-blue-700 transition disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? "Submitting Inquiry securely..." : "Submit Inquiry"}
                </button>
                
                <p className="text-xs text-center text-slate-400 mt-4">Protected by secure roles & spam protection algorithms.</p>
              </form>
            )}
          </div>
        </div>
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 bg-blue-600 text-white p-4 rounded-t-lg">Vidatha Unit</h2>
          <div className="overflow-x-auto bg-white rounded-b-lg shadow-sm border border-slate-200 border-t-0">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-blue-800 text-white">
                  <th className="p-4 font-semibold border-b border-blue-700">Name & Designation</th>
                  <th className="p-4 font-semibold border-b border-blue-700">Telephone Number</th>
                  <th className="p-4 font-semibold border-b border-blue-700">Hand Phone</th>
                  <th className="p-4 font-semibold border-b border-blue-700">Fax Number</th>
                  <th className="p-4 font-semibold border-b border-blue-700">E-Mail</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <div className="font-bold">Mr. P. M. P. K. Karunarathna</div>
                    <div className="text-sm italic text-slate-500">Director</div>
                  </td>
                  <td className="p-4">+94 112 331 394</td>
                  <td className="p-4">+94 718 018 663</td>
                  <td className="p-4"></td>
                  <td className="p-4 text-blue-600">dir_vidatha@most.gov.lk</td>
                </tr>
                <tr className="border-b border-slate-100 bg-slate-50 hover:bg-slate-100 transition-colors">
                  <td className="p-4">
                    <div className="font-bold">Ms. H.G. Jayasamara</div>
                    <div className="text-sm italic text-slate-500">Deputy Director</div>
                  </td>
                  <td className="p-4">+94 112 331 356</td>
                  <td className="p-4">+94 716 858 161</td>
                  <td className="p-4"></td>
                  <td className="p-4 text-blue-600">ad_vidatha@most.gov.lk</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <div className="font-bold">Ms. S. K. S. Aravindi</div>
                    <div className="text-sm italic text-slate-500">Assistant Director</div>
                  </td>
                  <td className="p-4"></td>
                  <td className="p-4">+94 710 440 751</td>
                  <td className="p-4"></td>
                  <td className="p-4 text-blue-600">ad_vidatha_ss@most.gov.lk</td>
                </tr>
                <tr className="border-b border-slate-100 bg-slate-50 hover:bg-slate-100 transition-colors">
                  <td className="p-4">
                    <div className="font-bold">Ms. G. P. G. G. Karunarathne</div>
                    <div className="text-sm italic text-slate-500">Administrative Officer</div>
                  </td>
                  <td className="p-4">+94 112 331 166</td>
                  <td className="p-4">+94 714 412 851</td>
                  <td className="p-4"></td>
                  <td className="p-4 text-blue-600">ao_vidatha@most.gov.lk</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
