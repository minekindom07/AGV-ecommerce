"use client";

import HelmetScroll from '@/components/HelmetScroll';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Mail, Phone, MapPin, Globe, Camera, Send } from 'lucide-react';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#050505] selection:bg-white selection:text-black">
      {/* Intro Section - Optional but adds to premium feel */}
      <section className="h-screen w-full flex items-center justify-center p-8">
        <div className="max-w-7xl w-full flex flex-col items-center justify-center text-center space-y-12">
           <span className="text-white/40 tracking-[0.4em] font-medium text-[10px] uppercase">Introducing the Pinnacle of Aerodynamics</span>
           <h1 className="text-7xl md:text-9xl lg:text-[12rem] font-bold tracking-tighter text-white/90 leading-tight">
             AGV PISTA <br /> <span className="text-white/20">GP RR</span>
           </h1>
           <p className="max-w-lg text-white/40 text-xs md:text-sm tracking-widest leading-relaxed uppercase font-light">
             The ultimate racing helmet. Designed in the wind tunnel, born for the podium. 
             Engineered for extreme performance and uncompromised safety.
           </p>
           
           <div className="absolute bottom-12 left-1/2 -track-1/2 flex flex-col items-center gap-4 animate-pulse">
             <div className="text-white/20 text-[10px] tracking-widest uppercase">Scroll to reveal performance</div>
             <div className="w-[1px] h-16 bg-white/10" />
           </div>
        </div>
      </section>

      {/* Main Scrollytelling Piece */}
      <HelmetScroll />

      {/* Accessories Showcase Section */}
      <section className="py-32 px-8 bg-[#080808] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-4">
              <span className="text-white/30 tracking-[0.4em] font-medium text-[10px] uppercase">Essential Upgrades</span>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none">
                Pure <br /> <span className="text-white/10">Performance</span>
              </h2>
            </div>
            <Link href="/shop" className="text-[10px] tracking-[0.2em] font-bold uppercase border-b border-white/20 pb-2 hover:border-white transition-all duration-300 mb-2">
              Explore All Accessories
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Iridium Blue Visor", price: "$129.95", image: "/shop/visor-tinted.png", tag: "Aerodynamic" },
              { name: "Carbon Rear Spoiler", price: "$189.95", image: "/shop/spoiler.png", tag: "Stability" },
              { name: "Inner Comfort Lining", price: "$149.95", image: "/shop/padding.png", tag: "Ergonomic" },
              { name: "Racing Visor Kit", price: "$45.95", image: "/shop/visor-tinted.png", tag: "Pro-Grade" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="aspect-[1/1.1] bg-[#050505] border border-white/5 overflow-hidden flex items-center justify-center relative mb-6 group-hover:border-white/20 transition-all duration-500">
                  <motion.img 
                    src={item.image} 
                    alt={item.name}
                    className="w-3/4 h-3/4 object-contain transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 text-[8px] tracking-[0.2em] uppercase font-bold text-white/40 border border-white/10 px-2 py-1 bg-white/5 backdrop-blur-sm">
                    {item.tag}
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xs font-bold tracking-widest uppercase group-hover:text-white transition-colors">{item.name}</h3>
                    <p className="text-[10px] text-white/30 tracking-widest uppercase mt-1">Limited Edition</p>
                  </div>
                  <span className="text-xs font-light tracking-tighter italic text-white/60">{item.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-[#050505] pt-32 pb-16 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
            {/* About Us */}
            <div className="space-y-8">
              <div className="text-2xl font-bold tracking-tighter">AGV</div>
              <p className="text-white/30 text-xs leading-relaxed tracking-wider uppercase">
                Founded in 1947 by Gino Amisano, AGV has been at the forefront of helmet design and motorcycle safety for over 75 years. 
                Our mission is to provide racing-grade protection for the world's most demanding riders.
              </p>
              <div className="flex gap-4">
                <Camera size={16} className="text-white/20 hover:text-white transition-colors cursor-pointer" />
                <Send size={16} className="text-white/20 hover:text-white transition-colors cursor-pointer" />
                <Globe size={16} className="text-white/20 hover:text-white transition-colors cursor-pointer" />
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-8">
                <h4 className="text-[10px] tracking-[0.3em] font-bold uppercase text-white/50">Collections</h4>
                <ul className="space-y-4 text-[10px] tracking-widest uppercase text-white/30">
                  <li className="hover:text-white transition-colors cursor-pointer">Pista GP RR</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Corsa R</li>
                  <li className="hover:text-white transition-colors cursor-pointer">K6 S Series</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Tourmodular</li>
                </ul>
            </div>

            {/* Support */}
            <div className="space-y-8">
                <h4 className="text-[10px] tracking-[0.3em] font-bold uppercase text-white/50">Support</h4>
                <ul className="space-y-4 text-[10px] tracking-widest uppercase text-white/30">
                  <li className="hover:text-white transition-colors cursor-pointer">Sizing Guide</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Safety Standards</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Warranty Info</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Shipping Policy</li>
                </ul>
            </div>

            {/* Contact */}
            <div className="space-y-8">
                <h4 className="text-[10px] tracking-[0.3em] font-bold uppercase text-white/50">Contact Us</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 group">
                    <Mail size={14} className="text-white/20 group-hover:text-white transition-colors" />
                    <span className="text-[10px] tracking-widest uppercase text-white/30 group-hover:text-white transition-colors">support@agv.it</span>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <Phone size={14} className="text-white/20 group-hover:text-white transition-colors" />
                    <span className="text-[10px] tracking-widest uppercase text-white/30 group-hover:text-white transition-colors">+39 0131 384111</span>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <MapPin size={14} className="text-white/20 group-hover:text-white transition-colors mt-1" />
                    <span className="text-[10px] tracking-widest uppercase text-white/30 group-hover:text-white transition-colors leading-relaxed">
                      Via Giovanni Pascoli 1 <br />
                      Molinella (BO) Italy
                    </span>
                  </div>
                </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[8px] tracking-[0.4em] uppercase text-white/10 font-medium">© 2026 AGV HELMETS. CRAFTED FOR SPEED.</p>
            <div className="flex gap-8 text-[8px] tracking-[0.4em] uppercase text-white/10 font-medium font-bold">
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
