import React from "react";
import { Shield, Lock, FileText, Database } from "lucide-react";

export function Privacy() {
  return (
    <div className="min-h-screen bg-slate-50 pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 text-center">
          <Shield className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Privacy Policy</h1>
          <p className="text-xl text-slate-600">
            Commitment to protecting your data and maintaining trust.
          </p>
          <div className="mt-4 text-sm text-slate-500">
            Last Updated: June 2026
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12 space-y-10 text-slate-700 leading-relaxed text-lg">
          
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <FileText className="text-blue-500" /> 1. Overview
            </h2>
            <p>
              The <strong>Vidatha Programme</strong>, under the Ministry of Science, Technology and Research, 
              is committed to ensuring the privacy and security of the personal data of its citizens, 
              entrepreneurs, and partners. This policy outlines how we collect, use, and protect your 
              information when you interact with our digital platforms and district centres.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Database className="text-blue-500" /> 2. Information We Collect
            </h2>
            <p className="mb-4">We collect necessary information to facilitate technology transfer and provide relevant services:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Contact Information:</strong> Names, email addresses, phone numbers, and physical addresses submitted via digital forms.</li>
              <li><strong>Service Requests:</strong> Details relating to business requirements, technology requests, and training applications.</li>
              <li><strong>Usage Data:</strong> Anonymous browsing metrics, cookies, and system data for improving website accessibility and performance.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Lock className="text-blue-500" /> 3. How We Use and Protect Your Data
            </h2>
            <p className="mb-4">
              Your personal data is strictly used for fulfilling the specific public services you requested. 
              Submissions are securely routed to corresponding Vidatha Unit officers through verified institutional channels.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Data will <strong>not</strong> be sold or leased to external third parties.</li>
              <li>Access to submitted forms is scoped and highly restricted based on administrative roles.</li>
              <li>We employ endpoint encryption and secure storage practices ensuring data residency compliances.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Shield className="text-blue-500" /> 4. Cookies and Consent
            </h2>
            <p>
              Our website uses basic cookies to remember preferences, manage sessions, and gather analytics. By engaging 
              with our platform and explicitly agreeing via our footer consent banner, you accept our standard data collection 
              practices to enhance user experience.
            </p>
          </section>

          <section className="bg-slate-50 p-6 rounded-xl border border-slate-100 mt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-2">5. Contact and Queries</h2>
            <p className="text-base text-slate-600">
              For privacy-related concerns or requests to remove your data, please contact the Director of the Vidatha Unit at:
            </p>
            <div className="mt-4 text-base">
              <strong>Email:</strong> dir_vidatha@most.gov.lk<br />
              <strong>Address:</strong> 3rd Floor, Sethsiripaya Stage II, Battaramulla.
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
