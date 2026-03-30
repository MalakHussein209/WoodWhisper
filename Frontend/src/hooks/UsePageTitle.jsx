import { useEffect } from "react";

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | WoodWhisper` : "WoodWhisper";
  }, [title]);
};

export default usePageTitle;