import React from "react";

export default function Header() {
  return (
    <header className="w-full">
      <div className="w-full" style={{ boxShadow: "0 6px 18px rgba(0,0,0,0.12)" }}>
        <div
          className="mx-auto px-6 py-4 md:py-6 rounded-none"
          style={{
            background: "linear-gradient(90deg,#22c29d 0%, #21a5f3 100%)",
            color: "white"
          }}
        >
          <div className="max-w-6xl mx-auto flex items-center gap-6">
            <div className="flex-shrink-0">
              <div
                className="w-14 h-14 rounded-lg flex items-center justify-center text-2xl"
                style={{
                  background: "rgba(255,234,169,0.95)",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.12)"
                }}
              >
                <span style={{ transform: "translateY(-1px)" }}>💪</span>
              </div>
            </div>

            <div className="flex-1">
              <h1
                className="text-4xl md:text-5xl font-extrabold header-title"
                style={{ fontFamily: "Poppins, system-ui", textShadow: "0 1px 0 rgba(255,255,255,0.06)" }}
              >
                FitFlow — Move. Train. Transform.
              </h1>
              <p className="mt-2 max-w-2xl text-md md:text-lg opacity-90">
                Your personalized fitness companion — built with modern web technology.
              </p>
            </div>

            <div>
              <button
                className="hidden md:inline-block text-white font-semibold py-3 px-6 rounded-full shadow-lg"
                style={{
                  background: "linear-gradient(90deg,#37d39a 0%, #3ea3f7 100%)",
                  boxShadow: "0 10px 18px rgba(36,149,118,0.14)"
                }}
              >
                Get Started 🚀
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
