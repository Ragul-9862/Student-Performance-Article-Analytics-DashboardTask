import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import ProgressBar from 'react-bootstrap/ProgressBar';
import Form from 'react-bootstrap/Form';
import { getCategoriesList, createCategory } from '../../api/apiService';

const CategoriesList = ({ onSelect, selectedCategory }) => {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await getCategoriesList();
      // ✅ Expect an array of category objects
      if (Array.isArray(res.data)) {
        setCategories(res.data);
      } else {
        setCategories([]);
      }
    } catch (err) {
      console.error('Failed to load categories', err);
    }
  };

  const handleAddCategory = async () => {
    if (!newCategory.trim()) {
      alert('Enter a valid category');
      return;
    }
    try {
      await createCategory({ name: newCategory });
      setNewCategory('');
      await fetchCategories();
    } catch (err) {
      console.error('Error adding category', err);
      alert('Failed to add category (maybe already exists)');
    }
  };

  return (
    <div style={{ padding: '16px', borderRadius: '12px' }}>
      {/* Add Category Input */}
      <div className="d-flex gap-2 mb-3">
        <Form.Control
          size="sm"
          placeholder=" Add new category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />
        <Button size="sm" variant="primary" onClick={handleAddCategory}>
          Add
        </Button>
      </div>

      {/* Display Categories */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {categories.length > 0 ? (
          categories.map((c, i) => {
            const isSelected = selectedCategory === c.name;
            const progressValue = 100;
            const colorVariants = ['success', 'info', 'warning', 'danger', 'primary', 'secondary'];
            const color = colorVariants[i % colorVariants.length];

            return (
              <div
                key={c._id}
                onClick={() => onSelect(c.name)}
                style={{
                  cursor: 'pointer',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  transition: '0.3s',
                  boxShadow: isSelected
                    ? '0 0 12px rgba(0,123,255,0.4)'
                    : '0 1px 4px rgba(0,0,0,0.1)',
                  transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                }}
              >
                <ProgressBar
                  now={progressValue}
                  label={c.name}
                  variant={color}
                  animated={isSelected}
                  style={{
                    height: '28px',
                    fontWeight: '500',
                    color: isSelected ? '#fff' : '#333',
                  }}
                />
              </div>
            );
          })
        ) : (
          <p className="text-muted text-center m-0">No categories yet...</p>
        )}
      </div>
    </div>
  );
};

export default CategoriesList;
