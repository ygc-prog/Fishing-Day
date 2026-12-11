// ======== 描画中のエラーを受け止める（真っ白な画面を防ぐ） ========

import { Component, type ErrorInfo, type ReactNode } from "react"
import styles from "./ErrorBoundary.module.css"
import Card from "./Card";
import { Link } from "react-router";

type ErrorBoundaryProps = { 
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};


export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState>  {
  state: ErrorBoundaryState = { hasError: false};
  // エラーから新しいstateを作る Reactメソッド
  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }
  // エラー内容を記憶
  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error(error, errorInfo.componentStack); // 第二引数 エラーが起きた部品がどれか
  }

  render(){
    if(!this.state.hasError) return this.props.children;

    return(
      <div className={styles.wrapper}>
        <Card>
          <p role="alert">予期しない問題が起きました。</p>
          <div className={styles.actions}>
            <button type="button" className={styles.button} onClick={() => window.location.reload()}>
              再読み込み
            </button>
            <Link to="/">トップへ戻る</Link>
          </div>
        </Card>
      </div>
    )
  }
} 
