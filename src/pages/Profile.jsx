import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

function StudentProfile() {
  const [resume, setResume] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const firebaseUID = localStorage.getItem("firebaseUID");

      const response = await axios.get(
  `$https://placeprobackend.onrender.com/api/users/${firebaseUID}`
);

      setUser(response.data.user);
    } catch (error) {
      console.error(error);
      alert("Failed to load profile");
    }
  };

  const handleUpload = async () => {
    if (!resume) {
      alert("Please select a resume");
      return;
    }

    try {
      const firebaseUID = localStorage.getItem("firebaseUID");

      const formData = new FormData();
      formData.append("resume", resume);

      const response = await axios.post(
  `$https://placeprobackend.onrender.com/api/users/upload-resume/${firebaseUID}`,
  formData,
  {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  }
);

      alert(response.data.message);

      // Refresh profile after upload
      fetchProfile();

    } catch (error) {
      console.error(error);
      alert("Resume upload failed");
    }
  };

  if (!user) {
    return (
      <div className="text-center py-20 text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="py-6">

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

        {/* Profile Header */}

        <div className="flex flex-col md:flex-row items-center gap-6">

          <img
            src={
              user.profileImage ||
              `https://ui-avatars.com/api/?name=${user.name}`
            }
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-blue-600"
          />

          <div>

            <h1 className="text-3xl font-bold">
              {user.name}
            </h1>

            <p className="text-gray-600 mt-2">
              MERN Stack Developer
            </p>

            <button className="mt-4 bg-blue-700 text-white px-6 py-2 rounded-lg hover:bg-blue-800">
              Edit Profile
            </button>

          </div>

        </div>

        {/* Profile Details */}

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <div>
            <h3 className="font-semibold">Email</h3>
            <p className="text-gray-600">
              {user.email}
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Phone</h3>
            <p className="text-gray-600">
              {user.phone || "Not Added"}
            </p>
          </div>

          <div>
            <h3 className="font-semibold">College</h3>
            <p className="text-gray-600">
              Periyar University
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Department</h3>
            <p className="text-gray-600">
              B.Sc Mathematics
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Skills</h3>
            <p className="text-gray-600">
              {user.skills.length > 0
                ? user.skills.join(", ")
                : "No Skills Added"}
            </p>
          </div>

          <div>
            <h3 className="font-semibold">CGPA / Percentage</h3>
            <p className="text-gray-600">
              79.84%
            </p>
          </div>

          {/* Resume Upload */}

          <div className="md:col-span-2 mt-6">

            <h3 className="font-semibold mb-3">
              Resume
            </h3>

            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setResume(e.target.files[0])}
              className="border p-2 rounded-lg w-full"
            />

            <button
              onClick={handleUpload}
              className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
            >
              Upload Resume
            </button>

            {resume && (
              <p className="mt-3 text-green-600">
                Selected: {resume.name}
              </p>
            )}

            
          </div>

        </div>

      </div>

    </div>
  );
}

export default StudentProfile;