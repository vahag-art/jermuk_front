"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import translations from "@/data/translations";

function Navbar() {
  const pathname = usePathname();

  const supportedLocales = ["en", "ru"];
  const segments = pathname.split("/");
  const firstSegment = segments[1];
  const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";
  const availableLocales = ["", "ru", "en"];
  const pathWithoutLocale = supportedLocales.includes(firstSegment)
    ? `/${segments.slice(2).join("/")}`
    : pathname;

  const prefix = currentLocale === "hy" ? "" : `/${currentLocale}`;

  const [rooms, setRooms] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [diningAndEvents, setDiningAndEvents] = useState([]);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdownIndex, setOpenDropdownIndex] = useState(null);
  const [isLangOpen, setIsLangOpen] = useState(false);

  useEffect(() => {
    async function fetchRooms() {
      try {
        const response = await fetch("/api/room");
        if (!response.ok) throw new Error("Failed to fetch rooms");
        const data = await response.json();
        setRooms(data);
      } catch (error) {
        console.error("Error fetching rooms:", error);
      }
    }

    async function fetchFacilities() {
      try {
        const response = await fetch("/api/facility");
        if (!response.ok) throw new Error("Failed to fetch facilities");
        const data = await response.json();
        setFacilities(data.filter(f => !f.diningAndEvent));
        setDiningAndEvents(data.filter(f => f.diningAndEvent));
      } catch (error) {
        console.error("Error fetching facilities:", error);
      }
    }

    fetchRooms();
    fetchFacilities();
  }, []);

  const NavbarItems = [
    { label: translations[currentLocale].menuHome, link: `${prefix}/` },
    { label: translations[currentLocale].menuAbout, link: `${prefix}/about` },
    {
      label: translations[currentLocale].menuRooms,
      link: `${prefix}/rooms`,
      dropown: rooms.map(room => ({
        label: room.name[currentLocale],
        link: `${prefix}/rooms/${room.alias}`,
      })),
    },
    {
      label: translations[currentLocale].menufacil,
      link: `${prefix}/facelities`,
      dropown: facilities.map(facility => ({
        label: facility.name[currentLocale],
        link: `${prefix}/facelities/${facility.alias}`,
      })),
    },
    {
      label: translations[currentLocale].menuDandE,
      link: `${prefix}/facelities`,
      dropown: diningAndEvents.map(event => ({
        label: event.name[currentLocale],
        link: `${prefix}/facelities/${event.alias}`,
      })),
    },
    { label: translations[currentLocale].menuGallery, link: `${prefix}/gallery` },
    { label: translations[currentLocale].menuBlog, link: `${prefix}/blog` },
    { label: translations[currentLocale].menuOffers, link: `${prefix}/offers` },
	
    { label: translations[currentLocale].menuBooking, link: `${prefix}/booking` },
    { label: translations[currentLocale].menuFaq, link: `${prefix}/faq` },
    { label: translations[currentLocale].mnenuContact, link: `${prefix}/contact` },
  ];

  return (
    <nav className="navbar navbar-fixed-top navbar-bg-switch">
      <div className="container-fluid nopadding">
        <div className="navbar-header fadeIn-element">
          <div className="logo">
            <a className="navbar-brand logo" href={prefix || "/"}>
              <img alt="Logo" className="logo-light" src="/img/logo-light.png" />
              <img alt="Logo" className="logo-dark" src="/img/logo-dark.png" />
            </a>
          </div>
        </div>

        <div className="main-navigation fadeIn-element">
          <div className="navbar-header">
            <button
              type="button"
              className="navbar-toggle collapsed"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="sr-only">Toggle navigation</span>
              <span className="icon-bar" />
              <span className="icon-bar" />
              <span className="icon-bar" />
            </button>
          </div>

          <div className={`collapse navbar-collapse ${isMobileMenuOpen ? "in" : ""}`} id="navbar-collapse">
            <ul className="nav navbar-nav navbar-right">

              {/* Mobile Language Switcher */}
              <li
                style={{ borderBottom: "1px solid lightgrey", width: "80%", margin: "auto" }}
                className="dropdown mobile-lang"
              >
                <a
                  href="#"
                  className="dropdown-toggle disabled-custom"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsLangOpen(!isLangOpen);
                  }}
                >
                  {currentLocale.toUpperCase()} <span className="caret" />
                </a>
                <ul className={`lang dropdown-menu ${isLangOpen ? "show" : ""}`}>
                  {availableLocales
                    .filter(locale =>
                      (locale === "" && currentLocale !== "hy") ||
                      (locale !== "" && locale !== currentLocale)
                    )
                    .map(locale => {
                      const targetPath = locale === "" ? pathWithoutLocale : `/${locale}${pathWithoutLocale}`;
                      return (
                        <li key={locale}>
                          <a className="nav-close" href={targetPath}>
                            {locale === "" ? "HY" : locale.toUpperCase()}
                          </a>
                        </li>
                      );
                    })}
                </ul>
              </li>

              {/* Navbar Items */}
              {NavbarItems.map((item, index) =>
                item.dropown ? (
                  <li className="dropdown" key={index}>
                    <a
                      href="#"
                      className="dropdown-toggle disabled-custom"
                      onClick={(e) => {
                        e.preventDefault();
                        setOpenDropdownIndex(openDropdownIndex === index ? null : index);
                      }}
                    >
                      {item.label} <span className="caret" />
                    </a>
                    <ul className={`lang dropdown-menu ${openDropdownIndex === index ? "show" : ""}`}>
                      {item.dropown.map((dropItem, dropIndex) => (
                        <li key={dropIndex}>
                          <a className="nav-close" href={dropItem.link}>
                            {dropItem.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={index}>
                    <a href={item.link}>{item.label}</a>
                  </li>
                )
              )}

              {/* Desktop Language Switcher */}
              <li className="dropdown desktop-lang">
                <a
                  href="#"
                  className="dropdown-toggle disabled-custom"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsLangOpen(!isLangOpen);
                  }}
                >
                  {currentLocale.toUpperCase()} <span className="caret" />
                </a>
                <ul className={`lang dropdown-menu ${isLangOpen ? "show" : ""}`}>
                  {availableLocales
                    .filter(locale =>
                      (locale === "" && currentLocale !== "hy") ||
                      (locale !== "" && locale !== currentLocale)
                    )
                    .map(locale => {
                      const targetPath = locale === "" ? pathWithoutLocale : `/${locale}${pathWithoutLocale}`;
                      return (
                        <li key={locale}>
                          <a className="nav-close" href={targetPath}>
                            {locale === "" ? "HY" : locale.toUpperCase()}
                          </a>
                        </li>
                      );
                    })}
                </ul>
              </li>

            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;