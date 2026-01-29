import { useParams } from "react-router-dom";
import usePageConfig from "../hooks/usePageConfig";
import PageRenderer from "../components/layout/PageRenderer";

const DynamicPage = () => {
  const { page } = useParams();
  const pageConfig = usePageConfig(page);

  if (!pageConfig) {
    return (
      <div className="flex h-screen items-center justify-center text-gray-500">
        Page not found
      </div>
    );
  }

  return <PageRenderer pageConfig={pageConfig} />;
};

export default DynamicPage;
