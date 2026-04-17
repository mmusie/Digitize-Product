import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Flame, Layers, Box, DraftingCompass, Route, Workflow, Zap, Check } from 'lucide-react';

const FluidNav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-2rem)] max-w-5xl px-3 py-3 flex items-center justify-between rounded-full bg-slate-900/60 backdrop-blur-2xl border border-white/5 shadow-[0_16px_32px_-8px_rgba(0,0,0,0.5)] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
        <div className="pl-4 font-bold text-lg md:text-xl tracking-tight text-white flex items-center gap-3 relative z-[60]">
          DigitizeProduct
        </div>
        
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-[60] w-12 h-12 flex flex-col items-center justify-center gap-[5px] group bg-slate-800/50 hover:bg-slate-700/50 rounded-full transition-colors cursor-pointer"
        >
          <span className={`block w-5 h-[2px] bg-white transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] origin-center ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-5 h-[2px] bg-white transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${menuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'}`} />
          <span className={`block w-5 h-[2px] bg-white transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] origin-center ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </nav>

      <div className={`fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-3xl transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="h-full flex flex-col items-center justify-center gap-10 relative z-50">
          {['The Deal', 'What We Build', 'Who This Is For', 'The Process'].map((item, i) => (
            <div key={item} className={`overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 filter blur-sm'}`} style={{ transitionDelay: `${100 + i * 80}ms` }}>
              <a href={`#`} onClick={() => setMenuOpen(false)} className="text-4xl md:text-6xl font-bold text-white hover:text-slate-400 transition-colors tracking-tighter">
                {item}
              </a>
            </div>
          ))}
          <div className={`mt-8 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 filter blur-sm'}`} style={{ transitionDelay: '500ms' }}>
             <MagneticButton primary={false}>Book a call</MagneticButton>
          </div>
        </div>
      </div>
    </>
  );
};

