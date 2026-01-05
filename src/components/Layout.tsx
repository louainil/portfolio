import type { PropsWithChildren } from "react";
import styles from "@/styles/Layout.module.css";
import { Navbar } from "@/components/Navbar";

type LayoutProps = PropsWithChildren<{
  maxWidth?: "narrow" | "wide";
}>;

export function Layout({ children, maxWidth = "wide" }: LayoutProps) {
  return (
    <div className={styles.shell}>
      <Navbar />
      <main className={maxWidth === "narrow" ? styles.mainNarrow : styles.mainWide}>
        {children}
      </main>
      <footer className={styles.footer}>
        <p className={styles.footerText}>
          © {new Date().getFullYear()} • Built with Next.js
        </p>
      </footer>
    </div>
  );
}
