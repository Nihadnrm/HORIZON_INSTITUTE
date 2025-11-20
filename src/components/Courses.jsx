import React, { useEffect, useState } from "react";
import { getcourseApi } from "../../services/AllApi";

const Courses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    handleGetCourses();
  }, []);

  const handleGetCourses = async () => {
    const response = await getcourseApi();
    if (response.status === 200) {
      setCourses(response.data);
    }
  };

  return (
    <div className="animate-fade">
    <div className="w-full bg-white text-gray-800">

      {/* HEADER */}
      <section className="bg-green-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl font-bold">Our Courses</h1>
        <p className="text-lg max-w-2xl mx-auto mt-3">
          Explore our academic programs designed to shape your future.
        </p>
      </section>

      {/* COURSES LIST */}
      <section className="py-16 px-4 sm:px-6 lg:px-20">
        <h2 className="text-3xl font-semibold text-green-600 mb-10 text-center">
          Available Courses
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {courses.length > 0 ? (
            courses.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-green-200 shadow-sm rounded-lg p-6 hover:shadow-md transition"
              >
                <h3 className="text-xl font-semibold text-green-700">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-1 font-semibold">
                  Duration: {item.duration}
                </p>

                <p className="text-gray-700 mt-4 text-sm text-justify leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))
          ) : (
            <h3 className="text-center text-gray-400 col-span-full">
              No Courses Added
            </h3>
          )}
        </div>
      </section>
      </div>
    </div>
  );
};

export default Courses;
