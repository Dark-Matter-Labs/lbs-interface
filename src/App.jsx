import { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));
const Methode = lazy(() => import("./pages/Methode"));
const Wirkung = lazy(() => import("./pages/Wirkung"));
const Wiki = lazy(() => import("./pages/Wiki"));
const Info = lazy(() => import("./pages/Info"));
const Contact = lazy(() => import("./pages/Contact"));

export default function App() {
  return (
    <Router>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/methode" element={<Methode />} />
          <Route path="/wirkungsmodellierung" element={<Wirkung />} />
          <Route path="/wiki" element={<Wiki />} />
          <Route path="/info" element={<Info />} />
          <Route path="/kontact" element={<Contact />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
