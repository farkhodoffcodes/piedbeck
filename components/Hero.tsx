import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import InteractiveButton from './InteractiveButton';
import ChatModal from './ChatModal';
import { audioService } from '../services/audioService';

// Decorative SVGs
const CrownSVG = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full fill-brand-yellow stroke-black stroke-[3px]">
     <path d="M10,80 L90,80 L80,30 L60,60 L50,20 L40,60 L20,30 Z" />
  </svg>
);

const PencilSVG = () => (
  <svg viewBox="0 0 100 30" className="w-full h-full">
    <path d="M0,10 L70,10 L70,20 L0,20 Z" fill="#facc15" stroke="black" strokeWidth="2" />
    <path d="M70,10 L90,15 L70,20" fill="#f9fafb" stroke="black" strokeWidth="2" />
    <path d="M90,15 L100,15" stroke="black" strokeWidth="2" />
    <rect x="5" y="10" width="10" height="10" fill="#ef4444" stroke="black" strokeWidth="2" />
  </svg>
);

const CheckmarkBubble = () => (
    <div className="relative w-24 h-24">
        <div className="absolute inset-0 bg-brand-yellow rounded-full border-[3px] border-black flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
             <svg className="w-12 h-12 text-white stroke-black stroke-[3px] drop-shadow-sm" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
             </svg>
        </div>
        <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-brand-yellow rounded-full border-[3px] border-black"></div>
    </div>
)

