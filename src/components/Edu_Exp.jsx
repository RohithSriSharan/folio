// "use client";

// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Briefcase, GraduationCap, Calendar, ChevronDown } from "lucide-react";

// const experience = [
//   {
//     title: "Machine Learning Engineer",
//     company: "Xenlogice Technologies Pvt. Ltd.",
//     duration: "2022 - Present",
//     description:
//       "Leading the architecture and deployment of predictive financial systems. Specialized in building secure, high-throughput ML solutions using AWS native ecosystems and MLOps best practices.",
//     points: [
//       "Architected and deployed a Credit Card Fraud Detection system on AWS SageMaker, integrating real-time threat detection patterns.",
//       "Engineered a Loan Default Prediction platform utilizing AWS native tools to handle large-scale financial datasets with high precision.",
//       "Developed a Demand Forecasting engine, implementing automated MLOps pipelines for continuous model retraining and drift monitoring.",
//       "Streamlined production infrastructure, reducing inference latency and cloud overhead by 40% through advanced model optimization.",
//       "Established enterprise-wide ML best practices, ensuring all production models adhere to strict security and scalability standards."
//     ],
//     icon: <Briefcase className="w-5 h-5 text-blue-400" />,
//   },
// ];

// const education = [
//   {
//     title: "MSc in Computer and Information Science",
//     institution: "Northumbria University London",
//     duration: "2020 - 2022",
//     description:
//       "A multi-disciplinary Master's focused on the lifecycle of secure, intelligent systems—from theoretical SOTA research to global-scale production architecture.",
//     points: [
//       "Integrated International Research Standards (SOTA) to ensure model reproducibility and ethical AI validation during large-scale experimentation.",
//       "Mastered Advanced Cybersecurity frameworks, applying threat modeling and data privacy protocols to secure sensitive AI datasets.",
//       "Architected High-Level (HLD) and Low-Level Designs (LLD) for complex, distributed cloud infrastructures using industry-standard design patterns.",
//       "Developed robust System Architectures prioritizing low-latency performance (<100ms) and 99.9% high-availability for production environments.",
//       "Applied 'Secure-by-Design' principles to bridge the gap between rapid AI innovation and enterprise-grade system reliability."
//     ],
//     icon: <GraduationCap className="w-5 h-5 text-cyan-400" />,
//   },
// ];

// export default function Edu_Exp() {
//   return (
//     <section id="experience" className="bg-[#030303] py-20 px-6">
//       <div className="max-w-4xl mx-auto">

//         {/* Section Header */}
//         <div className="mb-16 text-center md:text-left">
//           <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
//             Education & <span className="text-cyan-400">Experience</span>
//           </h2>
//           <div className="h-1 w-20 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full mx-auto md:mx-0"></div>
//         </div>

//         {/* Timeline */}
//         <div className="relative border-l-2 border-blue-500/20 ml-4 md:ml-8 space-y-8">
//           {experience.map((item, index) => (
//             <TimelineItem key={`exp-${index}`} item={item} />
//           ))}
//           {education.map((item, index) => (
//             <TimelineItem key={`edu-${index}`} item={item} isEducation />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // Individual Timeline Item
// function TimelineItem({ item, isEducation = false }) {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <div className="relative pl-8 sm:pl-10">
//       {/* Dot & Icon */}
//       <div
//         className={`absolute -left-[21px] top-0 p-2 rounded-full border border-white/10 shadow-md
//           ${isEducation ? 'bg-cyan-900/80' : 'bg-blue-900/80'}`}
//       >
//         {item.icon}
//       </div>

