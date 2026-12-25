
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Target,
  Star,
  Heart,
  Sparkles,
  MoveUpRight,
} from "lucide-react";

import image from "../assets/emmanual logo.jpeg";

export default function Home() {
  const goals = [
    {
      icon: ShieldCheck,
      title: "Strengthen Your Faith",
      text: "Build a stronger relationship with God and live with faith every day.",
    },
    {
      icon: Target,
      title: "Develop Your Mindset",
      text: "Develop a positive mindset that helps you move forward with purpose.",
    },
    {
      icon: TrendingUp,
      title: "Grow Your Business",
      text: "Turn your ideas and vision into meaningful business growth.",
    },
    {
      icon: Star,
      title: "Achieve Lasting Success",
      text: "Create a successful life built on purpose, values, and consistency.",
    },
  ];

  return (
    <main className="overflow-hidden bg-white" style={{ fontFamily: "Arial, sans-serif" }}>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#071F38] text-white">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#C9A45C]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 lg:py-32 grid md:grid-cols-2 gap-14 lg:gap-20 items-center">

          <div>
            <div className="inline-flex items-center gap-2 border border-[#C9A45C]/40 bg-white/5 rounded-full px-4 py-2">
              <Sparkles size={15} className="text-[#D5AF69]" />
              <span className="text-[#E0BD78] uppercase tracking-[3px] text-[10px] sm:text-xs font-bold">
                Welcome to ETechCore Solution
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.15] mt-8">
              Faith.
              <span className="block text-[#D5AF69]">
                Entrepreneurship.
              </span>
              Success.
            </h1>

            <div className="w-20 h-1 bg-[#C9A45C] mt-7 rounded-full" />

            <p className="text-gray-300 mt-7 leading-8 max-w-xl text-base md:text-lg">
              Building with Faith. Growing with Purpose. Inspiring people to
              strengthen their faith, grow their businesses, and achieve
              lasting success.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <Link
                to="/about"
                className="inline-flex items-center justify-center bg-[#C9A45C] text-[#071F38] px-7 py-4 rounded-lg font-bold hover:bg-white transition duration-300 shadow-lg"
              >
                Let's Grow Together
                <ArrowRight className="ml-2" size={18} />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center border border-white/40 px-7 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#071F38] transition duration-300"
              >
                Explore Services
              </Link>
            </div>

            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
              <div>
                <p className="text-[#D5AF69] font-bold text-xl">Faith</p>
                <p className="text-gray-400 text-sm mt-1">Strong Foundation</p>
              </div>

              <div>
                <p className="text-[#D5AF69] font-bold text-xl">Growth</p>
                <p className="text-gray-400 text-sm mt-1">Purposeful Living</p>
              </div>

              <div>
                <p className="text-[#D5AF69] font-bold text-xl">Success</p>
                <p className="text-gray-400 text-sm mt-1">Lasting Impact</p>
              </div>
            </div>
          </div>

          {/* FOUNDER IMAGE */}
          <div className="relative flex justify-center md:justify-end">
            <div className="absolute inset-4 sm:inset-8 border-2 border-[#C9A45C] rounded-[35px] rotate-6" />

            <div className="relative w-full max-w-md">
              <div className="absolute -inset-3 rounded-[35px] bg-[#C9A45C]/20 blur-xl" />

              <img
                src={image}
                alt="Emmanuel Eberechukwu J."
                className="relative w-full h-[380px] sm:h-[440px] md:h-[480px] object-cover object-center rounded-[30px] shadow-2xl border border-white/10"
              />

              <div className="absolute -bottom-5 left-4 right-4 sm:left-8 sm:right-8 bg-white text-[#071F38] rounded-xl p-5 shadow-xl">
                <p className="font-bold text-lg">
                  Emmanuel Eberechukwu J.
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Building with Faith. Growing with Purpose.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-28">

        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[#B58A35] uppercase tracking-[3px] text-xs font-bold">
            Our Mission
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0A3D6F] mt-5 leading-tight">
            Grow in Faith. Grow in Life. Grow in Business.
          </h2>

          <p className="text-gray-500 mt-6 leading-8 max-w-2xl mx-auto">
            Helping people build a meaningful life through faith, purpose,
            personal development, and entrepreneurship.
          </p>

          <div className="w-16 h-1 bg-[#C9A45C] mx-auto mt-7 rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {goals.map(({ icon: Icon, title, text }, index) => (
            <div
              key={title}
              className="group p-7 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <div className="flex items-center justify-between">
                <div className="bg-[#0A3D6F] text-[#D5AF69] w-14 h-14 rounded-xl flex items-center justify-center group-hover:bg-[#C9A45C] group-hover:text-[#071F38] transition duration-300">
                  <Icon size={27} />
                </div>

                <span className="text-gray-200 text-3xl font-bold">
                  0{index + 1}
                </span>
              </div>

              <h3 className="font-bold text-[#0A3D6F] text-lg mt-7">
                {title}
              </h3>

              <p className="text-gray-500 text-sm leading-7 mt-3">
                {text}
              </p>

              <div className="w-10 h-1 bg-[#C9A45C] mt-6 rounded-full group-hover:w-16 transition-all duration-300" />
            </div>
          ))}
        </div>
      </section>

      {/* SCRIPTURE SECTION */}
      <section className="relative overflow-hidden bg-[#F8F7F3] py-20 md:py-24 px-6">
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-[#C9A45C]/10 blur-3xl" />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#0A3D6F] text-[#D5AF69] flex items-center justify-center">
            <Star size={25} />
          </div>

          <span className="inline-block text-[#B58A35] text-xs sm:text-sm font-bold tracking-[3px] mt-7">
            SCRIPTURE OF THE DAY
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#0A3D6F] leading-relaxed mt-8">
            "For I know the plans I have for you, declares the LORD, plans to
            prosper you and not to harm you, plans to give you hope and a future."
          </h2>

          <p className="mt-8 text-[#B58A35] font-bold tracking-[3px] text-sm">
            JEREMIAH 29:11 (NIV)
          </p>
        </div>
      </section>

      {/* DONATION SECTION */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden bg-[#071F38] rounded-3xl px-7 py-12 md:px-14 md:py-16 text-white">
            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#C9A45C]/10 blur-3xl" />

            <div className="relative grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-[#D5AF69]">
                  <Heart size={19} />
                  <span className="uppercase text-xs font-bold tracking-[3px]">
                    Support the Mission
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-extrabold mt-5 leading-tight">
                  Be Part of Something Meaningful.
                </h2>

                <p className="text-gray-300 mt-5 leading-8">
                  Your support can help strengthen the mission and make a
                  positive difference in people's lives.
                </p>
              </div>

              <div className="flex md:justify-end">
                <Link
                  to="/donation"
                  className="inline-flex items-center justify-center gap-3 bg-[#C9A45C] text-[#071F38] px-8 py-4 rounded-lg font-bold hover:bg-white transition duration-300"
                >
                  Support Our Mission
                  <MoveUpRight size={19} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-[#0A3D6F] text-white py-20 md:py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="text-[#D5AF69] uppercase tracking-[3px] text-xs font-bold">
            Your Journey Starts Here
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-5 leading-tight">
            Let's Build Something Meaningful Together
          </h2>

          <p className="text-gray-300 mt-6 leading-8">
            Your journey of faith, growth, and success starts here.
            Let's connect and grow together.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center mt-9 bg-[#C9A45C] text-[#071F38] px-8 py-4 rounded-lg font-bold hover:bg-white transition duration-300"
          >
            Get In Touch
            <ArrowRight className="ml-2" size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
}
