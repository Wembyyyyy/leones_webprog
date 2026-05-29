import { Link } from 'react-router-dom';

const Button = ({ to, className = '', children }) => {
  const classes = `inline-flex items-center justify-center rounded-full border-2 border-[#0c2340] bg-[#fff7e8] px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-[#0c2340] shadow-[2px_2px_0_#0c2340] transition hover:-translate-y-[1px] hover:bg-[#f59e0b] hover:text-[#0c2340] ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return <button className={classes}>{children}</button>;
};

export default Button;
