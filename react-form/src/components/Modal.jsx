function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <button onClick={onClose} style={closeBtn}>X</button>
        {children}
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  fontSize: "60px",
};

const modalStyle = {
  background: "white",
  padding: "20px",
  margin: "100px auto",
  width: "300px",
  borderRadius: "8px",
  fontSize: "30px",
};

const closeBtn = {
  float: "right",
  cursor: "pointer",
};

export default Modal;
