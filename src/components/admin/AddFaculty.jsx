import React, { useState } from "react";
import AdminLayout from "./AdminLayout";
import { addfacultyApi } from "../../../services/AllApi";

const AddFaculty = () => {
  const [addfaculty, setAddfaculty] = useState({
    name: "",
    department: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);

  const handleAddFaculty = async (e) => {
    e.preventDefault();

    // Simple validation
    if (!addfaculty.name || !addfaculty.department || !addfaculty.image) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await addfacultyApi(addfaculty);

      if (response.status === 200) {
        alert("Faculty added successfully");
        setAddfaculty({ name: "", department: "", image: "" });
      } else {
        alert("Something went wrong");
      }
    } catch (err) {
      console.log(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-semibold text-green-700 mb-6">
        Add Faculty
      </h1>

      <form
        onSubmit={handleAddFaculty}
        className="bg-white shadow-md border border-green-200 rounded-lg p-6 max-w-xl"
      >
        {/* Name */}
        <div className="mb-4">
          <label className="block text-green-700 mb-1 font-medium">
            Name
          </label>
          <input
            value={addfaculty.name}
            onChange={(e) =>
              setAddfaculty({ ...addfaculty, name: e.target.value })
            }
            className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Faculty name"
          />
        </div>

        {/* Department */}
        <div className="mb-4">
          <label className="block text-green-700 mb-1 font-medium">
            Department
          </label>
          <input
            value={addfaculty.department}
            onChange={(e) =>
              setAddfaculty({ ...addfaculty, department: e.target.value })
            }
            className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Ex: Computer Science"
          />
        </div>

        {/* Photo URL */}
        <div className="mb-4">
          <label className="block text-green-700 mb-1 font-medium">
            Photo URL
          </label>
          <input
            value={addfaculty.image}
            onChange={(e) =>
              setAddfaculty({ ...addfaculty, image: e.target.value })
            }
            className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="https://image.jpg"
          />
        </div>

        {/* Submit Button */}
        <button
          disabled={loading}
          className={`w-full py-3 rounded-md text-white font-semibold transition 
          ${
            loading
              ? "bg-green-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? "Adding..." : "Add Faculty"}
        </button>
      </form>
    </AdminLayout>
  );
};

export default AddFaculty;
