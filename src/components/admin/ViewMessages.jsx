import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import { getContactApi } from "../../../services/AllApi";

const ViewMessages = () => {
  const [messages, setMessages] = useState([]);

  // Fetch messages on page load
  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    const response = await getContactApi();
    if (response.status === 200) {
      setMessages(response.data); // store backend data
    }
  };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-semibold text-green-700 mb-6">
        Messages
      </h1>

      <div className="bg-white shadow-sm border border-green-200 rounded-lg p-4 sm:p-6 max-w-3xl w-full">

        {/* If no messages */}
        {messages.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No Messages Yet</p>
        ) : (
          <div className="space-y-4">

            {messages.map((msg, index) => (
              <div
                key={index}
                className="border-b last:border-b-0 p-4 rounded hover:bg-green-50 transition"
              >
                <h3 className="font-semibold text-green-700 text-lg">
                  {msg.name}
                </h3>

                <p className="text-sm text-gray-600">{msg.email}</p>

                <p className="mt-2 text-gray-700 text-sm sm:text-base leading-relaxed">
                  {msg.message}
                </p>
              </div>
            ))}

          </div>
        )}

      </div>
    </AdminLayout>
  );
};

export default ViewMessages;