const MagneticButton = ({ children, primary = true, className = "" }: { children: React.ReactNode, primary?: boolean, className?: string }) => {
  return (
    <button className={`group relative inline-flex items-center justify-center gap-4 px-8 py-[18px] rounded-full font-semibold transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97] cursor-pointer ${
      primary 
        ? 'bg-slate-50 text-slate-950 hover:bg-white shadow-[0_0_40px_rgba(255,255,255,0.02)] hover:shadow-[0_0_60px_rgba(255,255,255,0.1)]' 
        : 'bg-slate-800/80 text-white backdrop-blur-xl border border-slate-700 hover:bg-slate-700 hover:border-slate-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]'
    } ${className}`}>
      <span className="text-lg tracking-tight">{children}</span>
      <span className={`flex items-center justify-center rounded-full w-8 h-8 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-[2px] group-hover:scale-[1.12] ${primary ? 'bg-slate-200/60' : 'bg-slate-700/80'}`}>
        <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
      </span>
    </button>
  );
};

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string, key?: React.Key }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 1.2, delay, ease: [0.32, 0.72, 0, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function App() {
  return (
    <div className="bg-slate-900 min-h-screen font-sans selection:bg-slate-700 selection:text-white">
      <div className="bg-noise" />
      <FluidNav />

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center pt-32 pb-24 overflow-hidden bg-slate-900">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.03)_0%,transparent_60%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <FadeIn>
             <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-800/80 border border-white/5 backdrop-blur-md mb-12 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
                <span className="text-sm font-medium tracking-wide text-slate-300">No upfront cost · Rev share only</span>
             </div>
          </FadeIn>
          
          <FadeIn delay={0.1}>
             <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] text-white text-balance max-w-[14ch] mb-12">
                You built the audience.<br/>
                <span className="text-slate-500 block mt-3">We turn it into a revenue system.</span>
             </h1>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-end mt-12 lg:mt-24">
             <div className="md:col-span-7">
                <FadeIn delay={0.2}>
                   <p className="text-xl md:text-2xl text-slate-300 leading-relaxed text-pretty max-w-[55ch] font-medium">
                      We partner with creators to <span className="text-white">turn their existing content, knowledge, and audience</span> into a high-converting digital product and funnel — fully built, launched, and optimized for you.
                   </p>
                </FadeIn>
             </div>
             <div className="md:col-span-5 md:text-right">
                <FadeIn delay={0.3}>
                   <div className="flex flex-col sm:items-end gap-6">
                      <p className="text-white font-semibold text-2xl tracking-tight leading-snug">
                        No guessing. No wasted time.<br/>
                        <span className="text-slate-400 font-medium">We only make money when you do.</span>
                      </p>
                      <MagneticButton>Book a call →</MagneticButton>
                   </div>
                </FadeIn>
             </div>
          </div>
        </div>
      </section>

      {/* The Problem / Shift Section */}
      <section className="py-32 lg:py-48 bg-slate-950 relative overflow-hidden">
        <div className="absolute left-0 bottom-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.02)_0%,transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <FadeIn>
             <h2 className="text-sm font-mono tracking-widest text-slate-500 uppercase mb-24 lg:mb-32 flex items-center gap-4">
                <div className="w-12 h-px bg-slate-700" />
                The paradigm shift
             </h2>
          </FadeIn>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start">
             <div className="lg:col-span-5 lg:sticky top-40">
                <FadeIn>
                   <h3 className="text-5xl lg:text-6xl font-bold tracking-tighter text-balance leading-[1.05]">
                      This isn't an agency.<br/>
                      <span className="text-slate-600 block mt-2">It's a revenue partnership.</span>
                   </h3>
                </FadeIn>
             </div>
             
             <div className="lg:col-span-6 lg:col-start-7 space-y-20">
                <FadeIn delay={0.1}>
                   <div className="pl-6 md:pl-10 border-l-2 border-slate-800 py-2">
                      <p className="text-2xl md:text-3xl lg:text-4xl font-medium text-white text-pretty leading-snug">
                         Most creators don’t have a monetization problem.<br/>
                         <span className="text-slate-500 mt-4 block">They have a system problem.</span>
                      </p>
                   </div>
                </FadeIn>
                
                <FadeIn delay={0.2}>
                   <p className="text-xl md:text-2xl text-slate-300 leading-relaxed text-pretty font-medium">
                      Content gets views. Followers grow. But there’s no clear path from attention → revenue.
                   </p>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                  <FadeIn delay={0.3}>
                    <div className="h-full bg-slate-900 border border-white/5 rounded-[2rem] p-8 md:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] text-lg text-slate-400">
                       <strong className="text-white block mb-4 text-xl">The Solution</strong>
                       That’s what we build. We take your existing content and audience, identify what people are already engaging with, and turn that into a product + funnel designed to convert consistently.
                    </div>
                  </FadeIn>
                  <FadeIn delay={0.4}>
                    <div className="h-full bg-slate-800/40 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 md:p-10 shadow-[inner_0_1px_0_rgba(255,255,255,0.1)] flex flex-col justify-center">
                       <p className="text-2xl text-white font-semibold leading-snug">
                          We handle everything. <br/>You stay focused on creating.
                       </p>
                    </div>
                  </FadeIn>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* The Deal Section */}
      <section className="py-32 lg:py-48 bg-slate-900">
         <div className="max-w-7xl mx-auto px-6">
            <FadeIn>
               <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-center mb-8">The Deal</h2>
               <p className="text-2xl md:text-3xl text-slate-400 text-center text-balance max-w-3xl mx-auto mb-24 font-medium tracking-tight">We take on the risk. You keep the upside.</p>
            </FadeIn>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 relative z-10">
               <FadeIn delay={0.1}>
                  <div className="h-full bg-slate-800/40 backdrop-blur-2xl border border-white/5 rounded-[2rem] p-10 md:p-16 shadow-2xl relative overflow-hidden group">
                     <div className="absolute top-0 right-0 w-64 h-64 bg-slate-600/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-150" />
                     
                     <div className="flex items-center gap-4 mb-10 pb-10 border-b border-white/5 relative z-10">
                        <div className="w-16 h-16 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center shrink-0">
                           <Layers className="w-8 h-8 text-white" />
                        </div>
                        <h4 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">Zero upfront</h4>
                     </div>
                     
                     <ul className="space-y-6 text-xl lg:text-2xl text-slate-300 font-medium relative z-10">
                        <li className="flex items-start gap-4">
                           <div className="mt-2 w-2 h-2 rounded-full bg-slate-400 shrink-0" />
                           No upfront payment
                        </li>
                        <li className="flex items-start gap-4">
                           <div className="mt-2 w-2 h-2 rounded-full bg-slate-400 shrink-0" />
                           No fixed monthly fees
                        </li>
                        <li className="flex items-start gap-4">
                           <div className="mt-2 w-2 h-2 rounded-full bg-slate-400 shrink-0" />
                           We earn only through revenue share
                        </li>
                     </ul>
                  </div>
               </FadeIn>
               
               <FadeIn delay={0.2}>
                  <div className="h-full bg-slate-950 border border-slate-800/80 rounded-[2rem] p-10 md:p-16 shadow-xl shadow-black/40 relative overflow-hidden group">
                     <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-800/40 blur-[80px] rounded-full -translate-x-1/2 translate-y-1/2 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-150" />
                     
                     <div className="flex items-center gap-4 mb-10 pb-10 border-b border-white/5 relative z-10">
                        <div className="w-16 h-16 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center shrink-0">
                           <Flame className="w-8 h-8 text-white" />
                        </div>
                        <h4 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">Pure alignment</h4>
                     </div>
                     
                     <p className="text-2xl lg:text-3xl text-slate-300 leading-snug font-medium relative z-10">
                        We build, launch, and optimize your system — taking a percentage only on what we help generate.
                     </p>
                  </div>
               </FadeIn>
            </div>
         </div>
      </section>

      {/* What We Build (Asymmetrical Masonry) */}
      <section className="py-32 lg:py-48 bg-slate-950 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
           <FadeIn>
              <h2 className="text-5xl lg:text-6xl font-bold tracking-tighter mb-6 text-balance text-white">A complete monetization system</h2>
              <p className="text-2xl lg:text-3xl text-slate-500 font-medium tracking-tight mb-24 md:mb-32">— not just a product.</p>
           </FadeIn>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start">
              <div className="space-y-8 md:space-y-12 lg:space-y-16">
                 {/* Card 01 */}
                 <FadeIn delay={0.1}>
                    <div className="p-10 md:p-12 lg:p-16 rounded-[2.5rem] bg-slate-900/60 backdrop-blur-xl border border-white/5 hover:bg-slate-900/80 hover:border-white/10 transition-colors flex flex-col gap-8 group">
                       <div className="flex justify-between items-start">
                         <span className="text-sm font-mono tracking-widest text-slate-400 bg-slate-800/60 w-max px-4 py-2 rounded-full border border-white/5">01</span>
                         <Box className="w-8 h-8 text-slate-600 transition-colors group-hover:text-white" />
                       </div>
                       <h4 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">Product creation & launch</h4>
                       <p className="text-lg lg:text-xl text-slate-400 text-pretty leading-relaxed">We turn your knowledge into a sellable asset (course, ebook, templates, or membership), positioned and priced to match your audience.</p>
                    </div>
                 </FadeIn>
                 {/* Card 03 */}
                  <FadeIn delay={0.2}>
                    <div className="p-10 md:p-12 lg:p-16 rounded-[2.5rem] bg-slate-900/60 backdrop-blur-xl border border-white/5 hover:bg-slate-900/80 hover:border-white/10 transition-colors flex flex-col gap-8 group">
                       <div className="flex justify-between items-start">
                         <span className="text-sm font-mono tracking-widest text-slate-400 bg-slate-800/60 w-max px-4 py-2 rounded-full border border-white/5">03</span>
                         <Workflow className="w-8 h-8 text-slate-600 transition-colors group-hover:text-white" />
                       </div>
                       <h4 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">Funnel & checkout infrastructure</h4>
                       <p className="text-lg lg:text-xl text-slate-400 text-pretty leading-relaxed">Landing pages, email sequences, and checkout flows designed to convert your audience into customers — on autopilot.</p>
                    </div>
                 </FadeIn>
              </div>
              <div className="space-y-8 md:space-y-12 lg:space-y-16 mt-8 md:mt-24 lg:mt-32">
                 {/* Card 02 */}
                  <FadeIn delay={0.15}>
                    <div className="p-10 md:p-12 lg:p-16 rounded-[2.5rem] bg-slate-800/40 backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:bg-slate-800/60 transition-colors flex flex-col gap-8 group">
                       <div className="flex justify-between items-start">
                         <span className="text-sm font-mono tracking-widest text-slate-300 bg-slate-700/60 w-max px-4 py-2 rounded-full border border-white/10">02</span>
                         <Route className="w-8 h-8 text-slate-500 transition-colors group-hover:text-white" />
                       </div>
                       <h4 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">Conversion-focused content system</h4>
                       <p className="text-lg lg:text-xl text-slate-300 text-pretty leading-relaxed">We refine your content so every post, caption, and video naturally drives toward buying — without feeling forced or “salesy.”</p>
                    </div>
                 </FadeIn>
                 {/* Card 04 */}
                  <FadeIn delay={0.25}>
                    <div className="p-10 md:p-12 lg:p-16 rounded-[2.5rem] bg-slate-900/60 backdrop-blur-xl border border-white/5 hover:bg-slate-900/80 hover:border-white/10 transition-colors flex flex-col gap-8 group">
                       <div className="flex justify-between items-start">
                         <span className="text-sm font-mono tracking-widest text-slate-400 bg-slate-800/60 w-max px-4 py-2 rounded-full border border-white/5">04</span>
                         <DraftingCompass className="w-8 h-8 text-slate-600 transition-colors group-hover:text-white" />
                       </div>
                       <h4 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">Monetization strategy</h4>
                       <p className="text-lg lg:text-xl text-slate-400 text-pretty leading-relaxed">We analyze your audience, niche, and content performance to map the fastest path to consistent monthly revenue.</p>
                    </div>
                 </FadeIn>
              </div>
           </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="py-32 lg:py-40 bg-slate-900 relative">
         <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-slate-900 pointer-events-none" />
         <div className="max-w-7xl mx-auto px-6 relative z-10">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                <FadeIn>
                   <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-8 text-balance">
                      Who this is for
                   </h2>
                   <p className="text-2xl text-slate-400 font-medium leading-relaxed max-w-[45ch]">
                      Creators who are done guessing and ready to monetize properly.
                   </p>
                </FadeIn>
                
                <FadeIn delay={0.2}>
                   <div className="flex flex-col gap-6">
                      {["You have an engaged audience", "You want a scalable digital product", "You don't want to build it yourself"].map((item, i) => (
                         <div key={i} className="flex items-center gap-6 p-6 rounded-3xl bg-slate-800/50 border border-white/5 backdrop-blur-sm">
                            <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center border border-white/10 shrink-0 shadow-inner">
                               <Check className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl lg:text-2xl font-medium text-slate-200">{item}</span>
                         </div>
                      ))}
                   </div>
                </FadeIn>
             </div>
         </div>
      </section>
      
      {/* What To Expect / Process */}
      <section className="py-32 lg:py-40 bg-slate-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
           <FadeIn>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-8 text-center text-balance">
                 What to expect
              </h2>
           </FadeIn>
           <FadeIn delay={0.1}>
              <p className="text-2xl md:text-3xl font-medium text-slate-400 text-center max-w-4xl mx-auto leading-relaxed mb-24">
                 We don’t “test ideas for months.” <span className="text-white">We move fast:</span>
              </p>
           </FadeIn>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {[
                { step: "Week 1", title: "Strategy & Offer Creation" },
                { step: "Week 2-3", title: "System Build & Product Setup" },
                { step: "Week 4", title: "Launch & Optimization" }
              ].map((item, i) => (
                 <FadeIn delay={i * 0.15 + 0.2} key={i}>
                    <div className="p-10 rounded-[2rem] bg-slate-900/60 border border-slate-800 relative group h-full flex flex-col items-center justify-center hover:bg-slate-900 transition-colors">
                       <span className="text-slate-500 font-mono tracking-widest uppercase text-sm mb-6 block">{item.step}</span>
                       <h4 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">{item.title}</h4>
                    </div>
                 </FadeIn>
              ))}
           </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 lg:py-48 bg-slate-900 relative">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <FadeIn>
             <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-10 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <Zap className="w-10 h-10 text-white fill-white/20" />
             </div>
             <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-12 text-balance leading-[0.95]">
               Let’s map your revenue potential.
             </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
             <p className="text-2xl text-slate-400 mb-16 font-medium max-w-2xl mx-auto">
               Ready to turn attention into consistent revenue without doing the heavy lifting?
             </p>
          </FadeIn>
          <FadeIn delay={0.2}>
             <MagneticButton primary={true} className="!text-xl !px-10 !py-6">Book a call</MagneticButton>
          </FadeIn>
        </div>
      </section>

      {/* Simple Legal Footer */}
      <footer className="py-12 bg-slate-950 border-t border-slate-900">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-slate-500 font-medium font-sans">
               © {new Date().getFullYear()} DigitizeProduct. All rights reserved.
            </div>
            <div className="flex gap-8 text-slate-500 font-medium">
               <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
               <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
         </div>
      </footer>
    </div>
  );
}
