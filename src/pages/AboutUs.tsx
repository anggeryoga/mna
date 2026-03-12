import { motion } from "motion/react";
import { Heart, Users, Globe, ShieldCheck } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AboutUs = () => {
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
            Tentang <br /> CV Maha Niaga Artha
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/70 text-lg md:text-xl leading-relaxed"
          >
            Perusahaan yang bergerak di bidang pengembangan brand usaha makanan dan minuman melalui sistem kemitraan yang inovatif dan terpercaya.
          </motion.p>
        </div>
      </div>

      <div className="bg-white rounded-t-[28px] relative z-10">
        <div className="px-6 md:px-15 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h2 className="font-fraunces text-4xl md:text-5xl font-black text-[#0d1a0f] leading-tight mb-8">Visi Kami</h2>
              <p className="text-lg text-[#666] leading-relaxed mb-6">
                Menjadi perusahaan pengembang brand kuliner yang inovatif dan terpercaya dalam menciptakan peluang bisnis yang berkelanjutan.
              </p>
              <h2 className="font-fraunces text-4xl md:text-5xl font-black text-[#0d1a0f] leading-tight mb-8">Misi Kami</h2>
              <ul className="space-y-4 list-none p-0">
                {[
                  "Mengembangkan brand makanan dan minuman yang relevan dengan kebutuhan pasar.",
                  "Menyediakan sistem kemitraan yang terstruktur dan mudah dijalankan.",
                  "Mendukung pertumbuhan mitra usaha melalui inovasi dan pengembangan produk."
                ].map((misi, i) => (
                  <li key={i} className="flex items-start gap-3 text-lg text-[#666]">
                    <span className="w-6 h-6 bg-green-lime rounded-full flex items-center justify-center shrink-0 mt-1">
                      <ShieldCheck className="w-4 h-4 text-green-dark" />
                    </span>
                    {misi}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="rounded-[40px] overflow-hidden h-[500px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&q=80" 
                alt="MNA Mission" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          <div className="mb-32">
            <h2 className="font-fraunces text-4xl md:text-5xl font-black text-[#0d1a0f] text-center mb-15">Nilai-Nilai MNA</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {[
                { icon: Heart, title: "Inovatif", desc: "Terus menghadirkan konsep usaha yang menarik dan relevan." },
                { icon: ShieldCheck, title: "Terpercaya", desc: "Membangun kepercayaan melalui sistem yang terstruktur." },
                { icon: Users, title: "Kolaboratif", desc: "Mendukung pertumbuhan bersama para mitra usaha." },
                { icon: Globe, title: "Berkelanjutan", desc: "Fokus pada peluang pertumbuhan bisnis jangka panjang." }
              ].map((value, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 bg-green-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-green-dark" />
                  </div>
                  <h3 className="font-fraunces text-2xl font-bold text-[#0d1a0f] mb-4">{value.title}</h3>
                  <p className="text-[#666] leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-green-bg rounded-[40px] p-10 md:p-20">
            <h2 className="font-fraunces text-3xl md:text-5xl font-black text-[#0d1a0f] text-center mb-15">Tentang Kami</h2>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-lg text-[#666] leading-relaxed mb-8">
                CV Maha Niaga Artha (MNA) adalah perusahaan yang bergerak di bidang pengembangan brand usaha makanan dan minuman melalui sistem kemitraan. Dengan pengalaman dalam membangun berbagai brand kuliner, perusahaan ini terus berinovasi untuk menghadirkan konsep usaha yang menarik, mudah dijalankan, dan memiliki potensi pasar yang luas.
              </p>
              <p className="text-lg text-[#666] leading-relaxed">
                MNA berkomitmen untuk membantu para mitra membangun bisnis yang berkelanjutan melalui sistem yang terstruktur, dukungan operasional, serta pengembangan produk yang terus dilakukan secara berkelanjutan.
              </p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default AboutUs;
