import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const fetchUserData = async (email) => {
    try {
      const res = await fetch(`http://localhost:4000/api/auth/user/${email}`);
      const data = await res.json();
      if (res.ok) setUser(data.user);
      else console.error(data.error || "User not found");
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("User");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        fetchUserData(parsedUser.email);
      } catch (err) {
        console.error("Failed to parse user:", err);
      }
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleUpdate = () => navigate("/update-profile");

  return (
    <div className="profilePage">
      <div className="profileShell">
        <div className="profileHeader">
          <div>
            <h2 className="profileTitle">My Profile</h2>
            <p className="profileSub">
              Manage your details for <b>Rolex Cakes & Bakery</b>
            </p>
          </div>

          <button className="btnPrimary" onClick={handleUpdate}>
            Update Profile
          </button>
        </div>

        {user ? (
          <div className="profileGrid">
            {/* LEFT CARD */}
            <div className="profileCard">
              <div className="avatarWrap">
                <img
                  src={user.ProfileImg || "/img/image/user.jpg"}
                  alt="User"
                  className="avatar"
                />
              </div>

              <div className="nameBlock">
                <h3 className="name">{user.name}</h3>
                <p className="email">{user.email}</p>
              </div>

              <div className="badges">
                <span className="badge">Secure Account</span>
                <span className="badge soft">Customer</span>
              </div>
            </div>

            {/* RIGHT DETAILS */}
            <div className="detailsCard">
              <h3 className="sectionTitle">Account Details</h3>

              <div className="detailRow">
                <span className="label">Name</span>
                <span className="value">{user.name}</span>
              </div>

              <div className="detailRow">
                <span className="label">Email</span>
                <span className="value">{user.email}</span>
              </div>

              <div className="detailRow">
                <span className="label">Contact</span>
                <span className="value">{user.contactNumber}</span>
              </div>

              <div className="detailRow">
                <span className="label">Address</span>
                <span className="value">{user.address}</span>
              </div>

              <div className="noteBox">
                Tip: Keep your contact & address updated for faster delivery.
              </div>
            </div>
          </div>
        ) : (
          <div className="loadingBox">Loading user data...</div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;