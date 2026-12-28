const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/918824417755?text=Hi%2C%20I%20want%20to%20connect."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="
        [view-transition-name:whatsapp] fixed bottom-4 right-4 md:bottom-5 md:right-5
        w-12 h-12 md:w-14 md:h-14
        bg-[#25D366]
        rounded-full
        flex items-center justify-center
        shadow-xl
        z-50
        transition-transform hover:scale-110 active:scale-95
      "
    >
      {/* Three soft pulses after the page loads, then still */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] motion-safe:animate-ping [animation-delay:2s] [animation-iteration-count:3]" aria-hidden />
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp"
        className="relative w-7 h-7 md:w-8 md:h-8"
      />
    </a>
  );
};

export default WhatsAppButton;
