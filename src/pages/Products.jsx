
const Products = () => {




  return (
    <div style={{ display: "flex", gap: "24px", padding: "20px" }}>

      {/* Filters Sidebar */}
      <aside style={{ width: "250px", borderRight: "1px solid #ddd", paddingRight: "16px" }}>
        <h3>Filters</h3>

        {/* Search */}
        <div style={{ marginBottom: "16px" }}>
          <label>Search</label>
          <input
            type="text"
            placeholder="Search products..."
            style={{ width: "100%", padding: "6px" }}
          />
        </div>

        {/* Categories */}
        <div style={{ marginBottom: "16px" }}>
          <h4>Categories</h4>
          <label>
            <input type="checkbox" /> Beauty
          </label>
          <br />
          <label>
            <input type="checkbox" /> Fragrances
          </label>
          <br />
          <label>
            <input type="checkbox" /> Furniture
          </label>
        </div>

        {/* Brands */}
        <div style={{ marginBottom: "16px" }}>
          <h4>Brands</h4>
          <label>
            <input type="checkbox" /> Essence
          </label>
          <br />
          <label>
            <input type="checkbox" /> Chanel
          </label>
          <br />
          <label>
            <input type="checkbox" /> Apple
          </label>
        </div>

        {/* Sort */}
        <div>
          <label>Sort By</label>
          <select style={{ width: "100%", padding: "6px" }}>
            <option value="">Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="title">Title</option>
          </select>
        </div>
      </aside>

      {/* Products Section */}
      <main style={{ flex: 1 }}>
        <h2>Products</h2>

        {/* Products List */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>

          {/* Product Card */}
          <div style={{ border: "1px solid #ddd", padding: "12px" }}>
            <img
              src="https://via.placeholder.com/150"
              alt="product"
              style={{ width: "100%", marginBottom: "8px" }}
            />
            <h4>Product Title</h4>
            <p>Short description here</p>
            <strong>$99.99</strong>
          </div>

        </div> 

        {/* Pagination */}
        <div style={{ marginTop: "24px", display: "flex", gap: "8px" }}>
          <button>Prev</button>
          <button>1</button>
          <button>2</button>
          <button>3</button>
          <button>Next</button>
        </div>
      </main>
    </div>
  );
};

export default Products