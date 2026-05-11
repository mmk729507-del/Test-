import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Send, Phone, Mail, MapPin, Check, Loader2 } from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType, isConfigured } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      fullName: String(formData.get('fullName') || ''),
      email: String(formData.get('email') || ''),
      phoneNumber: String(formData.get('phoneNumber') || ''),
      solutionArea: String(formData.get('solutionArea') || ''),
      brief: String(formData.get('brief') || ''),
      createdAt: isConfigured ? serverTimestamp() : new Date(),
      status: 'new'
    };

    try {
      if (isConfigured) {
        const path = 'leads';
        await addDoc(collection(db, path), data);
      } else {
        // Simulated delay for demo mode
        await new Promise(resolve => setTimeout(resolve, 800));
        console.log("Demo Mode: Lead data captured locally", data);
        
        // Optionally save to localStorage for Admin Panel demo
        const localLeads = JSON.parse(localStorage.getItem('mmk_leads') || '[]');
        localLeads.push({ ...data, id: Math.random().toString(36).substr(2, 9), createdAt: new Date().toISOString() });
        localStorage.setItem('mmk_leads', JSON.stringify(localLeads));
      }
      
      setSubmitted(true);
      formRef.current?.reset();
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      if (isConfigured) {
        handleFirestoreError(error, OperationType.WRITE, 'leads');
      } else {
        console.error("Demo Mode Submission Error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24" id="contact">
      <div className="max-w-7xl mx-auto px-10">
        <div className="bg-dark rounded-[3rem] overflow-hidden shadow-2xl relative border border-white/5">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-6 p-12 lg:p-20 text-white flex flex-col justify-center relative overflow-hidden">
              <div className="absolute inset-0 gradient-dark opacity-40 z-0" />
              <motion.div
                className="relative z-10"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="label-mono mb-6 text-secondary/80">
                  <span className="bg-secondary/40" /> Partnership
                </div>
                <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-[0.95] tracking-tight">
                  Let’s Build Your <br /><span className="text-secondary">AI Solution</span>
                </h2>
                <p className="text-white/60 mb-12 text-lg leading-relaxed max-w-md font-medium">
                  Ready to optimize your operations? Fill out the form and our strategist will reach out within 24 hours.
                </p>

                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary">
                      <Mail size={24} />
                    </div>
                    <div>
                      <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-extrabold">Email Us</div>
                      <div className="font-bold text-lg">info@mmk-eg.com</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary">
                      <Phone size={24} />
                    </div>
                    <div>
                      <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-extrabold">Call Us</div>
                      <div className="font-bold text-lg">+1 (555) 000-TECH</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-6 p-12 lg:p-20 bg-slate-900/50 backdrop-blur-xl border-l border-white/5">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-extrabold text-white/40 uppercase tracking-widest">Full Name</label>
                  <input 
                    required
                    name="fullName"
                    type="text" 
                    placeholder="e.g. John Doe" 
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 text-slate-900 font-semibold placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-secondary transition-all shadow-lg" 
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-extrabold text-white/40 uppercase tracking-widest">Company Email</label>
                    <input 
                      required
                      name="email"
                      type="email" 
                      placeholder="e.g. john@company.com" 
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 text-slate-900 font-semibold placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-secondary transition-all shadow-lg" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-extrabold text-white/40 uppercase tracking-widest">Phone Number</label>
                    <input 
                      required
                      name="phoneNumber"
                      type="tel" 
                      placeholder="e.g. +1 (555) 000-0000" 
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 text-slate-900 font-semibold placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-secondary transition-all shadow-lg" 
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-[10px] font-extrabold text-white/40 uppercase tracking-widest">AI Solution Area</label>
                  <select 
                    name="solutionArea" 
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-secondary transition-all cursor-pointer shadow-lg"
                  >
                    <option className="text-slate-900 bg-white">Process Automation</option>
                    <option className="text-slate-900 bg-white">Custom AI Development</option>
                    <option className="text-slate-900 bg-white">Data Analytics</option>
                    <option className="text-slate-900 bg-white">Conversational AI</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-extrabold text-white/40 uppercase tracking-widest">Project Brief</label>
                  <textarea 
                    required
                    name="brief"
                    rows={4} 
                    placeholder="Tell us about your automation goals..." 
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-4 text-slate-900 font-semibold placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-secondary transition-all resize-none shadow-lg" 
                  />
                </div>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-5 rounded-xl font-extrabold text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${
                    submitted ? 'bg-green-500 text-white' : 'bg-secondary text-primary shadow-2xl shadow-secondary/20 hover:bg-[#00e0ff]'
                  }`}
                  disabled={submitted || loading}
                >
                  {submitted ? (
                    <>
                      <Check size={20} />
                      Consultation Booked
                    </>
                  ) : loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Get Free Quote
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
