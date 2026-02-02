const Input = ({
  label,
  type = "text",
  placeholder,
  required,
  value,
  onChange,
}) => {
  return (
    <div className="floating-input">
      <label>
        {label}
        {required && <span>*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default Input;
