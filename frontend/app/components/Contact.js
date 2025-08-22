'use client';

import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        alert("Thanks! Your message has been sent.");
        setForm({ name: '', email: '', message: '' });
      } else {
        alert("Oops! Something went wrong, please try again.");
      }
    } catch (error) {
      alert("Network error! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="container bg-[#C1E8FF] p-3 max-w-xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6 text-cyan-100 bg-cyan-800">Contact Me</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700">Name</label>
            <input
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-400 rounded-md shadow-sm px-4 py-2 focus:ring-cyan-500 focus:border-cyan-500"
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700">Email</label>
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-400 rounded-md shadow-sm px-4 py-2 focus:ring-cyan-500 focus:border-cyan-500"
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700">Message</label>
            <textarea
              name="message"
              rows="4"
              required
              value={form.message}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-400 rounded-md shadow-sm px-4 py-2 focus:ring-cyan-500 focus:border-cyan-500"
              disabled={loading}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`${
              loading ? 'bg-cyan-400' : 'bg-cyan-600 hover:bg-cyan-700'
            } text-white px-6 py-2 rounded-md transition-colors duration-300`}
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
