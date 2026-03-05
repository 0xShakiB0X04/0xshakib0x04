"use client";
import { useRef, useCallback, useEffect } from 'react';
import AboutSection from "@/components/AboutSection";
import BootScreen from "@/components/BootScreen";
import ContactSection from "@/components/ContactSection";
import CursorTrail from "@/components/CursorTrail";
import CyberBackground from "@/components/CyberBackground";
import Footer from "@/components/Footer";
import HeroIdentity from "@/components/HeroIdentity";
import MatrixRain from "@/components/MatrixRain";
import Navbar from "@/components/Navbar";

import SkillsSection from "@/components/SkillsSection";
import StatusBar from "@/components/StatusBar";
import Terminal from "@/components/Terminal";
import TimelineSection from "@/components/TimelineSection";
import { motion } from 'framer-motion';


export default function Home() {

    const replayRef = useRef<(() => void) | null>(null);

  const handleReplay = useCallback(() => {
    replayRef.current?.();
  }, []);

  const setReplayFn = useCallback((fn: () => void) => {
    replayRef.current = fn;
  }, []);

  return (
    <>
      <div className="relative min-h-screen crt-flicker">
   <BootScreen />
   <MatrixRain />
     <CyberBackground />
           <div className="cyber-grid-overlay" />
      <div className="scanlines-overlay" />
      <div className="noise-overlay" />

      <div className="relative z-10">
        <Navbar />

        {/* Hero */}
        <section id="home" aria-label="Hero" className="min-h-screen flex items-center pt-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-8 py-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <Terminal onReplayRef={setReplayFn} />
              <button
                onClick={handleReplay}
                className="mt-4 px-4 py-2 rounded-lg text-xs font-mono border border-border text-foreground hover:border-primary/40 hover:text-primary transition-all duration-300"
              >
                <i className="fa-solid fa-rotate-right mr-1" /> Replay Terminal
              </button>
            </motion.div>
            <HeroIdentity />
          </div>
        </section>

        <AboutSection />
        <SkillsSection />
        <TimelineSection />
     
        <ContactSection onReplay={handleReplay} />
        <Footer />
      </div>

      <StatusBar />
      <CursorTrail />
      </div>
    </>
  );
}
