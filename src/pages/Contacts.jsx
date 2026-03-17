import React, { useState } from "react";

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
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
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess("Message sent successfully! We will get back to you soon.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        setError(data.message || "Something went wrong.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">Contact Us</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold">School Address</h3>
              <p>123, Main Street, Shiamgir, India</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold">Email</h3>
              <p>info@sanskarschool.com</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold">Phone</h3>
              <p>+91 98765 43210</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold">Working Hours</h3>
              <p>Mon - Fri: 8:00 AM - 5:00 PM</p>
            </div>
          </div>
          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl shadow-lg space-y-4"
          >
            {success && (
              <div className="bg-green-50 text-green-700 px-4 py-3 rounded-lg text-sm">
                ✅ {success}
              </div>
            )}
            {error && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                ❌ {error}
              </div>
            )}
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number (optional)"
              className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-300"
            />
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
              className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-300"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={5}
              required
              className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-300"
            ></textarea>
            <button
              type="submit"
              disabled={sending}
              className="w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
            >
              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-4 text-center">
            Find Us Here
          </h3>
          <div className="w-full h-64 md:h-96 rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.123456789!2d79.123456!3d21.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd123456789abcd%3A0x1234567890abcdef!2sSanskar%20Public%20School!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              allowFullScreen=""
              loading="lazy"
              className="border-0"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
