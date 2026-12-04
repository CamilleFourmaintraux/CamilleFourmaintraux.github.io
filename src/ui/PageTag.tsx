import { useEffect, type ReactNode } from "react";

/**
 * Names the current page on <html data-page="...">, for scripts that live
 * outside React (Pingu's quest in public/js/pingu-quest.js hides its fish
 * page by page).
 */
export default function PageTag({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.page = id;
    return () => {
      if (root.dataset.page === id) delete root.dataset.page;
    };
  }, [id]);
  return children;
}
