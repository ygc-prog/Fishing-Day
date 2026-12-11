// ======== ページが見つからないとき ========

import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <main>
      <p>ページが見つかりません。</p>
      <Link to="/">トップへ戻る</Link>
    </main>
  );
}