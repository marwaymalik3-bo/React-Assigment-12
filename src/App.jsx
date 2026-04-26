import { useState } from "react";
import InputField from "./InputField";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // ✅ Validation Function
  const validate = (name, value) => {
    let error = "";

    if (name === "name") {
      if (!value) error = "Name is required";
      else if (value.length < 3) error = "Minimum 3 characters";
    }

    if (name === "email") {
      if (!value) error = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(value))
        error = "Enter a valid email";
    }

    if (name === "password") {
      if (!value) error = "Password is required";
      else if (value.length < 6)
        error = "Minimum 6 characters";
    }

    if (name === "confirmPassword") {
      if (!value) error = "Confirm your password";
      else if (value !== formData.password)
        error = "Passwords do not match";
    }

    if (name === "agree") {
      if (!value) error = "You must agree";
    }

    return error;
  };

  // ✅ Handle Change (Real-time validation)
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    setFormData({ ...formData, [name]: fieldValue });

    const error = validate(name, fieldValue);
    setErrors({ ...errors, [name]: error });
  };

  // ✅ Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    Object.keys(formData).forEach((key) => {
      newErrors[key] = validate(key, formData[key]);
    });

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some(
      (err) => err !== ""
    );

    if (!hasError) {
      setSuccess("Registration Successful 🎉");
    } else {
      setSuccess("");
    }
  };

  // ✅ Disable Button
  const isDisabled =
    Object.values(errors).some((err) => err) ||
    !formData.name ||
    !formData.email ||
    !formData.password ||
    !formData.confirmPassword ||
    !formData.agree;

  return (
    <div className="container">
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <InputField
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />

        <InputField
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />

        <InputField
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />

        <InputField
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <div className="checkbox">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
          />
          <label>I agree to terms</label>
          {errors.agree && <p className="error">{errors.agree}</p>}
        </div>

        <button disabled={isDisabled}>Submit</button>

        {success && <p className="success">{success}</p>}
      </form>
    </div>
  );
}

export default App;