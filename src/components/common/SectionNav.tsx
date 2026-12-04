import { useEffect, useState } from "react";

export type NavSection = { id: string; label: string };

/* Aspect commun de tous les éléments de liste latérale (sections, étapes, filtres). */
export const navItemClass = (active: boolean) =>
  `w-full border-l-2 py-1.5 pl-4 text-left text-xs transition-colors ${
    active
      ? "border-primary font-bold text-primary"
      : "border-[#dce3ec] font-medium text-on-surface-variant hover:text-on-surface"
  }`;

/* Liste latérale collante qui fait défiler jusqu'à la section et suit le défilement. */
export function SectionNav({ sections }: { sections: NavSection[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const targets = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => node !== null);
    if (targets.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-10% 0px -70% 0px" },
    );
    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sections]);

  const goTo = (id: string) => {
    setActive(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <nav aria-label="Sections" className="sticky top-4 hidden self-start xl:block">
      <ul className="flex flex-col">
        {sections.map((section) => (
          <li key={section.id}>
            <button
              aria-current={active === section.id ? "true" : undefined}
              className={navItemClass(active === section.id)}
              onClick={() => goTo(section.id)}
              type="button"
            >
              {section.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
