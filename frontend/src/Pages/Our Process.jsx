
import { Link } from "react-router-dom";
import {
  MessageSquare,
  ClipboardList,
  Lightbulb,
  Palette,
  Code2,
  Rocket,
  CheckCircle2,
  ArrowRight,
  Target,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discovery & Discussion",
    description:
      "We start by understanding your business, goals, ideas, and project requirements through an initial discussion.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Planning & Strategy",
    description:
      "We organize your requirements, define the project scope, and create a clear strategy for achieving your goals.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Creative Direction",
    description:
      "We develop the visual direction, structure, and creative concepts that align with your brand identity.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Design & Development",
    description:
      "We bring the approved concept to life through professional design, development, and implementation.",
    icon: Palette,
  },
  {
    number: "05",
    title: "Review & Refinement",
    description:
      "We review the work, collect your feedback, and make agreed improvements to ensure everything is working properly.",
    icon: Code2,
  },
  {
    number: "06",
    title: "Launch & Delivery",
    description:
      "After final approval, we deliver or launch your project and guide you through the completed work.",
    icon: Rocket,
  },
];

export default function OurProcess() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0A3D6F] px-5 py-20 text-white md:py-28">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#1F6FE5]/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <Target size={16} />
            How We Work
          </span>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Our Process
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-blue-100 md:text-lg">
            Every successful project starts with a clear plan.
            Discover how we turn your ideas into meaningful
            digital solutions.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-semibold uppercase tracking-[3px] text-[#1F6FE5]">
            From Idea to Reality
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#0A3D6F] md:text-4xl">
            A Simple and Clear Journey
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            We believe great results come from communication,
            planning, creativity, and attention to detail.
            Our process keeps you informed at every stage.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-[#F5F8FC] px-5 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-6 md:grid-cols-2">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group relative rounded-3xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-9"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#1F6FE5] transition group-hover:bg-[#0A3D6F] group-hover:text-white">
                      <Icon size={27} />
                    </div>

                    <span className="text-4xl font-bold text-blue-100">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-[#0A3D6F]">
                    {step.title}
                  </h3>

                  <p className="mt-3 leading-8 text-gray-600">
                    {step.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#1F6FE5]">
                    <CheckCircle2 size={17} />
                    Step {index + 1}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-[#0A3D6F] px-6 py-12 text-center text-white md:px-12 md:py-16">
          <h2 className="text-3xl font-bold md:text-4xl">
            Your Vision. Our Commitment.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            We are committed to clear communication,
            thoughtful creativity, and delivering digital
            solutions that support your goals.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-[#0A3D6F] transition hover:bg-blue-50"
          >
            Start Your Project <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
