import { useState } from "react";
import { faqData } from "../data/faqData";
import "./FAQSection.css";

const INITIAL_VISIBLE_COUNT = 5;

export default function FAQSection({
  title = "Frequently Asked Questions",
  eyebrow = "FAQ",
  subtitle = "",
  fixedCategory = null,
  id = "faq"
}) {
  const [showAll, setShowAll] = useState(false);

  const filteredItems = fixedCategory
    ? faqData.filter((item) => item.category === fixedCategory)
    : faqData;

  const visibleItems =
    showAll || filteredItems.length <= INITIAL_VISIBLE_COUNT
      ? filteredItems
      : filteredItems.slice(0, INITIAL_VISIBLE_COUNT);

  const [openId, setOpenId] = useState(filteredItems[0]?.id || null);

  return (
    <section className="nr-faq-section" id={id}>
      <div className="container" style={{ maxWidth: "880px" }}>
        <div className="nr-faq-header">
          <div>
            {eyebrow && <span className="nr-faq-eyebrow">{eyebrow}</span>}
            <h2 className="nr-faq-title">{title}</h2>
            {subtitle && <p className="nr-faq-subtitle">{subtitle}</p>}
          </div>
        </div>

        <div className="nr-faq-list">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className={`nr-faq-item ${isOpen ? "open" : ""}`}>
                <button
                  type="button"
                  className="nr-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span className="nr-faq-question">{item.question}</span>
                  <span className="nr-faq-icon" aria-hidden="true">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" className="nr-faq-plus-v" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div id={`faq-panel-${item.id}`} className="nr-faq-panel">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filteredItems.length > INITIAL_VISIBLE_COUNT && (
          <div className="nr-faq-more-wrap">
            <button
              type="button"
              className="nr-faq-more-btn"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? "Show fewer" : `View all ${filteredItems.length} questions`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
