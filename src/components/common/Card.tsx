
import type { ReactNode } from "react"
import styles from "./Card.module.css"

type CardProps = {
  title?: string; // 見出し、ない場合あり
  aside?: ReactNode; // 見出しの右に置くもの、ない場合あり
  children: ReactNode; // <Card>の中身
}


export default function Card({title, aside, children}: CardProps) {
  return (
    <>
      <section className={styles.card}>
        {(title || aside) && (
          <div className={styles.header}>
            {title && <h2 className={styles.title}>{title}</h2>}
            {aside}
          </div>
        )}
        {children}
      </section>
    </>
  )
}
