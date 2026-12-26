"use client";
import { useEffect, useState } from "react";  
import { usePathname, useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import Heading from "../../components/heading"; 
import Editor from "../../../../helpers/Editor";




export default function SingleOffersPost() {
  const [offers, setOffers] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploads, setUploads] = useState({});
  const [uploadErrors, setUploadErrors] = useState({});
  const isUploading = Object.values(uploads).some(Boolean);
  const [activeLang, setActiveLang] = useState("en");
  const pathname = usePathname();
  const router = useRouter();
  const offersId = pathname.split("/").pop();
  const isNewOffers = offersId === "add";

  

  useEffect(() => {
    if (isNewOffers) {
      setOffers({
        title: { en: "", ru: "", hy: "" },
        description: { en: "", ru: "", hy: "" },
        metaTitle: { en: "", ru: "", hy: "" },
        metaDesc: { en: "", ru: "", hy: "" },
        mainImg: "",
        mainImgen: "",
        mainImgru: "",
        gallery: [],
        alias: "",
        startDate: new Date(),
        endDate: new Date(),
      });
      setLoading(false);
    } else {
      async function fetchOffers() {
        try {
          const response = await fetch(`/api/offers/?id=${offersId}`);
          if (!response.ok) throw new Error("Failed to fetch offers post");
          const data = await response.json();
          setOffers(data);
        } catch (error) {
          console.error("Error fetching offers post:", error);
        } finally {
          setLoading(false);
        }
      }
      fetchOffers();
    }
  }, [offersId, isNewOffers]);

  const handleInputChange = (field, value) => {
    setOffers((prevOffers) => ({
      ...prevOffers,
      [field]: {
        ...prevOffers[field],
        [activeLang]: value,
      },
    }));
  };
  const handleInputChange2 = (field, value) => {
	  console.log(value)
    setOffers((prevOffers) => ({
      ...prevOffers,
      [field]: {
        ...prevOffers[field], [field]: value.toLocaleString(),
      },
    }));
  };
  const handleSingleInputChange = (field, value) => {
    setOffers((prevOffers) => ({
      ...prevOffers,
      [field]: value,
    }));
  };

  const handleImageUpload = async (field, file) => {
    if (!file) return;

    setUploads((previous) => ({ ...previous, [field]: true }));
    setUploadErrors((previous) => ({ ...previous, [field]: "" }));
    try {
      if (file.size > 3 * 1024 * 1024) {
        throw new Error("Choose an image up to 3 MB.");
      }

      const image = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Could not read the image."));
        reader.readAsDataURL(file);
      });

      const response = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.url) {
        throw new Error(data.error || "Could not upload the image.");
      }

      setOffers((previous) => ({
        ...previous,
        [field]: field === "gallery" ? [...(previous.gallery ?? []), data.url] : data.url,
      }));
    } catch (error) {
      setUploadErrors((previous) => ({ ...previous, [field]: error.message }));
    } finally {
      setUploads((previous) => ({ ...previous, [field]: false }));
    }
  };

  const handleRemoveGalleryImage = (index) => {
    if (!confirm("Are you sure you want to delete this image?")) return;
    const updatedGallery = offers.gallery.filter((_, i) => i !== index);
    setOffers((prevOffers) => ({
      ...prevOffers,
      gallery: updatedGallery,
    }));
  };

  const handleSubmit = async () => {
    if (isUploading) return;
    if (!offers.mainImg || !offers.alias?.trim()) {
      alert("Add a main image and an alias before saving.");
      return;
    }
    try {
      const method = isNewOffers ? "POST" : "PUT";
      const response = await fetch(`/api/offers${isNewOffers ? "" : `/?id=${offersId}`}`, {
        method,
        body: JSON.stringify(offers),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        const failure = await response.json().catch(() => ({}));
        throw new Error(failure.error || failure.message || "Could not save offer (" + response.status + ").");
      }
      alert(`Offers ${isNewOffers ? "created" : "updated"} successfully!`);
    } catch (error) {
      alert(error.message);
    }
  }; 
   


  return (
    <>
      <Navbar />
      <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
        <div className="container">
          <div className="az-content-body pd-lg-l-40 d-flex flex-column">
            {loading ? (
              <p>Loading offers data...</p>
            ) : offers ? (
              <>
                <Heading title={isNewOffers ? "Add New Offers" : "Edit Offers"} />

                <div className="flex border-b mb-4">
                  {["en", "ru", "hy"].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setActiveLang(lang)}
                      className={`px-4 py-2 border-b-2`}
                      style={{ opacity: activeLang === lang ? 1 : 0.3 }}
                    >
                      {lang.toUpperCase()}
                    </button>
                  ))}
                </div>

                <div className="section">
                  <label>Alias (Slug)</label>
                  <input
                    className="form-control"
                    type="text"
                    value={offers.alias}
                    onChange={(e) => handleSingleInputChange("alias", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Title</label>
                  <input
                    className="form-control"
                    type="text"
                    value={offers.title[activeLang]}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                  />
                </div>
                <div className="section">
                  <label>startDate ({offers.startDate.toLocaleString().split('T')[0].split('-').reverse().join('/')})</label>

                  <input
                    className="form-control"
                    type="date"
                    value={offers.startDate.toLocaleString()}
                    onChange={(e) => handleSingleInputChange("startDate", e.target.value.toLocaleString())}
                  />
                </div>
                <div className="section">
                  <label>endDate ({offers.endDate.toLocaleString().split('T')[0].split('-').reverse().join('/')})</label>
                  <input
                    className="form-control"
                    type="date"
                    value={offers.endDate.toLocaleString()}
                    onChange={(e) => handleSingleInputChange("endDate", e.target.value.toLocaleString())}
                  />
                </div>				
                <div className="section">
                  <label>Meta Title</label>
                  <input
                    className="form-control"
                    type="text"
                    value={offers.metaTitle[activeLang]}
                    onChange={(e) => handleInputChange("metaTitle", e.target.value)}
                  />
                </div>

                <div className="section">
                  <label>Meta Description</label>
                  <textarea
                    className="form-control"
                    value={offers.metaDesc[activeLang]}
                    onChange={(e) => handleInputChange("metaDesc", e.target.value)}
                  />
                </div>

                {/* <div className="section">
                  <label>Description</label>
                  <textarea
                    className="form-control"
                    value={offers.description[activeLang]}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                  />
                </div> */}

                <div className="section">
                    <label>Description</label>
 
                    <Editor
                      value={offers.description[activeLang]}
                      onChange={(val) => handleInputChange("description", val)}
                    />

                    
                </div>

                <div className="section">
                  <label>Main Image</label>
                  <div>
                    {offers?.mainImg && <img src={offers.mainImg} alt="Main" className="img-preview" />}
                  </div>
                  <input type="file" style={{ marginTop: "20px" }} accept="image/*" aria-label="Main Image" disabled={uploads.mainImg} onChange={(e) => {
                    handleImageUpload("mainImg", e.target.files[0]);
                    e.target.value = "";
                  }} />
                  {uploads.mainImg && <p role="status">Uploading image…</p>}
                  {uploadErrors.mainImg && <p role="alert">{uploadErrors.mainImg}</p>}
                </div>
				
                <div className="section">
                  <label>Main Image en</label>
                  <div>
                    {offers?.mainImgen && <img src={offers.mainImgen} alt="Main" className="img-preview" />}
                  </div>
                  <input type="file" style={{ marginTop: "20px" }} accept="image/*" aria-label="Main Image en" disabled={uploads.mainImgen} onChange={(e) => {
                    handleImageUpload("mainImgen", e.target.files[0]);
                    e.target.value = "";
                  }} />
                  {uploads.mainImgen && <p role="status">Uploading image…</p>}
                  {uploadErrors.mainImgen && <p role="alert">{uploadErrors.mainImgen}</p>}
                </div>
				
                <div className="section">
                  <label>Main Image ru</label>
                  <div>
                    {offers?.mainImgru && <img src={offers.mainImgru} alt="Main" className="img-preview" />}
                  </div>
                  <input type="file" style={{ marginTop: "20px" }} accept="image/*" aria-label="Main Image ru" disabled={uploads.mainImgru} onChange={(e) => {
                    handleImageUpload("mainImgru", e.target.files[0]);
                    e.target.value = "";
                  }} />
                  {uploads.mainImgru && <p role="status">Uploading image…</p>}
                  {uploadErrors.mainImgru && <p role="alert">{uploadErrors.mainImgru}</p>}
                </div>			

				
                <div className="section">
                  <label>Gallery</label>
                  <div className="gallery-preview" style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                    {offers.gallery.map((img, index) => (
                      <div key={index} style={{ position: "relative", width: "fit-content" }}>
                        <img src={img} className="img-thumbnail" />
                        <button className="btn-remove-gallery" onClick={() => handleRemoveGalleryImage(index)}>✖</button>
                      </div>
                    ))}
                  </div>
                  <input type="file" style={{ marginTop: "20px" }} accept="image/*" aria-label="Gallery image" disabled={uploads.gallery} onChange={(e) => {
                    handleImageUpload("gallery", e.target.files[0]);
                    e.target.value = "";
                  }} />
                  {uploads.gallery && <p role="status">Uploading image…</p>}
                  {uploadErrors.gallery && <p role="alert">{uploadErrors.gallery}</p>}
                </div>

                <button onClick={handleSubmit} disabled={isUploading} className="btn-submit">
                  {isNewOffers ? "Create Offers" : "Save Changes"}
                </button>
              </>
            ) : (
              <p>Offers not found.</p>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .img-preview,
        .img-thumbnail {
          width: 300px;
        }
        .section {
          margin-bottom: 20px;
        }
        label {
          font-weight: bold;
          margin-bottom: 5px;
          display: block;
        }
        .btn-remove-gallery {
          color: red;
          position: absolute;
          top: 0;
          right: 0;
          cursor: pointer;
        }
        .btn-submit {
          margin-top: 20px;
          padding: 10px 15px;
          background: blue;
          color: white;
          border: none;
          cursor: pointer;
        }
      `}</style>
    </>
  );
}
