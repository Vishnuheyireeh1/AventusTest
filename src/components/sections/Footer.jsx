import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppConfigContext } from "../../context/AppConfigContext";

const Footer = () => {
  const { config } = useContext(AppConfigContext);
  
  const theme = config?.theme;
  const footer = config?.layout?.footer;
  if (!footer) return null;

  return (
    <footer className="mt-20 border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h2 className={`${theme?.fontPrimary} text-3xl font-black italic tracking-tighter text-stone-900 dark:text-white`}>
              {footer.companyName}<span className="text-amber-600">.</span>
            </h2>
            <p className="text-stone-500 dark:text-stone-400 text-sm font-medium tracking-widest uppercase">
              {footer.tagline}
            </p>
          </div>

          {footer.sections?.map((section, idx) => (
            <div key={idx} className="flex flex-col gap-6">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-stone-400">
                {section.title}
              </p>
              <div className="flex flex-col gap-3">
                {section.links?.map((link) => (
                  <Link 
                    key={link.label} 
                    to={link.path} 
                    className="text-sm font-bold text-stone-600 dark:text-stone-300 hover:text-amber-700 transition-colors w-fit"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="flex flex-wrap gap-4">
                  {section.socials?.map((social) => (
                    <span key={social} className="text-sm font-bold text-stone-600 dark:text-stone-300 hover:text-amber-700 cursor-pointer">
                      {social}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-100 dark:border-stone-800 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-xs text-stone-400 font-medium tracking-wide">
            {footer.copyright}
          </p>
          <div className={`h-1 w-12 ${theme?.primary?.split(' ')[0]} rounded-full opacity-40`} />
          <p className="text-[10px] font-black text-stone-300 dark:text-stone-600 uppercase tracking-[0.3em]">
            {footer.handcraftedLabel}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;