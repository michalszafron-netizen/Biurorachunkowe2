/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Facebook, 
  Linkedin, 
  Mail, 
  Phone, 
  CheckCircle2, 
  Calculator as CalcIcon, 
  ArrowRight,
  Menu,
  X,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O firmie', href: '#o-firmie' },
    { name: 'Misja', href: '#misja' },
    { name: 'Usługi', href: '#uslugi' },
    { name: 'Kontakt', href: '#kontakt' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-mint rounded-lg flex items-center justify-center text-white font-bold">C</div>
          <span className="text-xl font-semibold tracking-tight">Czyste<span className="text-mint">Konto</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium hover:text-mint transition-colors">
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-4 ml-4 border-l pl-4 border-slate-200">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-mint transition-colors">
              <Facebook size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-mint transition-colors">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-800" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden py-6 px-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium border-b border-slate-100 pb-2"
              >
                {link.name}
              </a>
            ))}
            <div className="flex gap-6 pt-2">
              <a href="#" className="text-mint flex items-center gap-2"><Facebook size={20} /> Facebook</a>
              <a href="#" className="text-mint flex items-center gap-2"><Linkedin size={20} /> LinkedIn</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-scandi-gray">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-3 py-1 bg-mint/10 text-mint text-xs font-bold uppercase tracking-wider rounded-full mb-6">
            Nowoczesna Księgowość
          </span>
          <h1 className="text-5xl md:text-7xl font-light leading-tight mb-6">
            Twoja księgowość online. <br />
            <span className="font-semibold text-mint">Prosto i bez stresu.</span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
            Skup się na rozwoju swojego biznesu, a my zajmiemy się resztą. Profesjonalne wsparcie księgowe w zasięgu Twojej ręki.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#kontakt" className="px-8 py-4 bg-mint text-white rounded-xl font-medium hover:bg-mint/90 transition-all shadow-lg shadow-mint/20 flex items-center gap-2">
              Darmowa konsultacja <ArrowRight size={18} />
            </a>
            <a href="#uslugi" className="px-8 py-4 bg-white text-slate-800 border border-slate-200 rounded-xl font-medium hover:bg-slate-50 transition-all">
              Poznaj ofertę
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
              alt="Uśmiechnięta księgowa" 
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-mint/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-mint/5 rounded-full blur-3xl"></div>
        </motion.div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  const logos = [
    { name: 'SaldeoSmart', url: 'https://www.saldeosmart.pl/wp-content/uploads/2021/04/logo-saldeosmart.png' },
    { name: 'Comarch ERP', url: 'https://www.comarch.pl/files-pl/file_45/comarch_erp_optima_logo.png' },
    { name: 'wFirma', url: 'https://wfirma.pl/img/logo-wfirma.png' },
  ];

  return (
    <div className="bg-white border-y border-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {/* Using text placeholders for logos to ensure they load/look clean if URLs fail */}
          <span className="text-xl font-bold tracking-tighter text-slate-400">Saldeo<span className="text-slate-600">Smart</span></span>
          <span className="text-xl font-bold tracking-tighter text-slate-400">Comarch <span className="text-slate-600">ERP</span></span>
          <span className="text-xl font-bold tracking-tighter text-slate-400">w<span className="text-slate-600">Firma</span></span>
        </div>
        
        <div className="flex items-center gap-4 bg-scandi-gray px-6 py-4 rounded-2xl border border-slate-200">
          <ShieldCheck className="text-mint" size={32} />
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Gwarancja jakości</p>
            <p className="text-sm font-semibold text-slate-800">Certyfikat Ministerstwa Finansów</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Księgowość Pełna',
      desc: 'Kompleksowe prowadzenie ksiąg rachunkowych dla spółek z o.o. i innych podmiotów.',
      icon: <CheckCircle2 className="text-mint" />
    },
    {
      title: 'Księgowość Uproszczona',
      desc: 'Prowadzenie KPiR oraz ryczałtu dla jednoosobowych działalności gospodarczych.',
      icon: <CheckCircle2 className="text-mint" />
    },
    {
      title: 'Kadry i Płace',
      desc: 'Pełna obsługa kadrowo-płacowa, rozliczenia ZUS oraz umowy cywilnoprawne.',
      icon: <CheckCircle2 className="text-mint" />
    },
    {
      title: 'Doradztwo Podatkowe',
      desc: 'Optymalizacja podatkowa i wsparcie w bieżących sprawach urzędowych.',
      icon: <CheckCircle2 className="text-mint" />
    }
  ];

  return (
    <section id="uslugi" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light mb-4">Nasze <span className="font-semibold">Usługi</span></h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Dostosowujemy się do potrzeb Twojej firmy, oferując elastyczne rozwiązania księgowe.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-scandi-gray hover:bg-mint-light transition-colors group"
            >
              <div className="mb-6">{s.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Calculator = () => {
  const [docs, setDocs] = useState(10);
  const [employees, setEmployees] = useState(0);

  const calculatePrice = () => {
    const base = 200;
    const docPrice = docs * 5;
    const empPrice = employees * 40;
    return base + docPrice + empPrice;
  };

  return (
    <section className="py-24 bg-scandi-gray">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-light mb-6">Przejrzysty <span className="font-semibold">Cennik</span></h2>
          <p className="text-slate-600 mb-8">
            U nas nie ma ukrytych kosztów. Skorzystaj z kalkulatora, aby poznać szacunkowy koszt obsługi Twojej firmy.
          </p>
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-medium">Liczba dokumentów w miesiącu</label>
                <span className="text-mint font-bold text-xl">{docs}</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="200" 
                value={docs} 
                onChange={(e) => setDocs(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-mint"
              />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-medium">Liczba pracowników</label>
                <span className="text-mint font-bold text-xl">{employees}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="50" 
                value={employees} 
                onChange={(e) => setEmployees(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-mint"
              />
            </div>
          </div>
        </div>

        <motion.div 
          layout
          className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 text-center"
        >
          <div className="w-16 h-16 bg-mint/10 rounded-2xl flex items-center justify-center text-mint mx-auto mb-6">
            <CalcIcon size={32} />
          </div>
          <p className="text-slate-500 uppercase tracking-widest text-xs font-bold mb-2">Szacunkowy koszt netto</p>
          <div className="text-6xl font-bold text-slate-900 mb-2">
            {calculatePrice()} <span className="text-2xl font-normal text-slate-400">PLN</span>
          </div>
          <p className="text-sm text-slate-400 mb-8">Cena ostateczna zależy od specyfiki działalności.</p>
          <a href="#kontakt" className="block w-full py-4 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-all">
            Zapytaj o ofertę
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="kontakt" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-light mb-8">Bądźmy w <span className="font-semibold">Kontakcie</span></h2>
          <p className="text-slate-600 mb-12 max-w-md">
            Masz pytania? Chcesz przenieść księgowość do nas? Napisz lub zadzwoń – odpowiemy w ciągu 24h.
          </p>
          
          <div className="space-y-8">
            <a href="tel:+48123456789" className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-scandi-gray rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-mint group-hover:text-white transition-all">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Zadzwoń</p>
                <p className="text-xl font-medium">+48 123 456 789</p>
              </div>
            </a>
            <a href="mailto:biuro@czystekonto.pl" className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-scandi-gray rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-mint group-hover:text-white transition-all">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Napisz e-mail</p>
                <p className="text-xl font-medium">biuro@czystekonto.pl</p>
              </div>
            </a>
          </div>
        </div>

        <form className="bg-scandi-gray p-10 rounded-[2.5rem] space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">Imię i nazwisko</label>
              <input type="text" className="w-full px-5 py-4 bg-white rounded-xl border-none focus:ring-2 focus:ring-mint outline-none transition-all" placeholder="Jan Kowalski" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600">E-mail</label>
              <input type="email" className="w-full px-5 py-4 bg-white rounded-xl border-none focus:ring-2 focus:ring-mint outline-none transition-all" placeholder="jan@firma.pl" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-600">Wiadomość</label>
            <textarea rows={4} className="w-full px-5 py-4 bg-white rounded-xl border-none focus:ring-2 focus:ring-mint outline-none transition-all resize-none" placeholder="W czym możemy pomóc?"></textarea>
          </div>
          <button type="submit" className="w-full py-4 bg-mint text-white rounded-xl font-semibold hover:bg-mint/90 transition-all shadow-lg shadow-mint/20">
            Wyślij wiadomość
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-mint rounded-lg flex items-center justify-center text-white font-bold text-xl">C</div>
            <span className="text-2xl font-semibold tracking-tight">Czyste<span className="text-mint">Konto</span></span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-mint transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-mint transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© 2026 CzysteKonto Biuro Rachunkowe. Wszelkie prawa zastrzeżone.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Polityka prywatności</a>
            <a href="#" className="hover:text-white transition-colors">Regulamin</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Section = ({ id, title, subtitle, children, gray = false }: { id: string, title: string, subtitle: string, children: React.ReactNode, gray?: boolean }) => (
  <section id={id} className={`py-24 ${gray ? 'bg-scandi-gray' : 'bg-white'}`}>
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-16">
        <h2 className="text-4xl font-light mb-4">{title.split(' ')[0]} <span className="font-semibold">{title.split(' ').slice(1).join(' ')}</span></h2>
        <p className="text-slate-500 max-w-2xl">{subtitle}</p>
      </div>
      {children}
    </div>
  </section>
);

// --- Main App ---

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <Hero />
      <TrustBar />
      
      <Section 
        id="o-firmie" 
        title="O firmie" 
        subtitle="Jesteśmy zespołem pasjonatów finansów, którzy wierzą, że księgowość może być prosta i przejrzysta."
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-slate-600 leading-relaxed">
            <p>
              Biuro Rachunkowe CzysteKonto powstało z myślą o przedsiębiorcach, którzy cenią swój czas i spokój. Wykorzystujemy najnowocześniejsze technologie, aby proces obiegu dokumentów był jak najmniej angażujący dla klienta.
            </p>
            <p>
              Nasz zespół to wykwalifikowani specjaliści z wieloletnim doświadczeniem, stale podnoszący swoje kompetencje w dynamicznie zmieniającym się otoczeniu prawnym.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div>
                <p className="text-3xl font-bold text-mint">10+</p>
                <p className="text-sm font-medium">Lat doświadczenia</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-mint">500+</p>
                <p className="text-sm font-medium">Zadowolonych klientów</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
              alt="Biuro" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </Section>

      <Section 
        id="misja" 
        title="Nasza Misja" 
        subtitle="Wierzymy, że sukces naszych klientów jest naszym sukcesem."
        gray
      >
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Transparentność', desc: 'Jasne zasady współpracy i brak ukrytych kosztów.' },
            { title: 'Nowoczesność', desc: 'Wykorzystanie narzędzi online dla Twojej wygody.' },
            { title: 'Bezpieczeństwo', desc: 'Pełna odpowiedzialność i ubezpieczenie OC biura.' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-semibold mb-4 text-mint">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Services />
      <Calculator />
      <Contact />
      <Footer />
    </div>
  );
}
