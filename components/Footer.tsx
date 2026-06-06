"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#home");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="w-full bg-brand-white text-brand-black border-t border-brand-black/5 py-12 md:py-16 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Large Logo */}
        <a
          href="#home"
          onClick={handleLogoClick}
          className="text-3xl font-black font-display tracking-tighter text-brand-black hover:opacity-80 transition-opacity"
        >
          chaitanya<span className="text-brand-red">.</span>
        </a>

        {/* Copyright Text */}
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-gray/60 font-sans text-center md:text-right">
          © {currentYear} Chaitanya Alubilli. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
