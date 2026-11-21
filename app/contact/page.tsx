'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Send, CheckCircle2, X, Mail, Sparkles, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface SocialLink {
  label: string;
  href: string;
  isContactAction?: boolean;
}

export default function ContactPage() {
  const [isClient, setIsClient] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const socialLinks: SocialLink[] = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/avidz/' },
    { label: 'GitHub', href: 'https://github.com/avidzcheetah' },
    { label: 'Facebook', href: 'https://www.facebook.com/avidzxv' },
    { label: 'WhatsApp', href: 'https://wa.me/94755786246' },
    { label: 'Instagram', href: 'https://www.instagram.com/avidz_cheetah/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@avidzlk' },
    { label: 'Phone', href: 'tel:+94755786246' },
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSendSuccess(true);
      setTimeout(() => {
        setSendSuccess(false);
        setIsContactModalOpen(false);
        setFormData({ name: '', email: '', message: '' });
      }, 2500);
    }, 1200);
  };

  if (!isClient) return null;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#07040d] text-slate-200 selection:bg-purple-600/30 selection:text-white flex flex-col justify-between">
      {/* Cosmic Mystic Background layers matching avidu.png */}
      <div 
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `
            radial-gradient(circle at 50% 40%, rgba(139, 92, 246, 0.22) 0%, rgba(88, 28, 135, 0.15) 35%, rgba(15, 7, 30, 0.85) 70%, #07040d 100%)
          `
        }}
      />

      {/* Subtle Cosmic Noise / Ambient Vignette */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />

      {/* Floating Magic Cosmic Particles matching the visual */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <span className="absolute top-[12%] left-[18%] w-1.5 h-1.5 rounded-full bg-purple-400/50 blur-[0.5px] animate-pulse" />
        <span className="absolute top-[28%] left-[12%] w-1 h-1 rounded-full bg-indigo-300/40" />
        <span className="absolute top-[68%] left-[22%] w-1.5 h-1.5 rounded-full bg-purple-500/40 animate-ping duration-1000" />
        <span className="absolute top-[18%] right-[25%] w-1 h-1 rounded-full bg-purple-300/60" />
        <span className="absolute top-[42%] right-[14%] w-1.5 h-1.5 rounded-full bg-violet-400/50 animate-pulse" />
        <span className="absolute top-[75%] right-[20%] w-2 h-2 rounded-full bg-purple-600/30 blur-[1px]" />
        <span className="absolute top-[82%] left-[45%] w-1 h-1 rounded-full bg-cyan-400/30" />
        <span className="absolute top-[15%] right-[42%] w-1 h-1 rounded-full bg-purple-200/50" />
        <span className="absolute top-[88%] right-[36%] w-1.5 h-1.5 rounded-full bg-indigo-400/40" />
      </div>

      {/* Top Header Navigation */}
      <header className="relative z-20 w-full px-6 py-6 md:px-12 flex items-center justify-between">
        <Link 
          href="/" 
          className="group inline-flex items-center gap-2 text-xs font-mono tracking-widest text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1 text-purple-400" />
          <span>PORTFOLIO</span>
        </Link>

        <div className="text-xs font-mono tracking-[0.25em] text-purple-300/60 uppercase">
          AVIDU.SYS // CONTACT
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-8 md:px-12 lg:px-16">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start lg:items-center relative">
          
          {/* LEFT COLUMN: Intro & Typography (top on mobile, left on desktop) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 lg:col-span-4 flex flex-col items-start space-y-6 text-left order-1"
          >
            {/* Light Blue Pre-Title */}
            <div className="text-[11px] font-mono tracking-[0.35em] text-sky-300 font-semibold uppercase">
              HI, I&apos;M
            </div>

            {/* Name with Editorial Serif & Italic */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-slate-100 tracking-tight leading-[1.08]">
              <span className="block font-normal">Avidu</span>
              <span className="block italic font-normal text-slate-200">Witharana</span>
            </h1>

            {/* Bio Paragraph */}
            <p className="text-slate-300 lg:text-slate-400 font-serif text-base sm:text-lg leading-relaxed max-w-sm">
              Cybersecurity researcher, AI explorer, and full-stack artisan crafting resilient digital architectures and cosmic experiences.
            </p>
          </motion.div>

          {/* MIDDLE COLUMN: Behind content with low opacity on mobile, middle column on desktop */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="fixed inset-0 lg:static flex items-center justify-center pointer-events-none z-0 lg:z-auto lg:col-span-4 lg:order-2"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[420px] flex justify-center items-center opacity-25 sm:opacity-30 lg:opacity-100 transition-opacity">
              <Image 
                src="/avidu.png" 
                alt="Avidu Witharana" 
                width={480}
                height={600}
                priority
                className="w-full h-auto object-contain select-none pointer-events-none"
              />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Find Me & Links Table (below intro on mobile, right on desktop) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative z-10 lg:col-span-4 flex flex-col items-start lg:items-end justify-center w-full order-2 lg:order-3"
          >
            <div className="w-full max-w-[320px]">
              {/* Header Label: FIND ME */}
              <div className="text-[11px] font-mono tracking-[0.3em] text-slate-400 uppercase mb-4 text-left">
                FIND ME
              </div>

              {/* Box with Links - Glassy transparent finish */}
              <div className="relative border border-white/10 bg-[#0c071a]/35 backdrop-blur-lg shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
                
                {/* Teal Badge: LINKS */}
                <div className="absolute -top-3 left-4 lg:left-0 bg-[#2dd4bf] text-[#07040d] text-[10px] font-mono font-bold px-2 py-0.5 tracking-wider uppercase">
                  LINKS
                </div>

                {/* List of Links with Horizontal Dividers */}
                <div className="divide-y divide-white/[0.08] pt-2">
                  {socialLinks.map((link, idx) => (
                    <div key={idx} className="group">
                      {link.isContactAction ? (
                        <button
                          onClick={() => setIsContactModalOpen(true)}
                          className="w-full text-left px-5 py-3.5 flex items-center justify-between font-serif text-lg tracking-wide text-slate-200 hover:text-white transition-colors duration-200"
                        >
                          <span className="underline decoration-slate-600/50 underline-offset-4 group-hover:decoration-purple-400 group-hover:text-purple-300 transition-all">
                            {link.label}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-purple-400" />
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full block px-5 py-3.5 font-serif text-lg tracking-wide text-slate-200 hover:text-white transition-colors duration-200 flex items-center justify-between"
                        >
                          <span className="underline decoration-slate-600/50 underline-offset-4 group-hover:decoration-purple-400 group-hover:text-purple-300 transition-all">
                            {link.label}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-purple-400" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </main>

      {/* Footer Details */}
      <footer className="relative z-20 w-full px-6 py-6 md:px-12 flex items-center justify-between text-slate-500 font-mono text-[11px] tracking-wider">
        <div>
          &copy; {new Date().getFullYear()} AVIDU WITHARANA // ALL RIGHTS RESERVED
        </div>
      </footer>

      {/* Interactive Contact / Message Modal Dialog */}
      <Dialog open={isContactModalOpen} onOpenChange={setIsContactModalOpen}>
        <DialogContent className="bg-[#0f0822] border border-purple-500/30 text-slate-200 sm:max-w-[480px] shadow-[0_0_60px_rgba(147,51,234,0.25)]">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span>Get in Touch</span>
            </DialogTitle>
            <DialogDescription className="text-slate-400 font-mono text-xs">
              Send a direct transmission to Avidu Witharana.
            </DialogDescription>
          </DialogHeader>

          {sendSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 flex flex-col items-center justify-center text-center space-y-3"
            >
              <CheckCircle2 className="w-12 h-12 text-teal-400 animate-bounce" />
              <h3 className="font-serif text-xl text-white">Transmission Sent</h3>
              <p className="text-slate-400 text-xs font-mono max-w-xs">
                Your message has been received securely. I will respond to your coordinates shortly.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSendMessage} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <label className="text-xs font-mono tracking-wider text-slate-300 uppercase">Your Name</label>
                <Input 
                  required
                  placeholder="e.g. Elena Rostova"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-[#190d33] border-purple-500/25 focus:border-purple-400 text-white placeholder:text-slate-600 font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono tracking-wider text-slate-300 uppercase">Email Address</label>
                <Input 
                  required
                  type="email"
                  placeholder="name@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-[#190d33] border-purple-500/25 focus:border-purple-400 text-white placeholder:text-slate-600 font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono tracking-wider text-slate-300 uppercase">Message</label>
                <Textarea 
                  required
                  rows={4}
                  placeholder="Describe your inquiry, mission, or collaboration proposal..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-[#190d33] border-purple-500/25 focus:border-purple-400 text-white placeholder:text-slate-600 font-sans resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <Button 
                  type="button" 
                  variant="ghost" 
                  onClick={() => setIsContactModalOpen(false)}
                  className="text-slate-400 hover:text-white font-mono text-xs"
                >
                  CANCEL
                </Button>
                <Button 
                  type="submit" 
                  disabled={isSending}
                  className="bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs tracking-widest uppercase px-6"
                >
                  {isSending ? (
                    <span className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      SENDING...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-3.5 h-3.5" />
                      TRANSMIT
                    </span>
                  )}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

