"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { useState, useRef, useEffect, useTransition } from "react";
import styles from "./LocaleSwitcher.module.scss";

const PlFlag = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 11" width="18" height="12" aria-hidden="true" style={{ flexShrink: 0, border: '1px solid var(--border-primary)', borderRadius: '2px' }}>
    <rect width="16" height="11" fill="#fff"/>
    <rect width="16" height="5.5" y="5.5" fill="#dc143c"/>
  </svg>
);

const UkFlag = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30" width="18" height="12" aria-hidden="true" style={{ flexShrink: 0, border: '1px solid var(--border-primary)', borderRadius: '2px' }}>
    <clipPath id="t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath>
    <path d="M0,0 v30 h60 v-30 z" fill="#012169"/>
    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6"/>
    <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#t)" stroke="#C8102E" strokeWidth="4"/>
    <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10"/>
    <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6"/>
  </svg>
);

export function LocaleSwitcher() {
  const t = useTranslations("LocaleSwitcher");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function onSelectLocale(nextLocale: string) {
    setIsOpen(false);
    if (nextLocale === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  const options = [
    { value: "en", label: t("en"), icon: <UkFlag /> },
    { value: "pl", label: t("pl"), icon: <PlFlag /> },
  ];

  const currentOption = options.find((opt) => opt.value === locale) || options[0];

  return (
    <div className={styles.wrapper} ref={containerRef}>
      <button
        className={styles.switcherButton}
        onClick={() => setIsOpen(!isOpen)}
        disabled={isPending}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={t("label")}
      >
        <span className={styles.iconWrapper}>{currentOption.icon}</span>
        {currentOption.label}
        <span className={`${styles.chevron} ${isOpen ? styles.open : ""}`}>▼</span>
      </button>

      {isOpen && (
        <ul className={styles.dropdownList} role="listbox">
          {options.map((opt) => (
            <li key={opt.value} role="none">
              <button
                className={`${styles.dropdownItem} ${
                  locale === opt.value ? styles.active : ""
                }`}
                role="option"
                aria-selected={locale === opt.value}
                onClick={() => onSelectLocale(opt.value)}
              >
                <span className={styles.iconWrapper}>{opt.icon}</span>
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
