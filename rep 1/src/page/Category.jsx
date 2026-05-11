import { useParams } from "react-router-dom";

import products from "../data/products";

import ProductList from "../components/ProductList";

function Category() {
  const { categoryName } = useParams();

  const filteredProducts = products.filter(
    (product) =>
      product.category.toLowerCase() ===
      categoryName.toLowerCase()
  );

  return (
    <div>
      <h2>{categoryName} Products</h2>

      {filteredProducts.length === 0 ? (
        <h3>No products available</h3>
      ) : (
        <ProductList products={filteredProducts} />
      )}
    </div>
  );
}

export default Category;
