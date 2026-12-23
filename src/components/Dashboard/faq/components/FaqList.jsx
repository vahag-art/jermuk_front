"use client";
import { useEffect, useState } from "react";
import sortFaqByPosition from "@/helpers/sortFaqByPosition";

export default function FaqList() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFaqs() {
      try {
        const response = await fetch("/api/faq");
        if (!response.ok) {
          throw new Error("Failed to fetch faqs");
        }
        const data = await response.json();
        setFaqs(sortFaqByPosition(data));
      } catch (error) {
        console.error("Error fetching faqs:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchFaqs();
  }, []);

  const handleRemoveFaq = async (faqId) => {
    if (!confirm("Are you sure you want to delete this faq?")) return;

    try {
      const response = await fetch(`/api/faq/?id=${faqId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete faq");
      }

      setFaqs((prev) => prev.filter((faq) => faq._id !== faqId));
      alert("Faq deleted successfully!");
    } catch (error) {
      console.error("Error deleting faq:", error);
      alert("Failed to delete faq. Please try again.");
    }
  };

  if (loading) {
    return <p className="mg-b-20">Loading Faqs...</p>;
  }

  if (faqs.length === 0) {
    return <p className="mg-b-20">No Faqs Available</p>;
  }

  return (
    <>
      <div className="table-responsive">
        <table className="table mg-b-0">
          <thead>
            <tr>
              <th>Pos</th>
              <th>Title</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {faqs.map((faq) => (
              <tr key={faq._id}>
			    <td style={{ width: "5%" }}>                  
                    {faq.pos}                  
                </td>
                <td style={{ width: "95%" }}>
                  <a href={`/dashboard/faq/${faq._id}`}>
                    {faq.title?.en || "(No Title)"}
                  </a>
                </td>
                <td style={{ textAlign: "center" }}>
                  <button
                    className="btn-remove"
                    onClick={() => handleRemoveFaq(faq._id)}
                  >
                    X
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style jsx>{`
        .section {
          margin-bottom: 20px;
        }
        label {
          font-weight: bold;
          margin-bottom: 5px;
          display: block;
        }
        .input-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .btn-remove {
          color: red;
          cursor: pointer;
        }
        .btn-add {
          margin-top: 10px;
          color: blue;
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