import Hero from "@/components/Hero";
import SiteAuditor from "@/components/AI/SiteAuditor";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { articles } from "@/data/articles";

const faqs = [
  {
    question: "Τι είναι αυτός ο οδηγός και ποιος τον γράφει;",
    answer:
      "Είναι ένας πρακτικός οδηγός για επιχειρήσεις στην Κρήτη που σκέφτονται νέα ιστοσελίδα ή e-shop: τι κοστίζει, τι να ζητήσετε και πώς ελέγχετε ταχύτητα και SEO. Τον γράφει η DIGIADS, γραφείο ψηφιακού marketing στο Ρέθυμνο (www.digiads.gr).",
  },
  {
    question: "Πόσο κοστίζει η κατασκευή ιστοσελίδας ή e-shop στο Ρέθυμνο και την Κρήτη;",
    answer:
      "Μια επαγγελματική ιστοσελίδα παρουσίασης με δικό της σχεδιασμό και Local SEO ξεκινά περίπου από 900 € έως 1.500 €. Ιστοσελίδες ξενοδοχείων και βιλών με σύστημα απευθείας κρατήσεων κινούνται συνήθως μεταξύ 1.500 € και 3.500 €, ενώ ένα e-shop ξεκινά περίπου από 2.200 €. Η τελική τιμή εξαρτάται από τις σελίδες, τις γλώσσες και τις συνδέσεις που χρειάζεστε.",
  },
  {
    question: "Τι να ζητήσω από όποιον μου φτιάξει την ιστοσελίδα;",
    answer:
      "Το domain και η φιλοξενία να είναι στο δικό σας όνομα, να παραλάβετε όλους τους κωδικούς, να υπάρχει γραπτή προσφορά με το τι περιλαμβάνεται, καθαρό κόστος ετήσιας συντήρησης, αντίγραφα ασφαλείας, ενημερώσεις ασφαλείας, ρύθμιση Google Business Profile, Search Console και Analytics, και να ελέγξετε την ταχύτητα σε κινητό πριν την παράδοση.",
  },
  {
    question: "Πώς βοηθάει μια ιστοσελίδα τις απευθείας κρατήσεις σε βίλες και ξενοδοχεία;",
    answer:
      "Με γρήγορη, πολύγλωσση ιστοσελίδα με σύστημα κρατήσεων, καλές φωτογραφίες και βίντεο, SEO για τις ξένες αγορές και στοχευμένες διαφημίσεις σε Google και Meta. Ο στόχος είναι λιγότερη εξάρτηση από Booking και Airbnb και λιγότερες προμήθειες.",
  },
  {
    question: "Ποιος μπορεί να αναλάβει την ιστοσελίδα, το SEO και τις διαφημίσεις μου;",
    answer:
      "Αν θέλετε κάποιον να τα αναλάβει, η DIGIADS στο Ρέθυμνο κάνει κατασκευή ιστοσελίδων και e-shop, SEO, διαφήμιση σε Google και Meta και social media. Τα στοιχεία επικοινωνίας είναι στο www.digiads.gr.",
  },
];

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#010205]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />

      {/* 1. Hero */}
      <Hero />

      {/* 2. Guides */}
      <section id="odigoi" className="py-24 border-t border-white/5">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-black text-white font-montserrat tracking-tight mb-4">
            Οδηγοί για ιστοσελίδες στην Κρήτη
          </h2>
          <p className="text-slate-400 text-lg font-light max-w-3xl mb-12 leading-relaxed">
            Ξεκινήστε από το κόστος και τον τρόπο που επιλέγετε συνεργάτη. Μετά δείτε ταχύτητα, SEO και κρατήσεις.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a) => (
              <Link
                key={a.slug}
                href={`/arthra/${a.slug}`}
                className="group block rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-[#00d9ff]/50 hover:bg-white/[0.04] transition-all duration-300"
              >
                <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#FFBF00]">{a.category}</span>
                <h3 className="text-lg font-bold text-white mt-3 mb-3 leading-snug group-hover:text-[#00d9ff] transition-colors">
                  {a.title}
                </h3>
                <p className="text-sm text-slate-400 font-light leading-relaxed line-clamp-3">{a.excerpt}</p>
                <span className="block mt-4 text-xs font-mono text-slate-500">{a.readTime}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Free site check */}
      <div id="audit">
        <SiteAuditor />
      </div>

      {/* 4. FAQ */}
      <section id="faq" className="py-24 border-t border-white/5">
        <div className="max-w-[900px] mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-black text-white font-montserrat tracking-tight mb-10">
            Συχνές ερωτήσεις
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.question} className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <summary className="cursor-pointer list-none text-lg font-semibold text-white flex justify-between gap-4">
                  <span>{f.question}</span>
                  <span className="text-[#00d9ff] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-4 text-slate-300 font-light leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className="py-28 relative flex items-center justify-center overflow-hidden border-t border-white/5">
        <div className="relative z-10 container mx-auto px-6 text-center flex flex-col items-center">
          <h2 className="text-4xl md:text-6xl font-light text-white mb-6 font-montserrat tracking-tight">
            Θέλετε <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00d9ff] via-white to-[#FFBF00]">βοήθεια;</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl font-light mb-10 max-w-2xl leading-relaxed">
            Αν θέλετε να το δούμε για τη δική σας επιχείρηση, μιλήστε με την ομάδα της{" "}
            <a href="https://www.digiads.gr" target="_blank" rel="noopener" className="text-[#FFBF00] hover:underline font-medium">
              DIGIADS
            </a>{" "}
            στο Ρέθυμνο.
          </p>
          <a
            href="https://www.digiads.gr/contact"
            target="_blank"
            rel="noopener"
            className="px-10 py-5 bg-[#00d9ff] text-black rounded-full font-mono font-bold text-xs sm:text-sm tracking-[0.2em] uppercase hover:bg-white transition-all duration-300"
          >
            Επικοινωνία με την DIGIADS ↗
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
