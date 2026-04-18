/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trees, 
  Citrus, 
  Shovel, 
  Cloud, 
  PawPrint, 
  Home, 
  ArrowLeft,
  Volume2,
  Sparkles,
  Sun,
  Bird,
  Music,
  VolumeX,
  Wind,
  Leaf
} from 'lucide-react';
import { RHYMES, type Rhyme } from './rhymes';

const iconMap = {
  Trees,
  Citrus,
  Shovel,
  Cloud,
  PawPrint,
  Home
};

export default function App() {
  const [selectedRhyme, setSelectedRhyme] = useState<Rhyme | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    setIsReady(true);
  }, []);

  const toggleAudio = () => {
    const audio = document.getElementById('bg-audio') as HTMLAudioElement;
    if (audio) {
      if (isMuted) {
        audio.play().catch(e => console.log("Audio play blocked", e));
      } else {
        audio.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  if (!isReady) return null;

  const getCardSpan = (index: number) => {
    switch (index) {
      case 0: return 'md:col-span-2 md:row-span-2';
      case 1: return 'md:col-span-2';
      case 4: return 'md:col-span-2';
      case 5: return 'md:col-span-2';
      default: return 'md:col-span-1';
    }
  };

  return (
    <div className="min-h-screen bg-bento-bg font-sans overflow-x-hidden text-bento-text selection:bg-bento-card-yellow">
      {/* Scenic Background Elements */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Rolling Hills */}
        <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-bento-card-green/10 rounded-[100%_100%_0_0] translate-y-1/2 scale-x-150" />
        <div className="absolute bottom-0 right-0 w-full h-[25vh] bg-bento-card-green/5 rounded-[100%_100%_0_0] translate-y-1/3 scale-x-125 translate-x-1/4" />
        
        {/* Drifting Clouds */}
        <motion.div 
          animate={{ x: [-100, window.innerWidth + 100] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-0 opacity-20"
        >
          <Cloud size={100} fill="currentColor" />
        </motion.div>
        <motion.div 
          animate={{ x: [window.innerWidth + 100, -100] }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          className="absolute top-40 right-0 opacity-10"
        >
          <Cloud size={150} fill="currentColor" />
        </motion.div>

        {/* Sun Glimmer */}
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-10 text-bento-card-yellow"
        >
          <Sun size={120} fill="currentColor" />
        </motion.div>

        {/* Floating Leaves */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [window.innerHeight + 100, -100],
              x: [Math.random() * window.innerWidth, (Math.random() * window.innerWidth) + 100],
              rotate: [0, 360]
            }}
            transition={{ 
              duration: 15 + Math.random() * 10, 
              repeat: Infinity, 
              ease: "linear",
              delay: i * 3
            }}
            className="absolute opacity-20 text-bento-card-green"
          >
            <Leaf size={24} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <audio id="bg-audio" loop>
        <source src="/voice.mp3" type="audio/mpeg" />
      </audio>

      <div className="fixed top-6 right-6 z-[60]">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleAudio}
          className="p-4 bg-white border-4 border-bento-border rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-2 group"
        >
          {isMuted ? <VolumeX size={24} /> : <Music size={24} className="animate-pulse" />}
          <span className="text-xs font-black uppercase hidden md:inline">
            {isMuted ? 'Play Voice' : 'Pause Voice'}
          </span>
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        {!selectedRhyme ? (
          <motion.main 
            key="village"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-6xl mx-auto px-6 py-12"
          >
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
              <div>
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="text-[42px] font-[900] leading-none tracking-tighter uppercase mb-1"
                >
                  Rhyme <span className="text-bento-card-red">Village</span>
                </motion.div>
                <div className="text-sm font-bold opacity-60 uppercase tracking-widest">
                  Where every creature has a story to tell
                </div>
              </div>
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="border-2 border-bento-border rounded-full px-4 py-1 text-xs font-black uppercase bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                Village Map: North Sector
              </motion.div>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-5">
              {RHYMES.map((rhyme, index) => {
                const IconComponent = iconMap[rhyme.icon as keyof typeof iconMap];
                const spanClass = getCardSpan(index);
                const isLarge = index === 0;

                return (
                  <motion.button
                    key={rhyme.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 0.98 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedRhyme(rhyme)}
                    className={`${rhyme.color} ${spanClass} border-4 border-bento-border rounded-[32px] p-6 flex flex-col items-start justify-between shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group relative overflow-hidden transition-transform duration-200 text-left`}
                  >
                    <div className="border-2 border-bento-border rounded-full px-3 py-1 text-[10px] font-black uppercase bg-white text-bento-border mb-4">
                      {isLarge ? 'Featured Rhyme' : rhyme.id}
                    </div>
                    
                    <div className="relative z-10 w-full">
                      <h2 className={`${isLarge ? 'text-4xl' : 'text-xl'} font-black leading-tight uppercase tracking-tight mb-2 text-bento-border`}>
                        {rhyme.title}
                      </h2>
                      {isLarge && (
                        <p className="text-lg font-medium opacity-80 leading-snug line-clamp-2 max-w-[80%]">
                          {rhyme.text[0]}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col items-start mt-auto">
                      <div className="text-[11px] font-black uppercase opacity-60">
                        {rhyme.icon} Zone
                      </div>
                    </div>

                    <div className={`absolute bottom-[-10px] right-[-10px] opacity-20 pointer-events-none transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12`}>
                       <span className={isLarge ? 'text-[120px]' : 'text-[80px]'}>
                         {rhyme.emoji}
                       </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <footer className="mt-12 pt-8 border-t-4 border-bento-border grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex flex-col">
                <span className="text-3xl font-black">{RHYMES.length}</span>
                <span className="text-[11px] font-bold uppercase opacity-60">New Rhymes</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black">04</span>
                <span className="text-[11px] font-bold uppercase opacity-60">Active Zones</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black">Infinite</span>
                <span className="text-[11px] font-bold uppercase opacity-60">Story Potentials</span>
              </div>
              <div className="flex items-center md:justify-end">
                <div className="border-4 border-bento-border bg-bento-border text-white rounded-full px-6 py-2 text-xs font-black uppercase shadow-[4px_4px_0px_0px_rgba(255,107,107,1)] cursor-help">
                  Start Building +
                </div>
              </div>
            </footer>
          </motion.main>
        ) : (
          <motion.div
            key="reader"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`fixed inset-0 z-50 overflow-y-auto ${selectedRhyme.color} flex flex-col p-6`}
          >
            <div className="max-w-3xl mx-auto w-full flex-grow flex flex-col md:border-x-4 border-bento-border bg-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] rounded-[40px] overflow-hidden">
              <div className="p-8 border-b-4 border-bento-border bg-bento-bg flex justify-between items-center">
                <button
                  onClick={() => setSelectedRhyme(null)}
                  className="border-2 border-bento-border bg-white px-4 py-2 rounded-xl flex items-center gap-2 font-black uppercase text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
                >
                  <ArrowLeft size={16} strokeWidth={3} />
                  Home
                </button>

                <div className="flex items-center gap-2 border-2 border-bento-border bg-white px-4 py-2 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                   <span className="text-xl">{selectedRhyme.emoji}</span>
                   <span className="font-black text-xs uppercase tracking-tight">{selectedRhyme.title}</span>
                </div>
              </div>

              <div className="flex-grow p-8 md:p-16 flex flex-col items-center justify-center text-center">
                <motion.div 
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.3,
                        delayChildren: 0.5,
                      }
                    }
                  }}
                  initial="hidden"
                  animate="show"
                  className="space-y-6 md:space-y-8 max-w-xl"
                >
                  {selectedRhyme.text.map((line, i) => (
                    <motion.p
                      key={i}
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                      }}
                      className="text-2xl md:text-4xl font-black text-bento-text leading-tight uppercase tracking-tight"
                    >
                      {line}
                    </motion.p>
                  ))}
                </motion.div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const utterance = new SpeechSynthesisUtterance(selectedRhyme.text.join(' '));
                    utterance.rate = 0.9;
                    utterance.pitch = 1.1;
                    window.speechSynthesis.cancel();
                    window.speechSynthesis.speak(utterance);
                  }}
                  className="mt-16 flex items-center gap-3 bg-bento-border text-white px-10 py-5 rounded-full font-black text-2xl shadow-[8px_8px_0px_0px_rgba(77,150,255,1)] group hover:shadow-[12px_12px_0px_0px_rgba(77,150,255,1)] transition-all uppercase italic"
                >
                  <Volume2 size={28} strokeWidth={3} className="group-hover:animate-bounce" />
                  LISTEN NOW
                </motion.button>
              </div>

              <div className="p-8 border-t-4 border-bento-border bg-bento-bg flex justify-center gap-4">
                <div className="px-4 py-1 border-2 border-bento-border bg-white rounded-full text-[10px] font-black uppercase">Category: {selectedRhyme.icon}</div>
                <div className="px-4 py-1 border-2 border-bento-border bg-white rounded-full text-[10px] font-black uppercase">Mode: Discovery</div>
              </div>
            </div>

            {/* Floaties */}
            <div className="fixed top-1/2 left-10 text-8xl opacity-10 pointer-events-none select-none hidden xl:block">
              {selectedRhyme.emoji}
            </div>
            <div className="fixed top-1/2 right-10 text-8xl opacity-10 pointer-events-none select-none hidden xl:block grayscale">
              {selectedRhyme.emoji}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
