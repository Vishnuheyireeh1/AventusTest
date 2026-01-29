import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AppConfigContext } from "../../context/AppConfigContext";

const Header = () => {
  const { config, theme, setTheme } = useContext(AppConfigContext);
  const navigate = useNavigate();
  const { header } = config.layout;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/70 dark:bg-stone-900/70 backdrop-blur-xl border-b border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/home" className="text-2xl font-serif italic tracking-tighter font-black">
          {header.logo}<span className="text-amber-600">.</span>
        </Link>

        {/* Action Center */}
        <div className="flex items-center gap-8">
          <button onClick={() => navigate('/products')} className="text-xs font-bold uppercase tracking-[0.2em] hover:text-amber-700 transition-colors">
            All Products
          </button>

          <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition">
            {theme === 'light' ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
            )}
          </button>

          <button onClick={() => navigate('/profile')} className="group flex items-center justify-center bg-stone-900 dark:bg-stone-100 p-2.5 rounded-full shadow-2xl transition-all hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={theme === 'light' ? 'white' : 'black'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </button>
        </div>
      </div>
    </header>
  );
};


export default Header;
