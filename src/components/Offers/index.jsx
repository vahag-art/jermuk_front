"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Footer from "../Common/Footer";
import Myoffers from "../Common/Myoffers";
import Lines from "../Common/Lines";
import Navbar from "../Common/Navbar";
import Otheroffers3 from "../Common/Otheroffers3";
import Otheroffers2 from "../Common/Otheroffers2";
import Content from "./components/Content";
import Offers from "./components/Offers";
import Other from "./components/Other";
import Hero from "./components/Hero";
import { isWithinInterval } from 'date-fns';
function OffersPage() {
  const [offers, setOffers] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const pathname = usePathname();
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const currentLocale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";

  useEffect(() => {
    async function fetchOffers() {
      try {
        const response = await fetch(`/api/offers/`);
        if (!response.ok) throw new Error("Failed to fetch offers post");
        const data = await response.json();
		const d = data.filter( data => isWithinInterval(new Date(), {start:data.startDate, end:data.endDate} ));
		if(d.length>0){
		console.log('data splice ', d.splice(1));
        setOffers(d);}// else setOffers(null);
      } catch (error) {
        console.error("Error loading offers:", error);
      } finally {
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => setDataLoaded(true), 500); // allow fade-out
        }, 1000); // 1s delay before fade
      }
    }

    fetchOffers();
  }, []);

  function gImg(offers, currentLocale) {
	  
	  
	    let img ;

  switch (currentLocale) {
    case "en":
      img = offers.mainImgen ? offers.mainImgen : offers.mainImg;
      break;

    case "ru":
      img = offers.mainImgru ? offers.mainImgru : offers.mainImg;
      break;
	  
    default:
    case "hy":
      img = offers.mainImg;
      break;


  }
	  
	  return img;
  }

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
      {dataLoaded && offers ? (
        <>
          <Navbar />
          <Hero />
          <Lines />
          <Myoffers />
		  <Content descriptionHtml={offers[0]?.description[currentLocale]} gallery={offers[0].gallery}  img={ gImg(offers[0], currentLocale) } offer={offers[0]} title={offers[0]?.title[currentLocale]}/>
		  <Otheroffers3 curr_alias={offers[0].alias}/>
		  {/**/}
		  {/*<Offers offers={offers} />*/}
		  {/*<Otheroffers3 curr_alias={offers[0].alias}/>*/}
		  {/*<Other  offers={offers} locale={currentLocale} />*/}
          <Footer />
        </>
      ) : dataLoaded && !offers ? (
	  <>
<Navbar />
          <Hero />
          <Lines />
          <Myoffers />		  
		<Otheroffers3 />
<Footer />		
	  </>	
      ) : null}
    </>
  );
}

export default OffersPage;