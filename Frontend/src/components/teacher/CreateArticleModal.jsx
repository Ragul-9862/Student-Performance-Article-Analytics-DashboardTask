import { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Swal from 'sweetalert2';
import API, { getCategoriesList } from '../../api/apiService';

const CreateArticleModal = ({ show, onHide, onSaved, existing }) => {
  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
    image: null,
  });

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (existing) {
      setForm({
        title: existing.title || '',
        category: existing.category || '',
        description: existing.description || '',
        image: null,
      });
    } else {
      setForm({ title: '', category: '', description: '', image: null });
    }
  }, [existing]);

  const fetchCategories = async () => {
    try {
      const res = await getCategoriesList();
      if (Array.isArray(res.data)) setCategories(res.data);
    } catch (err) {
      console.error('Failed to load categories', err);
      Swal.fire('Error', 'Failed to load categories list', 'error');
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') setForm({ ...form, image: files[0] });
    else setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('category', form.category);
      formData.append('description', form.description);
      if (form.image) formData.append('image', form.image);

      const token = localStorage.getItem('token');
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      };

      if (existing) {
        await API.put(`/articles/${existing._id}`, formData, { headers });
      } else {
        await API.post('/articles', formData, { headers });
      }

      Swal.fire({
        title: 'Success!',
        text: `Article ${existing ? 'updated' : 'created'} successfully.`,
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
      });

      onHide();
      onSaved();
    } catch (err) {
      console.error('Save error:', err);
      Swal.fire({
        title: 'Error!',
        text:
          err.response?.data?.message || 'Failed to save article. Please try again.',
        icon: 'error',
        confirmButtonText: 'OK',
      });
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{existing ? 'Edit Article' : 'Create Article'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          {/* Title */}
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter article title"
              required
            />
          </Form.Group>

          {/* ✅ Category Dropdown */}
          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="">-- Select a category --</option>
              {categories.map((c) => (
                <option key={c._id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Description */}
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter description"
              required
            />
          </Form.Group>

          {/* Image Upload */}
          <Form.Group className="mb-3">
            <Form.Label>Image</Form.Label>
            <Form.Control type="file" name="image" onChange={handleChange} />
            {existing?.image && (
              <img
                src={`http://localhost:5000/uploads/${existing.image}`}
                alt="preview"
                className="mt-2"
                style={{
                  width: '100%',
                  maxHeight: '200px',
                  borderRadius: '8px',
                }}
              />
            )}
          </Form.Group>

          <Button type="submit" variant="primary" className="w-100">
            {existing ? 'Update' : 'Create'} Article
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default CreateArticleModal;
