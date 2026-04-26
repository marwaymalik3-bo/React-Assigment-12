function InputField({
  label,
  type = "text",
  name,
  value,
  onChange,
  error,
}) {
  return (
    <div className="input-group">
      <label>{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={error ? "error-border" : ""}
      />
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default InputField;