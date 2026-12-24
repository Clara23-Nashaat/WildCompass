import { useState, useRef } from "react";
import "./SiteInspection.css";

function SiteInspection({ lang = "en", onNext, onBackHome }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleNextClick = () => {
    if (!selectedFile) return;
    setShowResult(true);
    if (onNext) {
      onNext({ file: selectedFile, previewUrl });
    }
  };

  if (showResult) {
    return (
      <section className="wcf-inspection-page">
        <div className="desert-result-screen">
          <h2 className="desert-result-title">
            {lang === "ar"
              ? "عدة الصحراء الخاصة بك جاهزة!"
              : "Your Desert Kit is Ready!"}
          </h2>
          <p className="desert-result-subtitle">
            {lang === "ar"
              ? "قمنا بتحليل صورتك وتجهيز 7 أساسيات لمغامرتك القادمة."
              : "We analyzed your photo and packed 7 essentials for your next adventure."}
          </p>

          <div className="desert-result-image-wrap">
            <img
              src="/images/desert-kit.png"
              alt="Desert Kit Setup"
              className="desert-result-image"
            />
          </div>

          <p className="desert-result-caption">
            {lang === "ar"
              ? "كل شيء جاهز ومُعد للانطلاق تماماً كما سيبدو في الصحراء."
              : "Everything is set up and ready to go _ just like it would look in the desert."}
          </p>

          <div className="desert-result-actions">
            <button
              type="button"
              className="desert-back-btn"
              onClick={() => {
                setShowResult(false);
                if (onBackHome) onBackHome();
              }}
            >
              {lang === "ar" ? "العودة للرئيسية" : "Back to Home"}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="wcf-inspection-page">
      <h1 className="wcf-inspection-title">
        {lang === "ar" ? "فحص الموقع" : "Site Inspection"}
      </h1>

      <div
        className="wcf-inspection-card"
        style={{ backgroundImage: 'url("/images/ground.png")' }}
      >
        <div className="wcf-inspection-header">
          <h2>{lang === "ar" ? "ارفع صورتك!" : "Upload Your Photo!"}</h2>
          <p>
            {lang === "ar"
              ? "أخبرنا إلى أين ستذهب وسنقوم بترتيب معداتك المختارة بالطريقة المثالية!"
              : "Tell us where you're going and we'll arrange your selected gear in the perfect way!"}
          </p>
        </div>

        <div
          className={`wcf-dropzone ${isDragging ? "dragging" : ""}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => handleFileSelect(e.target.files?.[0])}
          />

          {previewUrl ? (
            <div
              className="wcf-preview-wrapper"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={previewUrl}
                alt="Site preview"
                className="wcf-preview-img"
              />
              <button
                type="button"
                className="wcf-change-photo-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                {lang === "ar" ? "تغيير الصورة" : "Change Photo"}
              </button>
            </div>
          ) : (
            <>
              <div className="wcf-dropzone-icon" aria-hidden="true">
                <svg
                  width="54"
                  height="46"
                  viewBox="0 0 54 46"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="2"
                    y="6"
                    width="44"
                    height="36"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M4 34L16 22L25 31L33 23L44 34"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="15" cy="16" r="3" fill="currentColor" />
                  <path
                    d="M46 2V12M41 7H51"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <p className="wcf-dropzone-text">
                {lang === "ar"
                  ? "اسحب صورتك وأفلتها هنا"
                  : "Drag and drop your photo here"}
              </p>

              <div className="wcf-dropzone-divider">
                <span>{lang === "ar" ? "أو" : "or"}</span>
              </div>

              <button
                type="button"
                className="wcf-choose-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
              >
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
                  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                  <path d="M12 13v8" />
                  <path d="m9 16 3-3 3 3" />
                </svg>
                <span>{lang === "ar" ? "اختر ملفاً" : "Choose File"}</span>
              </button>
            </>
          )}
        </div>

        <div className="wcf-inspection-footer">
          <button
            type="button"
            className="wcf-next-btn"
            disabled={!selectedFile}
            onClick={handleNextClick}
          >
            {lang === "ar" ? "التالي" : "Next"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default SiteInspection;