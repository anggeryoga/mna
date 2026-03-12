import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Hero = () => {
  return (
    <div className="px-9 pt-8 grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-6 items-start">
      <h1 className="font-fraunces text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.0] tracking-tight">
        Membangun<br />Peluang Bisnis<br />Kuliner
      </h1>
      <div className="pt-2">
        <p className="text-white/80 text-sm leading-relaxed mb-5">
          CV Maha Niaga Artha (MNA) menghadirkan peluang usaha yang dirancang untuk membantu para mitra membangun bisnis kuliner yang berkembang dan berkelanjutan.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/produk" className="bg-green-lime text-green-dark px-6 py-3.5 rounded-full text-[15px] font-semibold flex items-center justify-center gap-2.5 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-lime/35 transition-all cursor-pointer no-underline">
            Lihat Produk
            <span className="w-7 h-7 bg-green-dark rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-green-lime" />
            </span>
          </Link>
          <Link to="/kontak" className="border-1.5 border-white/30 text-white px-6 py-3.5 rounded-full text-[15px] font-semibold flex items-center justify-center gap-2.5 hover:bg-white/10 transition-all cursor-pointer no-underline">
            Menjadi Mitra
          </Link>
        </div>
      </div>
    </div>
  );
};

const StatsCard = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      viewport={{ once: true }}
      className="absolute bottom-6 left-6 bg-white/12 backdrop-blur-md border border-white/15 rounded-2xl p-4.5 md:p-6 min-w-[230px] z-20"
    >
      <p className="text-white/70 text-xs mb-1">Total Mitra Bergabung</p>
      <p className="font-fraunces text-3xl font-bold text-white mb-2.5">1,250+</p>
      <div className="h-1 bg-white/20 rounded-full mb-2 relative overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "92%" }}
          transition={{ delay: 1, duration: 1.5 }}
          viewport={{ once: true }}
          className="h-full bg-gradient-to-r from-[#f5a623] to-green-lime rounded-full"
        />
      </div>
      <div className="flex justify-between text-white/65 text-[11px] mb-2">
        <span>Target 2026: 2,000</span>
        <span>92%</span>
      </div>
      <p className="text-white/55 text-[11px]">Ekosistem Bisnis Kuliner Terpercaya</p>
    </motion.div>
  );
};

