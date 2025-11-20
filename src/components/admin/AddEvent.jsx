import React, { useState } from "react";
import AdminLayout from "./AdminLayout";
import { addEventApi } from "../../../services/AllApi";

const AddEvent = () => {
  const [addEvent, setAddEvent] = useState({
    title: "",
    date: "",
    description: "",
  });

  const handleAddEvent = async (e) => {
    e.preventDefault(); // prevent page reload

    const response = await addEventApi(addEvent);
    if (response.status === 200) {
      alert("Event added successfully");
      setAddEvent({ title: "", date: "", description: "" });
    } else {
      alert("Something went wrong");
    }
  };

  return (
    <AdminLayout>
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-semibold text-green-700 mb-6 text-center sm:text-left">
          Add Event
        </h1>

        <form
          onSubmit={handleAddEvent}
          className="bg-white shadow-sm border border-green-200 rounded-lg p-6 sm:p-8"
        >
          {/* TITLE */}
          <div className="mb-5">
            <label className="block text-green-700 mb-2 font-medium">
              Event Title
            </label>
            <input
              value={addEvent.title}
              onChange={(e) =>
                setAddEvent({ ...addEvent, title: e.target.value })
              }
              className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Enter event name"
            />
          </div>

          {/* DATE */}
          <div className="mb-5">
            <label className="block text-green-700 mb-2 font-medium">
              Event Date
            </label>
            <input
              type="date"
              value={addEvent.date}
              onChange={(e) =>
                setAddEvent({ ...addEvent, date: e.target.value })
              }
              className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* DESCRIPTION */}
          <div className="mb-6">
            <label className="block text-green-700 mb-2 font-medium">
              Description
            </label>
            <textarea
              value={addEvent.description}
              onChange={(e) =>
                setAddEvent({ ...addEvent, description: e.target.value })
              }
              className="w-full border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              rows="4"
              placeholder="Enter event details"
            ></textarea>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-md font-medium hover:bg-green-700 transition shadow"
          >
            Add Event
          </button>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AddEvent;
