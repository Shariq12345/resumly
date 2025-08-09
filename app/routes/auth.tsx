import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import Navbar from "~/components/Navbar";
import { usePuterStore } from "~/lib/puter";

export const meta = () => [
  {
    title: "Resumly - Authentication",
  },
  {
    name: "description",
    content: "Log in to your account",
  },
];

const auth = () => {
  const { isLoading, auth } = usePuterStore();
  const location = useLocation();
  const next = location.search.split("next=")[1];
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.isAuthenticated) {
      navigate(next);
    }
  }, [auth.isAuthenticated, next]);

  return (
    <main className="bg-[url('/images/bg-auth.svg')] bg-cover min-h-screen">
      <Navbar />
      <section className="main-section pt-8">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left column: brand + benefits */}
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 backdrop-blur px-3 py-1 text-sm shadow-sm w-fit">
              <img src="/icons/info.svg" alt="Secure" className="h-4 w-4" />
              <span className="text-dark-200">
                Secure login powered by Puter
              </span>
            </div>
            <h1 className="text-gradient">Welcome back</h1>
            <h2 className="max-sm:text-base">
              Access your AI-powered resume tools and application tracking.
            </h2>
            <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "One-click sign in",
                "Private and secure",
                "Sync across devices",
                "No credit card required",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2 text-dark-200">
                  <span className="h-5 w-5 rounded-md bg-gray-50 flex items-center justify-center">
                    <img
                      src="/icons/check.svg"
                      alt=""
                      className="h-3.5 w-3.5"
                    />
                  </span>
                  <span className="text-sm">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: auth card */}
          <div className="justify-self-stretch md:justify-self-end w-full max-w-md">
            <div className="gradient-border shadow-lg w-full">
              <div className="flex flex-col gap-6 bg-white rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col items-center gap-2 text-center">
                  <h2 className="text-lg sm:text-xl font-semibold">
                    Sign in to continue
                  </h2>
                  <p className="text-dark-200 text-xs sm:text-sm">
                    Use your Puter account to access Resumly
                  </p>
                </div>
                <div className="w-full">
                  {isLoading ? (
                    <button className="auth-button w-full text-lg sm:text-2xl animate-pulse">
                      Signing you in...
                    </button>
                  ) : (
                    <>
                      {auth.isAuthenticated ? (
                        <button
                          className="auth-button w-full text-lg sm:text-2xl"
                          onClick={auth.signOut}
                        >
                          Sign Out
                        </button>
                      ) : (
                        <button
                          className="auth-button w-full text-lg sm:text-2xl"
                          onClick={auth.signIn}
                        >
                          Sign In
                        </button>
                      )}
                    </>
                  )}
                </div>
                <p className="text-xs text-center text-dark-200">
                  By continuing you agree to our Terms and Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default auth;
