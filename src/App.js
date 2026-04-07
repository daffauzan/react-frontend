import { useState } from "react";
import Home from "./pages/Home";
import Create from "./pages/Create";
import Edit from "./pages/Edit";

function App() {
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [reload, setReload] = useState(false);

  const handleCreateClick = () => {
    setSelectedProduct(null);
    setPage("create");
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setPage("edit");
  };

  const handleSuccess = () => {
    setReload(!reload);
    setPage("home");
  };

  const handleBack = () => {
    setPage("home");
  };

  return (
    <div>
      {page === "home" && (
        <Home onCreateClick={handleCreateClick} onEdit={handleEdit} reload={reload} />
      )}
      {page === "create" && (
        <Create onSuccess={handleSuccess} onBack={handleBack} />
      )}
      {page === "edit" && (
        <Edit product={selectedProduct} onSuccess={handleSuccess} onBack={handleBack} />
      )}
    </div>
  );
}

export default App;