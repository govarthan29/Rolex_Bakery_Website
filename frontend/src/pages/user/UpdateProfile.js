import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Profile.css";

const UpdateProfile = () => {
  const [formData, setFormData] = useState({
    name: "",
    password: "",
    contactNumber: "",
    address: "",
  });
  const [profileImage, setProfileImage] = useState(null);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("User");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setEmail(user.email);

      fetch(`http://localhost:4000/api/auth/user/${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.user) {
            setFormData({
              name: data.user.name || "",
              password: "",
              contactNumber: data.user.contactNumber || "",
              address: data.user.address || "",
            });
          }
        });
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => setProfileImage(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("password", formData.password);
    payload.append("contactNumber", formData.contactNumber);
    payload.append("address", formData.address);

    // ✅ DO NOT CHANGE (must match multer key)
    if (profileImage) payload.append("ProfileImg", profileImage);

    try {
      const res = await fetch(
        `http://localhost:4000/api/auth/user/update/${email}`,
        {
          method: "PUT",
          body: payload,
        }
      );

      const data = await res.json();
      if (res.ok) {
        toast.success("Profile updated successfully");
        navigate("/userProfile");
      } else {
        toast.error(data.error || "Update failed");
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Server error");
    }
  };

  return (
    <div className="profilePage">
      <div className="updateShell">
        <div className="updateHeader">
          <div>
            <h2 className="profileTitle">Update Profile</h2>
            <p className="profileSub">
              Update your details for <b>Rolex Cakes & Bakery</b>
            </p>
          </div>

          <button className="btnGhost" onClick={() => navigate("/userProfile")}>
            ← Back
          </button>
        </div>

        <form className="updateForm" onSubmit={handleSubmit}>
          <div className="formGrid">
            <div className="field">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>

            <div className="field">
              <label>New Password (optional)</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Leave empty to keep current password"
              />
            </div>

            <div className="field">
              <label>Contact Number</label>
              <input
                type="text"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                placeholder="07XXXXXXXX"
                required
              />
            </div>

            <div className="field">
              <label>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Delivery address"
                required
              />
            </div>

            <div className="field">
              <label>Profile Image</label>
              <input
                type="file"
                name="ProfileImg"
                accept="image/*"
                onChange={handleImageChange}
              />
              <p className="hintText">
                PNG/JPG • Recommended: square image
              </p>
            </div>
          </div>

          <div className="formActions">
            <button type="submit" className="btnPrimary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfile;