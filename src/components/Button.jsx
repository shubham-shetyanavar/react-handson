// src/components/Button.jsx
function Button({ children, onClick, variant = "primary", type = "button" }) {
  const className = `btn ${variant === "secondary" ? "btn-secondary" : ""}`;

  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
    </button>
  );
}

export default Button;
