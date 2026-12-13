import Image from "next/image";
import { Lock, Menu, ShoppingBag } from "lucide-react";
import { SitarayLockup } from "@/app/components/brand/SitarayLogo";
import styles from "./StoreMock.module.css";

// The Sitaray storefront as we built it: real header mark, hero triptych and hero copy from the live theme.
// Product photography is Sitaray's own.
const looks = [
  { src: "/work/sitaray/black.webp", alt: "" },
  { src: "/work/sitaray/olive.webp", alt: "" },
  { src: "/work/sitaray/blush.webp", alt: "" },
];

export function StoreMock({ size = "card" }: { size?: "card" | "featured" | "page" }) {
  return (
    <div className={`${styles.visual} ${styles[size]}`} aria-hidden="true">
      <div className={styles.window}>
        <div className={styles.titleBar}>
          <span className={styles.dots}><span /><span /><span /></span>
          <span className={styles.url}><Lock size={9} strokeWidth={2.5} />shopsitaray.com</span>
        </div>
        <div className={styles.storeHeader}>
          <Menu size={14} strokeWidth={1.6} />
          <SitarayLockup className={styles.lockup} markClassName={styles.mark} wordClassName={styles.word} />
          <ShoppingBag size={14} strokeWidth={1.6} />
        </div>
        <div className={styles.hero}>
          {looks.map((look) => (
            <div className={styles.look} key={look.src}>
              <Image src={look.src} alt={look.alt} fill sizes="(max-width: 899px) 34vw, 220px" className={styles.photo} />
            </div>
          ))}
          <div className={styles.copy}>
            <span className={styles.eyebrow}>The Co-ord Collection · Autumn 2026</span>
            <span className={styles.heading}>For real days, real you</span>
            <span className={styles.button}>Shop co-ords</span>
          </div>
        </div>
      </div>
    </div>
  );
}
