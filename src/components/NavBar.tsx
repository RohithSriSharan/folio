
// "use client";

// import Link from "next/link";
// import { useState } from "react";
// import { Terminal } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// const links = [
//   { label: "Home", href: "#home" },
//   { label: "About", href: "#about" },
//   { label: "Projects", href: "#projects" },
//   { label: "Skills", href: "#skills" },
//   { label: "Contact", href: "#contact" },
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);

//   // Helper to scroll smoothly and prevent hash jump
//   const handleScroll = (href: string) => {
//     const el = document.querySelector(href);
//     if (el) el.scrollIntoView({ behavior: "smooth" });
//     setOpen(false);
//   };

//   return (
//     <header className="fixed top-0 w-full z-50 border-b border-blue-500/10 bg-gradient-to-r from-blue-950/20 via-black/90 to-black backdrop-blur-md">
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5 lg:py-6">
        
//         {/* Logo */}
//         <div className="flex items-center gap-2.5 group">
//           <span className="text-blue-500 transition-transform group-hover:rotate-12 duration-300">
//             <Terminal size={24} />
//           </span>
//           <Link
//             href="#home"
//             onClick={(e) => { e.preventDefault(); handleScroll("#home"); }}
//             className="font-bold text-lg lg:text-xl text-white tracking-tighter"
//           >
//             Rohith.<span className="text-cyan-400">j</span>
//           </Link>
//         </div>

//         {/* Desktop nav */}
//         <nav className="hidden md:flex items-center gap-8 lg:gap-10">
//           {links.map(({ label, href }) => (
//             <a
//               key={label}
//               href={href}
//               onClick={(e) => { e.preventDefault(); handleScroll(href); }}
//               className="relative text-sm lg:text-base font-medium tracking-tight text-gray-400 hover:text-white group transition-colors"
//             >
//               {label}
//               <span className="absolute left-0 -bottom-1 h-[1.5px] bg-cyan-400 transition-all duration-300 w-0 group-hover:w-full"></span>
//             </a>
//           ))}
//         </nav>

//         {/* CTA */}
//         <div className="hidden md:block">
//           <Link
//             href="#contact"
//             onClick={(e) => { e.preventDefault(); handleScroll("#contact"); }}
//             className="px-5 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-bold uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all"
//           >
//             Hire Me
//           </Link>
//         </div>

//         {/* Mobile toggle */}
//         <button
//           onClick={() => setOpen(!open)}
//           className="md:hidden text-gray-300 hover:text-white text-2xl"
//           aria-label="Toggle menu"
//         >
//           {open ? (
//             <span className="text-cyan-400 font-light">✕</span>
//           ) : (
//             <div className="space-y-1.5">
//               <span className="block w-6 h-0.5 bg-gray-300"></span>
//               <span className="block w-4 h-0.5 bg-cyan-400"></span>
//             </div>
//           )}
//         </button>
//       </div>

//       {/* Mobile menu – smooth slide */}
//       <AnimatePresence>
//         {open && (
//           <motion.nav
//             initial={{ y: -20, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             exit={{ y: -20, opacity: 0 }}
//             transition={{ duration: 0.25, ease: "easeOut" }}
//             className="md:hidden flex flex-col gap-4 px-6 py-8 bg-[#030303] border-t border-blue-500/10"
//           >
//             {links.map(({ label, href }) => (
//               <motion.a
//                 key={label}
//                 href={href}
//                 onClick={(e) => { e.preventDefault(); handleScroll(href); }}
//                 initial={{ x: -10, opacity: 0 }}
//                 animate={{ x: 0, opacity: 1 }}
//                 transition={{ delay: 0.05 }}
//                 className="text-lg font-medium text-gray-300 hover:text-cyan-400 transition-colors flex justify-between items-center group"
//               >
//                 {label}
//                 <span className="opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400">
//                   →
//                 </span>
//               </motion.a>
//             ))}
//           </motion.nav>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }


"use client";

import Link from "next/link";
import { useState } from "react";
import { Cpu } from "lucide-react"; 
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" }, // Synced label with your section ID
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#020205]/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5 lg:py-6">
        
        {/* Logo - Synced with Branding */}
        <div className="flex items-center gap-2.5 group cursor-pointer">
          <span className="text-purple-400 transition-transform group-hover:rotate-90 duration-500">
            <Cpu size={22} />
          </span>
          <Link
            href="#home"
            onClick={(e) => { e.preventDefault(); handleScroll("#home"); }}
            className="font-black text-xl text-white tracking-tighter uppercase italic"
          >
            Rohith.<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">J</span>
          </Link>
        </div>

        {/* Desktop Nav - High Translucency Capsule */}
        <nav className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-full px-2 py-1.5 backdrop-blur-2xl">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={(e) => { e.preventDefault(); handleScroll(href); }}
              className="relative px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-all group italic"
            >
              {label}
              {/* Synced Underline */}
              <span className="absolute left-1/2 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-300 w-0 -translate-x-1/2 group-hover:w-1/2"></span>
            </a>
          ))}
        </nav>

        {/* CTA - Handshake Style */}
        <div className="hidden md:block">
          <Link
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleScroll("#contact"); }}
            className="px-6 py-2.5 rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-purple-600 hover:text-white transition-all shadow-[0_0_20px_rgba(168,85,247,0.15)] italic"
          >
            Hire me
          </Link>
        </div>

        {/* Mobile Toggle - Minimal AI Design */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-purple-400 p-2"
          aria-label="Toggle menu"
        >
          {open ? (
            <span className="text-cyan-400 font-light text-2xl">✕</span>
          ) : (
            <div className="space-y-1.5 flex flex-col items-end">
              <span className="block w-6 h-0.5 bg-purple-400"></span>
              <span className="block w-4 h-0.5 bg-cyan-400"></span>
            </div>
          )}
        </button>
      </div>

      {/* Mobile Menu – Latent Slide */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden flex flex-col gap-0 px-6 pb-10 bg-[#020205]/95 backdrop-blur-3xl border-t border-white/5 overflow-hidden"
          >
            {links.map(({ label, href }, index) => (
              <motion.a
                key={label}
                href={href}
                onClick={(e) => { e.preventDefault(); handleScroll(href); }}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-2xl font-black italic tracking-tighter text-gray-400 hover:text-cyan-400 py-6 border-b border-white/5 flex justify-between items-center group uppercase"
              >
                <span>
                    <span className="text-[10px] font-mono text-purple-500 mr-6 italic tracking-widest">0{index + 1}</span>
                    {label}
                </span>
                <span className="opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0 text-cyan-400 font-mono text-[10px] tracking-widest">
                  // EXEC_SCROLL
                </span>
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}