"use client";

import { useEffect, useState } from "react";
import sortFaqByPosition from "@/helpers/sortFaqByPosition";
import { usePathname } from "next/navigation";
import Footer from "../Common/Footer";
import Myoffers from "../Common/Myoffers";
import Lines from "../Common/Lines";
import Navbar from "../Common/Navbar";
import Faq from "./components/Faq";
import Hero from "./components/Hero";
import BeSearchForm from "@/components/Booking/components/BeSearchForm";

function FaqPage() {
  const [faq, setFaq] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const pathname = usePathname();
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";

  useEffect(() => {
    async function fetchFaq() {
      try {
        const response = await fetch(`/api/faq/`);
        if (!response.ok) throw new Error("Failed to fetch faq post");
        const data = await response.json();
        setFaq(sortFaqByPosition(data));
      } catch (error) {
        console.error("Error loading faq:", error);
      } finally {
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => setDataLoaded(true), 500); // allow fade-out
        }, 1000); // 1s delay before fade
      }
    }

    fetchFaq();
  }, []);

  return (
    <>
      {/* Fullscreen Loader */}
      {!dataLoaded && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "#fff",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: fadeOut ? 0 : 1,
            transition: "opacity 0.5s ease-in-out",
          }}
        >
          <img src="/loader.gif" alt="Loading..." style={{ width: 100, height: 100 }} />
        </div>
      )}

      {/* Page Content */}
      {dataLoaded && faq ? (
        <>
          <Navbar />
          <Hero />
          <BeSearchForm />
          <Lines />
		  <Myoffers />
          <Faq faq={faq} />
          <Footer />
        </>
      ) : dataLoaded && !faq ? (
        <p style={{ padding: "2rem", textAlign: "center" }}>Faq not found</p>
      ) : null}
    </>
  );
}

export default FaqPage;