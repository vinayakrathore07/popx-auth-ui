import { useState } from "react";
import MobileContainer from "../components/MobileContainer";

const Account = () => {
  const user = JSON.parse(localStorage.getItem("popxUser"));
  const [avatar, setAvatar] = useState(
    localStorage.getItem("popxAvatar") ||
      "https://cdn-icons-png.flaticon.com/512/9815/9815472.png"
  );

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setAvatar(reader.result);
      localStorage.setItem("popxAvatar", reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <MobileContainer>
      <div className="account-wrapper">
        <div className="account-header">Account Settings</div>

        <div className="account-body">
          <div className="profile-section">
            <div className="avatar">
              <img src={avatar} alt="profile" />


              <label className="edit-avatar">
                📷
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
            </div>

            <div className="profile-info">
              <h4>{user?.name}</h4>
              <p className="email">{user?.email}</p>
            </div>
          </div>

          <p className="account-text">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
            Magna Aliquyam Erat. Sed Diam
          </p>
        </div>
      </div>
    </MobileContainer>
  );
};

export default Account;
