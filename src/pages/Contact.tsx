import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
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
            Hubungi Kami
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/70 text-lg md:text-xl leading-relaxed"
          >
            Punya pertanyaan tentang kemitraan atau ingin bergabung dengan tim kami? Kami siap membantu Anda membangun bisnis kuliner yang sukses.
          </motion.p>
        </div>
      </div>

      <div className="bg-white rounded-t-[28px] relative z-10">
        <div className="px-6 md:px-15 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h2 className="font-fraunces text-4xl font-black text-[#0d1a0f] mb-10">Informasi Kontak</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-green-bg rounded-2xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-green-dark" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-[#0d1a0f] mb-1">Email</h4>
                    <p className="text-[#666]">info@mahaniagaartha.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-green-bg rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-green-dark" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-[#0d1a0f] mb-1">Telepon</h4>
                    <p className="text-[#666]">+62 xxx xxx xxx</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-green-bg rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-green-dark" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-[#0d1a0f] mb-1">Kantor Pusat</h4>
                    <p className="text-[#666]">CV Maha Niaga Artha</p>
                    <p className="text-[#666]">Jakarta, Indonesia</p>
                  </div>
                </div>
              </div>

              <div className="mt-15 p-8 bg-green-dark rounded-3xl text-white">
                <h4 className="font-fraunces text-2xl font-bold mb-4 text-green-lime">Jam Operasional</h4>
                <p className="text-white/70 leading-relaxed">
                  Senin - Jumat: 09:00 - 17:00 WIB<br />
                  Sabtu: 09:00 - 13:00 WIB<br />
                  Minggu: Tutup
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-[#f5f5f0] p-10 md:p-15 rounded-[40px]"
            >
              <h2 className="font-fraunces text-3xl font-black text-[#0d1a0f] mb-8">Kirim Pesan</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0d1a0f]">Nama Lengkap</label>
                    <input type="text" className="w-full bg-white border border-[#ddd] rounded-xl px-4 py-3 focus:outline-none focus:border-green-dark transition-colors" placeholder="Masukkan nama Anda" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#0d1a0f]">Alamat Email</label>
                    <input type="email" className="w-full bg-white border border-[#ddd] rounded-xl px-4 py-3 focus:outline-none focus:border-green-dark transition-colors" placeholder="email@contoh.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#0d1a0f]">Subjek</label>
                  <select className="w-full bg-white border border-[#ddd] rounded-xl px-4 py-3 focus:outline-none focus:border-green-dark transition-colors">
                    <option>Kemitraan Bisnis</option>
                    <option>Lowongan Kerja</option>
                    <option>Layanan Pelanggan</option>
                    <option>Lainnya</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#0d1a0f]">Pesan Anda</label>
                  <textarea className="w-full bg-white border border-[#ddd] rounded-xl px-4 py-3 h-32 focus:outline-none focus:border-green-dark transition-colors" placeholder="Tuliskan pesan Anda di sini..."></textarea>
                </div>
                <button className="w-full bg-green-dark text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-mid transition-colors">
                  Kirim Pesan <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Contact;
