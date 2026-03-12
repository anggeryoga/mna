import { motion } from "motion/react";
import { CheckCircle2, Heart, ShieldCheck, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Step = ({ number, title, description, icon: Icon }: { number: string, title: string, description: string, icon: any }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white p-8 rounded-3xl border border-[#efefef] hover:shadow-xl hover:shadow-black/5 transition-all"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="w-12 h-12 bg-green-lime rounded-2xl flex items-center justify-center">
          <Icon className="w-6 h-6 text-green-dark" />
        </div>
        <span className="font-fraunces text-4xl font-black text-[#eee]">{number}</span>
      </div>
      <h3 className="font-fraunces text-2xl font-bold text-[#0d1a0f] mb-4">{title}</h3>
      <p className="text-sm text-[#666] leading-relaxed">{description}</p>
    </motion.div>
  );
};

const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-green-bg p-6 pb-0">
      <div className="bg-green-dark rounded-[28px] overflow-hidden relative mb-[-28px]">
        <Navbar />
        <div className="px-9 py-20 md:py-32 text-center max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-fraunces text-5xl md:text-7xl font-black text-white leading-tight mb-8"
          >
            Kehidupan di MNA
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/70 text-lg md:text-xl leading-relaxed"
          >
            Di CV Maha Niaga Artha, kami percaya bahwa lingkungan kerja yang kolaboratif dan suportif adalah fondasi bagi lahirnya inovasi. Kami membangun budaya kerja yang terbuka, dinamis, dan mendorong setiap individu untuk berkembang bersama perusahaan.
          </motion.p>
        </div>
      </div>

      <div className="bg-white rounded-t-[28px] relative z-10">
        <div className="px-6 md:px-15 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Step 
              number="01"
              title="Budaya Kerja"
              description="Kami membangun lingkungan kerja yang menghargai kolaborasi, kreativitas, dan tanggung jawab bersama."
              icon={Heart}
            />
            <Step 
              number="02"
              title="Aktivitas Tim"
              description="Berbagai aktivitas tim dilakukan untuk memperkuat komunikasi, kerja sama, serta semangat kebersamaan."
              icon={Zap}
            />
            <Step 
              number="03"
              title="Pengembangan Karir"
              description="Kami memberikan kesempatan bagi setiap anggota tim untuk berkembang melalui pengalaman, pembelajaran, dan tantangan baru."
              icon={ShieldCheck}
            />
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="px-6 md:px-15 pb-20"
        >
          <div className="bg-green-dark rounded-[40px] p-10 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 100 C 20 0 50 0 100 100" stroke="white" fill="transparent" />
              </svg>
            </div>
            <h2 className="font-fraunces text-3xl md:text-5xl font-black text-white mb-8 relative z-10">Bangun Karirmu Bersama MNA</h2>
            <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto relative z-10">
              CV Maha Niaga Artha selalu terbuka bagi individu berbakat yang ingin berkembang dan berkontribusi dalam membangun ekosistem bisnis kuliner.
            </p>
            <Link to="/kontak" className="bg-green-lime text-green-dark px-10 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform relative z-10 cursor-pointer no-underline inline-block">
              Lihat Lowongan
            </Link>
          </div>
        </motion.div>

        <Footer />
      </div>
    </div>
  );
};

export default HowItWorks;
