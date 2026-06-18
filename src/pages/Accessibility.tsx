import React from "react";
import { Accessibility, Eye, MonitorOff, HelpCircle } from "lucide-react";

export function AccessibilityStatement() {
  return (
    <div className="min-h-screen bg-slate-50 pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Accessibility className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Accessibility Statement</h1>
          <p className="text-xl text-slate-600">
            Committed to an inclusive digital experience for all users.
          </p>
          <div className="mt-4 text-sm text-slate-500">
            Last Updated: June 2026
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12 space-y-10 text-slate-700 leading-relaxed text-lg">
          
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Eye className="text-blue-500" /> 1. Our Commitment
            </h2>
            <p>
              The <strong>Vidatha Programme</strong> is dedicated to ensuring that its digital services are 
              accessible to the widest possible audience, regardless of technology or ability. We are 
              actively working to increase the accessibility and usability of our website and, in doing so, 
              adhere to many of the available standards and guidelines.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MonitorOff className="text-blue-500" /> 2. Standards and Compliance
            </h2>
            <p className="mb-4">
              We endeavor to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 level AA. 
              These guidelines explain how to make web content more accessible for people with disabilities. 
              Conformance with these guidelines will help make the web more user-friendly for all people.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Text Alternatives:</strong> Providing alternatives for non-text content.</li>
              <li><strong>Adaptable:</strong> Creating content that can be presented in different ways without losing information or structure.</li>
              <li><strong>Navigable:</strong> Providing ways to help users navigate, find content, and determine where they are.</li>
              <li><strong>Readable:</strong> Making text content readable and understandable.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <HelpCircle className="text-blue-500" /> 3. Feedback and Assistance
            </h2>
            <p className="mb-4">
              We are continually seeking out solutions that will bring all areas of the site up to the same level 
              of overall web accessibility. In the meantime should you experience any difficulty in accessing the 
              Vidatha Programme website, please don't hesitate to contact us.
            </p>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-2">Contact for Accessibility Requests:</h3>
              <div className="text-base space-y-1">
                <p><strong>Email:</strong> accessibility@vidatha.gov.lk</p>
                <p><strong>Phone:</strong> +94 11 234 5678</p>
                <p><strong>Address:</strong> 3rd Floor, Sethsiripaya Stage II, Battaramulla.</p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
