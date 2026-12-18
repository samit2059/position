import { motion, useReducedMotion } from "framer-motion";
import { FileText } from "lucide-react";
import { Link } from "react-router-dom";

const TermsOfService = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="min-h-screen pt-24 sm:pt-32 pb-24 px-4 sm:px-6 bg-transparent relative overflow-hidden text-white selection:bg-[#A855F7]/30">
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 border-b border-white/10 pb-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C084FC]/30 bg-[#35006F]/30 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C084FC] mb-4">
            <FileText className="h-3.5 w-3.5" />
            Legal
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-3">
            Terms of Service
          </h1>
          <p className="text-sm text-[#A5A1B8]">
            Last updated: December 18, 2026 ·{" "}
            <span className="text-white/80">samitshrestha.info.np</span>
          </p>
        </motion.div>

        <div className="space-y-8 rounded-3xl border border-white/10 bg-[#120E1E]/80 p-6 sm:p-10 backdrop-blur-xl text-sm sm:text-base leading-relaxed text-[#A5A1B8]">
          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing{" "}
              <span className="text-white">
                https://www.samitshrestha.info.np/
              </span>{" "}
              or authorizing our connected TikTok application, you agree to be
              bound by these Terms of Service and applicable laws.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              2. Description of Service
            </h2>
            <p>
              This website serves as the personal developer portfolio of Samit
              Shrestha and provides supporting integration endpoints for
              connected TikTok account features. Features may be updated,
              modified, or discontinued at any time without prior notice.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              3. Acceptable Use
            </h2>
            <p>When using this site or any connected integration, you agree not to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Use the service for unlawful, harmful, or unauthorized purposes.
              </li>
              <li>
                Attempt to disrupt, scrape, or gain unauthorized access to the
                website, APIs, or connected accounts.
              </li>
              <li>
                Violate TikTok&apos;s own Terms of Service or Community
                Guidelines when using TikTok-connected features.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              4. Intellectual Property
            </h2>
            <p>
              All original portfolio content, branding, and source code
              displayed on this website belong to Samit Shrestha unless
              otherwise credited. Third-party trademarks and platform names
              (including TikTok) belong to their respective owners.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              5. Disclaimer &amp; Limitation of Liability
            </h2>
            <p>
              This website and its integrations are provided on an &ldquo;as
              is&rdquo; and &ldquo;as available&rdquo; basis without warranties
              of any kind. To the fullest extent permitted by law, Samit
              Shrestha shall not be liable for any indirect or consequential
              damages arising from your use of the service.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              6. Contact
            </h2>
            <p>
              For questions regarding these Terms of Service, please contact{" "}
              <a
                href="mailto:shresthasamit40@gmail.com"
                className="text-[#C084FC] underline underline-offset-4 hover:text-white transition-colors"
              >
                shresthasamit40@gmail.com
              </a>
              .
            </p>
          </section>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
            <Link
              to="/"
              className="text-[#C084FC] hover:text-white transition-colors"
            >
              ← Back to Home
            </Link>
            <Link
              to="/privacy-policy"
              className="text-[#A5A1B8] hover:text-[#C084FC] transition-colors"
            >
              View Privacy Policy →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default TermsOfService;
