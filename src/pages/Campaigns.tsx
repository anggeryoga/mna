import React from "react";
import { motion } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface CampaignCardProps {
  category: string;
  title: string;
  raised: string;
  goalPercent: number;
  image: string;
}

const CampaignCard: React.FC<CampaignCardProps> = ({ category, title, raised, goalPercent, image }) => {
  return (
    <motion.div 
      whileHover={{ y: -6 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-black/10 transition-all duration-300"
    >
      <div className="h-[240px] overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-green-mid mb-2">{category}</p>
        <h3 className="font-fraunces text-xl font-bold text-[#0d1a0f] mb-4 leading-tight">{title}</h3>
        <div className="h-1.5 bg-[#eee] rounded-full mb-3 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-green-mid to-green-lime rounded-full" style={{ width: `${goalPercent}%` }} />
        </div>
        <div className="flex justify-between text-sm text-[#888]">
          <span>Potensi Pasar: <strong className="text-[#0d1a0f]">Tinggi</strong></span>
          <span>{goalPercent}% Popularitas</span>
        </div>
        <button className="w-full mt-6 py-3 bg-green-dark text-white rounded-full text-sm font-semibold hover:bg-green-mid transition-colors">
          Menjadi Mitra
        </button>
      </div>
    </motion.div>
  );
};

const Campaigns = () => {
  const brands = [
    { category: "Beverage", title: "Mybestea", raised: "Tinggi", goalPercent: 95, image: "https://images.unsplash.com/photo-1544787210-228394c3d3e2?w=600&q=80" },
    { category: "Food", title: "You Need Mie", raised: "Tinggi", goalPercent: 88, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80" },
    { category: "Food", title: "Mentoast", raised: "Tinggi", goalPercent: 82, image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80" },
    { category: "Beverage", title: "Kopi Ibukota", raised: "Tinggi", goalPercent: 91, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80" },
    { category: "Beverage", title: "Esteh Ibukota", raised: "Tinggi", goalPercent: 85, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80" },
    { category: "Snack", title: "Kentang Gantenk", raised: "Tinggi", goalPercent: 78, image: "https://images.unsplash.com/photo-1518013046770-416131f3f110?w=600&q=80" },
    { category: "Food", title: "Raja Steak", raised: "Tinggi", goalPercent: 80, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80" },
    { category: "Beverage", title: "Nice Coffee", raised: "Tinggi", goalPercent: 75, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80" },
    { category: "Food", title: "Seblak Express", raised: "Tinggi", goalPercent: 84, image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&q=80" },
    { category: "Food", title: "Chick Ichick", raised: "Tinggi", goalPercent: 86, image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600&q=80" },
    { category: "Dessert", title: "Merlumer", raised: "Tinggi", goalPercent: 79, image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80" },
    { category: "Food", title: "Chickuruyuk", raised: "Tinggi", goalPercent: 81, image: "https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?w=600&q=80" },
    { category: "Snack", title: "Tahu Nyonyor", raised: "Tinggi", goalPercent: 77, image: "https://images.unsplash.com/photo-1541529086526-db283c563270?w=600&q=80" }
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
            Brand Produk Kami
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/70 text-lg md:text-xl leading-relaxed"
          >
            Brand yang dikembangkan oleh CV Maha Niaga Artha dirancang untuk memberikan peluang usaha yang praktis, menarik, dan memiliki potensi pasar yang luas.
          </motion.p>
        </div>
      </div>

      <div className="bg-white rounded-t-[28px] relative z-10">
        <div className="px-6 md:px-15 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {brands.map((brand, index) => (
              <CampaignCard 
                key={index} 
                category={brand.category}
                title={brand.title}
                raised={brand.raised}
                goalPercent={brand.goalPercent}
                image={brand.image}
              />
            ))}
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Campaigns;
