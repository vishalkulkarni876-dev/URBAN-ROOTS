'use client';

import React, { useState } from 'react';
import { Mail, Linkedin, ShieldCheck, Send, CheckCircle2, ExternalLink } from 'lucide-react';
import { personalProfile } from '@/lib/portfolio-data';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Recruiting Inquiry / General Correspondence',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitted(true);
  };

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <div className="border-b border-[#E5DFD3] pb-8 space-y-2">
        <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
          <Mail className="w-4 h-4" />
          <span>Correspondence Desk</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14191F] tracking-tight">
          Get in Touch
        </h1>
        <p className="text-sm sm:text-base text-[#47505B] max-w-2xl leading-relaxed">
          Open to executive conversations with management recruiters, strategic project collaborators, and academic faculty.
        </p>
      </div>

      {/* Privacy Policy Strip */}
      <div className="bg-[#F6EFE2]/75 border border-[#E3D4B4] rounded-2xl p-5 text-xs text-[#5E451B] space-y-1.5 shadow-2xs">
        <div className="flex items-center gap-2 font-mono font-semibold text-[#14191F] uppercase tracking-widest text-[11px]">
          <ShieldCheck className="w-4 h-4 text-[#1E6B52]" />
          <span>Online Safety &amp; Etiquette Compliance</span>
        </div>
        <p className="leading-relaxed">
          In strict adherence to SB5111 Assignment 3 guidelines, this portfolio omits private phone numbers, residential addresses, government IDs (Aadhaar/PAN), and banking details. All correspondence is routed exclusively through verified email and LinkedIn.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Direct Channels */}
        <div className="md:col-span-5 space-y-4">
          <div className="bg-white border border-[#E5DFD3] rounded-2xl p-6 shadow-xs space-y-5">
            <h2 className="text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
              Verified Digital Channels
            </h2>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <span className="text-[#6E7782] block text-[10px] font-mono uppercase font-semibold">
                  Email Address
                </span>
                <a
                  href={`mailto:${personalProfile.email}`}
                  className="font-semibold text-[#14191F] hover:text-[#16423C] transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-[#A67C37]" />
                  <span>{personalProfile.email}</span>
                </a>
              </div>

              <div className="space-y-1 pt-3 border-t border-[#E5DFD3]">
                <span className="text-[#6E7782] block text-[10px] font-mono uppercase font-semibold">
                  Professional Network
                </span>
                <a
                  href={personalProfile.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#14191F] hover:text-[#16423C] transition-colors flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-[#A67C37]" />
                    <span>LinkedIn Profile</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#6E7782]" />
                </a>
              </div>

              <div className="space-y-1 pt-3 border-t border-[#E5DFD3]">
                <span className="text-[#6E7782] block text-[10px] font-mono uppercase font-semibold">
                  Academic Affiliation
                </span>
                <p className="text-[#14191F] font-medium">
                  {personalProfile.programme} · {personalProfile.batch}
                </p>
                <p className="text-[#6E7782] text-[11px]">
                  Coursework: SB5111 Business Communication
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 bg-[#F3EFE6] border border-[#E5DFD3] rounded-2xl text-xs text-[#47505B]">
            <span className="font-semibold text-[#14191F] block mb-1">
              Response Timeframe
            </span>
            Recruiter inquiries and academic correspondences are typically answered within 24–48 business hours.
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-7 bg-white border border-[#E5DFD3] rounded-2xl p-6 sm:p-8 shadow-xs">
          {isSubmitted ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-12 h-12 bg-[#EBF5F0] text-[#1E6B52] border border-[#C6E2D6] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#14191F]">
                Inquiry Recorded
              </h3>
              <p className="text-xs sm:text-sm text-[#47505B] max-w-sm mx-auto leading-relaxed">
                Thank you, {formData.name}. Your note has been logged. I look forward to connecting via {formData.email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: '', email: '', subject: 'Recruiting Inquiry / General Correspondence', message: '' });
                }}
                className="mt-4 px-5 py-2 text-xs font-semibold text-[#16423C] bg-[#F3EFE6] hover:bg-[#E5DFD3] rounded-full transition-colors"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="border-b border-[#E5DFD3] pb-3">
                <h3 className="font-serif text-xl font-semibold text-[#14191F]">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-[#6E7782] mt-0.5">
                  All inquiries are handled with professional confidentiality.
                </p>
              </div>

              <div>
                <label htmlFor="name" className="block text-[10px] font-mono font-semibold text-[#16423C] uppercase tracking-widest mb-1.5">
                  Your Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Jane Doe"
                  className="w-full px-4 py-2.5 text-xs bg-[#FAF8F4] border border-[#E5DFD3] rounded-xl text-[#14191F] focus:bg-white focus:border-[#16423C] outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[10px] font-mono font-semibold text-[#16423C] uppercase tracking-widest mb-1.5">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. jane.doe@company.com"
                  className="w-full px-4 py-2.5 text-xs bg-[#FAF8F4] border border-[#E5DFD3] rounded-xl text-[#14191F] focus:bg-white focus:border-[#16423C] outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-[10px] font-mono font-semibold text-[#16423C] uppercase tracking-widest mb-1.5">
                  Subject *
                </label>
                <select
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-[#FAF8F4] border border-[#E5DFD3] rounded-xl text-[#14191F] focus:bg-white focus:border-[#16423C] outline-none transition-colors"
                >
                  <option value="Recruiting Inquiry / General Correspondence">Recruiting Inquiry / General Correspondence</option>
                  <option value="SB5111 Coursework / Faculty Feedback">SB5111 Coursework / Faculty Feedback</option>
                  <option value="MBA Case Competition Collaboration">MBA Case Competition Collaboration</option>
                  <option value="Strategic Advisory / Project Discussion">Strategic Advisory / Project Discussion</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-[10px] font-mono font-semibold text-[#16423C] uppercase tracking-widest mb-1.5">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share the details of your inquiry..."
                  className="w-full p-4 text-xs bg-[#FAF8F4] border border-[#E5DFD3] rounded-xl text-[#14191F] focus:bg-white focus:border-[#16423C] outline-none transition-colors leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 bg-[#16423C] hover:bg-[#1E564E] text-[#FAF8F4] text-xs font-semibold rounded-full transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
