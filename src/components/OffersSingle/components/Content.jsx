"use client"
import { useEffect, useState } from "react";

import GalleryBlock from "./GalleryBlock"; // This will be your custom gallery renderer

function Content({ descriptionHtml = "", gallery = [] , img="",  offer, title=""}) {
  // Replace [gallery] with a unique placeholder
  const parts = descriptionHtml.split("[gallery]");


  return (
    <div className="post-wrapper">
      <div className="lower-page lower-page-post">
        <div className="post-content">
          <div className="container">
		  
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
		  
            <div className="extra-margin-container extra-margin-container-post">
              <div className="row">
                <div className="col-md-12">
				
				

				
				
				
				
				
                  <div className="text" style={{'padding-top':'20px'}}>
                    <div className="blog-tag fs-5" >
                      {new Date(offer.startDate).toLocaleDateString()} - {new Date(offer.endDate).toLocaleDateString()} 
                    </div>
                    <div className="divider-m" />
                    <h2 style={{fontWeight: 700, fontSize: `3.5em`}}>{title}</h2>
                    <div className="divider-l" />
                  </div>
				  
                  <div className="box-img" style={{'padding-bottom':'20px'}}>
                    <div className="img-fullwidth-all">
                      <img alt={`title`} src={img}  />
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
				
                  {/* Render dynamic parts */}
                  {parts.map((part, index) => (
                    <div key={index}>
                      <div
                        className="text blog-content"
                        dangerouslySetInnerHTML={{ __html: part }}
                      />
                      {index < parts.length - 1 && (
                        <GalleryBlock gallery={gallery} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  );
}

export default Content;