"use client";
import { useEffect } from "react";  


function GalleryBlock({ gallery }) {

  useEffect(() => {
    if (!gallery || gallery.length === 0) return null; 

    if (gallery.length > 0) {
      // Destroy previous carousel instance before reinitializing
      const $carousel = $("#owl-carousel-all");
      $carousel.trigger("destroy.owl.carousel");
      $carousel.html(""); // Clear previous items to prevent duplicates

      // Append only the actual images (fixing extra blank item issue)
      gallery.forEach((img, index) => {
        $carousel.append(`
          <div class="section-item">
            <img alt="Room Image" src="${img}" /> 
          </div>
        `);
      });

      // Reinitialize Owl Carousel
      setTimeout(() => {
        $carousel.owlCarousel({
          loop: true,
          center: false,
          autoplay: true,
          autoplaySpeed: 1000,
          autoplayTimeout: 1000,
          smartSpeed: 450,
          nav: true,
          navText: ["<i class='ion-chevron-left'></i>", "<i class='ion-chevron-right'></i>"],
          navContainer: '.owl-nav-custom-all',
          responsive: {
            0: { items: 1, margin: 20 },
            768: { items: 1, margin: 20 },
            980: { items: 2, margin: 50 },
            1240: { items: 2, margin: 50 }
          }
        });
      }, 500); // Delay initialization for images to load

    }

    }, [gallery]);// Re-run effect when gallery changes
  
    return (
      <div className="carousel-item-img-wrapper carousel-item-img-wrapper-all">
          <div className="owl-carousel" id="owl-carousel-all">
            {gallery.map((img, idx) => ( 

              <div key={idx} className="section-item">
                <img src={img} alt={`Gallery image ${idx + 1}`} className="img-fluid mb-3" />
              </div>
            ))}
        </div>
      </div>
    );
  }
  
  export default GalleryBlock;
 