import React, { useEffect, useState } from "react";
import { getEventApi, deleteEventApi } from "../../../services/AllApi";
import { useNavigate } from "react-router-dom";

const ListofEvent = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const response = await getEventApi();
    if (response.status === 200) {
      setEvents(response.data);
    } else {
      console.log("Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    const response = await deleteEventApi(id);
    if (response.status === 200) {
      alert("Event deleted successfully");
      fetchEvents();
    } else {
      alert("Something went wrong");
    }
  };

  return (
    <div className="w-full bg-white min-h-screen p-6 sm:p-10">

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate("/admin")}
        className="mb-6 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded shadow-sm"
      >
        ← Back
      </button>

      {/* HEADER */}
      <h1 className="text-3xl font-semibold text-green-700 mb-8 text-center sm:text-left">
        Events List
      </h1>

      {/* TABLE WRAPPER */}
      <div className="overflow-x-auto rounded-lg shadow border border-gray-200">
        <table className="w-full text-left text-sm sm:text-base">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Description</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {events.length > 0 ? (
              events.map((item, index) => (
                <tr key={index} className="border-b hover:bg-green-50 transition">
                  <td className="py-3 px-4 font-medium">{item.title}</td>
                  <td className="py-3 px-4">{item.date}</td>

                  <td className="py-3 px-4 max-w-xs sm:max-w-sm">
                    <p className="text-gray-700 truncate sm:whitespace-normal">
                      {item.description}
                    </p>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <div className="flex justify-center gap-3">
                      <button className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700">
                        Update
                      </button>

                      <button
                        onClick={() => handleDelete(item._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded-md text-sm hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center text-gray-500 py-6 text-base">
                  No Events Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default ListofEvent;
