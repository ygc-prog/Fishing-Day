// ======== 読み込み中の仮の枠 ========

import styles from "./Skeleton.module.css"

type SkeletonProps = {
  height: number;
  label?: string;
};

export default function Skeleton({height, label}: SkeletonProps) {
  return (
    <div 
      className={styles.skeleton}
      style={{height}}
      role={label ? "status" : undefined}
    >
      {label}
    </div>
  )
}
