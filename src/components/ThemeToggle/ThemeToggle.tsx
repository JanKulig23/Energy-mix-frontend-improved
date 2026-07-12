"use client";

import { useTheme } from "@/context/ThemeContext";
import { useTranslations } from "next-intl";
import type { ThemeMode } from "@/types";
import { useState, useRef, useEffect } from "react";
import { Sun, Moon, Eye } from "lucide-react";
import styles from "./ThemeToggle.module.scss";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const t = useTranslations("ThemeToggle");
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

  function onSelectTheme(newTheme: ThemeMode) {
    setTheme(newTheme);
    setIsOpen(false);
  }

  const options: Array<{ value: ThemeMode; label: string; icon: React.ReactNode }> = [
    { value: "light", label: t("light"), icon: <Sun size={14} /> },
    { value: "dark", label: t("dark"), icon: <Moon size={14} /> },
    { value: "high-contrast", label: t("highContrast"), icon: <Eye size={14} /> },
  ];

  const currentOption = options.find((opt) => opt.value === theme) || options[0];

  return (
    <div className={styles.wrapper} ref={containerRef}>
      <button
        className={styles.switcherButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Theme mode"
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
                  theme === opt.value ? styles.active : ""
                }`}
                role="option"
                aria-selected={theme === opt.value}
                onClick={() => onSelectTheme(opt.value)}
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
