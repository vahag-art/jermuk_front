"use client";
import { useEffect, useState } from "react";  
import { usePathname, useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import Heading from "../../components/heading"; 
import Editor from "../../../../helpers/Editor";




export default function SingleFaqPost() {
  const [faq, setFaq] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeLang, setActiveLang] = useState("en");
  const pathname = usePathname();
  const router = useRouter();
  const faqId = pathname.split("/").pop();
  const isNewFaq = faqId === "add";

  

  useEffect(() => {
    if (isNewFaq) {
      setFaq({
        title: { en: "", ru: "", hy: "" },
        description: { en: "", ru: "", hy: "" },
		pos:"0",
      });
      setLoading(false);
    } else {
      async function fetchFaq() {
        try {
          const response = await fetch(`/api/faq/?id=${faqId}`);
          if (!response.ok) throw new Error("Failed to fetch faq post");
          const data = await response.json();
          setFaq(data);
        } catch (error) {
          console.error("Error fetching faq post:", error);
        } finally {
          setLoading(false);
        }
      }
      fetchFaq();
    }
  }, [faqId, isNewFaq]);

  const handleInputChange = (field, value) => {
    setFaq((prevFaq) => ({
      ...prevFaq,
      [field]: {
        ...prevFaq[field],
        [activeLang]: value,
      },
    }));
  };

  const handleSingleInputChange = (field, value) => {
    setFaq((prevFaq) => ({
      ...prevFaq,
      [field]: value,
    }));
  };







  const handleSubmit = async () => {
    try {
      const method = isNewFaq ? "POST" : "PUT";
      const response = await fetch(`/api/faq${isNewFaq ? "" : `/?id=${faqId}`}`, {
        method,
        body: JSON.stringify(faq),
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Failed to save faq post");
      alert(`Faq ${isNewFaq ? "created" : "updated"} successfully!`);
    } catch (error) {
      console.error("Error saving faq:", error);
    }
  }; 
   


  return (
    <>
      <Navbar />
      <div className="az-content pd-y-20 pd-lg-y-30 pd-xl-y-40">
        <div className="container">
          <div className="az-content-body pd-lg-l-40 d-flex flex-column">
            {loading ? (
              <p>Loading faq data...</p>
            ) : faq ? (
              <>
                <Heading title={isNewFaq ? "Add New Faq" : "Edit Faq"} />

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
                  <label>Title</label>
                  <input
                    className="form-control"
                    type="text"
                    value={faq.title[activeLang]}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                  />
                </div>





                <div className="section">
                    <label>Description</label>
 
                    <Editor
                      value={faq.description[activeLang]}
                      onChange={(val) => handleInputChange("description", val)}
                    />

                    
                </div>

                <div className="section">
                  <label>Pos</label>
                  <input
                    className="form-control"
                    type="text"
                    value={faq.pos}
					onChange={(e) => handleSingleInputChange("pos", e.target.value)}
                    
                  />
                </div>

                <button onClick={handleSubmit} className="btn-submit">
                  {isNewFaq ? "Create Faq" : "Save Changes"}
                </button>
              </>
            ) : (
              <p>Faq not found.</p>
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