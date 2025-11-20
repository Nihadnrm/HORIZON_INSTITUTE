import React, { useState } from "react";
import { addContactApi } from "../../services/AllApi";

const Contact = () => {
  const [contact, setContact] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleAddMessage = async () => {
    if (!contact.name || !contact.email || !contact.message) {
      alert("Please fill all fields");
      return;
    }

    const response = await addContactApi(contact);
    if (response.status === 200) {
      alert("Message sent successfully");
      setContact({ name: "", email: "", message: "" });
    } else {
      alert("Something went wrong");
    }
  };

  return (
    <div className="animate-fade">
    <div className="w-full bg-white text-gray-800">

      {/* HEADER */}
      <section className="bg-green-600 text-white py-16 sm:py-20 px-4 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Contact Us</h1>
        <p className="text-base sm:text-lg max-w-2xl mx-auto mt-3">
          We're here to help — feel free to reach out anytime.
        </p>
      </section>

      {/* CONTACT FORM */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-20 max-w-3xl mx-auto w-full">
        <form className="bg-white border border-green-200 shadow-sm rounded-xl p-6 sm:p-8">

          {/* NAME */}
          <div className="mb-5">
            <label className="block mb-2 font-medium text-green-700 text-sm sm:text-base">
              Name
            </label>
            <input
              type="text"
              value={contact.name}
              onChange={(e) => setContact({ ...contact, name: e.target.value })}
              className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-green-500"
              placeholder="Enter your name"
            />
          </div>

          {/* EMAIL */}
          <div className="mb-5">
            <label className="block mb-2 font-medium text-green-700 text-sm sm:text-base">
              Email
            </label>
            <input
              type="email"
              value={contact.email}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
              className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-green-500"
              placeholder="Enter your email"
            />
          </div>

          {/* MESSAGE */}
          <div className="mb-6">
            <label className="block mb-2 font-medium text-green-700 text-sm sm:text-base">
              Message
            </label>
            <textarea
              rows="5"
              value={contact.message}
              onChange={(e) => setContact({ ...contact, message: e.target.value })}
              className="w-full px-4 py-2 sm:py-3 border border-gray-300 rounded-lg text-sm sm:text-base focus:ring-2 focus:ring-green-500"
              placeholder="Write your message..."
            ></textarea>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="button"
            onClick={handleAddMessage}
            className="w-full bg-green-600 text-white font-semibold py-3 sm:py-4 rounded-lg text-sm sm:text-base hover:bg-green-700 transition"
          >
            Send Message
          </button>

        </form>
      </section>
    </div>
    </div>
  );
};

export default Contact;
