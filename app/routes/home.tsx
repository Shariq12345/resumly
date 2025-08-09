import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";
import ResumeCard from "~/components/ResumeCard";
import { resumes } from "../../constants";
import { Link, useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";
import { useEffect } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumly - AI Powered Resume Analyzer" },
    { name: "description", content: "AI-powered resume analysis tool" },
  ];
}

export default function Home() {
  const { auth } = usePuterStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.isAuthenticated) {
      navigate("/auth?next=/");
    }
  }, [auth.isAuthenticated]);

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <Navbar />
      <section className="main-section">
        {/* Hero */}
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-8 pt-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 backdrop-blur px-3 py-1 text-sm shadow-sm">
            <img src="/icons/info.svg" alt="AI" className="h-4 w-4" />
            <span className="text-dark-200">AI-powered ATS insights</span>
          </div>
          <div className="page-heading py-6">
            <h1 className="text-gradient">
              Boost Your Resume. Land More Interviews.
            </h1>
            <h2>
              Instant quality checks, ATS score, and actionable fixes powered by
              AI.
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link to="/upload" className="primary-button w-fit">
              Upload Resume
            </Link>
            <Link
              to="/pricing"
              className="rounded-full px-5 py-2 border border-gray-200 bg-white hover:gradient-hover transition-colors"
            >
              View Pricing
            </Link>
          </div>
          {/* <div className="flex flex-col items-center gap-2 pt-4 text-dark-200">
            <p className="text-sm">Trusted by job seekers worldwide</p>
            <div className="flex items-center gap-6 text-sm">
              <span>10k+ resumes analyzed</span>
              <span className="h-1 w-1 rounded-full bg-gray-300" />
              <span>Avg +27% interview rate</span>
              <span className="h-1 w-1 rounded-full bg-gray-300" />
              <span>ATS-friendly recommendations</span>
            </div>
          </div> */}
        </div>

        {/* Features */}
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          <div className="gradient-border bg-white">
            <div className="bg-white rounded-xl p-6 h-full flex flex-col gap-3 shadow-sm">
              <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center">
                <img src="/icons/check.svg" alt="Quality" className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold">Smart Quality Checks</h3>
              <p className="text-dark-200">
                Catch jargon, weak verbs, and formatting issues before
                recruiters do.
              </p>
            </div>
          </div>
          <div className="gradient-border bg-white">
            <div className="bg-white rounded-xl p-6 h-full flex flex-col gap-3 shadow-sm">
              <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center">
                <img src="/icons/info.svg" alt="ATS" className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold">ATS Scoring</h3>
              <p className="text-dark-200">
                See how your resume passes ATS filters and get tips to improve.
              </p>
            </div>
          </div>
          <div className="gradient-border bg-white">
            <div className="bg-white rounded-xl p-6 h-full flex flex-col gap-3 shadow-sm">
              <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center">
                <img src="/icons/pin.svg" alt="Tailored" className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold">Tailored Suggestions</h3>
              <p className="text-dark-200">
                Personalized, role-aware edits that align with your target job.
              </p>
            </div>
          </div>
        </div>

        {/* How it works */}
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "1",
                title: "Upload your resume",
                desc: "PDF or DOCX. We keep your data private and secure.",
              },
              {
                step: "2",
                title: "Get instant analysis",
                desc: "Scores, red flags, and concrete improvement ideas.",
              },
              {
                step: "3",
                title: "Apply with confidence",
                desc: "Polish your resume and track your application outcomes.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center font-semibold">
                    {item.step}
                  </div>
                  <h4 className="text-lg font-semibold">{item.title}</h4>
                </div>
                <p className="text-dark-200 mt-3">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA band */}
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 mt-12">
          <div className="primary-gradient rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-xl font-semibold">
                Ready to level up your resume?
              </p>
              <p className="opacity-90">Start free. No credit card required.</p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/upload"
                className="bg-white text-black rounded-full px-5 py-2 font-medium"
              >
                Get Started
              </Link>
              <Link
                to="/pricing"
                className="border border-white/60 rounded-full px-5 py-2 font-medium"
              >
                See Pricing
              </Link>
            </div>
          </div>
        </div>

        {/* Existing resume cards */}
        {resumes.length > 0 && (
          <div className="resumes-section mt-12">
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
