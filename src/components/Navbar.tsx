import { ArrowUpRight, Menu } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-5 md:px-9 relative z-10">
      <Link to="/" className="flex items-center gap-2.5 text-white font-dm-sans font-semibold text-lg no-underline">
        <div className="w-8 h-8 relative">
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect width="32" height="32" rx="8" fill="#b8f04a" />
            <path d="M8 22V10L16 18L24 10V22" stroke="#0d1a0f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        MNA
      </Link>
      <ul className="hidden md:flex gap-9 list-none">
        <li><Link to="/" className="text-white/75 hover:text-green-lime transition-colors text-sm font-normal no-underline">Beranda</Link></li>
        <li><Link to="/produk" className="text-white/75 hover:text-green-lime transition-colors text-sm font-normal no-underline">Produk</Link></li>
        <li><Link to="/tentang-kami" className="text-white/75 hover:text-green-lime transition-colors text-sm font-normal no-underline">Tentang Kami</Link></li>
        <li><Link to="/karir" className="text-white/75 hover:text-green-lime transition-colors text-sm font-normal no-underline">Karir</Link></li>
        <li><Link to="/kontak" className="text-green-lime text-sm font-normal no-underline">Kontak</Link></li>
      </ul>
      <div className="flex items-center gap-4">
        <button className="hidden sm:flex items-center gap-2 px-5.5 py-2.5 border-1.5 border-green-lime rounded-full text-green-lime text-sm font-medium hover:bg-green-lime hover:text-green-dark transition-all cursor-pointer group">
          Menjadi Mitra
          <span className="w-5.5 h-5.5 bg-green-lime rounded-full flex items-center justify-center group-hover:bg-green-dark transition-colors">
            <ArrowUpRight className="w-3.5 h-3.5 text-green-dark group-hover:text-green-lime transition-colors" />
          </span>
        </button>
        <button className="md:hidden text-white">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
