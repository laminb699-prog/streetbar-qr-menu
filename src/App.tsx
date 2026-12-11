import { useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import MenuHeader from "./components/MenuHeader";
import MenuList from "./components/MenuList";
import CartBar from "./components/CartBar";
import Cart from "./components/Cart";

export default function App() {
  const [query, setQuery] = useState("");

  return (
    <div className="min-h-screen bg-plum-50 text-plum-900">
      <MenuHeader query={query} onQueryChange={setQuery} />
      <MenuList query={query} />
      <CartBar />
      <Cart />
      <SpeedInsights />
      <Analytics />
    </div>
  );
}
