
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  HelpCircle,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

const faqData = [
  {
    category: "General",
    questions: [
      {
        q: "What is ETechCore Solution?",
        a: "ETechCore Solution provides digital services including website design, graphics design, branding, social media management, and digital business solutions.",
      },
      {
        q: "Who can work with ETechCore Solution?",
        a: "We work with entrepreneurs, startups, small businesses, organizations, and individuals looking to grow their digital presence.",
      },
      {
        q: "How can I get started?",
        a: "You can contact us through our Contact page, explain your project requirements, and our team will guide you through the next steps.",
      },
    ],
  },
  {
    category: "Services",
    questions: [
      {
        q: "What services do you offer?",
        a: "We offer website design, graphics design and branding, social media management, mentorship, and digital content services.",
      },
      {
        q: "Can you create a website for my business?",
        a: "Yes! We create professional, responsive websites tailored to your business goals and requirements.",
      },
      {
        q: "Do you manage social media accounts?",
        a: "Yes. We provide social media management, content planning, graphics, and promotional support for platforms such as Instagram, Facebook, TikTok, and Threads.",
      },
      {
        q: "Can I request a custom service?",
        a: "Absolutely. Contact us with your requirements, and we can discuss a solution that fits your needs.",
      },
    ],
  },
  {
    category: "Projects & Payments",
    questions: [
      {
        q: "How long does a website project take?",
        a: "The timeline depends on the size and complexity of the project, the features required, and how quickly content and feedback are provided.",
      },
      {
        q: "How much do your services cost?",
        a: "Pricing depends on the type of service, project requirements, and scope of work. Contact us for a customized quote.",
      },
      {
        q: "Will I be able to request changes?",
        a: "Yes. We discuss feedback and agreed revisions during the project to make sure the final result meets your expectations.",
      },
      {
        q: "How can I contact you about my project?",
        a: "You can use our Contact page to send your project details and preferred contact information.",
      },
    ],
  },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("General");
  const [openQuestion, setOpenQuestion] = useState(null);

  const selectedCategory = faqData.find(
    (item) => item.category === activeCategory
  );

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0A3D6F] px-5 py-20 text-white md:py-28">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#1F6FE5]/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <HelpCircle size={16} />
            Help & Support
          </span>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
            Find answers to common questions about our services,
            projects, and how we work with you.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="font-semibold uppercase tracking-[3px] text-[#1F6FE5]">
              Got Questions?
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#0A3D6F] md:text-4xl">
              Everything You Need to Know
            </h2>
          </div>

          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {faqData.map((item) => (
              <button
                key={item.category}
                onClick={() => {
                  setActiveCategory(item.category);
                  setOpenQuestion(null);
                }}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                  activeCategory === item.category
                    ? "bg-[#0A3D6F] text-white shadow-lg"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-[#1F6FE5] hover:text-[#1F6FE5]"
                }`}
              >
                {item.category}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {selectedCategory?.questions.map((item, index) => {
              const isOpen = openQuestion === index;

              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border transition ${
                    isOpen
                      ? "border-[#1F6FE5]/40 shadow-lg shadow-blue-900/5"
                      : "border-gray-200"
                  }`}
                >
                  <button
                    onClick={() =>
                      setOpenQuestion(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left md:p-6"
                  >
                    <span className="font-semibold text-[#0A3D6F] md:text-lg">
                      {item.q}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                        isOpen
                          ? "rotate-180 bg-[#0A3D6F] text-white"
                          : "bg-blue-50 text-[#1F6FE5]"
                      }`}
                    >
                      <ChevronDown size={20} />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-gray-100 px-5 pb-6 pt-4 md:px-6">
                      <p className="leading-8 text-gray-600">
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-[#F0F6FC] px-6 py-12 text-center md:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0A3D6F] text-white">
            <MessageCircle size={27} />
          </div>

          <h2 className="mt-5 text-2xl font-bold text-[#0A3D6F] md:text-3xl">
            Still Have Questions?
          </h2>

          <p className="mx-auto mt-3 max-w-xl leading-7 text-gray-600">
            We are happy to help. Get in touch with us and
            let's discuss your needs.
          </p>

          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1F6FE5] px-7 py-3.5 font-semibold text-white transition hover:bg-[#0A3D6F]"
          >
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
