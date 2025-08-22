import { useState } from 'react';

function AddFriendModal({ onClose, onAddFriend }) {
  const [name, setName] = useState('');
  const [year, setYear] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!year.trim() || isNaN(year) || year.length > 4) newErrors.year = 'Valid year is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onAddFriend({ name, year, description });
    setName('');
    setYear('');
    setDescription('');
    setErrors({});
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Add Time Traveler</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-label="Traveler name"
              aria-invalid={!!errors.name}
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>
          <div className="form-group">
            <input
              type="text"
              placeholder="Year (e.g., 1843)"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              aria-label="Traveler year"
              aria-invalid={!!errors.year}
            />
            {errors.year && <span className="error">{errors.year}</span>}
          </div>
          <div className="form-group">
            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              aria-label="Traveler description"
              aria-invalid={!!errors.description}
            />
            {errors.description && <span className="error">{errors.description}</span>}
          </div>
          <div className="form-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit">Add</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddFriendModal;
