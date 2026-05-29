import { Link, useLocation } from 'react-router-dom';

const NavBar = () => {
  const { pathname } = useLocation();

  const navItem = (path, label) => {
    const active = pathname === path;
    return (
      <Link
        to={path}
        className={`rounded-md border-2 px-3 py-2 text-[11px] font-black uppercase tracking-[0.18em] transition ${
          active
            ? 'border-[#0c2340] bg-[#f59e0b] text-[#0c2340] shadow-[2px_2px_0_#0c2340]'
            : 'border-transparent text-[#fff7e8] hover:border-[#fff7e8] hover:bg-[#17365d]'
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b-4 border-[#f59e0b] bg-[#0c2340]">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-full border-2 border-[#f59e0b] bg-[#fff7e8] text-lg font-black text-[#0c2340] shadow-[3px_3px_0_#c8102e]">
            BJ
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-[#fff7e8]">Leones Basketball Design</p>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#f59e0b]">BJ Web Developer</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <nav className="flex items-center gap-2">
            {navItem('/', 'Home')}
            {navItem('/about', 'About')}
            {navItem('/articles', 'Articles')}
          </nav>
          <Link
            to="/auth/signup"
            className="rounded-md border-2 border-[#fff7e8] px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-[#fff7e8] transition hover:bg-[#17365d]"
          >
            Sign Up
          </Link>
          <Link
            to="/auth/signin"
            className="rounded-md border-2 border-[#f59e0b] bg-[#fff7e8] px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-[#0c2340] shadow-[2px_2px_0_#c8102e] transition hover:-translate-y-[1px] hover:bg-[#f59e0b]"
          >
            Sign In
          </Link>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
