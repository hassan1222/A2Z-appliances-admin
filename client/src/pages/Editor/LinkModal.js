import React from 'react';

const LinkModal = ({ visible, onClose, onSubmit }) => {
  const [url, setUrl] = React.useState('');
  const [isNofollow, setIsNofollow] = React.useState(false);

  const handleSubmit = () => {
    onSubmit(url, isNofollow);
    onClose(); // Close modal after submission
  };

  if (!visible) return null;

  return (
    <div style={modalStyle}>
      <h2>Add Link</h2>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter the URL"
        style={inputStyle}
      />
      <div style={checkboxContainer}>
        <label style={checkboxLabel}>
          <input
            type="checkbox"
            checked={isNofollow}
            onChange={() => setIsNofollow(!isNofollow)}
            style={checkboxStyle}
          />
          Nofollow
        </label>
      </div>
      <button style={buttonStyle} onClick={handleSubmit}>Submit</button>
      <button style={buttonStyle} onClick={onClose}>Cancel</button>
    </div>
  );
};

// Styles for the modal
const modalStyle = {
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  padding: '20px',
  background: '#fff',
  border: '1px solid #ccc',
  borderRadius: '8px',
  zIndex: 1000,
  boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
  textAlign: 'center',
};

const inputStyle = {
  width: '100%',
  padding: '8px',
  marginBottom: '10px',
  border: '1px solid #ccc',
  borderRadius: '4px',
};

const checkboxContainer = {
  marginBottom: '10px',
};

const checkboxLabel = {
  display: 'flex',
  alignItems: 'center',
  gap: '5px',
};

const checkboxStyle = {
  appearance: 'auto', // Ensures checkbox is visible
  width: '16px',
  height: '16px',
};

const buttonStyle = {
  padding: '8px 12px',
  margin: '5px',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  backgroundColor: '#007bff',
  color: '#fff',
};

export default LinkModal;
