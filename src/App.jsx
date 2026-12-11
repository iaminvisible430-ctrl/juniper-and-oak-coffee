import { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Nav from './components/Nav.jsx';
import Hero from './sections/Hero.jsx';
import Story from './sections/Story.jsx';
import Menu from './sections/Menu.jsx';
import Moments from './sections/Moments.jsx';
import Visit from './sections/Visit.jsx';
import Footer from './components/Footer.jsx';
export default function App(){
 const {scrollYProgress}=useScroll();
 const scaleX=useSpring(scrollYProgress,{stiffness:100,damping:30,restDelta:.001});
 useEffect(()=>{document.documentElement.classList.add('motion-ready');return()=>document.documentElement.classList.remove('motion-ready')},[]);
 return <><motion.div className="scroll-progress" style={{scaleX}}/><Nav/><main><Hero/><div className="ticker"><div className="ticker-track">{Array.from({length:4},(_,i)=><span key={i}>SLOW MORNINGS <i>✳</i> GOOD COFFEE <i>✳</i> KIND PEOPLE <i>✳</i> </span>)}</div></div><Story/><Menu/><Moments/><Visit/></main><Footer/></>;
}