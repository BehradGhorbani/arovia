import { HeartPulse } from "lucide-react";

export function HeroArt() {
  return (
    <div className="hero-art" role="img" aria-label="Abstract arrangement of connected health spaces">
      {[0, 1, 2, 3].map((item) => <div className="hero-orb" key={item}><span /></div>)}
      <div className="hero-center"><HeartPulse size={44} strokeWidth={1.5} /></div>
    </div>
  );
}
