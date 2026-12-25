
import { Link } from "react-router-dom";
import { Mail, MessageCircle, ArrowRight } from "lucide-react";
import logo from "../assets/emmaanual.jpeg";

export default function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Me", path: "/about" },
    { name: "What I Do", path: "/what-i-do" },
    { name: "Services", path: "/services" },
    { name: "Blog & Inspiration", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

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
    <footer
      className="bg-[#071F38] text-white"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* BRAND */}
          <div>
            <Link to="/">
              <img
                src={logo}
                alt="ETechCore Solution"
                className="h-16 w-auto max-w-[190px] object-contain bg-white rounded-lg p-1"
              />
            </Link>

            <p className="text-gray-300 text-sm leading-7 mt-6">
              Inspiring people to build with faith, grow with purpose,
              and achieve lasting success.
            </p>

            <p className="text-[#C9A45C] font-semibold mt-5 text-sm">
              Building with Faith. Growing with Purpose.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 text-sm hover:text-[#C9A45C] transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Get In Touch
            </h3>

            <a
              href="mailto:etechcoresolution@gmail.com"
              className="flex items-start gap-3 text-gray-300 text-sm hover:text-[#C9A45C] transition mb-5"
            >
              <Mail
                size={19}
                className="text-[#C9A45C] shrink-0 mt-1"
              />
              <span className="break-all">
                etechcoresolution@gmail.com
              </span>
            </a>

            <a
              href="https://wa.me/2348162591575"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-gray-300 text-sm hover:text-[#C9A45C] transition"
            >
              <MessageCircle
                size={19}
                className="text-[#C9A45C] shrink-0"
              />
              08162591575
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-7 text-[#C9A45C] text-sm font-bold hover:text-white transition"
            >
              Contact Us <ArrowRight size={17} />
            </Link>
          </div>

          {/* SOCIAL MEDIA */}
          <div>
            <h3 className="text-lg font-bold mb-6">
              Follow Us
            </h3>

            <p className="text-gray-300 text-sm leading-7 mb-5">
              Follow our journey for faith, business inspiration,
              and personal growth.
            </p>

            <div className="flex flex-col gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 text-sm hover:text-[#C9A45C] transition"
                >
                  {social.name}
                  <span className="ml-2 text-[#C9A45C]">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* SCRIPTURE */}
        <div className="mt-14 pt-8 border-t border-white/10 text-center">
          <p className="text-lg md:text-xl text-gray-200 italic leading-8">
            "With God all things are possible."
          </p>

          <p className="text-[#C9A45C] text-xs font-bold tracking-widest mt-3">
            MATTHEW 19:26
          </p>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} ETechCore Solution. All Rights Reserved.
          </p>

          <p className="text-gray-400 text-sm">
            Built with{" "}
            <span className="text-[#C9A45C]">
              Faith & Purpose
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
