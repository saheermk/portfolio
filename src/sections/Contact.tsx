'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Parallax } from '../components/Parallax';
import { ScrollReveal } from '../components/ScrollReveal';

interface ContactProps {
  config: {
    email: string;
    links: {
      github: string;
      linkedin: string;
    };
  };
}

export const Contact = ({ config }: ContactProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) throw new Error('Failed to send message');
      setStatus({ type: 'success', text: 'Message sent! I will get back to you soon.' });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus({ type: 'error', text: 'Could not send message right now. Please email directly.' });
    } finally {
      setSending(false);
    }
  };
  return (
    <section id="contact" className="pt-24 md:pt-48 pb-8 px-6 md:px-16 lg:px-24 bg-accent relative overflow-hidden z-[100]">
      {/* Animated marquee text background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10 flex items-center">
        <motion.h2 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="font-display text-[20vw] leading-none whitespace-nowrap text-black uppercase select-none"
        >
          LET'S TALK LET'S TALK LET'S TALK LET'S TALK LET'S TALK
        </motion.h2>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-10 md:gap-12">
        <Parallax offset={80} clampInitial>
          <div className="flex flex-col gap-4 md:gap-6">
            <ScrollReveal direction="left" distance={80} duration={0.9}>
              <motion.h2 
                className="font-display text-5xl sm:text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter text-offwhite leading-[1.1]"
              >
                Ready to<br />Build?
              </motion.h2>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2} distance={30}>
              <motion.a 
                href={`mailto:${config.email}`} 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block mt-8 px-10 py-5 bg-black text-white font-mono text-sm uppercase tracking-widest rounded-full hover:bg-white hover:text-black transition-colors duration-300 w-fit"
              >
                Start a project
              </motion.a>
            </ScrollReveal>
          </div>
        </Parallax>

        <Parallax offset={40} clampInitial>
          <ScrollReveal direction="right" distance={60} delay={0.15}>
            <motion.div 
              className="flex flex-col gap-4 font-mono text-sm"
            >
              <div className="text-black/70 mb-2 uppercase tracking-widest">Connect</div>
              <a href={config.links.github} target="_blank" rel="noopener noreferrer" className="text-offwhite hover:text-black transition-colors">GitHub</a>
              <a href={config.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-offwhite hover:text-black transition-colors">LinkedIn</a>
              <a href={`mailto:${config.email}`} className="text-offwhite hover:text-black transition-colors">Email</a>
            </motion.div>
          </ScrollReveal>
        </Parallax>
      </div>

      {/* Standard Contact Form */}
      <div className="max-w-7xl mx-auto mt-16 relative z-10">
        <form
          onSubmit={handleContactSubmit}
          className="bg-black/25 backdrop-blur-sm border border-white/15 rounded-2xl p-6 md:p-8 grid md:grid-cols-2 gap-4"
        >
          <div className="md:col-span-2 mb-1">
            <h3 className="font-mono text-xs uppercase tracking-widest text-offwhite">
              Send a Message
            </h3>
          </div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name *"
            required
            className="bg-black/40 border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-white"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your Email *"
            required
            className="bg-black/40 border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-white"
          />
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            className="md:col-span-2 bg-black/40 border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-white"
          />
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your Message *"
            required
            className="md:col-span-2 bg-black/40 border border-white/15 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-white"
          />
          <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              disabled={sending}
              className="px-8 py-3 bg-black text-white font-mono text-xs uppercase tracking-widest rounded-full hover:bg-white hover:text-black transition-colors disabled:opacity-50 cursor-pointer"
            >
              {sending ? 'Sending...' : 'Send Message'}
            </button>
            {status && (
              <p className={`font-mono text-xs ${status.type === 'success' ? 'text-emerald-200' : 'text-red-200'}`}>
                {status.text}
              </p>
            )}
          </div>
        </form>
      </div>

      {/* Sub-footer for legal compliance and copyright */}
      <div className="max-w-7xl mx-auto border-t border-offwhite/10 mt-24 md:mt-40 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-offwhite/50 relative z-10">
        <div>
          © {new Date().getFullYear()} saheermk. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              sessionStorage.setItem('scrollPosition', String(window.scrollY));
              window.history.pushState({}, '', '/privacy');
              window.dispatchEvent(new Event('popstate'));
            }}
            className="hover:text-offwhite transition-colors cursor-pointer"
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            onClick={(e) => {
              e.preventDefault();
              sessionStorage.setItem('scrollPosition', String(window.scrollY));
              window.history.pushState({}, '', '/terms');
              window.dispatchEvent(new Event('popstate'));
            }}
            className="hover:text-offwhite transition-colors cursor-pointer"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </section>
  );
};
