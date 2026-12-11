// ======== 画面の切り替え（URLごとに、どの画面を出すか） ========


import { Route, Routes, useLocation } from "react-router";
import HomePage from "./pages/HomePage";
import { SpotPage } from "./pages/SpotPage";
import NotFoundPage from "./pages/NotFoundPage";
import ErrorBoundary from "./components/common/ErrorBoundary";

export default function App() {
  const location = useLocation();
  return (
    <ErrorBoundary key={location.pathname}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/spot/:spotId" element={<SpotPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ErrorBoundary>
  );
}
