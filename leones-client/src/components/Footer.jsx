import { Link } from 'react-router-dom';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t-4 border-[#f59e0b] bg-[#0c2340] text-[#fff7e8]">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <section>
          <div className="mb-3 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full border-2 border-[#f59e0b] bg-[#fff7e8] text-lg font-black text-[#0c2340] shadow-[3px_3px_0_#c8102e]">
              BJ
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[#f59e0b]">Leones</p>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-[#fff7e8]">Basketball Design Studio</p>
            </div>
          </div>
          <h2 className="mt-2 text-2xl font-black">Web Design Built For The Court</h2>
          <p className="mt-3 max-w-sm text-sm leading-7 text-[#ffdca3]">
            I build basketball-themed web experiences that mix sports energy, strong layout structure, and branded visual storytelling.
          </p>
        </section>

        <section>
          <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[#f59e0b]">Quick Links</p>
          <div className="mt-3 flex flex-col gap-2 text-sm font-semibold uppercase tracking-[0.08em]">
            <Link to="/" className="hover:text-white">Home</Link>
            <Link to="/about" className="hover:text-white">About</Link>
            <Link to="/articles" className="hover:text-white">Articles</Link>
          </div>
        </section>

        <section>
          <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[#f59e0b]">Studio Focus</p>
          <ul className="mt-3 space-y-2 text-sm text-[#ffdca3]">
            <li>Basketball brand identity</li>
            <li>Sports-inspired landing pages</li>
            <li>Custom UI for web projects</li>
          </ul>
        </section>
      </div>
      <div className="border-t border-[#234c84] px-4 py-4 text-center text-xs font-semibold uppercase tracking-[0.1em] text-[#ffdca3] sm:px-6 lg:px-8">
        Copyright {year} BJ Web Developer for Leones Basketball Design.
      </div>
    </footer>
  );
};

export default Footer;
