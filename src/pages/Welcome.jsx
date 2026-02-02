import { useNavigate } from "react-router-dom";


const Welcome = () => {
  const navigate = useNavigate();

  return (

      <div className="welcome-wrapper">
        <div className="welcome-text">
          <h2>Welcome to PopX</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>

        <div className="welcome-buttons">
          <button
            className="primary-btn"
            onClick={() => navigate("/register")}
          >
            Create Account
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>

  );
};

export default Welcome;
