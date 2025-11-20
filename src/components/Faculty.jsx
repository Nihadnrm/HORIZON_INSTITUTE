import React, { useEffect, useState } from "react";
import { getfacultyApi } from "../../services/AllApi";

const Faculty = () => {
  const [faculty, setFaculty] = useState([]);

  useEffect(() => {
    handleGetFaculty();
  }, []);

  const handleGetFaculty = async () => {
    const response = await getfacultyApi();
    if (response.status === 200) {
      setFaculty(response.data);
    }
  };

  return (
    <div className="animate-fade">
    <div className="w-full bg-white text-gray-800">

      {/* HEADER */}
      <section className="bg-green-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl font-bold">Our Faculty</h1>
        <p className="text-lg max-w-2xl mx-auto mt-3">
          Meet our experienced and dedicated teaching staff.
        </p>
      </section>

      {/* FACULTY LIST */}
      <section className="py-16 px-4 sm:px-6 lg:px-20">
        <h2 className="text-3xl font-semibold text-green-600 mb-10 text-center">
          Staff Members
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {faculty.length > 0 ? (
            faculty.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-green-200 shadow-sm rounded-lg p-6 text-center hover:shadow-md transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-2 border-green-600"
                />
                <h3 className="text-xl font-semibold text-green-700">{item.name}</h3>
                <p className="text-gray-600 mt-2">{item.department}</p>
              </div>
            ))
          ) : (
            <h3 className="text-center text-gray-400 col-span-full">
              No Faculty Added
            </h3>
          )}

        </div>
      </section>
      </div>
    </div>
  );
};

export default Faculty;
