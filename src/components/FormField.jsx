import './FormField.css'

function FormField({ label, name, type = 'text', value, onChange, error, required, placeholder }) {
  return (
    <div className="form-field">
      <label htmlFor={name}>
        {label} {required && <span className="required">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? 'input-error' : ''}
      />
      {error && <span className="error-msg">{error}</span>}
    </div>
  )
}

export default FormField