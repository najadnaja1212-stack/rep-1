import { useState } from "react";
import products from "../data/products";
import ProductList from "../components/ProductList";

function Home() {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-content">
      <input
        className="search-input"
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredProducts.length === 0 ? (
        <p className="empty-state">No products found.</p>
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </div>
  );
}

export default Home;
