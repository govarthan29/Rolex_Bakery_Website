// StorePage.js
import React, { useEffect, useMemo, useState } from "react";
import "./StorePage.css";
import { Link, useLocation } from "react-router-dom";

const StorePage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // ✅ Same categories (backend unchanged)
  const categories = useMemo(
    () => [
      "",
      "Cakes",
      "Pastries",
      "Breads",
      "Cookies",
      "Snacks",
    ],
    []
  );

  // ✅ Get category from URL (unchanged behavior)
  const query = new URLSearchParams(useLocation().search);

  // ✅ Fetch products from backend (UNCHANGED URL)
  useEffect(() => {
    fetch("http://localhost:4000/api/product/products")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          const initialCategory = query.get("category") || "";
          setProducts(data.products);
          setSelectedCategory(initialCategory);
        }
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ✅ Filtering logic (UNCHANGED)
  useEffect(() => {
    let results = [...products];

    if (searchTerm.trim() !== "") {
      results = results.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== "") {
      results = results.filter((product) => product.category === selectedCategory);
    }

    setFilteredProducts(results);
  }, [searchTerm, selectedCategory, products]);

  return (
    <div className="storePage">
      {/* Header / Toolbar */}
      <div className="storeToolbar">
        <div className="storeTitleWrap">
          <h1 className="storeTitle">Rolex Cakes & Bakery</h1>
          <p className="storeSubtitle">
            Explore fresh bakes, ingredients & sweet essentials
          </p>
        </div>

        <div className="storeControls">
          {/* Search */}
          <div className="control">
            <label className="controlLabel">Search</label>
            <input
              type="text"
              placeholder="Search products..."
              className="searchInput"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Category */}
          <div className="control">
            <label className="controlLabel">Category</label>
            <select
              className="categoryDropdown"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.slice(1).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="resultsRow">
        <span className="resultsPill">
          Showing <b>{filteredProducts.length}</b> items
        </span>

        {selectedCategory ? (
          <span className="resultsPill soft">
            Category: <b>{selectedCategory}</b>
          </span>
        ) : null}
      </div>

      {/* Product Grid */}
      <div className="productsGrid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="productCard" key={product._id}>
              <Link to={`/product/${product._id}`} className="productImageWrap">
                <img
                  src={product.images?.[0]?.image || "/img/default.jpg"}
                  alt={product.name}
                  className="productImage"
                  loading="lazy"
                />
              </Link>

              <div className="productBody">
                <div className="productTop">
                  <h2 className="productName" title={product.name}>
                    {product.name}
                  </h2>
                  <span className="categoryTag">{product.category}</span>
                </div>

                <div className="productMeta">
                  <div className="price">
                    Rs <span>{product.price}</span>
                  </div>

                  <div className="qty">
                    Qty:{" "}
                    <b>
                      {product.quantity?.value} {product.quantity?.unit}
                    </b>
                  </div>
                </div>

                {/* Rating */}
                <div className="ratings">
                  <div className="ratingOuter">
                    <div
                      className="ratingInner"
                      style={{
                        width: `${(parseFloat(product.ratings || 0) / 5) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="reviewCount">
                    ({product.numOfReviews || 0})
                  </span>
                </div>

                <div className="productActions">
                  <Link to={`/product/${product._id}`} className="btnView">
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="emptyState">
            <h3>No matching products found</h3>
            <p>Try a different keyword or choose another category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StorePage;