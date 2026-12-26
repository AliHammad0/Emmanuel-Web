
import { Link } from "react-router-dom";
import image from "../assets/emmual aboutus.jpeg";

export default function About() {
  return (
    <section
      className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:py-24"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      <span className="text-sm font-bold tracking-widest text-[#C9A45C]">
        ABOUT THE FOUNDER
      </span>

      <div className="mt-8 grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">

        {/* Founder Image */}
        <div className="flex justify-center">
          <div className="w-full max-w-[380px] overflow-hidden rounded-3xl bg-gray-50 shadow-lg">
            <img
              src={image}
              alt="Emmanuel Eberechukwu J."
              className="block h-auto w-full object-contain"
            />
          </div>
        </div>

        {/* Founder Information */}
        <div>
          <h1 className="text-3xl font-bold leading-tight text-[#0A3D6F] sm:text-4xl">
            Meet Emmanuel Eberechukwu J.
          </h1>

          <h3 className="mt-5 font-semibold text-[#C9A45C]">
            Founder of ETechCore Solution
          </h3>

          <p className="mt-7 leading-8 text-gray-600">
            I am a man of faith, an entrepreneur, and a digital creator.
            My mission is to help people strengthen their faith, develop their
            mindset, grow their business, and achieve lasting success.
          </p>

          <p className="mt-5 leading-8 text-gray-600">
            Through ETechCore Solution, I help businesses grow with social
            media management, branding, graphics design, and website design.
            I also share faith-based content to inspire people to build with
            faith and grow with purpose.
          </p>

          <p className="mt-5 leading-8 text-gray-600">
            My vision is to raise a generation that succeeds in life and
            business without losing their faith in God.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-block rounded-lg bg-[#0A3D6F] px-7 py-4 font-semibold text-white transition hover:bg-[#1F6FE5]"
          >
            Connect With Me
          </Link>
        </div>
      </div>
    </section>
  );
}
