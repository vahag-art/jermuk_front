import Accordion from "@/components/Common/Accordion";
import { usePathname } from "next/navigation";

function Faq({ faq }) {
  const pathname = usePathname();
  const firstSegment = pathname.split("/")[1];
  const currentLocale = ["en", "ru"].includes(firstSegment) ? firstSegment : "hy";

  return (
    <div className="section-all bg-light">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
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
      </div>

      <div className="container inner-spacer">
        <div className="row">
          <div className="col-lg-12">
            <div className="panel-wrapper">
              <Accordion items={faq} locale={currentLocale} idPrefix="faq" showPosition />
            </div>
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
  );
}

export default Faq;
