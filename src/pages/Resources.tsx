import React from "react";
import { motion } from "motion/react";
import { Zap, Heart, ShieldCheck, Users, Globe, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface ResourceCardProps {
  title: string;
  description: string;
  icon: any;
  type: string;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ title, description, icon: Icon, type }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-3xl border border-[#efefef] hover:shadow-xl hover:shadow-black/5 transition-all group"
    >
      <div className="w-14 h-14 bg-green-bg rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-lime transition-colors">
        <Icon className="w-7 h-7 text-green-dark" />
      </div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-green-mid mb-2">{type}</p>
      <h3 className="font-fraunces text-2xl font-bold text-[#0d1a0f] mb-4">{title}</h3>
      <p className="text-sm text-[#666] leading-relaxed mb-6">{description}</p>
      <Link to="/kontak" className="text-green-dark text-sm font-bold no-underline hover:underline flex items-center gap-2">
        Hubungi Tim <ArrowUpRight className="w-4 h-4" />
      </Link>
    </motion.div>
  );
};

const Resources = () => {
  const departments = [
    { type: "Department", title: "Marketing & Branding", description: "Mengembangkan strategi pemasaran dan membangun identitas brand yang kuat di pasar.", icon: Zap },
    { type: "Department", title: "Product Development", description: "Merancang dan mengembangkan konsep produk yang inovatif serta relevan dengan kebutuhan konsumen.", icon: Heart },
    { type: "Department", title: "Operations", description: "Memastikan sistem operasional berjalan dengan efisien dan mendukung keberhasilan mitra usaha.", icon: ShieldCheck },
    { type: "Department", title: "Partnership & Business Development", description: "Membangun dan mengembangkan jaringan kemitraan bisnis yang berkelanjutan.", icon: Users },
    { type: "Department", title: "Customer Experience", description: "Menjaga kualitas layanan dan memastikan kepuasan pelanggan serta mitra.", icon: Globe }
  ];

  const jobs = [
    { title: "Marketing Specialist", type: "Full-time", location: "Jakarta" },
    { title: "Graphic Designer", type: "Full-time", location: "Jakarta" },
    { title: "Partnership Manager", type: "Full-time", location: "Jakarta" },
    { title: "Operations Staff", type: "Full-time", location: "Jakarta" }
  ];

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
            Tim yang <br /> Menggerakkan MNA
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/70 text-lg md:text-xl leading-relaxed"
          >
            Di balik setiap brand dan inovasi yang dikembangkan oleh CV Maha Niaga Artha, terdapat tim yang bekerja dengan dedikasi dan semangat kolaborasi.
          </motion.p>
        </div>
      </div>

      <div className="bg-white rounded-t-[28px] relative z-10">
        <div className="px-6 md:px-15 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
            {departments.map((dept, i) => (
              <ResourceCard 
                key={i} 
                title={dept.title}
                description={dept.description}
                icon={dept.icon}
                type={dept.type}
              />
            ))}
          </div>

          <div className="bg-green-bg rounded-[40px] p-10 md:p-20">
            <h2 className="font-fraunces text-3xl md:text-5xl font-black text-[#0d1a0f] text-center mb-15">Lowongan Terbuka</h2>
            <div className="max-w-4xl mx-auto space-y-4">
              {jobs.map((job, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 10 }}
                  className="bg-white p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm"
                >
                  <div>
                    <h4 className="font-fraunces text-xl font-bold text-[#0d1a0f]">{job.title}</h4>
                    <p className="text-sm text-[#666]">{job.type} · {job.location}</p>
                  </div>
                  <Link to="/kontak" className="px-6 py-2.5 bg-green-dark text-white rounded-full text-sm font-semibold hover:bg-green-mid transition-colors no-underline">
                    Lamar Sekarang
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Resources;
