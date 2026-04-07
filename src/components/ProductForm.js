import { useState, useEffect } from "react";
import API from "../api";
import "../styles/product.css"

function ProductForm({ selectedProduct, onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
  });

  useEffect(() => {
    if (selectedProduct) {
      setForm(selectedProduct);
    }
  }, [selectedProduct]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const submitData = {
      name: form.name,
      price: parseInt(form.price) || 0,
      stock: parseInt(form.stock) || 0,
    };

    if (form.id) {
      await API.put(`/products/${form.id}`, submitData);
    } else {
      await API.post("/products", submitData);
    }

    setForm({ name: "", price: "", stock: "" });
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h2 className="form-title">{form.id ? "Edit" : "Create"} Product</h2>

      <div className="form-group">
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter product name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Price</label>
        <input
          type="number"
          name="price"
          placeholder="Enter price"
          value={form.price}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Stock</label>
        <input
          type="number"
          name="stock"
          placeholder="Enter stock"
          value={form.stock}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" className="btn-submit">Submit</button>
    </form>
  );
}

export default ProductForm;