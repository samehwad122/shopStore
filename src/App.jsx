import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Body from "./components/Body";
import Checkout from "./pages/Checkout";
import ThankYou from "./pages/ThankYou";
import GoogleShoppingMeta from "./components/GoogleShoppingMeta";

function App() {
  return (
    <BrowserRouter>
      <GoogleShoppingMeta />
      <Navbar />
      <Routes>
        <Route path="/" element={<Body />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/thank-you" element={<ThankYou />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
