import "./App.css";

import React, { useState } from "react";
import {
  Briefcase,
  UserCheck,
  Headphones,
  Calendar,
  Database,
  Share2,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  CheckCircle,
  // Linkedin,
  Mail,
  // Phone,
  Clock,
} from "lucide-react";
import PrivacyPolicy from "./pages/Private-policy";

// --- Types & Interfaces ---
interface Service {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

export default function ExecutiveSupportStudio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // --- Data Arrays ---
  const services: Service[] = [
    {
      id: "ea",
      title: "Executive Assistance",
      icon: <UserCheck className="w-6 h-6 text-[#D4AF37]" />,
      description:
        "High-level gatekeeping, calendar management, travel coordination, and strategic inbox triage tailored for executives.",
    },
    {
      id: "admin",
      title: "Administrative Support",
      icon: <Briefcase className="w-6 h-6 text-[#D4AF37]" />,
      description:
        "Document preparation, data entry, billing administration, and comprehensive daily operational management.",
    },
    {
      id: "cs",
      title: "Customer Support",
      icon: <Headphones className="w-6 h-6 text-[#D4AF37]" />,
      description:
        "Omnichannel helpdesk moderation, customer inquiries management, and professional client relationship retention.",
    },
    {
      id: "appt",
      title: "Appointment Setting",
      icon: <Calendar className="w-6 h-6 text-[#D4AF37]" />,
      description:
        "Outbound pipeline scheduling, lead qualification, and seamless calendar synchronization for sales teams.",
    },
    {
      id: "crm",
      title: "CRM Management",
      icon: <Database className="w-6 h-6 text-[#D4AF37]" />,
      description:
        "Database cleanups, pipeline pipeline automation, architecture upkeep, and detailed routine reporting.",
    },
    {
      id: "sm",
      title: "Social Media Support",
      icon: <Share2 className="w-6 h-6 text-[#D4AF37]" />,
      description:
        "Content scheduling, community management, engagement tracking, and digital profile alignment.",
    },
  ];

  const industries: string[] = [
    "Coaches",
    "Consultants",
    "Real Estate",
    "Healthcare",
    "Marketing Agencies",
    "Startups",
    "E-commerce",
    "Small Businesses",
  ];

