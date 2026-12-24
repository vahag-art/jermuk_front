"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import translations from "@/data/translations";


function Offerslist() {
  const [offers, setOffers] = useState([]);
  const pathname = usePathname();
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";

  useEffect(() => {
    async function fetchOffer() {
      try {
        const response = await fetch("/api/offers");
        if (!response.ok) throw new Error("Failed to fetch offers");
        const data = await response.json();
        setOffers(data);
      } catch (error) {
        console.error("Error fetching offers:", error);
      }
    }

    fetchOffers();
  }, []);

  useEffect(() => {
    if (gallery.length > 0) {
      // Wait for DOM to update with images
      setTimeout(() => {
        if (typeof window.initPhotoSwipeFromDOM === "function") {
          window.initPhotoSwipeFromDOM(".legendary-gallery");
        } else {
          console.warn("PhotoSwipe init function not found on window");
        }
      }, 100); // slight delay to ensure DOM is rendered
    }
  }, [gallery]);

  return (
    <>
      {/* Gallery Section */}
      <div id="gallery" className="section-all">
        <div className="container">
          <div className="extra-margin-container">
          <div style={{opacity: 0}} className="row">
          <div  className="col-lg-12">
            <div className="divider-l" />
            <div className="the-line" />
            <div className="divider-l" />
          </div>
        </div>

        <div className="section-lines">
          <div className="vertical-line-container">
            <span className="base-line" />
            <span className="moving-line" />
          </div>
          <div className="vertical-line-container center">
            <span className="base-line" />
            <span className="moving-line" />
          </div>
          <div className="vertical-line-container">
            <span className="base-line" />
            <span className="moving-line" />
          </div>
        </div>
            <div className="row">
              <div className="col-lg-12">
                <h2 className="section-heading">
                  <span>04 </span> {translations[currentLocale].checkOutThe}
                </h2>
                <div className="divider-m" />
                <h2 className="hero-heading hero-heading-dark">
                  {translations[currentLocale].photoGallery}
                </h2>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-12">
                <div className="divider-l" />
                <div className="the-line" />
                <div className="divider-l" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Images */}
      <div id="gallery-img" className="bg-light">
        <div className="divider-m-2" />
        <div className="container-fluid">
          <div className="row">
            <div className="legendary-gallery">
              {offers?.map((item, index) => (
                <figure
                  className="col-sm-12 col-md-4 hover-effect-img move-down"
                  key={index}
                >
                  <a data-size="1280x913" href={item.mainImg}>
                    <img
                      alt="Image description"
                      className="img-responsive"
                      src={item.mainImg}
                    />
                  </a>
                  <figcaption>
                    <span className="img-caption">Item description 1</span>
                    <div className="hover-effect" />
                    <div className="hover-icons">
                      <a className="ion-plus" href="#" />
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Offerslist;