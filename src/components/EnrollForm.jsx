import React, { useState } from "react";

const EnrollForm = () => {
  const [formData, setFormData] = useState({
    student_name: "",
    date_of_birth: "",
    gender: "male",
    apply_for_class: "",
    father_name: "",
    father_phone: "",
    father_occupation: "",
    mother_name: "",
    mother_phone: "",
    email: "",
    address: "",
    city: "",
    previous_school: "",
    last_class_passed: "",
    religion: "",
    nationality: "Indian",
    aadhaar_card: "",
  });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSuccess("");
    setError("");
    try {
      const res = await fetch("/api/public/enrollment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(
          "Enrollment submitted successfully! We will contact you soon.",
        );
        setFormData({
          student_name: "",
          date_of_birth: "",
          gender: "male",
          apply_for_class: "",
          father_name: "",
          father_phone: "",
          father_occupation: "",
          mother_name: "",
          mother_phone: "",
          email: "",
          address: "",
          city: "",
          previous_school: "",
          last_class_passed: "",
          religion: "",
          nationality: "Indian",
          aadhaar_card: "",
        });
      } else {
        const errs = Object.values(data.errors || {})
          .flat()
          .join(", ");
        setError(errs || data.message || "Something went wrong.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 flex items-center justify-center py-20 px-6">
      <div className="max-w-3xl w-full bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-8">
          Enroll Your Child
        </h2>

        {success && (
          <div className="bg-green-50 text-green-700 px-4 py-3 rounded-lg text-sm mb-4">
            ✅ {success}
          </div>
        )}
        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm mb-4">
            ❌ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Student Info */}
          <p className="font-semibold text-gray-700 border-b pb-2">
            🎓 Student Information
          </p>

          <div>
            <label className="block text-gray-700 mb-1 text-sm">
              Student Name *
            </label>
            <input
              type="text"
              name="student_name"
              value={formData.student_name}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1 text-sm">
                Date of Birth *
              </label>
              <input
                type="date"
                name="date_of_birth"
                value={formData.date_of_birth}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1 text-sm">
                Gender *
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1 text-sm">
                Apply For Class *
              </label>
              <input
                type="text"
                name="apply_for_class"
                value={formData.apply_for_class}
                onChange={handleChange}
                required
                placeholder="e.g. 5"
                className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1 text-sm">
                Religion
              </label>
              <input
                type="text"
                name="religion"
                value={formData.religion}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1 text-sm">
                Previous School
              </label>
              <input
                type="text"
                name="previous_school"
                value={formData.previous_school}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1 text-sm">
                Last Class Passed
              </label>
              <input
                type="text"
                name="last_class_passed"
                value={formData.last_class_passed}
                onChange={handleChange}
                placeholder="e.g. 4th"
                className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 mb-1 text-sm">
              Aadhaar Card Number
            </label>
            <input
              type="text"
              name="aadhaar_card"
              value={formData.aadhaar_card}
              onChange={handleChange}
              placeholder="e.g. 1234 5678 9012"
              maxLength="14"
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Parent Info */}
          <p className="font-semibold text-gray-700 border-b pb-2 pt-2">
            👨‍👩‍👧 Parent Information
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1 text-sm">
                Father Name *
              </label>
              <input
                type="text"
                name="father_name"
                value={formData.father_name}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1 text-sm">
                Father Phone *
              </label>
              <input
                type="tel"
                name="father_phone"
                value={formData.father_phone}
                onChange={handleChange}
                required
                className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 mb-1 text-sm">
              Father Occupation
            </label>
            <input
              type="text"
              name="father_occupation"
              value={formData.father_occupation}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1 text-sm">
                Mother Name
              </label>
              <input
                type="text"
                name="mother_name"
                value={formData.mother_name}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1 text-sm">
                Mother Phone
              </label>
              <input
                type="tel"
                name="mother_phone"
                value={formData.mother_phone}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 mb-1 text-sm">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Contact Info */}
          <p className="font-semibold text-gray-700 border-b pb-2 pt-2">
            📍 Contact Information
          </p>

          <div>
            <label className="block text-gray-700 mb-1 text-sm">
              Address *
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              rows={2}
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            ></textarea>
          </div>

          <div>
            <label className="block text-gray-700 mb-1 text-sm">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="text-center pt-2">
            <button
              type="submit"
              disabled={sending}
              className="bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-blue-600 transition disabled:opacity-50 font-medium"
            >
              {sending ? "Submitting..." : "Submit Enrollment Form"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EnrollForm;
