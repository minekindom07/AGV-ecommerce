"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const products = [
  {
    id: 1,
    name: "AGV Pista GP RR - Carbon",
    price: "$1,399.95",
    category: "Helmets",
    image: "/shop/helmet-carbon.png",
    tag: "Pro-Racing"
  },
  {
    id: 2,
    name: "AGV Pista GP RR - White Edition",
    price: "$1,449.95",
    category: "Helmets",
    image: "/shop/helmet-white.png",
    tag: "Limited"
  },
  {
    id: 3,
    name: "Iridium Blue Visor",
    price: "$129.95",
    category: "Accessories",
    image: "/shop/visor-tinted.png",
    tag: "Essential"
  },
  {
    id: 4,
    name: "Carbon Rear Spoiler",
    price: "$189.95",
    category: "Accessories",
    image: "/shop/spoiler.png",
    tag: "Aerodynamics"
  },
  {
    id: 5,
    name: "Inner Comfort Lining",
    price: "$149.95",
    category: "Accessories",
    image: "/shop/padding.png",
    tag: "Comfort"
  },
  {
    id: 6,
    name: "Racing Tear-off Visor Kit",
    price: "$45.95",
    category: "Accessories",
    image: "/shop/visor-tinted.png",
    tag: "Race-ready"
  },
  {
    id: 7,
    name: "Pista GP RR - Misano Special",
    price: "$1,549.95",
    category: "Helmets",
    image: "/shop/helmet-carbon.png",
    tag: "Exclusice"
  },
  {
    id: 8,
    name: "Gold Iridium Visor",
    price: "$139.95",
    category: "Accessories",
    image: "/shop/visor-tinted.png",
    tag: "High-Visibility"
  },
  {
    id: 9,
    name: "Hydration Kit Pro",
    price: "$94.95",
    category: "Spare Parts",
    image: "/shop/padding.png",
    tag: "Endurance"
  },
  {
    id: 10,
    name: "K6 S - Stealth Matte",
    price: "$599.95",
    category: "Helmets",
    image: "/shop/helmet-white.png",
    tag: "Lightweight"
  },
  {
    id: 11,
    name: "Ventilation Cover Set",
    price: "$29.95",
    category: "Spare Parts",
    image: "/shop/spoiler.png",
    tag: "Maintenance"
  },
  {
    id: 12,
    name: "Premium Carry Bag",
    price: "$119.95",
    category: "Accessories",
    image: "/shop/padding.png",
    tag: "Travel"
  },
  {
    id: 13,
    name: "Pista GP RR - Glossy Carbon",
    price: "$1,399.95",
    category: "Helmets",
    image: "/shop/helmet-carbon.png",
    tag: "Pro-Racing"
  },
  {
    id: 14,
    name: "Pista GP RR - Iridium Edition",
    price: "$1,499.95",
    category: "Helmets",
    image: "/shop/helmet-carbon.png",
    tag: "Limited"
  },
  {
    id: 15,
    name: "Corsa R - V46 Special",
    price: "$899.95",
    category: "Helmets",
    image: "/shop/helmet-white.png",
    tag: "Racing"
  },
  {
    id: 16,
    name: "K6 S - Arctic White",
    price: "$549.95",
    category: "Helmets",
    image: "/shop/helmet-white.png",
    tag: "Touring"
  },
  {
    id: 17,
    name: "Tourmodular - Balance Grey",
    price: "$699.95",
    category: "Helmets",
    image: "/shop/helmet-white.png",
    tag: "Modular"
  },
  {
    id: 18,
    name: "AX9 - Desert Route",
    price: "$629.95",
    category: "Helmets",
    image: "/shop/helmet-carbon.png",
    tag: "Adventure"
  },
  {
    id: 19,
    name: "K3 - Forged Matte",
    price: "$249.95",
    category: "Helmets",
    image: "/shop/helmet-carbon.png",
    tag: "Entry-Level"
  },
  {
    id: 20,
    name: "Pista GP RR - Winter Test",
    price: "$1,649.95",
    category: "Helmets",
    image: "/shop/helmet-carbon.png",
    tag: "Rossi-Replica"
  },
  {
    id: 21,
    name: "K5 S - Mono Black",
    price: "$429.95",
    category: "Helmets",
    image: "/shop/helmet-white.png",
    tag: "Street"
  },
  {
    id: 22,
    name: "Sportmodular - Carbon Solid",
    price: "$799.95",
    category: "Helmets",
    image: "/shop/helmet-carbon.png",
    tag: "Premium-Modular"
  }
];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = React.useState("All");
  const [selectedProduct, setSelectedProduct] = React.useState<any>(null);

  const filteredProducts = products.filter(p => 
    activeCategory === "All" || p.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 flex items-center justify-between p-8 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md">
        <Link href="/" className="text-xl font-bold tracking-tighter hover:opacity-70 transition-opacity">AGV</Link>
        <div className="hidden md:flex gap-8 text-[10px] tracking-widest uppercase font-medium text-white/40">
          <Link href="/shop" className="text-white">Store</Link>
          <a href="#" className="hover:text-white transition-colors">Performance</a>
          <a href="#" className="hover:text-white transition-colors">Safety</a>
          <a href="#" className="hover:text-white transition-colors">History</a>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden sm:block text-[10px] tracking-widest uppercase font-bold text-white/40">Search</div>
          <div className="text-[10px] tracking-widest uppercase font-bold px-4 py-2 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all cursor-pointer">
            Cart (0)
          </div>
        </div>
      </nav>

      <main className="pt-32 px-8 max-w-7xl mx-auto pb-24">
        {/* Header Section */}
        <header className="mb-24 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-white/40 tracking-[0.4em] font-medium text-[10px] uppercase block mb-4">
              Official AGV Store
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9]">
              PURE <br /> <span className="text-white/10">EQUIPMENT</span>
            </h1>
          </motion.div>
        </header>

        {/* Filters and Search Bar Mockup */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-white/5 pb-8">
            <div className="flex gap-8 overflow-x-auto whitespace-nowrap scrollbar-hide">
                {["All", "Helmets", "Accessories", "Spare Parts"].map((cat) => (
                    <button 
                        key={cat} 
                        onClick={() => setActiveCategory(cat)}
                        className={`text-[10px] tracking-[0.2em] uppercase font-bold transition-all duration-300 relative py-2 ${activeCategory === cat ? 'text-white' : 'text-white/30 hover:text-white/60'}`}
                    >
                        {cat}
                        {activeCategory === cat && (
                            <motion.div 
                                layoutId="activeCat"
                                className="absolute -bottom-[9px] left-0 right-0 h-[2px] bg-white z-10"
                            />
                        )}
                    </button>
                ))}
            </div>
            <div className="text-[10px] tracking-[0.2em] uppercase text-white/40 font-medium">
                Showing {filteredProducts.length} Results
            </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
          {filteredProducts.map((product, i) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.5, duration: 0.8 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="relative aspect-[1/1.2] bg-[#0a0a0a] overflow-hidden mb-8 flex items-center justify-center border border-white/5 group-hover:border-white/20 transition-all duration-500">
                <motion.img 
                  src={product.image} 
                  alt={product.name}
                  className="w-[85%] h-[85%] object-contain transition-transform duration-1000 ease-out group-hover:scale-110 group-hover:rotate-2"
                />
                
                {/* Overlay Action */}
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-500 flex items-center justify-center">
                    <motion.button 
                        className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 bg-white text-black text-[10px] font-bold tracking-[0.2em] uppercase px-8 py-3 transition-all duration-500"
                    >
                        View Details
                    </motion.button>
                </div>

                <div className="absolute top-6 left-6 bg-white/5 backdrop-blur-md px-3 py-1 text-[8px] tracking-[0.2em] uppercase font-bold border border-white/10">
                  {product.tag}
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="text-sm font-bold tracking-tight uppercase group-hover:text-white transition-colors duration-300 max-w-[70%]">{product.name}</h3>
                  <span className="text-sm font-light text-white/50 tracking-tighter italic">{product.price}</span>
                </div>
                <div className="flex items-center gap-4">
                    <p className="text-[10px] text-white/20 tracking-[0.2em] uppercase">{product.category}</p>
                    <div className="h-[1px] flex-grow bg-white/5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedProduct(null)}
                    className="absolute inset-0 bg-black/90 backdrop-blur-xl"
                />
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative w-full max-w-5xl bg-[#0a0a0a] border border-white/10 grid grid-cols-1 md:grid-cols-2 overflow-hidden"
                >
                    <button 
                        onClick={() => setSelectedProduct(null)}
                        className="absolute top-8 right-8 text-white/40 hover:text-white z-10 transition-colors uppercase text-[10px] tracking-widest font-bold"
                    >
                        Close [ESC]
                    </button>

                    <div className="aspect-square bg-[#050505] flex items-center justify-center p-12 border-b md:border-b-0 md:border-r border-white/5">
                        <img 
                            src={selectedProduct.image} 
                            alt={selectedProduct.name} 
                            className="w-full h-full object-contain"
                        />
                    </div>

                    <div className="p-12 flex flex-col justify-center space-y-8">
                        <div>
                            <span className="text-white/40 tracking-[0.4em] font-medium text-[10px] uppercase block mb-4">
                                {selectedProduct.category} • {selectedProduct.tag}
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase leading-none mb-6">
                                {selectedProduct.name}
                            </h2>
                            <p className="text-2xl font-light italic tracking-tight text-white/60">
                                {selectedProduct.price}
                            </p>
                        </div>

                        <div className="space-y-4">
                            <p className="text-xs text-white/40 leading-relaxed tracking-wider uppercase">
                                Experience the pinnacle of Italian engineering. This {selectedProduct.category.toLowerCase()} is designed for those who demand ultimate performance without compromise.
                            </p>
                            <ul className="text-[10px] space-y-2 text-white/30 tracking-widest uppercase list-none p-0">
                                <li>• Lightweight Construction</li>
                                <li>• Optimized Aerodynamics</li>
                                <li>• Maximum Safety Rating</li>
                                <li>• Hand-finished Details</li>
                            </ul>
                        </div>

                        <div className="pt-8 flex flex-col sm:flex-row gap-4">
                            <button className="flex-1 bg-white text-black text-[10px] font-bold tracking-[0.2em] uppercase py-4 hover:bg-white/90 transition-all">
                                Add to Cart
                            </button>
                            <button className="flex-1 border border-white/10 text-white text-[10px] font-bold tracking-[0.2em] uppercase py-4 hover:bg-white/5 transition-all">
                                Wishlist
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-white/5 py-24 px-8 mt-24">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
              <div className="space-y-6">
                  <div className="text-4xl font-bold tracking-tighter">AGV</div>
                  <p className="max-w-xs text-white/30 text-xs leading-relaxed tracking-wider uppercase">
                      Providing the world's most advanced motorcycle helmets since 1947. 
                      Designed in Italy, tested on the track.
                  </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 sm:gap-24">
                  <div className="space-y-4">
                      <h4 className="text-[10px] tracking-[0.2em] uppercase font-bold text-white/60">Shop</h4>
                      <ul className="space-y-2 text-[10px] tracking-widest uppercase text-white/30">
                          <li className="hover:text-white cursor-pointer transition-colors">Helmets</li>
                          <li className="hover:text-white cursor-pointer transition-colors">Visors</li>
                          <li className="hover:text-white cursor-pointer transition-colors">Accessories</li>
                      </ul>
                  </div>
                  <div className="space-y-4">
                      <h4 className="text-[10px] tracking-[0.2em] uppercase font-bold text-white/60">Support</h4>
                      <ul className="space-y-2 text-[10px] tracking-widest uppercase text-white/30">
                          <li className="hover:text-white cursor-pointer transition-colors">Warranty</li>
                          <li className="hover:text-white cursor-pointer transition-colors">Shipping</li>
                          <li className="hover:text-white cursor-pointer transition-colors">Refunds</li>
                      </ul>
                  </div>
              </div>
          </div>
          <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex justify-between items-center">
              <p className="text-[8px] tracking-[0.3em] uppercase text-white/10 font-medium">© 2026 AGV HELMETS. PROPRIETARY TECHNOLOGY.</p>
              <div className="flex gap-6 text-[8px] tracking-[0.3em] uppercase text-white/10 font-medium">
                  <span>Privacy</span>
                  <span>Terms</span>
              </div>
          </div>
      </footer>
    </div>
  );
}
