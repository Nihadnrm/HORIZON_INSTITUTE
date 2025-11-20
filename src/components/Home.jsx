import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { dummyAlumni } from "../assets/DummyAlluminies"
// Import APIs
import { getcourseApi, getfacultyApi, getEventApi } from "../../services/AllApi";

const Home = () => {
    const [courses, setCourses] = useState([]);
    const [faculty, setFaculty] = useState([]);
    const [events, setEvents] = useState([]);

    useEffect(() => {
        handleGetCourses();
        handleGetFaculty();
        handleGetEvents();
    }, []);

    const handleGetCourses = async () => {
        const res = await getcourseApi();
        if (res.status === 200) setCourses(res.data);
    };

    const handleGetFaculty = async () => {
        const res = await getfacultyApi();
        if (res.status === 200) setFaculty(res.data);
    };

    const handleGetEvents = async () => {
        const res = await getEventApi();
        if (res.status === 200) setEvents(res.data);
    };

    return (
        <div className="animate-fade">
        <div className="w-full bg-white text-gray-800">

            {/* HERO */}
            <section className="bg-green-600 text-white py-20 px-4 sm:px-6 lg:px-10 text-center">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                    Welcome to Our College
                </h1>
                <p className="text-base sm:text-lg max-w-2xl mx-auto mb-4">
                    Shaping future leaders through quality education and real-world skills.
                </p>
                <Link
                    to="/about"
                    className="bg-white text-green-700 px-5 py-2 rounded-md shadow hover:bg-gray-100 transition font-semibold"
                >
                    More About Us →
                </Link>
            </section>

            {/* ABOUT */}
            <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-5xl mx-auto text-center">
                <h2 className="text-3xl sm:text-4xl font-semibold text-green-600 mb-4">
                    About Us
                </h2>
                <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed text-justify">
                    Our institution is dedicated to academic excellence, innovation, and student
                    success. We provide modern facilities, experienced faculty, and a nurturing
                    environment for learning.
                </p>
            </section>

            {/* COURSES */}
            <section className="py-16 bg-gray-100 px-4 sm:px-6 lg:px-10">
                <h2 className="text-3xl sm:text-4xl font-semibold text-center mb-10 text-green-600">
                    Popular Courses
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {courses.length > 0 ? (
                        courses.slice(0, 3).map((item, index) => (
                            <div
                                key={index}
                                className="bg-white border border-green-200 shadow-sm rounded-xl p-6 hover:shadow-lg transition"
                            >
                                <h3 className="text-xl font-semibold text-green-700">{item.title}</h3>
                                <p className="text-gray-600 mt-3 text-sm leading-relaxed text-justify">
                                    {item.description}
                                </p>
                                <p className="text-gray-800 mt-4 font-semibold">
                                    Duration: {item.duration}
                                </p>
                            </div>
                        ))
                    ) : (
                        <h3 className="text-center col-span-full text-gray-400">No Courses Added</h3>
                    )}
                </div>
            </section>

            {/* FACULTY */}
            <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
                <h2 className="text-3xl sm:text-4xl font-semibold text-center text-green-600 mb-10">
                    Our Faculty
                </h2>

                {faculty.length > 0 ? (
                    <div className="flex justify-center">
                        <div className="flex overflow-x-auto gap-6 pb-4 scroll-smooth max-w-full scrollbar-hide">

                            {faculty.slice(0, 3).map((item, index) => (
                                <div
                                    key={index}
                                    className="min-w-[230px] bg-green-50 border border-green-200 rounded-xl shadow-md p-5 text-center hover:shadow-xl transition"
                                >
                                    <img
                                        src={item.image}
                                        className="w-24 h-24 mx-auto rounded-full object-cover border-2 border-green-600"
                                        alt={item.name}
                                    />

                                    <h3 className="text-lg font-semibold text-green-700 mt-3">
                                        {item.name}
                                    </h3>

                                    <p className="text-gray-600 text-sm">{item.department}</p>
                                </div>
                            ))}

                        </div>
                    </div>
                ) : (
                    <p className="text-center text-gray-400">No Faculty Added</p>
                )}

                {faculty.length > 3 && (
                    <div className="text-center mt-8">
                        <Link
                            to="/faculty"
                            className="bg-green-600 text-white px-6 py-3 rounded-md shadow hover:bg-green-700"
                        >
                            View All Faculty →
                        </Link>
                    </div>
                )}
            </section>

            {/* EVENTS - CLOUD DESIGN */}
            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
                <h2 className="text-3xl sm:text-4xl font-semibold text-center text-green-600 mb-10">
                    Upcoming Events
                </h2>

                {events.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

                        {events.slice(0, 3).map((ev, index) => (
                            <div
                                key={index}
                                className="bg-white/90 backdrop-blur-sm shadow-xl rounded-3xl p-6 border border-green-200 relative hover:-translate-y-1 transition transform"
                            >
                                {/* Cloud floating element */}
                                <div className="absolute -top-4 -right-4 bg-green-600 text-white text-sm px-3 py-1 rounded-full shadow-md">
                                    {ev.date}
                                </div>

                                <h3 className="text-2xl font-bold text-green-700 mt-4">{ev.title}</h3>

                                <p className="text-gray-600 mt-3 text-justify leading-relaxed">
                                    {ev.description}
                                </p>


                            </div>
                        ))}

                    </div>
                ) : (
                    <p className="text-center text-gray-400">No Events Added</p>
                )}

                {events.length > 3 && (
                    <div className="text-center mt-10">
                        <Link
                            to="/events"
                            className="bg-green-600 text-white px-6 py-3 rounded-md shadow hover:bg-green-700"
                        >
                            View All Events →
                        </Link>
                    </div>
                )}
            </section>

            {/* ALUMNI SECTION */}
            <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
                <h2 className="text-3xl sm:text-4xl font-semibold text-center mb-10 text-green-600">
                    Our Alumni
                </h2>

                <div className="flex overflow-x-auto gap-6 pb-4 scroll-smooth scrollbar-hide justify-center">
                    {dummyAlumni.map((item, index) => (
                        <div
                            key={index}
                            className="min-w-[230px] bg-white border border-green-200 rounded-xl shadow-md p-5 text-center hover:shadow-lg transition"
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full object-cover border-2 border-green-500"
                            />

                            <h3 className="text-lg font-semibold text-green-700 mt-3">
                                {item.name}
                            </h3>

                            <p className="text-gray-600 text-sm">{item.course}</p>

                            <p className="text-gray-700 text-sm font-medium mt-1">
                                {item.role}
                            </p>

                            <p className="text-gray-600 text-xs mt-2 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>


            {/* CONTACT */}
            <section className="bg-green-600 text-white py-16 px-4 sm:px-6 lg:px-10 text-center">
                <h3 className="text-3xl sm:text-4xl font-semibold mb-4">
                    Contact Us
                </h3>

                <p className="max-w-xl mx-auto leading-relaxed mb-6">
                    Have queries or want to join our programs? We're here to help.
                </p>

                <Link to={'/contact'} className="bg-white text-green-700 font-semibold px-6 py-3 rounded-md shadow hover:bg-gray-100 transition">
                    Get in Touch
                </Link>
            </section>
        </div>
        </div>
    );
};

export default Home;
