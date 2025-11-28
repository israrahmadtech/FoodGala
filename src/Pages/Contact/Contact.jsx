// src/pages/Contact.jsx
import { MapPin, Phone, Mail } from "lucide-react"
import toast from "react-hot-toast";
import { supabase } from "../../supabase-client";
import { useState } from "react";

function Contact() {
  const [loading, setLoading] = useState(false);

  async function handleContact(e) {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      toast.error("All fields are required!");
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase
        .from("contacts")
        .insert([{ name, email, subject, message }]);

      if (error) throw error;

      toast.success("Your message has been submitted!", { duration: 3000 });
      form.reset();
    } catch (err) {
      toast.error(err?.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  }


  return (
    <section className="w-full min-h-screen py-20 px-6 md:px-16 lg:px-24 flex flex-col items-center">
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold text-brown mb-2">
          Get In <span className="text-green">Touch</span>
        </h2>
        <p className="max-w-2xl text-brown mx-auto">
          We’d love to hear from you! Whether you have a question, feedback, or just want to say hello — feel free to reach out.
        </p>
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mb-16">
        <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-8 text-center border border-white/20">
          <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-green-500/10 rounded-full">
            <MapPin className="text-green-600 w-6 h-6" />
          </div>
          <h3 className="text-xl text-brown font-semibold mb-2">Our Location</h3>
          <p className="text-brown">Peshawar, Pakistan</p>
        </div>

        <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-8 text-center border border-white/20">
          <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-yellow-500/10 rounded-full">
            <Phone className="text-yellow-600 w-6 h-6" />
          </div>
          <h3 className="text-xl text-brown font-semibold mb-2">Call Us</h3>
          <p className="text-brown">+92 300 1234567</p>
        </div>

        <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-8 text-center border border-white/20">
          <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center bg-red-500/10 rounded-full">
            <Mail className="text-red-600 w-6 h-6" />
          </div>
          <h3 className="text-xl text-brown font-semibold mb-2">Email Us</h3>
          <p className="text-brown">contact@foodgala.com</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="w-full max-w-5xl bg-white/30 backdrop-blur-md p-10 rounded-3xl shadow-xl border border-white/20 mb-16">
        <h3 className="text-2xl font-semibold mb-6 text-center text-brown">Send Us a Message</h3>
        <form onSubmit={handleContact} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input name="name"
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-green-500 placeholder:text-white"
          />
          <input name="email"
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-green-500 placeholder:text-white"
          />
          <input name="subject"
            type="text"
            placeholder="Subject"
            className="w-full md:col-span-2 p-4 rounded-xl border border-gray-200 outline-none focus:border-green-500 placeholder:text-white"
          />
          <textarea name="message"
            placeholder="Your Message"
            rows="5"
            className="w-full md:col-span-2 p-4 rounded-xl border border-gray-200 outline-none focus:border-green-500 placeholder:text-white resize-none"
          ></textarea>
          <div className="md:col-span-2 flex justify-center">
            <button
              className="bg-green-500 hover:bg-green-600 transition-all duration-300 text-white font-semibold py-3 px-8 rounded-full shadow-md"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>

      {/* Map */}
      <div className="w-full max-w-6xl overflow-hidden rounded-3xl shadow-lg border border-white/20">
        <iframe
          title="Food Gala Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3310.013334158122!2d71.5249!3d33.9935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38decb25d6a1d1cd%3A0x5f5d4e0!2sPeshawar!5e0!3m2!1sen!2s!4v1692282397283"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </section>
  )
}

export default Contact
