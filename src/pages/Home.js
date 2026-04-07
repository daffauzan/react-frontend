import ProductList from "../components/ProductList";
import Navbar from "../components/Navbar";

function Home({ onCreateClick, onEdit, reload }) {
  return (
    <>
      <Navbar />
      <div className="page-container">
        <div className="page-header">
          <h1>Product Management</h1>
          <button className="btn-create" onClick={onCreateClick}>
            + Add New Product
          </button>
        </div>
        <ProductList onEdit={onEdit} reload={reload} />
      </div>
    </>
  );
}

export default Home;