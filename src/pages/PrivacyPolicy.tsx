import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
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
            <ShieldCheck className="h-3.5 w-3.5" />
            Legal
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#A5A1B8]">
            Last updated: December 18, 2026 ·{" "}
            <span className="text-white/80">samitshrestha.info.np</span>
          </p>
        </motion.div>

        <div className="space-y-8 rounded-3xl border border-white/10 bg-[#120E1E]/80 p-6 sm:p-10 backdrop-blur-xl text-sm sm:text-base leading-relaxed text-[#A5A1B8]">
          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              1. Introduction
            </h2>
            <p>
              This Privacy Policy describes how Samit Shrestha (&ldquo;we&rdquo;,
              &ldquo;our&rdquo;, or &ldquo;us&rdquo;) handles information in
              connection with{" "}
              <span className="text-white">
                https://www.samitshrestha.info.np/
              </span>{" "}
              and its associated TikTok integration.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              2. Information We Collect
            </h2>
            <p>
              Depending on how you interact with our website or connected TikTok
              application, we may process:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <span className="text-white font-medium">
                  Contact Information:
                </span>{" "}
                Name, email address, and message content voluntarily submitted
                through the portfolio contact form.
              </li>
              <li>
                <span className="text-white font-medium">
                  TikTok Account Data (When Authorized):
                </span>{" "}
                Basic profile information or content-related permissions
                explicitly granted by you via TikTok OAuth login/authorization,
                strictly limited to the scopes approved by you.
              </li>
              <li>
                <span className="text-white font-medium">
                  Technical Logs:
                </span>{" "}
                Standard server/hosting request metadata (such as browser type
                and timestamps) used for security and reliability.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              3. How We Use Information
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To respond to inquiries sent via the contact form.</li>
              <li>
                To operate and display authorized features of the TikTok
                integration requested by the user.
              </li>
              <li>To maintain site security, stability, and prevent abuse.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              4. Data Sharing &amp; Storage
            </h2>
            <p>
              We do not sell, rent, or trade your personal information to third
              parties. Authorization tokens or data accessed via TikTok APIs are
              used solely for the intended functionality and are not shared with
              unauthorized external services.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              5. Your Rights &amp; Data Deletion
            </h2>
            <p>
              You may revoke TikTok app permissions at any time from your TikTok
              account settings. You may also request access to or deletion of
              any personal information you provided by contacting us directly.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              6. Contact
            </h2>
            <p>
              If you have questions about this Privacy Policy or data handling,
              please contact{" "}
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
              to="/terms-of-service"
              className="text-[#A5A1B8] hover:text-[#C084FC] transition-colors"
            >
              View Terms of Service →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
