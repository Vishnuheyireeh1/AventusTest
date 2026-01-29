// src/components/sections/HeroSection.jsx
import { useContext } from "react";
import { AppConfigContext } from "../../context/AppConfigContext";

const HeroSection = ({ heading, subheading, containerClass }) => {
  const { config } = useContext(AppConfigContext);
  const { theme } = config;

  return (
    <section className="relative w-full py-12">
      {/* Dynamic Container using Config Class */}
      <div className={`${containerClass} relative overflow-hidden flex flex-col items-center justify-center border border-stone-200/50 dark:border-stone-700/50`}>
        
        {/* Abstract Background Blur Elements */}
        <div className={`absolute -top-24 -left-24 w-64 h-64 ${theme.primary} opacity-10 blur-[100px] rounded-full`} />
        <div className={`absolute -bottom-24 -right-24 w-64 h-64 bg-amber-500 opacity-10 blur-[100px] rounded-full`} />

        <div className="relative z-10 max-w-3xl">

          
          <h1 className={`${theme.fontPrimary} text-6xl md:text-5xl text-stone-900 dark:text-white mb-8 tracking-tighter leading-none`}>
            {heading}
          </h1>
          
          <p className="text-xl text-stone-500 dark:text-stone-400 font-medium max-w-xl mx-auto leading-relaxed mb-10">
            {subheading}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">


          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;