const Hero: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { scrollY } = useScroll();
  
  // Parallax effects
  const yText = useTransform(scrollY, [0, 300], [0, 100]);
  const yMascot = useTransform(scrollY, [0, 500], [0, -50]);
  const rotateMascot = useTransform(scrollY, [0, 500], [0, 5]);

  return (
    <section className="relative w-full min-h-[90vh] pt-12 pb-24 px-4 md:px-12 flex flex-col md:flex-row overflow-hidden">
      
      <ChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      {/* Background typography "DECK" (Faint background text) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25vw] font-chunky text-white opacity-[0.03] pointer-events-none select-none leading-none whitespace-nowrap z-0">
        PIEDECK
      </div>

      {/* Left Column: Text Content */}
      <motion.div 
        style={{ y: yText }}
        className="flex-1 flex flex-col justify-center relative z-10"
      >
        <motion.h1 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-chunky leading-[0.9] uppercase mb-8"
        >
          <span className="text-brand-orange block mb-2">Crafting -</span>
          <span className="text-brand-orange block">Presentations</span>
          <span className="text-white block">That win hearts</span>
          <span className="text-white block">& Deals.</span>
        </motion.h1>

        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-4 mt-4"
        >
            <div className="flex gap-2">
                {['#facc15', '#ff6b4a', '#3b82f6'].map(c => (
                    <div key={c} className="w-6 h-6 rounded-full border-2 border-black" style={{ backgroundColor: c }}></div>
                ))}
            </div>
        </motion.div>

         {/* Bottom Left Copyright/Info */}
         <div className="mt-12 md:mt-24 max-w-xs text-xs font-mono text-gray-400 leading-relaxed">
            <p className="font-bold text-brand-yellow mb-1">©2025</p>
            <p>WE CRAFT POWERFUL PRESENTATIONS THAT DO MORE THAN JUST LOOK GOOD THEY TELL YOUR STORY, CAPTURE YOUR AUDIENCE'S ATTENTION.</p>
        </div>
      </motion.div>

      {/* Right Column: Mascot & Action */}
      <div className="flex-1 relative flex flex-col items-end z-20">
        
        {/* Top Right Button */}
        <div className="mb-8 md:mb-0 relative z-30">
            <InteractiveButton text="Get in touch" onClick={() => setIsChatOpen(true)} />
        </div>

        {/* Central Mascot Composition */}
        <motion.div 
            style={{ y: yMascot, rotate: rotateMascot }}
            className="relative w-full max-w-lg aspect-square mx-auto md:mr-0 mt-10"
        >
             {/* Crown Floating */}
             <motion.div 
                animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-10 left-1/2 w-20 h-20 z-30"
             >
                 <CrownSVG />
             </motion.div>

             {/* Check Bubble */}
             <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-0 right-0 z-30"
             >
                <CheckmarkBubble />
             </motion.div>

            {/* Main Character Placeholder/Recreation */}
            {/* Since I can't generate the exact image, I'll build a CSS approximation of the "Screen Face" character or use a fun placeholder */}
            <div className="w-full h-full relative group cursor-pointer" onClick={() => audioService.playClickSound()}>
                {/* The "Character" Body */}
                <div className="absolute inset-4 bg-[#5b5fef] rounded-[3rem] border-[4px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] overflow-hidden transform transition-transform group-hover:scale-[1.02]">
                     {/* Face Area */}
                     <div className="absolute top-1/4 left-1/2 -translate-x-1/2 flex gap-4 items-center">
                         {/* Eyes */}
                         <div className="w-20 h-24 bg-white rounded-[50%] border-[3px] border-black flex items-center justify-center relative overflow-hidden">
                             <div className="w-8 h-12 bg-black rounded-full absolute right-4 top-6 animate-wiggle"></div>
                         </div>
                         <div className="w-20 h-24 bg-white rounded-[50%] border-[3px] border-black flex items-center justify-center relative overflow-hidden">
                            <div className="w-8 h-12 bg-black rounded-full absolute right-4 top-6 animate-wiggle"></div>
                         </div>
                     </div>
                     
                     {/* Mouth */}
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 mt-8">
                         <div className="w-24 h-12 bg-black rounded-b-full relative overflow-hidden">
                             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-8 bg-pink-400 rounded-t-full animate-bounce"></div>
                         </div>
                     </div>

                     {/* Striped Shirt Pattern on Body */}
                     <div className="absolute bottom-10 left-10 right-10 flex flex-col gap-3 opacity-80">
                         <div className="h-6 bg-brand-orange rounded-full border-2 border-black w-[80%]"></div>
                         <div className="h-6 bg-brand-orange rounded-full border-2 border-black w-[90%]"></div>
                         <div className="h-6 bg-brand-white rounded-full border-2 border-black w-[70%]"></div>
                     </div>
                </div>

                {/* Hands - CSS Shapes */}
                <div className="absolute top-10 -left-10 w-24 h-24 animate-float">
                     <div className="w-full h-full bg-white rounded-full border-[3px] border-black flex items-center justify-center text-4xl font-chunky shadow-lg">✌️</div>
                </div>
                
                <div className="absolute -bottom-4 -right-4 w-32 h-32 animate-float" style={{animationDelay: '1s'}}>
                     <div className="w-full h-full bg-white rounded-full border-[3px] border-black flex items-center justify-center shadow-lg rotate-12">
                        <div className="w-[120%] transform -rotate-45">
                           <PencilSVG />
                        </div>
                     </div>
                </div>

                 {/* Feet */}
                 <div className="absolute -bottom-12 left-20 w-24 h-16 bg-brand-orange border-[3px] border-black rounded-full -rotate-12 shadow-lg z-0"></div>
                 <div className="absolute -bottom-12 right-32 w-24 h-16 bg-brand-orange border-[3px] border-black rounded-full rotate-12 shadow-lg z-0"></div>
            </div>

             {/* Sticker "Mascot Design" */}
             <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-0 -left-10 md:-left-20 w-32 h-32 md:w-40 md:h-40 z-40"
             >
                 <div className="w-full h-full relative">
                     <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-slow">
                        <path id="textPath" d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" fill="none" />
                        <text fill="#FF6B4A" fontWeight="bold" fontSize="22" letterSpacing="2">
                            <textPath href="#textPath" startOffset="0%">
                                • PIEDECK MASCOT DESIGN • PIEDECK MASCOT DESIGN
                            </textPath>
                        </text>
                     </svg>
                     <div className="absolute inset-0 m-auto w-20 h-20 bg-brand-orange rounded-full flex items-center justify-center border-4 border-white">
                         <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                         <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                         <div className="w-2 h-2 bg-white rounded-full mx-1"></div>
                     </div>
                 </div>
             </motion.div>
        </motion.div>
        
        {/* Bottom Right Text */}
        <div className="mt-20 md:mt-10 text-right relative z-20">
             <h4 className="text-2xl md:text-3xl font-chunky leading-tight text-brand-yellow text-stroke-black">
                SLIDES THAT<br/>
                <span className="text-brand-orange">SPEAK DESIGNS</span><br/>
                <span className="text-white">THAT WIN</span>
             </h4>
             <p className="text-[10px] font-mono text-gray-400 mt-2 max-w-[200px] ml-auto">
                 WHERE STUNNING SLIDES MEET WINNING STORIES.
             </p>
        </div>

      </div>
    </section>
  );
};

export default Hero;