  const faqs: FaqItem[] = [
    {
      question: "What are your standard working hours and time zones?",
      answer:
        "We primarily operate on Eastern Standard Time (EST) and Pacific Standard Time (PST) to support businesses across the United States. Flexible coverage can be arranged based on your executive requirements.",
    },
    {
      question: "How do we communicate throughout our engagement?",
      answer:
        "We utilize premium, secure tools like Slack, Microsoft Teams, and secure email for daily asynchronously updates. Weekly sync calls are scheduled via Zoom.",
    },
    {
      question: "What software platforms and tools are you proficient in?",
      answer:
        "Our stack includes Google Workspace, Microsoft 365, HubSpot, Salesforce, Asana, ClickUp, Notion, and major social media scheduling suites.",
    },
    {
      question: "Do you offer long-term retainers or project-based support?",
      answer:
        "We specialize in dedicated monthly retainer tiers tailored for ongoing executive support. However, standalone specialized operational migrations can be structured as project-based milestones.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] font-['Lato'] text-[#163A5F] antialiased selection:bg-[#D4AF37]/20">
      {/* --- Navigation --- */}
      <nav className="sticky top-0 z-50 bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#163A5F]/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a
            href="#"
            className="font-['Poppins'] font-bold text-xl tracking-tight text-[#163A5F]"
          >
            EXECUTIVE SUPPORT <span className="text-[#D4AF37]">STUDIO</span>
          </a>

          <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide uppercase">
            <a href="#about" className="hover:text-[#D4AF37] transition-colors">
              About
            </a>
            <a
              href="#services"
              className="hover:text-[#D4AF37] transition-colors"
            >
              Services
            </a>
            <a
              href="#industries"
              className="hover:text-[#D4AF37] transition-colors"
            >
              Industries
            </a>
            <a href="#faq" className="hover:text-[#D4AF37] transition-colors">
              FAQ
            </a>
            <a href="#privacypolicy" className="hover:text-[#D4AF37] transition-colors">
              privacypolicy
            </a>
            <a
              href="#contact"
              className="bg-[#163A5F] text-[#FFFFFF] px-5 py-2.5 rounded-none hover:bg-[#163A5F]/90 transition-all shadow-sm"
            >
              Book Discovery Call
            </a>
          </div>

          <button
            className="md:hidden text-[#163A5F]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#FFFFFF] border-b border-[#163A5F]/10 px-6 py-6 space-y-4 flex flex-col font-medium tracking-wide uppercase text-sm">
            <a
              href="#about"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-[#D4AF37]"
            >
              About
            </a>
            <a
              href="#services"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-[#D4AF37]"
            >
              Services
            </a>
            <a
              href="#industries"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-[#D4AF37]"
            >
              Industries
            </a>
            <a
              href="#faq"
              onClick={() => setIsMenuOpen(false)}
              className="hover:text-[#D4AF37]"
            >
              FAQ
            </a>
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="bg-[#163A5F] text-[#FFFFFF] text-center py-3"
            >
              Book Call
            </a>
          </div>
        )}
      </nav>

      {/* --- Hero Section --- */}
      <header className="relative bg-[#163A5F] text-[#FFFFFF] py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <span className="text-[#D4AF37] font-['Poppins'] font-semibold tracking-[0.2em] text-xs uppercase block mb-4">
            Elite Virtual Operations
          </span>
          <h1 className="font-['Poppins'] font-light text-4xl md:text-6xl tracking-tight leading-[1.15] mb-8 max-w-4xl mx-auto">
            Wambui (bobo) support engineered for{" "}
            <span className="font-semibold text-[#FFFFFF]">
              visionary founders
            </span>{" "}
            and executives.
          </h1>
          <p className="text-[#FFFFFF]/80 max-w-2xl mx-auto text-lg leading-relaxed font-light mb-10">
            We assume complete command of your high-level administrative
            ecosystem, giving you back critical space to focus entirely on scale
            and strategy.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto bg-[#D4AF37] text-[#163A5F] font-semibold px-8 py-4 tracking-wide uppercase text-xs hover:bg-[#FFFFFF] hover:text-[#163A5F] transition-all flex items-center justify-center gap-2"
            >
              Secure Your Consult <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto border border-[#FFFFFF]/30 text-[#FFFFFF] px-8 py-4 tracking-wide uppercase text-xs hover:bg-[#FFFFFF]/10 transition-all text-center"
            >
              Explore Our Core Suite
            </a>
          </div>
        </div>
      </header>

      {/* --- Intro & Value Prop --- */}
      <section className="py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <span className="text-[#D4AF37] font-['Poppins'] font-medium tracking-widest text-xs uppercase block mb-2">
              Why Us
            </span>
            <h2 className="font-['Poppins'] font-bold text-3xl md:text-4xl tracking-tight text-[#163A5F]">
              The operational standard your business deserves.
            </h2>
          </div>
          <div className="md:col-span-7 text-[#163A5F]/80 leading-relaxed font-light space-y-4">
            <p>
              Executive Support Studio operates at the standard of an elite
              in-house chief of staff. We build systematic workflows and run
              your operations with meticulous, detail-oriented accuracy.
            </p>
            <p>
              Instead of generic transactional virtual tasks, our approach
              offers premium, dedicated partnerships built on high-fidelity
              execution, discretion, and absolute operational clarity.
            </p>
          </div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section
        id="about"
        className="py-20 bg-[#163A5F]/5 border-y border-[#163A5F]/10"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-[#D4AF37] font-['Poppins'] font-medium tracking-widest text-xs uppercase block mb-3">
            The Founder
          </span>
          <h2 className="font-['Poppins'] font-bold text-3xl mb-6">
            Behind Executive Support Studio
          </h2>
          <p className="text-lg font-light leading-relaxed text-[#163A5F]/90 max-w-3xl mx-auto">
            "As the founder, I established this studio to solve a singular
            problem: high-performing executives drowning in administrative
            friction. I provide premium, reliable, and deeply thorough virtual
            architecture that structures your business operations so you can
            focus entirely on your core growth."
          </p>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section id="services" className="py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#D4AF37] font-['Poppins'] font-medium tracking-widest text-xs uppercase block mb-2">
              Our Architecture
            </span>
            <h2 className="font-['Poppins'] font-bold text-3xl md:text-4xl tracking-tight">
              Core Competencies
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="p-8 border border-[#163A5F]/10 bg-[#FFFFFF] hover:border-[#D4AF37] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="mb-6 p-3 bg-[#163A5F]/5 inline-block group-hover:bg-[#163A5F] group-hover:text-[#FFFFFF] transition-all">
                    {service.icon}
                  </div>
                  <h3 className="font-['Poppins'] font-semibold text-lg mb-3 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-[#163A5F]/70 font-light text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- How It Works --- */}
      <section className="py-20 bg-[#163A5F] text-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#D4AF37] font-['Poppins'] font-medium tracking-widest text-xs uppercase block mb-2">
              Onboarding Execution
            </span>
            <h2 className="font-['Poppins'] font-light text-3xl">
              How We Integrate
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="relative">
              <div className="font-['Poppins'] font-bold text-5xl text-[#D4AF37]/30 mb-4">
                01
              </div>
              <h4 className="font-['Poppins'] font-semibold text-base uppercase tracking-wider mb-2">
                1. Discovery Call
              </h4>
              <p className="text-[#FFFFFF]/70 font-light text-sm leading-relaxed">
                We audit your existing friction points, structural bottlenecks,
                software configurations, and immediate support parameters.
              </p>
            </div>
            <div className="relative">
              <div className="font-['Poppins'] font-bold text-5xl text-[#D4AF37]/30 mb-4">
                02
              </div>
              <h4 className="font-['Poppins'] font-semibold text-base uppercase tracking-wider mb-2">
                2. Architecture Match
              </h4>
              <p className="text-[#FFFFFF]/70 font-light text-sm leading-relaxed">
                We establish clear guidelines, configure secure asset
                handshakes, and set up your communication channels.
              </p>
            </div>
            <div className="relative">
              <div className="font-['Poppins'] font-bold text-5xl text-[#D4AF37]/30 mb-4">
                03
              </div>
              <h4 className="font-['Poppins'] font-semibold text-base uppercase tracking-wider mb-2">
                3. Ongoing Execution
              </h4>
              <p className="text-[#FFFFFF]/70 font-light text-sm leading-relaxed">
                Daily operations run quietly and reliably in the background,
                keeping your metrics clear and tasks moving forward seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Industries Served --- */}
      <section id="industries" className="py-24 bg-[#FFFFFF]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="text-[#D4AF37] font-['Poppins'] font-medium tracking-widest text-xs uppercase block mb-2">
            Strategic Reach
          </span>
          <h2 className="font-['Poppins'] font-bold text-3xl mb-12">
            Industries We Accelerate
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="py-5 px-4 bg-[#163A5F]/5 font-['Poppins'] font-medium text-sm tracking-wide uppercase hover:bg-[#D4AF37]/10 transition-colors border border-transparent hover:border-[#D4AF37]/20"
              >
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="py-20 bg-[#163A5F]/5 border-t border-[#163A5F]/10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#D4AF37] font-['Poppins'] font-medium tracking-widest text-xs uppercase block mb-2">
              Proven Impact
            </span>
            <h2 className="font-['Poppins'] font-bold text-3xl">
              Client Endorsements
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-[#FFFFFF] border border-[#163A5F]/10 relative">
              <p className="italic font-light text-[#163A5F]/80 mb-6 text-sm leading-relaxed">
                "The precise operational execution brought by Executive Support
                Studio completely rebuilt our day-to-day productivity. Our
                internal executive overhead fell significantly, allowing us to
                hit our quarterly goals early."
              </p>
              <div className="font-['Poppins'] font-semibold text-sm">
                Managing Partner
              </div>
              <div className="text-xs text-[#D4AF37] tracking-wider uppercase font-medium">
                US Venture Consultancy
              </div>
            </div>
            <div className="p-8 bg-[#FFFFFF] border border-[#163A5F]/10 relative">
              <p className="italic font-light text-[#163A5F]/80 mb-6 text-sm leading-relaxed">
                "Unbelievably precise and completely trustworthy. Our high-value
                client calendar setup runs automatically without mistakes. They
                treat our small business operations like an elite enterprise."
              </p>
              <div className="font-['Poppins'] font-semibold text-sm">
                Founder &amp; Principal
              </div>
              <div className="text-xs text-[#D4AF37] tracking-wider uppercase font-medium">
                B2B Coaching Enterprise
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ Section --- */}
      <section id="faq" className="py-24 bg-[#FFFFFF]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#D4AF37] font-['Poppins'] font-medium tracking-widest text-xs uppercase block mb-2">
              Clarity
            </span>
            <h2 className="font-['Poppins'] font-bold text-3xl">
              Frequently Answered Queries
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} className="border-b border-[#163A5F]/10 pb-4">
                  <button
                    className="w-full flex justify-between items-center text-left py-3 font-['Poppins'] font-medium text-base text-[#163A5F] hover:text-[#D4AF37] transition-colors"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 transform transition-transform text-[#D4AF37] ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? "max-h-40 mt-2" : "max-h-0"
                    }`}
                  >
                    <p className="text-sm font-light text-[#163A5F]/70 leading-relaxed bg-[#163A5F]/5 p-4 border-l-2 border-[#D4AF37]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- Contact & Booking Section --- */}
      <section
        id="contact"
        className="py-24 bg-[#163A5F] text-[#FFFFFF] relative"
      >
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 relative z-10">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-[#D4AF37] font-['Poppins'] font-medium tracking-widest text-xs uppercase block mb-3">
                Initiate Integration
              </span>
              <h2 className="font-['Poppins'] font-light text-4xl md:text-5xl tracking-tight leading-tight mb-6">
                Let’s streamline your workflow.
              </h2>
              <p className="text-[#FFFFFF]/70 font-light leading-relaxed mb-8 text-sm">
                Complete our intake framework or secure an immediate video
                calendar opening to determine operational compatibility.
              </p>
            </div>

            <div className="space-y-4 text-sm font-light text-[#FFFFFF]/80 border-t border-[#FFFFFF]/10 pt-8">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                <span>operations@executivesupportstudio.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span>08:00 – 18:00 EST | Mon – Fri</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] p-8 md:p-10 text-[#163A5F] shadow-xl">
            {formSubmitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
                <h3 className="font-['Poppins'] font-bold text-xl mb-2">
                  Intake Received
                </h3>
                <p className="text-[#163A5F]/70 font-light text-sm max-w-md mx-auto">
                  Our operations lead will review your tracking request and
                  respond with custom configuration slots within 12 business
                  hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5 opacity-80">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-[#163A5F]/5 border border-[#163A5F]/10 focus:outline-none focus:border-[#D4AF37] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5 opacity-80">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-[#163A5F]/5 border border-[#163A5F]/10 focus:outline-none focus:border-[#D4AF37] text-sm"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5 opacity-80">
                      Business Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-[#163A5F]/5 border border-[#163A5F]/10 focus:outline-none focus:border-[#D4AF37] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5 opacity-80">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 bg-[#163A5F]/5 border border-[#163A5F]/10 focus:outline-none focus:border-[#D4AF37] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5 opacity-80">
                    Core Service Needed
                  </label>
                  <select className="w-full px-4 py-3 bg-[#163A5F]/5 border border-[#163A5F]/10 focus:outline-none focus:border-[#D4AF37] text-sm appearance-none">
                    <option>Executive Assistance</option>
                    <option>Administrative Support</option>
                    <option>Customer Support</option>
                    <option>Appointment Setting</option>
                    <option>CRM Management</option>
                    <option>Social Media Support</option>
                    <option>
                      Comprehensive Retainer (Multiple Suite Mixed)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5 opacity-80">
                    Context / Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    className="w-full px-4 py-3 bg-[#163A5F]/5 border border-[#163A5F]/10 focus:outline-none focus:border-[#D4AF37] text-sm resize-none"
                    placeholder="Briefly describe your operational bottlenecks..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#163A5F] text-[#FFFFFF] font-['Poppins'] text-xs font-semibold uppercase tracking-widest py-4 hover:bg-[#D4AF37] transition-all"
                >
                  Submit Request &amp; Launch Sync
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section
        id="privacypolicy"
        className="py-24 bg-[#163A5F] text-[#FFFFFF] relative"
      >
        <div className="">
          <PrivacyPolicy />
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-[#163A5F] text-[#FFFFFF]/60 text-xs py-12 border-t border-[#FFFFFF]/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <div className="font-['Poppins'] font-bold text-sm tracking-tight text-[#FFFFFF] mb-1">
              EXECUTIVE SUPPORT STUDIO
            </div>
            <p>&copy; 2026 Executive Support Studio. All Rights Reserved.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 font-medium uppercase tracking-wider">
            <a href="#" className="hover:text-[#D4AF37]">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#D4AF37]">
              Terms &amp; Conditions
            </a>
            {/* <a href="#" className="hover:text-[#FFFFFF] flex items-center gap-1">
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a> */}
          </div>
        </div>
      </footer>
    </div>
  );
}
