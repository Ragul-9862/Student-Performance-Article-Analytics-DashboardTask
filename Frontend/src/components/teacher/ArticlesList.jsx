import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import Swal from "sweetalert2";
import { deleteArticle } from "../../api/apiService";
import CreateArticleModal from "./CreateArticleModal";
import { FaEdit, FaTrash } from "react-icons/fa";

const STORAGE_URL = "http://localhost:5000/uploads";

const ArticlesList = ({ articles = [], onRefresh }) => {
  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // ✅ Delete Article
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This article will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteArticle(id); // ✅ Calls API
      Swal.fire({
        title: "Deleted!",
        text: "The article has been deleted successfully.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
      onRefresh(); // ✅ Refresh after delete
    } catch (err) {
      console.error("Delete failed:", err);
      Swal.fire({
        title: "Error!",
        text: err?.response?.data?.message || "Delete failed. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  return (
    <>
      {/* ✅ Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Articles List</h5>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          + Create Article
        </Button>
      </div>

      {/* ✅ Table */}
      <Table responsive striped bordered hover>
        <thead>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Category</th>
            <th>Description</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {articles.length > 0 ? (
            articles.map((a) => (
              <tr key={a._id}>
                <td style={{ width: "120px", textAlign: "center" }}>
                  {a.image ? (
                    <img
                      src={`${STORAGE_URL}/${a.image}`}
                      alt={a.title}
                      style={{
                        width: "100px",
                        height: "auto",
                        borderRadius: "6px",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <span className="text-muted">No image</span>
                  )}
                </td>
                <td>{a.title}</td>
                <td>{a.category}</td>
                <td style={{ maxWidth: "200px" }}>
                  {a.description?.length > 80
                    ? a.description.slice(0, 80) + "..."
                    : a.description}
                </td>
                <td>{new Date(a.createdAt).toLocaleDateString()}</td>

                {/* ✅ Actions */}
                <td className="text-center">
                  <Button
                    size="sm"
                    variant="outline-primary"
                    className="me-2"
                    title="Edit"
                    onClick={() => {
                      setEditing(a);
                      setShowModal(true);
                    }}
                  >
                    <FaEdit />
                  </Button>

                  <Button
                    size="sm"
                    variant="outline-danger"
                    title="Delete"
                    onClick={() => handleDelete(a._id)}
                  >
                    <FaTrash />
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="text-center text-muted">
                No articles found
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* ✅ Modal (Create / Edit) */}
      {showModal && (
        <CreateArticleModal
          show={showModal}
          existing={editing}
          onHide={() => {
            setShowModal(false);
            setEditing(null);
          }}
          onSaved={() => {
            onRefresh();
            setShowModal(false);
            setEditing(null);
          }}
        />
      )}
    </>
  );
};

export default ArticlesList;
