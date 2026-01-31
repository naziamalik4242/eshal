"use client";
import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Cpu, Mail, User, ArrowUpRight, Github, Linkedin, MousePointer2, Code2, Send } from 'lucide-react';

export default function NaziaPortfolio() {
  const myName = "Nazia Malik";
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Custom Cursor Interaction
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Scroll Animations for Video and Text
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 1.2]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.5], [0.6, 0.2]);
  const blurEffect = useTransform(scrollYProgress, [0, 0.5], [0, 8]);

  const skills = [
    { name: 'Architecture', icon: <Cpu />, desc: 'Specializing in Next.js 15 and scalable Server Components.' },
    { name: 'Interactions', icon: <MousePointer2 />, desc: 'Crafting smooth, high-end animations using Framer Motion.' },
    { name: 'System Design', icon: <Code2 />, desc: 'Designing robust backends with Node.js and modern databases.' },
  ];

  return (
    <div ref={containerRef} className="bg-[#050505] text-white selection:bg-blue-500 overflow-hidden cursor-none font-sans">
      
      {/* --- CUSTOM INTERACTIVE CURSOR --- */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 bg-blue-500 rounded-full mix-blend-difference pointer-events-none z-9999 blur-sm"
        animate={{ x: mousePos.x - 16, y: mousePos.y - 16 }}
        transition={{ type: "spring", damping: 25, stiffness: 300, mass: 0.5 }}
      />

      {/* --- CINEMATIC VIDEO BACKGROUND --- */}
      <motion.div style={{ scale, opacity: videoOpacity, filter: `blur(${blurEffect}px)` }} className="fixed inset-0 z-0">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-blue-and-purple-neon-lines-32551-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-linear-to-t from-[#050505] via-transparent to-[#050505]/90" />
      </motion.div>

      <div className="relative z-10">
        
        {/* 1. HERO SECTION */}
        <section className="h-screen flex flex-col justify-center items-center px-6 relative">
          <div className="text-center">
            <motion.span 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="text-blue-500 font-mono tracking-[0.6em] uppercase text-xs mb-6 block"
            >
              Independent Developer 2026
            </motion.span>
            
            <h1 className="text-[14vw] leading-[0.75] font-black uppercase italic tracking-tighter text-transparent bg-clip-text bg-linear-to-b from-white to-white/10">
              {myName.split(' ')[0]} <br />
              <span className="ml-[12vw]">{myName.split(' ')[1]}</span>
            </h1>

            <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-10">
               <p className="text-gray-400 max-w-70 text-left text-sm border-l-2 border-blue-600 pl-6 leading-relaxed">
                 I build high-performance web applications with a focus on cinematic motion and immersive user experiences.
               </p>
               <motion.button 
                 whileHover={{ scale: 1.05 }}
                 className="bg-white text-black px-10 py-5 rounded-full font-black uppercase text-sm flex items-center gap-3 transition-colors hover:bg-blue-500 hover:text-white"
               >
                 View My Projects <ArrowUpRight size={18} />
               </motion.button>
            </div>
          </div>
          
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-20 text-[10px] tracking-[0.5em] uppercase">
            Scroll to Explore
          </div>
        </section>

        {/* 2. ABOUT SECTION */}
        <section className="min-h-screen py-40 px-6 flex items-center">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-9">
              <h2 className="text-blue-500 font-mono text-sm mb-6 uppercase tracking-widest">About the Artist</h2>
              <p className="text-4xl md:text-6xl text-gray-200 font-medium leading-[1.1] tracking-tight">
                My name is <span className="text-white font-black underline decoration-blue-600 underline-offset-8">{myName}</span>. 
                I bridge the gap between complex code and visual storytelling. Every pixel I place has a purpose.
              </p>
              <div className="mt-12 flex gap-12 text-gray-500">
                <div>
                  <h4 className="text-white text-2xl font-bold">50+</h4>
                  <p className="text-xs uppercase tracking-widest">Global Clients</p>
                </div>
                <div>
                  <h4 className="text-white text-2xl font-bold">4+</h4>
                  <p className="text-xs uppercase tracking-widest">Years of Craft</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SKILLS SECTION */}
        <section className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
             <div className="grid md:grid-cols-3 gap-8">
               {skills.map((skill, i) => (
                 <motion.div 
                   key={i} 
                   whileHover={{ y: -20, backgroundColor: "rgba(255,255,255,0.05)" }} 
                   className="p-12 rounded-[2.5rem] border border-white/5 bg-white/2 backdrop-blur-3xl transition-all duration-500"
                 >
                   <div className="text-blue-500 mb-8 scale-[1.8] origin-left">{skill.icon}</div>
                   <h4 className="text-2xl font-black mb-4 uppercase tracking-tighter italic">{skill.name}</h4>
                   <p className="text-gray-400 text-sm leading-relaxed tracking-wide">{skill.desc}</p>
                 </motion.div>
               ))}
             </div>
          </div>
        </section>

        {/* 4. CONTACT SECTION */}
        <section className="py-40 px-6 relative">
          <div className="max-w-5xl mx-auto bg-white/5 p-16 rounded-[4rem] border border-white/10 backdrop-blur-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] rotate-12 scale-[3]">
              <Mail size={150} />
            </div>
            
            <div className="relative z-10">
              <h2 className="text-7xl font-black italic mb-4 leading-none tracking-tighter">LET'S START <br /> A CONVERSATION.</h2>
              <p className="text-gray-400 mb-12">I am currently accepting new project inquiries.</p>
              
              <form className="space-y-10">
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-[0.3em] text-blue-500 font-bold">Full Name</label>
                    <input type="text" placeholder="John Doe" className="bg-transparent border-b border-white/20 pb-4 outline-none focus:border-blue-500 transition-all font-light" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-[0.3em] text-blue-500 font-bold">Email Address</label>
                    <input type="email" placeholder="john@example.com" className="bg-transparent border-b border-white/20 pb-4 outline-none focus:border-blue-500 transition-all font-light" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-[0.3em] text-blue-500 font-bold">Message</label>
                  <textarea placeholder="Describe your vision..." rows={4} className="bg-transparent border-b border-white/20 pb-4 outline-none focus:border-blue-500 transition-all resize-none font-light"></textarea>
                </div>
                <button className="flex items-center gap-4 bg-blue-600 hover:bg-blue-500 px-12 py-6 rounded-full font-black text-lg transition-all shadow-2xl shadow-blue-500/30 group">
                  SEND MESSAGE <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-16 text-center border-t border-white/5 mx-10">
          <div className="flex justify-center gap-8 mb-8 opacity-40">
            <Github className="hover:text-blue-500 cursor-pointer transition-colors" />
            <Linkedin className="hover:text-blue-500 cursor-pointer transition-colors" />
          </div>
          <p className="text-gray-700 text-[9px] tracking-[0.6em] uppercase">
            Designed & Engineered by {myName} © 2026
          </p>
        </footer>
      </div>
    </div>
  );
}