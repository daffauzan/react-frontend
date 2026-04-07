import ProductForm from "../components/ProductForm";

function Edit({ product, onSuccess, onBack }) {
  return (
    <div className="page-container">
      <div className="page-header">
        <button className="btn-back" onClick={onBack}>← Back</button>
        <h1>Edit Product</h1>
      </div>
      <ProductForm selectedProduct={product} onSuccess={() => {
        onSuccess();
        onBack();
      }} />
    </div>
  );
}

export default Edit;
