import React, { useState, useEffect } from "react";
import axios from "axios";

const Profile: React.FC = () => {

  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    pincode: "",
    address: "",
    city: "",
    state: "",
    profileImage: ""
  });

  const [profileImage, setProfileImage] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {

    if (!isEditing) return;

    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });

  };


  useEffect(() => {

    const fetchProfile = async () => {

      try {

        const res = await axios.get("http://localhost:5000/api/profile/1");

        if (res.data) {

          setProfile({
            firstName: res.data.first_name,
            lastName: res.data.last_name,
            mobile: res.data.mobile,
            pincode: res.data.pincode,
            address: res.data.address,
            city: res.data.city,
            state: res.data.state,
            profileImage: res.data.profile_image
          });

          setProfileImage(res.data.profile_image);

        }

      } catch (error) {

        console.log("No profile found");

      }

    };

    fetchProfile();

  }, []);


  const handleEdit = () => {
    setIsEditing(true);
  };


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    if (e.target.files) {
      setSelectedFile(e.target.files[0]);
    }

  };

  

  const uploadImage = async () => {

    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("image", selectedFile);

    try {

      const res = await axios.post(
        "http://localhost:5000/api/profile/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      setProfileImage(res.data.imageUrl);

      setProfile({
        ...profile,
        profileImage: res.data.imageUrl
      });

    } catch (error) {

      console.log("Upload failed");

    }

  };

  

  const deleteImage = async () => {

    if (!profileImage) return;

    const imageName = profileImage.split("/").pop();

    try {

      await axios.delete(
        `http://localhost:5000/api/profile/image/${imageName}`
      );

      setProfileImage("");
      setSelectedFile(null);

      setProfile({
        ...profile,
        profileImage: ""
      });

    } catch (error) {

      console.log("Delete failed");

    }

  };

   //  Save Profile

  const handleSave = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/profile",
        {
          ...profile,
          profileImage
        }
      );

      if (res.status === 201) {

        alert("Profile saved successfully!");
        setIsEditing(false);

      }

    } catch (error) {

      alert("Error saving profile");

    }

  };

  return (

    <div className="container py-5">

      <div className="card shadow p-4">

        {/* PROFILE IMAGE */}

        <div className="text-center mb-4">

          {profileImage ? (

            <img
              src={profileImage}
              alt="profile"
              style={{
                width: "200px",
                height: "200px",
                borderRadius: "50%",
                objectFit: "cover"
              }}
            />

          ) : (

            <i
              className="bi bi-person-circle"
              style={{ fontSize: "200px" }}
            ></i>

          )}

          {isEditing && (

            <div className="mt-3">

              <input
                type="file"
                onChange={handleFileChange}
                className="form-control mb-2"
              />

              <button
                className="btn btn-outline-dark btn-sm me-2"
                onClick={uploadImage}
              >
                Upload Picture
              </button>

              <button
                className="btn btn-outline-danger btn-sm"
                onClick={deleteImage}
              >
                Delete Picture
              </button>

            </div>

          )}

        </div>

        {/* PROFILE FORM */}

        <div className="row g-3">

          <div className="col-md-6">
            <label className="form-label">First Name</label>
            <input
              name="firstName"
              value={profile.firstName}
              onChange={handleChange}
              disabled={!isEditing}
              className="form-control"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Last Name</label>
            <input
              name="lastName"
              value={profile.lastName}
              onChange={handleChange}
              disabled={!isEditing}
              className="form-control"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Mobile Number</label>
            <input
              name="mobile"
              value={profile.mobile}
              onChange={handleChange}
              disabled={!isEditing}
              className="form-control"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Pincode</label>
            <input
              name="pincode"
              value={profile.pincode}
              onChange={handleChange}
              disabled={!isEditing}
              className="form-control"
            />
          </div>

          <div className="col-12">
            <label className="form-label">Address</label>
            <textarea
              name="address"
              value={profile.address}
              onChange={handleChange}
              disabled={!isEditing}
              className="form-control"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">City</label>
            <input
              name="city"
              value={profile.city}
              onChange={handleChange}
              disabled={!isEditing}
              className="form-control"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">State</label>
            <input
              name="state"
              value={profile.state}
              onChange={handleChange}
              disabled={!isEditing}
              className="form-control"
            />
          </div>

        </div>


        <div className="text-center mt-4">

          <button
            className="btn btn-dark me-2"
            onClick={handleEdit}
          >
            Edit Profile
          </button>

          <button
            className="btn btn-success"
            onClick={handleSave}
          >
            Save Profile
          </button>

        </div>

      </div>

    </div>

  );

};

export default Profile;