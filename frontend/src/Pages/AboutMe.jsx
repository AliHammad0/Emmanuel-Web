
import { Link } from "react-router-dom";
import image from "../assets/emmual aboutus.jpeg";

export default function About() {
  return (
    <section
      className="max-w-7xl mx-auto px-6 py-24"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      <span className="text-[#C9A45C] font-bold tracking-widest text-sm">
        ABOUT THE FOUNDER
      </span>

      <div className="grid md:grid-cols-2 gap-14 items-center mt-8">

        {/* Founder Image */}
        <div className="w-full h-[350px] sm:h-[450px] md:h-[520px] overflow-hidden rounded-3xl shadow-lg">
          <img
            src={image}
            alt="Emmanuel Eberechukwu J."
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Founder Information */}
        <div>
          <h1 className="text-4xl font-bold text-[#0A3D6F]">
            Meet Emmanuel Eberechukwu J.
          </h1>

          <h3 className="text-[#C9A45C] font-semibold mt-5">
            Founder of ETechCore Solution
          </h3>

          <p className="text-gray-600 leading-8 mt-7">
            I am a man of faith, an entrepreneur, and a digital creator.
            My mission is to help people strengthen their faith, develop their
            mindset, grow their business, and achieve lasting success.
          </p>

          <p className="text-gray-600 leading-8 mt-5">
            Through ETechCore Solution, I help businesses grow with social
            media management, branding, graphics design, and website design.
            I also share faith-based content to inspire people to build with
            faith and grow with purpose.
          </p>

          <p className="text-gray-600 leading-8 mt-5">
            My vision is to raise a generation that succeeds in life and
            business without losing their faith in God.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-8 bg-[#0A3D6F] text-white px-7 py-4 rounded-lg font-semibold hover:bg-[#C9A45C] transition"
          >
            Connect With Me
          </Link>
        </div>

      </div>
    </section>
  );
}
