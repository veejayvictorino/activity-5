// src/components/LoginModal.jsx
import React from "react";

const LoginModal = ({ isOpen, onClose, email, password }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-[400px]">
        <h2 className="text-xl font-bold mb-4 text-[#FF725E]">Login Successful</h2>
        <p className="mb-2"><strong>Email:</strong> {email}</p>
        <p className="mb-4"><strong>Password:</strong> {password}</p>
        <button
          onClick={onClose}
          className="mt-4 w-full bg-[#FF725E] text-white py-2 rounded hover:bg-[#ff5e4b] transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default LoginModal;
