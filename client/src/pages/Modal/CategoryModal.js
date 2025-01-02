import { Modal } from 'flowbite-react';

const CategoryModal = ({
    show,
    onClose,
    title,
    actionButtonText,
    categoryName,
    setCategoryName,
    onAction,
  }) => {
    return (
      <Modal show={show} onClose={onClose}>
        <Modal.Header>{title}</Modal.Header>
        <Modal.Body>
          <div>
            <input
              type="text"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              className="block w-full p-2 border border-gray-300 rounded-lg"
              placeholder="Category name"
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            onClick={onAction}
            className="px-4 py-2 text-white bg-green-600 rounded-lg"
          >
            {actionButtonText}
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-white bg-gray-500 rounded-lg"
          >
            Cancel
          </button>
        </Modal.Footer>
      </Modal>
    );
  };

  export default CategoryModal;