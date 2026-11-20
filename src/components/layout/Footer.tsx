import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, BookOpen, ExternalLink, Heart, Terminal, Cpu } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-card/60 border-t border-border pt-12 pb-8 text-muted-foreground text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: About */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-black text-sm">
                M
              </div>
              <span className="font-extrabold text-sm tracking-wider text-foreground">
                MYTECH <span className="text-primary font-light">ACADEMY</span>
              </span>
            </div>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Shaxsiy foydalanish uchun mo‘ljallangan, noldan professional darajagacha nazariya, amaliyot, real loyihalar va 3D WebGL laboratoriyalarga ega mutlaqo bepul texnologiya universiteti.
            </p>
            <div className="text-[11px] text-emerald-500 font-mono flex items-center gap-1.5">
              <span>●</span> Obunalar yo‘q, to‘lovlar yo‘q, 100% ochiq bilim.
            </div>
          </div>

          {/* Col 2: Yo'nalishlar */}
          <div>
            <h4 className="text-foreground font-semibold mb-3 text-xs tracking-wider uppercase">O‘quv Yo‘nalishlari</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/tracks/frontend" className="hover:text-primary transition-colors">
                  Frontend (React, Next.js, TypeScript)
                </Link>
              </li>
              <li>
                <Link to="/tracks/backend" className="hover:text-primary transition-colors">
                  Backend (Node.js, Python, REST API)
                </Link>
              </li>
              <li>
                <Link to="/tracks/ai-ml" className="hover:text-primary transition-colors">
                  Sun’iy Intellekt va Neyron Tarmoqlar
                </Link>
              </li>
              <li>
                <Link to="/tracks/robotics" className="hover:text-primary transition-colors">
                  Robototexnika va Mikrokontrollerlar
                </Link>
              </li>
              <li>
                <Link to="/tracks/computer-science" className="hover:text-primary transition-colors">
                  Kompyuter Ilmlari va Algoritmlar
                </Link>
              </li>
              <li>
                <Link to="/tracks/cybersecurity" className="hover:text-primary transition-colors">
                  Kiberxavfsizlik va Himoyalanish
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Rasmiy Manbalar (MDN, Python, W3Schools, etc.) */}
          <div>
            <h4 className="text-foreground font-semibold mb-3 text-xs tracking-wider uppercase">Rasmiy Manbalar</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://developer.mozilla.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <span>MDN Web Docs</span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground" />
                </a>
              </li>
              <li>
                <a
                  href="https://react.dev/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <span>React.dev Rasmiy</span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground" />
                </a>
              </li>
              <li>
                <a
                  href="https://docs.python.org/3/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <span>Python.org Rasmiy Darslik</span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground" />
                </a>
              </li>
              <li>
                <a
                  href="https://docs.arduino.cc/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <span>Arduino Documentation</span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.postgresql.org/docs/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <span>PostgreSQL Rasmiy Hujjat</span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Qonuniylik va Xavfsizlik Tamoyillari */}
          <div className="space-y-3">
            <h4 className="text-foreground font-semibold mb-3 text-xs tracking-wider uppercase flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Xavfsizlik & Axloq</span>
            </h4>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Kiberxavfsizlik:</strong> Faqat qonuniy, izolyatsiyalangan sinov laboratoriyalarida va himoyalanish maqsadida o‘rgatiladi.
            </p>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Robototexnika:</strong> Elektr zanjirlari, qisqa tutashuv va mikrosxemalarni himoyalash qoidalariga rioya qilinishi shart.
            </p>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-muted-foreground">
          <div>&copy; 2026 MYTECH ACADEMY. Shaxsiy IT Ta’lim Tizimi.</div>
          <div className="flex items-center gap-2">
            <span>React + Three.js + WebGL orqali yaratilgan</span>
            <span>•</span>
            <span className="text-primary font-mono">100% Client-Side Engine</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
