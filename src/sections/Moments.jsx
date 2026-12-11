import Reveal from '../components/Reveal.jsx';
import { moments } from '../data.js';
export default function Moments() {
 return <section className="moments section-pad"><div className="container"><Reveal><div className="moments-heading"><span className="eyebrow">LIFE AT JUNIPER & OAK</span><p>Little moments,<br/><em>beautifully ordinary.</em></p></div></Reveal><div className="moments-grid">{moments.map((m,i)=><Reveal key={m.title} delay={i*.1} className={i===1?'moment-tall':''}><figure className="moment-card"><img src={`https://images.unsplash.com/${m.image}?auto=format&fit=crop&w=900&q=85`} alt={m.alt}/><figcaption><span>0{i+1}</span>{m.title}</figcaption></figure></Reveal>)}</div></div></section>;
}