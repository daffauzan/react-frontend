import ProductForm from "../components/ProductForm";
import Navbar from "../components/Navbar";

function Create({ onSuccess, onBack }) {
  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-header">
          <button className="btn-back" onClick={onBack}>← Back</button>
          <h1>Add New Product</h1>
        </div>
        <ProductForm selectedProduct={null} onSuccess={() => {
          onSuccess();
          onBack();
        }} />
      </div>
    </>
  );
}

export default Create;
