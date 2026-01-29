import ComponentResolver from "../../resolver/ComponentResolver";
import Header from "../sections/Header";
import Footer from "../sections/Footer";

const PageRenderer = ({ pageConfig }) => {
  return (
    <div className="min-h-screen bg-white dark:bg-stone-900 transition-colors duration-300">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-10 space-y-16">
        {pageConfig.sections.map((section, index) => (
          <ComponentResolver key={`${section.type}-${index}`} section={section} />
        ))}
      </main>
      <Footer/>
    </div>
  );
};

export default PageRenderer;