import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import PostDetail from "./components/PostDetail";
import Contact from "./components/Contact";
import "./App.css";

const App = () => (
  <>
    <Header />

    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </main>
  </>
);

export default App;
