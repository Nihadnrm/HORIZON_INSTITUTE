import React, { useEffect, useState } from "react";
import { getfacultyApi } from "../../../services/AllApi";
import { deletefacultyApi } from "../../../services/AllApi";
import { useNavigate } from "react-router-dom";



const ListofFaculty = () => {

    const navigate = useNavigate();

    const [faculty, setFaculty] = useState([]);

    useEffect(() => {
        fetchFaculty();
    }, []);

    const fetchFaculty = async () => {
        const response = await getfacultyApi();
        if (response.status === 200) {
            setFaculty(response.data);
        } else {
            alert("Something went wrong");
        }

    };


    const handleDeleteFaculty = async (id) => {
        const response = await deletefacultyApi(id);
        if (response.status === 200) {
            alert("Faculty deleted successfully");
            fetchFaculty();
        } else {
            alert("Something went wrong");
        }


    }


    return (
        <div className="w-full bg-white min-h-screen p-6 sm:p-10">
            <button
                onClick={() => navigate("/admin")}
                className="mb-6 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded shadow-sm"
            >
                ← Back
            </button>

            <h1 className="text-3xl font-semibold text-green-700 mb-8">
                Faculty List
            </h1>

            <div className="overflow-x-auto rounded-lg shadow border border-gray-200">
                <table className="w-full text-left text-sm sm:text-base">
                    <thead className="bg-green-600 text-white">
                        <tr>
                            <th className="py-3 px-4">Photo</th>
                            <th className="py-3 px-4">Name</th>
                            <th className="py-3 px-4">Department</th>
                            <th className="py-3 px-4 text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {faculty.length > 0 ? (
                            faculty.map((item, index) => (
                                <tr
                                    key={index}
                                    className="border-b hover:bg-green-50 transition"
                                >
                                    <td className="py-3 px-4">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-12 h-12 rounded-full object-cover border"
                                        />
                                    </td>
                                    <td className="py-3 px-4 font-medium">{item.name}</td>
                                    <td className="py-3 px-4">{item.department}</td>
                                    <td className="py-3 px-4 text-center">
                                        <div className="flex justify-center gap-3">

                                            <button onClick={() => handleDeleteFaculty(item._id)} className="bg-red-600 text-white px-3 py-1 rounded-md text-sm hover:bg-red-700">
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan="4"
                                    className="text-center py-6 text-gray-500 text-base"
                                >
                                    No Faculty Found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ListofFaculty;
