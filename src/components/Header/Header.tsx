"use client";

// Application header with branding, theme toggle, and locale switch.

import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { LocaleSwitcher } from "@/components/LocaleSwitcher/LocaleSwitcher";
import { useTranslations } from "next-intl";
import { Zap } from "lucide-react";
import styles from "./Header.module.scss";

export function Header() {
  const t = useTranslations("Header");

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo} aria-hidden="true">
            <Zap size={24} color="var(--accent-primary)" />
          </span>
          <div>
            <h1 className={styles.title}>{t("title")}</h1>
          </div>
        </div>

        <div className={styles.actions}>
          <LocaleSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
