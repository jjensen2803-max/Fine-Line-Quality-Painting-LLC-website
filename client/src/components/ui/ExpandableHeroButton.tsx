export default function ExpandableHeroButton() {
  const handleClick = () => {
    // Scroll to the contact form at the bottom of the page
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-2 h-14 px-8 py-3 text-lg font-medium text-white bg-brand-amber rounded-full hover:opacity-90 transition-opacity mt-4"
    >
      Get Your Free Quote
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </button>
  );
}
