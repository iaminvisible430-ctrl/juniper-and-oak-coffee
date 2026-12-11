import { ArrowUpRight } from 'lucide-react';
import { menu } from '../data.js';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
export default function Menu() {
 return <section className="menu-section section-pad" id="menu"><div className="container"><div className="menu-top"><Reveal><SectionHeading eyebrow="A FEW HOUSE FAVOURITES" title={<>The good<br/><em>stuff.</em></>}/></Reveal><Reveal delay={.15}><p className="menu-intro">Seasonal, considered, and made fresh every day. A short menu, with a lot of love behind it.</p></Reveal></div><div className="menu-list">{menu.map((item,i)=><Reveal key={item.name} delay={i*.07}><article className="menu-item"><span className="menu-number">0{i+1}</span><div className="menu-item-main"><div className="menu-name-row"><h3>{item.name}</h3>{item.tag&&<span className="menu-tag">{item.tag}</span>}</div><p>{item.note}</p></div><strong>{item.price}</strong></article></Reveal>)}</div><a className="text-link menu-link" href="#visit">ASK US WHAT'S BREWING <ArrowUpRight size={15}/></a></div></section>;
}