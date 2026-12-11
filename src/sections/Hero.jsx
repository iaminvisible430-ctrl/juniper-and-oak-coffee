import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
export default function Hero() {
 return <section className="hero" id="top"><div className="hero-image" /><div className="hero-shade"/>
  <div className="hero-content container"><motion.p className="eyebrow hero-eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.2}}>A NEIGHBOURHOOD COFFEE HOUSE · EST. 2018</motion.p>
  <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.35}}>Good coffee.<br/><em>Better</em> company.</motion.h1>
  <motion.div className="hero-bottom" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}><p>Thoughtfully sourced, slowly made, and always<br className="desktop-only"/> served with a little extra warmth.</p><a className="circle-link" href="#story" aria-label="Discover our story"><ArrowDown/></a><a className="hero-discover" href="#menu">DISCOVER OUR MENU <ArrowUpRight size={14}/></a></motion.div></div>
  <div className="hero-index"><span>01</span><i/> <span>03</span></div><div className="hero-note">52° 31' N &nbsp; 13° 24' E</div>
 </section>;
}