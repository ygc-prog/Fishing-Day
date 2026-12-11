import type { ReactNode } from "react"
import styles from "./Header.module.css"
import { Link } from "react-router";


type HeaderProps = {
  selector?: ReactNode; // 左のボタン
  action?: ReactNode; //右のボタン
};

export default function Header({selector, action}: HeaderProps) {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <div className={styles.title}>
            <Link to="/" className={styles.titleLink} >
              <h1 className={styles.logo}>
                FISHING <span className={styles.accent}>DAY</span>
              </h1>
            </Link>
            <p className={styles.tagline}>今日、釣り行く？</p>
          </div>
          <div className={styles.selector}>{selector}</div>
          <div className={styles.action}>{action}</div>
        </div>
      </header>
    </>
  )
}