//       {/* Card */}
//       <motion.div
//         layout
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         className={`group relative p-6 sm:p-8 rounded-2xl bg-white/[0.03] border transition-all duration-500 cursor-pointer overflow-hidden
//           ${isOpen ? 'border-cyan-400/40 bg-white/[0.04]' : 'border-white/5 hover:border-cyan-400/20 hover:bg-white/[0.04]'}`}
//         onClick={() => setIsOpen(!isOpen)}
//       >
//         {/* Header */}
//         <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
//           <div className="flex-1">
//             <div className="flex items-center gap-3 mb-1">
//               <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
//                 {item.title}
//               </h3>
//             </div>
//             <p className="text-blue-400/80 font-medium text-sm mb-2">
//               {isEducation ? item.institution : item.company}
//             </p>
//             <p className="text-gray-400 text-sm leading-relaxed font-light line-clamp-2">
//               {item.description}
//             </p>
//           </div>

//           {/* Duration & Chevron */}
//           <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-4">
//             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold whitespace-nowrap">
//               <Calendar size={12} />
//               {item.duration}
//             </div>

//             <motion.div
//               animate={{ rotate: isOpen ? 180 : 0 }}
//               className="p-2 rounded-full bg-white/5 text-gray-400 group-hover:text-cyan-400 transition-colors cursor-pointer"
//             >
//               <ChevronDown size={20} />
//             </motion.div>
//           </div>
//         </div>

//         {/* Expandable Content */}
//         <AnimatePresence>
//           {isOpen && (
//             <motion.div
//               initial={{ height: 0, opacity: 0 }}
//               animate={{ height: "auto", opacity: 1 }}
//               exit={{ height: 0, opacity: 0 }}
//               transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
//             >
//               <div className="pt-6 border-t border-white/5 mt-6">
//                 <h4 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-4">
//                   Key Achievements & Technical Focus
//                 </h4>

//                 <ul className="grid grid-cols-1 gap-4">
//                   {item.points.map((point, i) => (
//                     <motion.li
//                       key={i}
//                       initial={{ x: -10, opacity: 0 }}
//                       animate={{ x: 0, opacity: 1 }}
//                       transition={{ delay: i * 0.05 }}
//                       className="flex items-start gap-4 text-sm text-gray-300"
//                     >
//                       <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.6)] transition-transform" />
//                       {point}
//                     </motion.li>
//                   ))}
//                 </ul>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.div>
//     </div>
//   );
// }




"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  GraduationCap, 
  ChevronDown, 
  Terminal, 
  Activity, 
  Cpu, 
  Zap 
} from "lucide-react";

/* --- NO CHANGES TO DATA --- */
const experience = [
  {
    title: "Machine Learning Engineer",
    company: "Xenlogice Technologies Pvt. Ltd.",
    duration: "2022 — PRESENT",
    type: "Full-Time",
    description: "Architecting high-availability predictive ecosystems within AWS native environments. Focusing on financial risk and demand forecasting.",
    points: [
      "Architected Fraud Detection on AWS SageMaker with real-time threat patterns.",
      "Engineered a Loan Default platform handling large-scale financial datasets.",
      "Developed Demand Forecasting with automated MLOps retraining pipelines.",
      "Optimized production infra, reducing latency and cloud overhead by 40%.",
      "Established enterprise ML best practices for security and scalability."
    ],
    icon: <Cpu />,
    color: "bg-indigo-600",
    accent: "text-indigo-400"
  },
];

const education = [
  {
    title: "MSc Computer & Information Science",
    institution: "Northumbria University London",
    duration: "2020 — 2022",
    type: "Post-Graduate",
    description: "Multidisciplinary focus on the lifecycle of intelligent systems—from theoretical research to global-scale architecture.",
    points: [
      "Integrated SOTA standards for model reproducibility and ethical AI validation.",
      "Applied cybersecurity frameworks and data privacy to sensitive AI datasets.",
      "Architected HLD/LLD for distributed cloud infrastructures using industry patterns.",
      "Prioritized low-latency performance (<100ms) and 99.9% high-availability.",
      "Bridged AI innovation with enterprise-grade 'Secure-by-Design' principles."
    ],
    icon: <GraduationCap />,
    color: "bg-purple-600",
    accent: "text-purple-400"
  },
];

