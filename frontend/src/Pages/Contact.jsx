
import { useState } from "react";
import {
  Mail,
  MessageCircle,
  Send,
  CheckCircle,
  Target,
  LoaderCircle,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://emmanuel-web-backend.vercel.app"
).replace(/\/$/, "");

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSuccess("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/contacts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message || "Unable to send your message."
        );
      }

      setSuccess(
        data.message ||
          "Thank you! Your message has been sent successfully."
      );

      setForm(initialForm);
    } catch (err) {
      console.error("CONTACT FORM ERROR:", err);

      setError(
        err.message ||
          "Unable to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/etechcoresolution",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61586192523593",
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@etechcore",
    },
    {
      name: "Threads",
      url: "https://www.threads.com/@etechdigitalsolution",
    },
  ];

  return (
    <div className="bg-white text-[#071F38] font-[Arial]">

      {/* CONTACT SECTION */}
      <section id="contact-form" className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20">

            {/* LEFT CONTENT */}
            <div>
              <span className="text-[#B58B54] font-bold uppercase tracking-[3px] text-sm">
                Let's Grow Together
              </span>

              <h2 className="text-3xl md:text-5xl font-bold mt-5 mb-6 leading-tight">
                Ready to Take the
                <span className="block text-[#B58B54]">
                  Next Step?
                </span>
              </h2>

              <p className="text-gray-600 leading-8 mb-10">
                Have a project in mind, need professional support, or want
                to learn more about our services? Send us a message.
                We would love to hear from you.
              </p>

              {/* EMAIL */}
              <div className="flex items-center gap-5 mb-7">
                <div className="w-14 h-14 bg-[#071F38] rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="text-[#C9A45C]" size={25} />
                </div>

                <div>
                  <h3 className="font-bold text-lg">Email Us</h3>
                  <a
                    href="mailto:etechcoresolution@gmail.com"
                    className="text-gray-600 hover:text-[#B58B54] break-all"
                  >
                    etechcoresolution@gmail.com
                  </a>
                </div>
              </div>

              {/* WHATSAPP */}
              <div className="flex items-center gap-5 mb-10">
                <div className="w-14 h-14 bg-[#071F38] rounded-xl flex items-center justify-center shrink-0">
                  <MessageCircle
                    className="text-[#C9A45C]"
                    size={25}
                  />
                </div>

                <div>
                  <h3 className="font-bold text-lg">WhatsApp</h3>
                  <a
                    href="https://wa.me/2348162591575"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-600 hover:text-[#B58B54]"
                  >
                    Chat With Us
                  </a>
                </div>
              </div>

              {/* SOCIAL LINKS */}
              <div>
                <h3 className="font-bold text-lg mb-4">
                  Follow Us
                </h3>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-3 rounded-lg border border-gray-200 text-sm font-semibold hover:bg-[#071F38] hover:text-white hover:border-[#071F38] transition"
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-xl p-7 md:p-10">
              <h3 className="text-2xl font-bold mb-2">
                Send Us a Message
              </h3>

              <p className="text-gray-500 text-sm mb-8">
                Fill out the form below and we will get back to you.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* NAME */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                    maxLength={50}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    disabled={loading}
                    className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-[#C9A45C] transition disabled:opacity-60"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    disabled={loading}
                    className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-[#C9A45C] transition disabled:opacity-60"
                  />
                </div>

                {/* SERVICE */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Select a Service *
                  </label>

                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-[#C9A45C] transition text-gray-700 disabled:opacity-60"
                  >
                    <option value="">Choose a service</option>
                    <option value="Social Media Management">
                      Social Media Management
                    </option>
                    <option value="Graphics Design & Branding">
                      Graphics Design & Branding
                    </option>
                    <option value="Website Design">
                      Website Design
                    </option>
                    <option value="Mentorship & Faith Content">
                      Mentorship & Faith Content
                    </option>
                  </select>
                </div>

                {/* MESSAGE */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Your Message *
                  </label>

                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    minLength={5}
                    maxLength={2000}
                    rows={5}
                    placeholder="Tell us about your requirements..."
                    disabled={loading}
                    className="w-full px-4 py-4 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-[#C9A45C] transition resize-none disabled:opacity-60"
                  />
                </div>

                {/* SUCCESS */}
                {success && (
                  <div
                    role="status"
                    className="flex items-start gap-3 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl text-sm"
                  >
                    <CheckCircle size={20} className="shrink-0" />
                    {success}
                  </div>
                )}

                {/* ERROR */}
                {error && (
                  <div
                    role="alert"
                    className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-sm"
                  >
                    {error}
                  </div>
                )}

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#071F38] hover:bg-[#0A3D6F] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition"
                >
                  {loading ? (
                    <>
                      <LoaderCircle
                        size={19}
                        className="animate-spin"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#071F38] py-16 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <Target className="text-[#C9A45C] mx-auto mb-5" size={38} />

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Building with Faith.
            <span className="block text-[#C9A45C]">
              Growing with Purpose.
            </span>
          </h2>

          <p className="text-gray-300 leading-7 mb-8">
            With God all things are possible. — Matthew 19:26
          </p>

          <a
            href="https://wa.me/2348162591575"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-[#C9A45C] hover:bg-[#B58B54] text-[#071F38] font-bold px-8 py-4 rounded-lg transition"
          >
            Let's Talk
            <MessageCircle size={19} />
          </a>
        </div>
      </section>
    </div>
  );
}
