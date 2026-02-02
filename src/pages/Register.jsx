import { useState } from "react";
import MobileContainer from "../components/MobileContainer";
import Input from "../components/Input";
import { useNavigate } from "react-router-dom";





const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  // validations
  const isNameValid = form.name.trim().length > 0;
  const isPhoneValid = /^\d{10}$/.test(form.phone);
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  const isPasswordValid = form.password.length >= 6;

  const isFormValid =
    isNameValid && isPhoneValid && isEmailValid && isPasswordValid;

return (
  <MobileContainer>
    <div className="auth-container">

      {/* FORM CONTENT */}
      <div className="register-form">
        <h2 className="register-title">Create your PopX account</h2>

        <Input
          label="Full Name"
          required
          placeholder="Enter your full name"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />
        {!isNameValid && form.name.length > 0 && (
          <p className="error-text">Full name is required</p>
        )}

        <Input
          label="Phone number"
          required
          placeholder="Enter your phone number"
          value={form.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
        />
        {!isPhoneValid && form.phone.length > 0 && (
          <p className="error-text">Phone number must be 10 digits</p>
        )}

        <Input
          label="Email address"
          required
          placeholder="Enter your email address"
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
        />
        {!isEmailValid && form.email.length > 0 && (
          <p className="error-text">Please enter a valid email address</p>
        )}

        <Input
          label="Password"
          required
          type="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={(e) => handleChange("password", e.target.value)}
        />
        {!isPasswordValid && form.password.length > 0 && (
          <p className="error-text">Minimum 6 characters required</p>
        )}

        <Input
          label="Company name"
          placeholder="Enter your company name"
          value={form.company}
          onChange={(e) => handleChange("company", e.target.value)}
        />

        <div className="radio-group">
          <p>Are you an Agency?*</p>
          <div className="radio-options">
            <label>
              <input
                type="radio"
                name="agency"
                checked={form.agency === "yes"}
                onChange={() => handleChange("agency", "yes")}
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="agency"
                checked={form.agency === "no"}
                onChange={() => handleChange("agency", "no")}
              />
              No
            </label>
          </div>
        </div>
      </div>


        <button
          className={isFormValid ? "primary-btn register-btn" : "login-btn"}
          disabled={!isFormValid}
          onClick={() => {
            const userData = {
              name: form.name,
              phone: form.phone,
              email: form.email,
              password: form.password,
              company: form.company,
              agency: form.agency,
            };

            localStorage.setItem("popxUser", JSON.stringify(userData));
            navigate("/login");
          }}
        >
          Create Account
    </button>


    </div>
  </MobileContainer>
);

};

export default Register;
