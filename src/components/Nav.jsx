import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
export default function Nav() {
  const [open, setOpen] = useState(false);
  const links = [['Our story','#story'],['The menu','#menu'],['Find us','#visit']];
  return <header className="nav-wrap"><nav className="nav container">
    <a className="brand" href="#top" aria-label="Juniper and Oak home"><span className="brand-mark">J<span>&</span>O</span><span className="brand-name">JUNIPER <i>&</i> OAK</span></a>
    <div className="nav-links">{links.map(([label,href])=><a key={href} href={href}>{label}</a>)}</div>
    <a className="nav-cta" href="#visit">Come on in <ArrowUpRight size={15}/></a>
    <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
  </nav>{open&&<div className="mobile-menu">{links.map(([label,href])=><a onClick={()=>setOpen(false)} key={href} href={href}>{label}</a>)}<a onClick={()=>setOpen(false)} href="#visit">Come on in ↗</a></div>}</header>;
}