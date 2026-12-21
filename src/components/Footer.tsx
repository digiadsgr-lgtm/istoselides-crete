"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative bg-[#010205] border-t border-white/10 pt-24 pb-10 overflow-hidden">
      {/* Ambient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[#00d9ff] rounded-full blur-[320px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Column 1: What this site is */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#00d9ff] via-blue-600 to-[#FFBF00] flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div>
                <span className="font-black text-lg tracking-[0.18em] text-white font-montserrat block leading-none">
                  ΙΣΤΟΣΕΛΙΔΕΣ ΚΡΗΤΗ
                </span>
                <span className="text-[10px] font-mono tracking-[0.2em] text-[#FFBF00] uppercase">
                  Οδηγός για επιχειρήσεις
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-sm font-light leading-relaxed max-w-md mb-6">
              Πρακτικοί οδηγοί για επιχειρήσεις στην Κρήτη που σκέφτονται νέα ιστοσελίδα ή e-shop: κόστος, ταχύτητα, SEO και απευθείας κρατήσεις.
              Τους γράφει η{" "}
              <a
                href="https://www.digiads.gr"
                target="_blank"
                rel="noopener"
                className="text-[#00d9ff] hover:text-[#FFBF00] underline font-semibold transition-colors"
              >
                DIGIADS
              </a>
              , γραφείο ψηφιακού marketing στο Ρέθυμνο. Για συνεργασία, τα στοιχεία επικοινωνίας είναι στο{" "}
              <a
                href="https://www.digiads.gr/contact"
                target="_blank"
                rel="noopener"
                className="text-[#00d9ff] hover:text-[#FFBF00] underline transition-colors"
              >
                digiads.gr
              </a>
              .
            </p>
          </div>

          {/* Column 2: Guide sections */}
          <div className="lg:col-span-4">
            <h4 className="font-bold text-white text-xs font-mono tracking-[0.2em] uppercase mb-6">
              Θέματα
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/arthra/poso-kostizei-kataskevi-istoselidas-rethymno" className="text-slate-400 hover:text-[#00d9ff] transition-colors font-light">
                  Κόστος ιστοσελίδας &amp; e-shop
                </Link>
              </li>
              <li>
                <Link href="/arthra/kataskevi-istoselidon-chania-irakleio-rethymno-lasithi" className="text-slate-400 hover:text-[#00d9ff] transition-colors font-light">
                  Πώς να επιλέξετε συνεργάτη
                </Link>
              </li>
              <li>
                <Link href="/arthra/direct-bookings-xenodocheia-villes-kriti" className="text-slate-400 hover:text-[#00d9ff] transition-colors font-light">
                  Ιστοσελίδες για βίλες &amp; ξενοδοχεία
                </Link>
              </li>
              <li>
                <Link href="/#audit" className="text-slate-400 hover:text-[#00d9ff] transition-colors font-light">
                  Δωρεάν έλεγχος ταχύτητας
                </Link>
              </li>
              <li>
                <Link href="/arthra" className="text-[#00d9ff] hover:text-white transition-colors font-medium">
                  Όλοι οι οδηγοί →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Popular guides */}
          <div className="lg:col-span-3">
            <h4 className="font-bold text-white text-xs font-mono tracking-[0.2em] uppercase mb-6">
              Δημοφιλείς Οδηγοί 2026
            </h4>
            <ul className="space-y-3 text-sm mb-6">
              <li>
                <Link href="/arthra/poso-kostizei-kataskevi-istoselidas-rethymno" className="text-slate-400 hover:text-[#00d9ff] transition-colors font-light block">
                  Κόστος Κατασκευής Ιστοσελίδας στο Ρέθυμνο
                </Link>
              </li>
              <li>
                <Link href="/arthra/giati-to-wordpress-se-kovei-sti-google-headless-nextjs" className="text-slate-400 hover:text-[#00d9ff] transition-colors font-light block">
                  Next.js &amp; Astro vs WordPress: Ταχύτητα &amp; SEO
                </Link>
              </li>
              <li>
                <Link href="/arthra/local-seo-rethymno-kriti-google-maps-odigos" className="text-slate-400 hover:text-[#00d9ff] transition-colors font-light block">
                  Local SEO Ρέθυμνο &amp; Google Maps 3-Pack
                </Link>
              </li>
              <li>
                <Link href="/arthra/direct-bookings-xenodocheia-villes-kriti" className="text-slate-400 hover:text-[#00d9ff] transition-colors font-light block">
                  Direct Bookings για Ξενοδοχεία &amp; Βίλες Κρήτη
                </Link>
              </li>
              <li>
                <Link href="/arthra/kataskevi-eshop-kriti-odigos-epitychias" className="text-slate-400 hover:text-[#00d9ff] transition-colors font-light block">
                  Οδηγός Κατασκευής E-shop στην Κρήτη
                </Link>
              </li>
            </ul>

            <button
              onClick={() => {
                const btn = document.querySelector<HTMLButtonElement>('[aria-label="Άνοιξε τον DIGI chat"]');
                btn?.click();
              }}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00d9ff] hover:text-black hover:bg-[#00d9ff] border border-[#00d9ff]/40 rounded-full px-5 py-2.5 transition-all duration-300 font-bold"
            >
              💬 Μίλα με τον DIGI AI Agent
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 font-mono tracking-wider text-center md:text-left">
            © {new Date().getFullYear()} Ιστοσελίδες Κρήτη · Ένας οδηγός της{" "}
            <a href="https://www.digiads.gr" target="_blank" rel="noopener" className="text-[#FFBF00] hover:underline font-bold">
              DIGIADS
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://www.digiads.gr/privacy-policy"
              target="_blank"
              rel="noopener"
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors font-mono"
            >
              Πολιτική Απορρήτου
            </a>
            <Link href="/arthra" className="text-xs text-slate-500 hover:text-slate-300 transition-colors font-mono">
              Οδηγοί
            </Link>
            <a href="https://www.digiads.gr/contact" target="_blank" rel="noopener" className="text-xs text-slate-500 hover:text-slate-300 transition-colors font-mono">
              Επικοινωνία
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
