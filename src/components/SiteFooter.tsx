import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border pt-16 pb-8 px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div>
            <span className="font-black text-2xl tracking-tighter uppercase mb-6 block">GEOFNC.</span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Contrarian financial intelligence for the digital age. We track the money where others see only noise.
            </p>
            <div className="flex gap-4 mt-6 text-[10px] font-mono uppercase tracking-widest">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-accent">X</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-accent">LinkedIn</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-accent">Instagram</a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-accent">YouTube</a>
            </div>
          </div>
          <div>
            <h5 className="text-[10px] font-mono uppercase text-accent mb-6 tracking-widest">Content</h5>
            <ul className="space-y-3 text-xs uppercase font-bold">
              <li><Link to="/newsletter-archive" className="hover:text-accent">Newsletter Archive</Link></li>
              <li><Link to="/geopolitics" className="hover:text-accent">Geopolitics</Link></li>
              <li><Link to="/investing" className="hover:text-accent">Investing</Link></li>
              <li><Link to="/money-macro" className="hover:text-accent">Money & Macro</Link></li>
              <li><Link to="/freedom" className="hover:text-accent">Freedom</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-mono uppercase text-accent mb-6 tracking-widest">Resources</h5>
            <ul className="space-y-3 text-xs uppercase font-bold">
              <li><Link to="/offshore-guide" className="hover:text-accent">Offshore Guide</Link></li>
              <li><Link to="/reading-list" className="hover:text-accent">Reading List</Link></li>
              <li><Link to="/reviews" className="hover:text-accent">Reviews</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-mono uppercase text-accent mb-6 tracking-widest">Site</h5>
            <ul className="space-y-3 text-xs uppercase font-bold">
              <li><Link to="/about" className="hover:text-accent">About</Link></li>
              <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
              <li><Link to="/advertise" className="hover:text-accent">Advertise</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-accent">Privacy Policy</Link></li>
              <li><Link to="/disclaimer" className="hover:text-accent">Disclaimer</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between gap-4 text-[10px] font-mono text-muted-foreground">
          <span>&copy; {new Date().getFullYear()} GEOFINANCED.COM // ALL RIGHTS RESERVED</span>
          <div className="flex gap-6">
            <span>LATENCY: 12MS</span>
            <span>USER_ID: ANONYMOUS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
