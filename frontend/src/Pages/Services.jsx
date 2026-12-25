
import { Link } from "react-router-dom";
import {
  Megaphone,
  Palette,
  Globe,
  Award,
  MessageCircle,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const whatsappNumber = "2348162591575";

const services = [
  {
    icon: Megaphone,
    title: "Social Media Management",
    text: "Build your online presence, connect with your audience and grow your brand through professional social media management.",
    features: [
      "Instagram Management",
      "Facebook Management",
      "TikTok Management",
      "Threads Management",
      "Content Planning & Promotion",
    ],
    message: "Hello, I am interested in Social Media Management services.",
  },
  {
    icon: Palette,
    title: "Graphics Design & Branding",
    text: "Create a powerful and memorable brand identity with creative designs that make your business stand out.",
    features: [
      "Logo Design",
      "Flyers & Banners",
      "Business Cards",
      "Social Media Posts",
      "Complete Brand Identity",
    ],
    message: "Hello, I am interested in Graphics Design and Branding services.",
  },
  {
    icon: Globe,
    title: "Website Design",
    text: "Get a modern, professional and responsive website that helps your business grow and reach more customers.",
    features: [
      "Business Websites",
      "Personal Brand Websites",
      "Landing Pages",
      "Responsive Website Design",
      "Website Development",
    ],
    message: "Hello, I am interested in Website Design services.",
  },
  {
    icon: Award,
    title: "Mentorship & Faith Content",
    text: "Discover your purpose, strengthen your mindset and grow through faith, motivation and business guidance.",
    features: [
      "Faith-Based Content & Motivation",
      "Mindset & Purpose Mentorship",
      "Business Mentorship for Beginners",
      "Church & Youth Programs",
      "Business Seminars & Speaking",
    ],
    message: "Hello, I am interested in Mentorship and Faith Content services.",
  },
];

export default function Services() {
  const getWhatsAppLink = (message) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section
      className="bg-white py-20 md:py-24"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[#C9A45C] font-bold tracking-widest text-sm">
            WHAT I OFFER
          </span>

          <h1 className="text-3xl md:text-5xl font-bold text-[#0A3D6F] mt-4 leading-tight">
            Services That Help You Grow
          </h1>

          <p className="text-gray-500 leading-7 mt-5">
            From digital solutions to personal growth, I provide services
            designed to help individuals, entrepreneurs and businesses
            build their future with faith and purpose.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 gap-8 mt-16">

          {services.map(({ icon: Icon, title, text, features, message }) => (
            <div
              key={title}
              className="group p-7 md:p-9 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#C9A45C] transition duration-300"
            >
              {/* Icon */}
              <div className="bg-[#0A3D6F] text-[#C9A45C] w-16 h-16 rounded-xl flex items-center justify-center group-hover:bg-[#C9A45C] group-hover:text-[#071F38] transition duration-300">
                <Icon size={30} />
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-[#0A3D6F] mt-7">
                {title}
              </h2>

              {/* Description */}
              <p className="text-gray-500 leading-7 mt-4">
                {text}
              </p>

              {/* Features */}
              <ul className="space-y-3 mt-6">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-gray-600 text-sm"
                  >
                    <CheckCircle
                      size={18}
                      className="text-[#C9A45C] shrink-0 mt-0.5"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 mt-8">

                <a
                  href={getWhatsAppLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0A3D6F] hover:bg-[#071F38] text-white px-5 py-3 rounded-lg font-bold text-sm transition"
                >
                  Book Now
                  <ArrowRight size={17} />
                </a>

                <a
                  href={getWhatsAppLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#C9A45C] text-[#0A3D6F] hover:bg-[#C9A45C] px-5 py-3 rounded-lg font-bold text-sm transition"
                >
                  <MessageCircle size={17} />
                  Chat on WhatsApp
                </a>

              </div>
            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-20 bg-[#071F38] rounded-2xl p-8 md:p-14 text-center">
          <span className="text-[#C9A45C] font-bold tracking-widest text-sm">
            LET'S WORK TOGETHER
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
            Ready to Take the Next Step?
          </h2>

          <p className="text-gray-300 leading-7 max-w-2xl mx-auto mt-4">
            Whether you want to grow your business, build your brand,
            create a website or develop your purpose, I would love to
            connect with you.
          </p>

          <a
            href={getWhatsAppLink(
              "Hello Emmanuel, I would like to know more about your services."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C9A45C] hover:bg-[#B58B54] text-[#071F38] font-bold px-8 py-4 rounded-lg mt-8 transition"
          >
            <MessageCircle size={20} />
            Contact Me on WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}
