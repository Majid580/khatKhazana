import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import ReactCountryFlag from "react-country-flag";

const linkBase =
  "text-neutral-800 text-[13px] sm:text-[14px] tracking-[0.2px] hover:underline underline-offset-4 whitespace-nowrap";
const linkActive = "font-semibold underline";

export default function Navbar() {
  const navClass = ({ isActive }) =>
    `${linkBase} ${isActive ? linkActive : ""}`;

  const LANGS = [
    { code: "GB", label: "English" },
    { code: "FR", label: "Français" },
    { code: "DE", label: "Deutsch" },
    { code: "PK", label: "Urdu" },
  ];
  const [lang, setLang] = useState(LANGS[0]);
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 bg-no-repeat bg-top"
      style={{
        backgroundImage: "url('/images/navbar-bg.png')",
        backgroundSize: "100% 100%",
      }}
      role="banner"
    >
      {/* Flexible, wraps on small screens; NO horizontal overflow */}
      <div className="max-w-[1240px] mx-auto w-full px-3 sm:px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-2 overflow-x-hidden">
        {/* Brand (flex-1 so it takes leftover space on the first row) */}
        <a
          href="/"
          className="flex items-center gap-3 min-w-0 flex-1"
          aria-label="Home"
        >
          <img
            src="/images/logo.png"
            alt="Logo"
            className="h-10 sm:h-12 w-auto"
          />

          {/* Title + Tagline (tagline below) */}
          <span className="flex flex-col min-w-0 leading-tight">
            <span className="font-title text-[22px] sm:text-[26px] md:text-[22px] font-bold text-neutral-900">
              Khat Khazana
            </span>
            <span
              className="text-neutral-900"
              style={{
                fontFamily: "'Ephesis', cursive",
                fontSize: "18px",
                lineHeight: 1,
              }}
            >
              Love 1st Letter
            </span>
          </span>
        </a>

        {/* Right controls (flag + search) — tiny on mobile, fixed width to avoid push-off */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 order-2 sm:order-3">
          {/* Language dropdown */}
          <div
            className="relative"
            tabIndex={0}
            onBlur={() => setTimeout(() => setOpen(false), 100)}
          >
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-1.5 sm:gap-2 px-2 py-1 rounded-md"
              aria-haspopup="listbox"
              aria-expanded={open}
              title={lang.label}
            >
              <ReactCountryFlag
                countryCode={lang.code}
                svg
                style={{ width: "18px", height: "12px" }}
                className="rounded-[2px] ring-1 ring-black/15"
              />
              <svg viewBox="0 0 20 20" className="w-3.5 h-3.5">
                <path fill="currentColor" d="M5.5 7l4.5 6 4.5-6z" />
              </svg>
            </button>

            {open && (
              <ul
                className="absolute right-0 mt-2 w-40 rounded-md border border-black/10 bg-white shadow-lg p-1 z-50"
                role="listbox"
              >
                {LANGS.map((opt) => (
                  <li key={opt.code}>
                    <button
                      type="button"
                      onClick={() => {
                        setLang(opt);
                        setOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-2 py-1.5 hover:bg-black/5 rounded text-left"
                      role="option"
                      aria-selected={opt.code === lang.code}
                    >
                      <ReactCountryFlag
                        countryCode={opt.code}
                        svg
                        style={{ width: "16px", height: "11px" }}
                        className="rounded-[2px] ring-1 ring-black/15"
                      />
                      <span className="text-[12px] sm:text-[13px]">
                        {opt.label}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Search — extra compact on mobile */}
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center h-[26px] pl-2 pr-2 rounded-full border"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5 text-neutral-700"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.71.71l.27.28v.79l5 5 1.5-1.5-5-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z"
              />
            </svg>
            <input
              type="search"
              placeholder="Search"
              aria-label="Search"
              className="bg-transparent outline-none pl-1 text-[12px] sm:text-[13px] placeholder:text-neutral-500 w-[90px] sm:w-[130px]"
            />
          </form>
        </div>

        {/* Menu — full width under brand on small; inline between brand & right on md+ */}
        <nav
          className="
            order-3 w-full sm:w-auto sm:order-2
            mt-1 sm:mt-0
            flex flex-wrap sm:flex-nowrap items-center
            gap-x-3 sm:gap-x-5 md:gap-x-6 gap-y-1
          "
          aria-label="Main"
        >
          <NavLink to="/about" end className={navClass}>
            About Us
          </NavLink>
          <NavLink to="/letters" className={navClass}>
            Letters
          </NavLink>
          <NavLink to="/photographs" className={navClass}>
            Photographs
          </NavLink>
          <NavLink to="/featured" className={navClass}>
            Featured letters &amp; Photographs
          </NavLink>
          <NavLink to="/contact" className={navClass}>
            Contact Us
          </NavLink>
          <NavLink to="/submission" className={navClass}>
            Submission
          </NavLink>
          <NavLink to="/shop" className={navClass}>
            Shop
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
