import { useState } from "react";
import MobileContainer from "../components/MobileContainer";
import Input from "../components/Input";
import { useNavigate } from "react-router-dom";




const Login = () => {
  
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordValid = password.length >= 6;

  const isButtonEnabled = isEmailValid && isPasswordValid;

  return (
    <MobileContainer>
      <div className="auth-container">
        <h2 className="login-title">Signin to your PopX account</h2>

        <p className="login-subtext">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <Input
          label="Email Address"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {!isEmailValid && email.length > 0 && (
          <p className="error-text">Please enter a valid email address</p>
        )}

        <Input
          label="Password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {!isPasswordValid && password.length > 0 && (
          <p className="error-text">
            Minimum 6 characters required
          </p>
        )}

        <button
  className={isButtonEnabled ? "primary-btn" : "login-btn"}
  disabled={!isButtonEnabled}
  onClick={() => {
    const storedUser = JSON.parse(
      localStorage.getItem("popxUser")
    );

    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      navigate("/account");
    } else {
      alert("Invalid email or password");
    }
  }}
>
  Login
</button>

      </div>
    </MobileContainer>
  );
};

export default Login;
