import React, { useEffect, useState } from "react";
import { getEventApi } from "../../services/AllApi";

const Events = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    handleGetEvents();
  }, []);

  const handleGetEvents = async () => {
    const response = await getEventApi();
    if (response.status === 200) {
      setEvents(response.data);
    }
  };

  return (
    <div className="animate-fade">
    <div className="w-full bg-white text-gray-800">

      {/* HEADER */}
      <section className="bg-green-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl font-bold">College Events</h1>
        <p className="text-lg max-w-2xl mx-auto mt-3">
          Stay updated with our latest happenings and activities.
        </p>
      </section>

      {/* EVENTS LIST */}
      <section className="py-16 px-4 sm:px-6 lg:px-20">
        <h2 className="text-3xl font-semibold text-green-600 mb-10 text-center">
          Upcoming Events
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {events.length > 0 ? (
            events.map((ev, index) => (
              <div
                key={index}
                className="bg-white/90 backdrop-blur-sm border border-green-200 shadow-xl rounded-3xl p-6 relative hover:-translate-y-1 transition transform"
              >
                {/* Floating date bubble */}
                <div className="absolute -top-4 -right-4 bg-green-600 text-white text-sm px-3 py-1 rounded-full shadow-md">
                  {ev.date}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-green-700 mt-4">
                  {ev.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mt-3 text-sm leading-relaxed text-justify">
                  {ev.description}
                </p>

                <button className="mt-4 text-green-700 font-semibold hover:underline">
                  Read More →
                </button>
              </div>
            ))
          ) : (
            <h3 className="text-center text-gray-400 col-span-full">
              No Events Available
            </h3>
          )}

        </div>
      </section>
    </div>
    </div>
  );
};

export default Events;
