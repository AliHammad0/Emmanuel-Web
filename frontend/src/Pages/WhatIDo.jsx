
import {
  Heart,
  BriefcaseBusiness,
  Users,
  Lightbulb,
  Palette,
  Globe,
  Share2,
  MessageCircle,
  Target,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const services = [
  {
    icon: Share2,
    title: "Social Media Management",
    text: "Managing social media pages, creating engaging content, and helping businesses connect with their audience.",
  },
  {
    icon: Palette,
    title: "Graphics Design & Branding",
    text: "Creating professional graphics, visual identities, and branding materials that make businesses stand out.",
  },
  {
    icon: Globe,
    title: "Website Design",
    text: "Designing modern, responsive websites that help individuals and businesses build a strong online presence.",
  },
  {
    icon: MessageCircle,
    title: "Content Creation",
    text: "Creating meaningful digital and faith-based content that inspires, educates, and connects with people.",
  },
  {
    icon: Heart,
    title: "Faith & Mindset Mentorship",
    text: "Encouraging people to strengthen their faith in God, develop a positive mindset, and discover their purpose.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Mentorship",
    text: "Helping beginners develop business ideas, learn digital skills, and build purpose-driven businesses.",
  },
];

export default function WhatIDo() {
  return (
    <main
      className="font-[Arial,sans-serif]"
      style={{ fontFamily: "Arial, sans-serif" }}
    >
      {/* HERO SECTION */}
      <section className="bg-[#071F38] text-white px-6 py-20 md:py-28 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-[#C9A45C] font-bold tracking-[3px] text-sm uppercase">
            What I Do
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mt-6">
            Building With Faith.
            <span className="block text-[#C9A45C] mt-2">
              Growing With Purpose.
            </span>
          </h1>

          <p className="text-gray-300 leading-8 mt-7 max-w-3xl mx-auto">
            I help people and businesses grow through faith, digital skills,
            and entrepreneurship. Through meaningful content, creative
            services, and mentorship, I inspire people to build purpose-driven
            businesses and achieve lasting success.
          </p>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-[#C9A45C] font-bold tracking-widest text-sm uppercase">
            My Services & Programs
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#0A3D6F] mt-4">
            How I Help People Grow
          </h2>

          <p className="text-gray-500 leading-7 mt-5">
            Providing the guidance, creativity, and digital skills people need
            to grow spiritually, personally, and professionally.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-16">
          {services.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-[#0A3D6F] flex items-center justify-center">
                <Icon size={28} className="text-[#C9A45C]" />
              </div>

              <h3 className="font-bold text-xl text-[#0A3D6F] mt-7">
                {title}
              </h3>

              <p className="text-gray-500 leading-7 mt-4">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="bg-[#F8F7F3] px-6 py-24">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-[#C9A45C] font-bold tracking-widest text-sm uppercase">
              My Mission & Purpose
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#0A3D6F] mt-5 leading-tight">
              Helping People Build a Life of Faith and Purpose
            </h2>

            <p className="text-gray-600 leading-8 mt-6">
              My mission is to help people build with faith and grow with
              purpose. I want to help people strengthen their faith in God,
              develop a strong mindset, and build businesses that succeed
              and positively impact others.
            </p>
          </div>

          <div className="space-y-5">
            <div className="bg-white p-6 rounded-2xl shadow-sm flex gap-4">
              <ShieldCheck className="text-[#C9A45C] shrink-0" size={30} />
              <div>
                <h3 className="font-bold text-[#0A3D6F] text-lg">
                  Strengthen Faith
                </h3>
                <p className="text-gray-500 text-sm leading-7 mt-2">
                  Building a stronger relationship with God through faith
                  and biblical inspiration.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm flex gap-4">
              <Target className="text-[#C9A45C] shrink-0" size={30} />
              <div>
                <h3 className="font-bold text-[#0A3D6F] text-lg">
                  Develop Mindset
                </h3>
                <p className="text-gray-500 text-sm leading-7 mt-2">
                  Developing discipline, confidence, and a purpose-driven
                  mindset.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm flex gap-4">
              <TrendingUp className="text-[#C9A45C] shrink-0" size={30} />
              <div>
                <h3 className="font-bold text-[#0A3D6F] text-lg">
                  Grow Businesses
                </h3>
                <p className="text-gray-500 text-sm leading-7 mt-2">
                  Using digital skills, strategy, and consistency to create
                  meaningful business growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT MAKES US UNIQUE */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[#C9A45C] font-bold tracking-widest text-sm uppercase">
            Our Difference
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#0A3D6F] mt-4">
            More Than Business. A Purpose-Driven Community.
          </h2>

          <p className="text-gray-500 leading-8 mt-6">
            What makes ETechCore Solution unique is that we don't just focus
            on business; we focus on faith first. We believe success without
            God is not true success. We help people grow spiritually while
            developing their businesses through the right skills, strategy,
            and consistency.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7 mt-14">
          <div className="text-center p-8 rounded-2xl bg-[#F8F7F3]">
            <Heart size={34} className="text-[#C9A45C] mx-auto" />
            <h3 className="font-bold text-[#0A3D6F] text-lg mt-5">
              Faith First
            </h3>
            <p className="text-gray-500 text-sm leading-7 mt-3">
              Keeping God at the centre of personal and business growth.
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-[#F8F7F3]">
            <Lightbulb size={34} className="text-[#C9A45C] mx-auto" />
            <h3 className="font-bold text-[#0A3D6F] text-lg mt-5">
              Practical Skills
            </h3>
            <p className="text-gray-500 text-sm leading-7 mt-3">
              Sharing useful knowledge, digital skills, and business strategies.
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-[#F8F7F3]">
            <Users size={34} className="text-[#C9A45C] mx-auto" />
            <h3 className="font-bold text-[#0A3D6F] text-lg mt-5">
              Positive Impact
            </h3>
            <p className="text-gray-500 text-sm leading-7 mt-3">
              Inspiring people to grow and make a meaningful difference.
            </p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-[#0A3D6F] text-white text-center px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">
            Let's Grow Together
          </h2>

          <p className="text-gray-300 leading-7 mt-5">
            Whether you need digital services, business guidance, or
            inspiration to grow with purpose, let's connect.
          </p>

          <a
            href="/contact"
            className="inline-block mt-8 bg-[#C9A45C] text-[#071F38] px-8 py-4 rounded-lg font-bold hover:bg-white transition"
          >
            Get In Touch
          </a>
        </div>
      </section>
    </main>
  );
}
