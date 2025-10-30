import { useState, useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import router from "routes";
import Spinner from "react-bootstrap/Spinner";
import "bootstrap/dist/css/bootstrap.min.css"; // ensure Bootstrap is loaded

// ==============================|| APP - THEME, ROUTER, LOCAL ||============================== //

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate a short loading delay or wait for initial render
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); // ⏳ 1 second delay (adjust as needed)
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          backgroundColor: "#f8f9fa",
        }}
      >
        <Spinner animation="border" variant="primary" />
        <p className="mt-3 text-muted">Loading, please wait...</p>
      </div>
    );
  }

  return <RouterProvider router={router} />;
}

export default App;
