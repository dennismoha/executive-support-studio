import { Shield, Lock, Eye, FileText, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] font-['Lato'] text-[#163A5F] antialiased selection:bg-[#D4AF37]/20">
      
      {/* --- Navigation Block (Minimal) --- */}
      <nav className="border-b border-[#163A5F]/10 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="/" className="font-['Poppins'] font-bold text-xl tracking-tight text-[#163A5F]">
            EXECUTIVE SUPPORT <span className="text-[#D4AF37]">STUDIO</span>
          </a>
          <a href="/" className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold hover:text-[#D4AF37] transition-colors">
            <ArrowLeft className="w-4 h-4" /> Return to Home
          </a>
        </div>
      </nav>

      {/* --- Header Section --- */}
      <header className="bg-[#163A5F] text-[#FFFFFF] py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:32px_32px] opacity-10" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <span className="text-[#D4AF37] font-['Poppins'] font-medium tracking-[0.2em] text-xs uppercase block mb-3">
            Legal Architecture
          </span>
          <h1 className="font-['Poppins'] font-light text-3xl md:text-5xl tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-[#FFFFFF]/70 text-xs uppercase tracking-widest font-light">
            Last Updated: June 2026
          </p>
        </div>
      </header>

      {/* --- Main Content Framework --- */}
      <main className="max-w-4xl mx-auto px-6 py-20">
        
        {/* Intro Highlight Box */}
        <div className="p-8 bg-[#163A5F]/5 border-l-2 border-[#D4AF37] mb-12">
          <p className="text-sm font-light leading-relaxed text-[#163A5F]/90">
            Executive Support Studio ("we," "our," or "us") operates with an elite standard of operational discretion. This Privacy Policy documents exactly how we manage, protect, and process the data collected through our digital interfaces and standard onboarding intake workflows.
          </p>
        </div>

        {/* Core Sections */}
        <div className="space-y-12">
          
          <section className="space-y-4">
            <div className="flex items-center gap-3 border-b border-[#163A5F]/10 pb-2">
              <Eye className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="font-['Poppins'] font-semibold text-lg uppercase tracking-wider">1. Information We Collect</h2>
            </div>
            <p className="text-sm font-light leading-relaxed text-[#163A5F]/80">
              To provide precise executive virtual architecture, we collect specific parameters when you interact with our platform or submit forms:
            </p>
            <ul className="list-disc pl-5 text-sm font-light text-[#163A5F]/80 space-y-2">
              <li><strong>Identity Parameters:</strong> Full name, corporate title, and business name.</li>
              <li><strong>Communication Metrics:</strong> Email addresses, telephone numbers, and digital profiles.</li>
              <li><strong>Operational Context:</strong> Specific business bottlenecks, workflow configurations, or service requirements submitted during intake.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 border-b border-[#163A5F]/10 pb-2">
              <FileText className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="font-['Poppins'] font-semibold text-lg uppercase tracking-wider">2. Operational Data Usage</h2>
            </div>
            <p className="text-sm font-light leading-relaxed text-[#163A5F]/80">
              Your data is exclusively handled to maintain high-fidelity business operations, including:
            </p>
            <ul className="list-disc pl-5 text-sm font-light text-[#163A5F]/80 space-y-2">
              <li>Scheduling calendar configurations and sync calls.</li>
              <li>Structuring custom monthly retainer metrics and proposals.</li>
              <li>Optimizing the delivery of our executive assistance, administrative support, and CRM workflows.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 border-b border-[#163A5F]/10 pb-2">
              <Lock className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="font-['Poppins'] font-semibold text-lg uppercase tracking-wider">3. Retention &amp; Security Standards</h2>
            </div>
            <p className="text-sm font-light leading-relaxed text-[#163A5F]/80">
              We employ strict technical and organizational safeguards designed to protect your data from unauthorized extraction or alteration. We do not sell, rent, or trade client operational footprints to third-party marketing entities. Information is only retained for as long as necessary to fulfill your specific business engagement parameters.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 border-b border-[#163A5F]/10 pb-2">
              <Shield className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="font-['Poppins'] font-semibold text-lg uppercase tracking-wider">4. Client Rights &amp; Scope</h2>
            </div>
            <p className="text-sm font-light leading-relaxed text-[#163A5F]/80">
              As a business operating primarily with executives and entities inside the United States, we honor requests to review, amend, or purge your stored personal operational data from our intake systems. To initiate an asset handshake or request complete removal, contact our internal operations desk directly.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 border-b border-[#163A5F]/10 pb-2">
              <h2 className="font-['Poppins'] font-semibold text-base uppercase tracking-wider">5. Legal Inquiries</h2>
            </div>
            <p className="text-sm font-light leading-relaxed text-[#163A5F]/80">
              For comprehensive structural questions regarding our internal confidentiality policies or secure data transmission methods, please direct correspondence to:
            </p>
            <div className="bg-[#163A5F]/5 p-5 text-xs tracking-wide uppercase font-medium space-y-1.5 max-w-sm border border-[#163A5F]/10">
              <div className="text-[#163A5F] font-bold">Executive Support Studio</div>
              <div>Operations Framework Desk</div>
              <div className="text-[#D4AF37]">operations@executivesupportstudio.com</div>
            </div>
          </section>

        </div>
      </main>

      {/* --- Minimalist Legal Footer --- */}
      <footer className="bg-[#163A5F] text-[#FFFFFF]/60 text-xs py-10 border-t border-[#FFFFFF]/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>&copy; 2026 Executive Support Studio. All Rights Reserved. Professional Discretion Guaranteed.</p>
        </div>
      </footer>

    </div>
  );
}