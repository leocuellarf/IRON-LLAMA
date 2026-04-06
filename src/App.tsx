import { motion } from "motion/react";
import { ShoppingCart, Zap, Shield, Trophy, Menu, X, Instagram, Twitter, Youtube } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-llama-cyan rounded-full flex items-center justify-center">
              <Zap className="text-zinc-950 fill-current" size={24} />
            </div>
            <span className="text-2xl font-black tracking-tighter italic text-white">
              IRON <span className="text-llama-cyan">LLAMA</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Products', 'Science', 'Community', 'About'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-zinc-400 hover:text-llama-cyan transition-colors font-medium uppercase tracking-widest text-sm">
                  {item}
                </a>
              ))}
              <button className="bg-llama-cyan text-zinc-950 px-6 py-2 rounded-none font-bold uppercase tracking-tighter hover:bg-white transition-all transform hover:skew-x-[-10deg]">
                Shop Now
              </button>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-zinc-400">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-zinc-900 border-b border-zinc-800 p-4 space-y-4">
          {['Products', 'Science', 'Community', 'About'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="block text-zinc-400 hover:text-llama-cyan py-2 font-bold uppercase">
              {item}
            </a>
          ))}
          <button className="w-full bg-llama-cyan text-zinc-950 py-3 font-bold uppercase">
            Shop Now
          </button>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-llama-cyan/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-llama-purple/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-llama-cyan animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Next-Gen Performance</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6">
            UNLEASH THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-llama-cyan via-llama-purple to-llama-red">
              IRON LLAMA
            </span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-lg mb-8 leading-relaxed">
            Cybernetic-grade supplements engineered for the elite. No fillers. No excuses. Just raw, armored strength.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-llama-cyan text-zinc-950 px-10 py-4 font-black uppercase tracking-tighter hover:bg-white transition-all transform hover:scale-105 cyber-border">
              Explore Products
            </button>
            <button className="border border-zinc-700 hover:border-llama-cyan px-10 py-4 font-black uppercase tracking-tighter transition-all cyber-border">
              Join The Herd
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 w-full aspect-square max-w-md mx-auto bg-zinc-900/50 rounded-3xl border border-zinc-800 p-8 flex items-center justify-center overflow-hidden group">
             {/* This would be where the logo image goes */}
             <img 
               src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/iron-llama-logo.png" 
               alt="Iron Llama Logo" 
               className="w-full h-full object-contain drop-shadow-[0_0_40px_rgba(188,19,254,0.4)] group-hover:scale-110 transition-transform duration-700"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
          </div>
          {/* Decorative Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-zinc-800 rounded-full opacity-20 animate-[spin_20s_linear_infinite]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-zinc-800 rounded-full opacity-10 animate-[spin_30s_linear_infinite_reverse]" />
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <Zap />, title: "Explosive Energy", desc: "Proprietary neuro-stimulant blends for maximum focus." },
    { icon: <Shield />, title: "Armored Recovery", desc: "Rapid tissue repair with high-bioavailability aminos." },
    { icon: <Trophy />, title: "Elite Purity", desc: "Zero banned substances. Third-party lab tested." }
  ];

  return (
    <section className="py-24 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 bg-zinc-900 border border-zinc-800 hover:border-llama-cyan transition-colors group"
            >
              <div className="w-14 h-14 bg-zinc-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-llama-cyan group-hover:text-zinc-950 transition-colors">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 uppercase tracking-tight">{f.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Products = () => {
  const products = [
    { name: "LLAMA PUMP", type: "Pre-Workout", price: "$49.99", color: "from-llama-cyan to-blue-600", tag: "Best Seller" },
    { name: "IRON WOOL", type: "Whey Isolate", price: "$59.99", color: "from-llama-gold to-orange-600", tag: "New" },
    { name: "CYBER AMINO", type: "BCAA + EAA", price: "$34.99", color: "from-llama-purple to-pink-600", tag: "Essential" }
  ];

  return (
    <section id="products" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">The Arsenal</h2>
            <p className="text-zinc-400 max-w-md">Fuel your transformation with our scientifically engineered performance stacks.</p>
          </div>
          <button className="text-llama-cyan font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
            View All Products <Zap size={16} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <div key={i} className="group relative bg-zinc-900 border border-zinc-800 overflow-hidden cyber-border">
              <div className={`h-64 bg-gradient-to-br ${p.color} opacity-20 group-hover:opacity-40 transition-opacity`} />
              <div className="absolute top-4 right-4 bg-zinc-950 text-llama-cyan text-[10px] font-black uppercase tracking-widest px-2 py-1 border border-llama-cyan">
                {p.tag}
              </div>
              <div className="p-8 relative -mt-32">
                <div className="w-48 h-64 bg-zinc-800 mx-auto mb-6 shadow-2xl transform group-hover:scale-105 transition-transform duration-500" />
                <p className="text-llama-cyan text-xs font-bold uppercase tracking-widest mb-1">{p.type}</p>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">{p.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-white">{p.price}</span>
                  <button className="bg-white text-zinc-950 p-3 rounded-full hover:bg-llama-cyan transition-colors">
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
             <div className="flex items-center gap-2 mb-6">
              <Zap className="text-llama-cyan fill-current" size={24} />
              <span className="text-2xl font-black tracking-tighter italic text-white">
                IRON <span className="text-llama-cyan">LLAMA</span>
              </span>
            </div>
            <p className="text-zinc-400 max-w-sm mb-8">
              The future of fitness is cybernetic. Join the most advanced supplement community on the planet.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center rounded-lg hover:text-llama-cyan transition-colors"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center rounded-lg hover:text-llama-cyan transition-colors"><Twitter size={20} /></a>
              <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center rounded-lg hover:text-llama-cyan transition-colors"><Youtube size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Quick Links</h4>
            <ul className="space-y-4 text-zinc-500 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Shop All</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bundles</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ambassadors</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Newsletter</h4>
            <p className="text-zinc-500 text-sm mb-4">Get early access to drops and training intel.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email Address" className="bg-zinc-900 border border-zinc-800 px-4 py-2 text-sm focus:outline-none focus:border-llama-cyan w-full" />
              <button className="bg-llama-cyan text-zinc-950 px-4 py-2 font-bold uppercase text-xs tracking-tighter">Join</button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 text-[10px] font-bold uppercase tracking-[0.2em]">
          <p>© 2026 IRON LLAMA SUPPLEMENTS. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="selection:bg-llama-cyan selection:text-zinc-950">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Products />
        
        {/* Call to Action Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-llama-cyan opacity-5" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8">Ready to evolve?</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto mb-12 text-lg">
              Don't settle for average. Join the herd of elite athletes who have already upgraded their performance with Iron Llama.
            </p>
            <button className="bg-llama-cyan text-zinc-950 px-12 py-5 font-black uppercase tracking-tighter text-xl hover:bg-white transition-all transform hover:scale-110 cyber-border">
              Start Your Transformation
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