export default function Edu_Exp() {
  return (
    <section id="experience" className="relative w-full bg-[#020205] text-gray-100 py-24 lg:py-40 overflow-hidden">
      {/* Synchronized AI Mesh Gradient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-purple-600/10 blur-[140px] rounded-full opacity-40" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full opacity-30" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-125 contrast-150" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="mb-24">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-[11px] uppercase tracking-[0.3em] font-black mb-8 backdrop-blur-xl">
            <Activity className="w-4 h-4 animate-pulse" /> Operational Timeline
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none uppercase italic">
            Career <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">Evolution</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-purple-500/50 via-indigo-500/20 to-transparent hidden md:block" />

          <div className="space-y-24">
            {[...experience, ...education].map((item, index) => (
              <TimelineCard 
                key={index} 
                item={item} 
                isEven={index % 2 === 0} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({ item, isEven }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative flex items-center justify-between md:gap-20 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      <div className={`hidden md:block w-full ${isEven ? 'text-right' : 'text-left'}`}>
        <span className={`text-xl font-mono font-black tracking-tighter uppercase ${item.accent} opacity-80`}>
          {item.duration}
        </span>
      </div>

      <div className="absolute left-[-4px] md:left-1/2 md:-translate-x-1/2 top-12 w-2.5 h-2.5 rounded-full bg-white z-20 shadow-[0_0_15px_rgba(168,85,247,0.8)] hidden md:block border-2 border-[#020205]" />

      <div className="w-full relative">
        <motion.div
          layout
          onClick={() => setIsOpen(!isOpen)}
          className={`
            group cursor-pointer rounded-[2.5rem] 
            border border-white/10 
            bg-white/[0.03] hover:bg-white/[0.06]
            backdrop-blur-md hover:backdrop-blur-xl
            p-8 md:p-12 transition-all duration-500 
            hover:border-purple-500/40 shadow-xl
            ${isOpen ? 'bg-white/[0.1] border-purple-500/50' : ''}
          `}
        >
          <div className="flex items-center justify-between mb-10">
            <div className={`p-4 rounded-2xl ${item.color} shadow-lg border border-white/20 relative`}>
                <div className="absolute inset-0 bg-white/20 blur-lg rounded-2xl opacity-0 group-hover:opacity-40 transition-opacity" />
                {React.cloneElement(item.icon, { size: 24, className: "text-white relative z-10" })}
            </div>
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-mono font-black text-purple-300 tracking-[0.2em] uppercase bg-purple-500/10 px-4 py-1.5 rounded-full border border-purple-500/20">
                {item.type}
              </span>
              <motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="text-gray-400 group-hover:text-white transition-colors">
                <ChevronDown size={20} />
              </motion.div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-none uppercase italic">{item.title}</h3>
            <p className={`${item.accent} font-bold text-sm tracking-[0.2em] uppercase flex items-center gap-2`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              {item.company || item.institution}
            </p>
          </div>

          <p className="mt-8 text-gray-200 text-base md:text-lg leading-relaxed font-medium opacity-70 group-hover:opacity-100 transition-opacity">
            {item.description}
          </p>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-10 mt-10 border-t border-white/10">
                  <div className="flex items-center gap-3 mb-8">
                    <Terminal size={16} className="text-purple-400" />
                    <span className="text-[11px] font-mono font-black uppercase tracking-[0.3em] text-purple-400">System.Runtime_Report()</span>
                  </div>
                  <ul className="space-y-6">
                    {item.points.map((point, i) => (
                      <motion.li
                        key={i}
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-5 text-sm md:text-base text-gray-200 font-medium group/line"
                      >
                        <Zap size={14} className={`mt-1 shrink-0 ${item.accent} opacity-50 group-hover/line:opacity-100 transition-opacity`} />
                        <span className="leading-relaxed group-hover/line:text-white transition-colors">{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}