const CampaignCard = ({ category, title, raised, goalPercent, image }: { category: string, title: string, raised: string, goalPercent: number, image: string }) => {
  return (
    <motion.div 
      whileHover={{ y: -6 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-black/10 transition-all duration-300"
    >
      <div className="h-[200px] overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-green-mid mb-2">{category}</p>
        <h3 className="font-fraunces text-lg font-bold text-[#0d1a0f] mb-3 leading-tight">{title}</h3>
        <div className="h-1 bg-[#eee] rounded-full mb-2 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-green-mid to-green-lime rounded-full" style={{ width: `${goalPercent}%` }} />
        </div>
        <div className="flex justify-between text-xs text-[#888]">
          <span>Potensi Pasar: <strong className="text-[#0d1a0f]">Tinggi</strong></span>
          <span>{goalPercent}% Popularitas</span>
        </div>
      </div>
    </motion.div>
  );
};

const Home = () => {
  return (
    <div className="min-h-screen bg-green-bg p-6 pb-0">
      <div className="bg-green-dark rounded-[28px] overflow-hidden relative">
        <Navbar />
        <Hero />
        <div className="px-9 pt-4 pb-0 relative">
          <div className="relative h-[380px] rounded-3xl overflow-hidden mb-[-2px]">
            <img 
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80" 
              alt="Culinary business" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1e0f]/60 to-transparent" />
            <StatsCard />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-t-[28px] mt-0">
        <div className="py-7 overflow-hidden border-b border-[#efefef] relative">
          <div className="flex gap-14 items-center animate-marquee whitespace-nowrap w-max">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex gap-14 items-center">
                <span className="font-bold text-[15px] text-[#aaa] flex items-center gap-1.5 tracking-tight">Mybestea</span>
                <span className="font-bold text-[15px] text-[#aaa] flex items-center gap-1.5 tracking-tight">You Need Mie</span>
                <span className="font-bold text-[15px] text-[#aaa] flex items-center gap-1.5 tracking-tight">Mentoast</span>
                <span className="font-bold text-[15px] text-[#aaa] flex items-center gap-1.5 tracking-tight">Kopi Ibukota</span>
                <span className="font-bold text-[15px] text-[#aaa] flex items-center gap-1.5 tracking-tight">Esteh Ibukota</span>
                <span className="font-bold text-[15px] text-[#aaa] flex items-center gap-1.5 tracking-tight">Kentang Gantenk</span>
              </div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="px-6 md:px-15 py-20 grid grid-cols-1 lg:grid-cols-2 gap-15 items-start"
        >
          <div>
            <span className="inline-block border-1.5 border-[#ccc] rounded-full px-4 py-1.5 text-[13px] text-[#555] mb-5">Tentang Singkat Perusahaan</span>
            <h2 className="font-fraunces text-3xl md:text-4xl lg:text-5xl font-black text-[#0d1a0f] leading-tight mb-7">
              Mengembangkan Ekosistem<br />Bisnis Kuliner
            </h2>
            <div className="rounded-3xl overflow-hidden h-60 relative">
              <img 
                src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80" 
                alt="Culinary ecosystem" 
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
                <span className="px-3.5 py-1.5 bg-green-lime text-green-dark rounded-full text-xs font-medium">Terstruktur</span>
                <span className="px-3.5 py-1.5 bg-black/55 text-white backdrop-blur-md rounded-full text-xs font-medium">Inovatif</span>
                <span className="px-3.5 py-1.5 bg-white/85 text-[#333] backdrop-blur-md rounded-full text-xs font-medium">Mudah Dijalankan</span>
              </div>
            </div>
          </div>
          <div className="lg:pt-12">
            <h3 className="font-fraunces text-2xl md:text-3xl font-bold text-[#0d1a0f] leading-snug mb-5">
              MNA berfokus pada pengembangan brand makanan dan minuman yang dirancang untuk memberikan peluang bisnis yang mudah dijalankan.
            </h3>
            <p className="text-sm text-[#666] leading-relaxed mb-8">
              Melalui sistem kemitraan yang terstruktur, dukungan operasional, serta inovasi produk yang terus berkembang, MNA membantu para mitra untuk memulai dan mengembangkan usaha kuliner dengan lebih percaya diri. Kami percaya bahwa bisnis yang baik bukan hanya tentang produk, tetapi juga tentang sistem, dukungan, dan peluang pertumbuhan jangka panjang.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/tentang-kami" className="bg-black text-white px-6 py-3.5 rounded-full text-sm font-semibold flex items-center gap-2.5 hover:opacity-80 transition-opacity cursor-pointer no-underline">
                Selengkapnya
                <span className="w-6.5 h-6.5 bg-green-lime rounded-full flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5 text-green-dark" />
                </span>
              </Link>
              <Link to="/kontak" className="text-[#444] text-sm no-underline hover:text-green-dark transition-colors">Hubungi Kami →</Link>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-[#f5f5f0] px-6 md:px-15 py-20"
        >
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="font-fraunces text-3xl md:text-4xl font-black text-[#0d1a0f] leading-tight">Ekosistem Brand MNA</h2>
              <p className="text-[#666] text-sm mt-2 max-w-xl">Konsep menarik, sistem operasional jelas, serta peluang pasar yang luas.</p>
            </div>
            <Link to="/produk" className="text-[#666] text-sm no-underline hover:text-green-dark transition-colors">Lihat semua brand →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <CampaignCard 
              category="Beverage"
              title="Mybestea"
              raised="Tinggi"
              goalPercent={95}
              image="https://images.unsplash.com/photo-1544787210-228394c3d3e2?w=600&q=80"
            />
            <CampaignCard 
              category="Food"
              title="You Need Mie"
              raised="Tinggi"
              goalPercent={88}
              image="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80"
            />
            <CampaignCard 
              category="Food"
              title="Mentoast"
              raised="Tinggi"
              goalPercent={82}
              image="https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80"
            />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-green-dark px-6 md:px-15 py-20 grid grid-cols-1 lg:grid-cols-2 gap-15 items-center"
        >
          <div>
            <h2 className="font-fraunces text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-5">
              Liputan Media
            </h2>
            <p className="text-white/65 text-sm leading-relaxed mb-7">
              Perjalanan CV Maha Niaga Artha dalam mengembangkan berbagai brand kuliner telah mendapatkan perhatian dari berbagai media yang meliput perkembangan bisnis kemitraan di Indonesia.
            </p>
            <Link to="/kontak" className="bg-green-lime text-green-dark px-7 py-3.5 rounded-full text-sm font-semibold hover:-translate-y-0.5 transition-transform cursor-pointer no-underline inline-block">
              Menjadi Bagian MNA
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {[
              { num: "50+", desc: "Media Nasional meliput perjalanan MNA" },
              { num: "13", desc: "Brand kuliner dalam ekosistem MNA" },
              { num: "100%", desc: "Komitmen dalam inovasi produk" },
              { num: "24/7", desc: "Dukungan operasional bagi mitra" }
            ].map((stat, i) => (
              <div key={i} className="bg-white/7 border border-white/10 rounded-2xl p-7">
                <p className="font-fraunces text-4xl font-black text-green-lime mb-1.5 leading-none">{stat.num}</p>
                <p className="text-white/60 text-[13px] leading-snug">{stat.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <Footer />
      </div>
    </div>
  );
};

export default Home;
