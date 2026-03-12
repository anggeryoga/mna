import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <footer className="bg-[#0d1a0f] px-6 md:px-15 py-15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 text-white font-dm-sans font-semibold text-lg no-underline mb-3.5">
            <svg viewBox="0 0 32 32" fill="none" width="28" height="28">
              <rect width="32" height="32" rx="8" fill="#b8f04a" />
              <path d="M8 22V10L16 18L24 10V22" stroke="#0d1a0f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            MNA
          </Link>
          <p className="text-white/50 text-[13px] leading-relaxed max-w-[220px]">
            Membangun peluang bisnis kuliner masa kini yang inovatif dan berkelanjutan.
          </p>
        </div>
        {[
          { title: "Tentang Perusahaan", links: [
            { name: "Tentang Kami", path: "/tentang-kami" },
            { name: "Produk", path: "/produk" },
            { name: "Liputan Media", path: "/" }
          ]},
          { title: "Karir", links: [
            { name: "Kehidupan di MNA", path: "/karir" },
            { name: "Departemen", path: "/karir" },
            { name: "Lowongan", path: "/karir" }
          ]},
          { title: "Brand Produk", links: [
            { name: "Mybestea", path: "/produk" },
            { name: "You Need Mie", path: "/produk" },
            { name: "Mentoast", path: "/produk" },
            { name: "Kopi Ibukota", path: "/produk" },
            { name: "Esteh Ibukota", path: "/produk" },
            { name: "Kentang Gantenk", path: "/produk" },
            { name: "Raja Steak", path: "/produk" },
            { name: "Nice Coffee", path: "/produk" }
          ]},
          { title: "Kontak", links: [
            { name: "CV Maha Niaga Artha", path: "/kontak" },
            { name: "info@mahaniagaartha.com", path: "mailto:info@mahaniagaartha.com" },
            { name: "+62 xxx xxx xxx", path: "tel:+62" }
          ]}
        ].map((col, i) => (
          <div key={i}>
            <h4 className="text-white text-sm font-semibold mb-4">{col.title}</h4>
            <ul className="list-none p-0 m-0">
              {col.links.map((link, j) => (
                <li key={j} className="mb-2.5">
                  {link.path.startsWith('http') || link.path.startsWith('mailto') || link.path.startsWith('tel') ? (
                    <a href={link.path} className="text-white/50 text-[13px] no-underline hover:text-green-lime transition-colors">{link.name}</a>
                  ) : (
                    <Link 
                      to={link.path} 
                      className="text-white/50 text-[13px] no-underline hover:text-green-lime transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </footer>
      <div className="bg-[#0d1a0f] px-6 md:px-15 py-5 border-t border-white/8 flex flex-col md:flex-row justify-between items-center gap-2 text-center">
        <p className="text-white/35 text-xs">© 2026 CV Maha Niaga Artha (MNA). All rights reserved.</p>
        <p className="text-white/35 text-xs">Privacy Policy · Terms of Service</p>
      </div>
    </>
  );
};

export default Footer;
