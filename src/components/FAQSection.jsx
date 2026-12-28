import { useState } from "react";
import { faqCategories, faqData } from "../data/faqData";
import "./FAQSection.css";

export default function FAQSection({
  title = "Frequently Asked Questions",
  eyebrow = "Common Questions",
  subtitle = "Clear answers about our services, project process, support, and careers.",
  fixedCategory = null,
  showCategoryTabs = true,
  id = "faq"
}) {
  const [selectedCategory, setSelectedCategory] = useState(fixedCategory || "All");
  const visibleItems =
    selectedCategory === "All"
      ? faqData
      : faqData.filter((item) => item.category === selectedCategory);

  const [openId, setOpenId] = useState(visibleItems[0]?.id || null);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    const nextList = cat === "All" ? faqData : faqData.filter((item) => item.category === cat);
    setOpenId(nextList[0]?.id || null);
  };

  return (
    <section className="nr-faq-section" id={id}>
      <div className="container" style={{ maxWidth: "1000px" }}>
        <div className="nr-faq-header">
          <div>
            <span className="nr-faq-eyebrow">{eyebrow}</span>
            <h2 className="nr-faq-title">{title}</h2>
            {subtitle && <p className="nr-faq-subtitle">{subtitle}</p>}
          </div>

          {showCategoryTabs && !fixedCategory && (
            <div className="nr-faq-tabs" role="tablist" aria-label="FAQ categories">
              {faqCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={`nr-faq-tab ${selectedCategory === cat ? "active" : ""}`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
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
                  <span className="nr-faq-question">
                    <span className="nr-faq-cat-tag">{item.category}</span>
                    {item.question}
                  </span>
                  <span className="nr-faq-icon" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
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
      </div>
    </section>
  );
}
