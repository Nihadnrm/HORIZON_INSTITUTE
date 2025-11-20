import React, { useState } from "react";
import AdminLayout from "./AdminLayout";
import { addcourseApi } from "../../../services/AllApi";

const AddCourse = () => {
  const [data, setData] = useState({
    title: "",
    description: "",
    duration: "",
  });

  const [loading, setLoading] = useState(false);

  const handleAddCourse = async (e) => {
    e.preventDefault();

    if (!data.title || !data.description || !data.duration) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await addcourseApi(data);

      if (response.status === 200) {
        alert("Course added successfully");

        setData({ title: "", description: "", duration: "" });
      } else {
        alert("Something went wrong");
      }
    } catch (err) {
      console.log(err);
      alert("Server error while adding course");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-semibold text-green-700 mb-6">
        Add Course
      </h1>

      <form
        onSubmit={handleAddCourse}
        className="bg-white shadow-md border border-green-200 rounded-lg p-6 max-w-xl"
      >
        {/* Course Title */}
        <div className="mb-4">
          <label className="block text-green-700 mb-1 font-medium">
            Course Title
          </label>
          <input
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Enter course name"
          />
        </div>

        {/* Duration */}
        <div className="mb-4">
          <label className="block text-green-700 mb-1 font-medium">
            Duration
          </label>
          <input
            value={data.duration}
            onChange={(e) => setData({ ...data, duration: e.target.value })}
            className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Ex: 3 Years"
          />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-green-700 mb-1 font-medium">
            Description
          </label>
          <textarea
            value={data.description}
            onChange={(e) =>
              setData({ ...data, description: e.target.value })
            }
            className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            rows="4"
            placeholder="Short course description"
          ></textarea>
        </div>

        <button
          disabled={loading}
          className={`w-full py-3 rounded-md text-white font-semibold transition 
            ${loading ? "bg-green-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}
          `}
        >
          {loading ? "Adding..." : "Add Course"}
        </button>
      </form>
    </AdminLayout>
  );
};

export default AddCourse;
