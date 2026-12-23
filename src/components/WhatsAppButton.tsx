const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/918824417755?text=Hi%2C%20I%20want%20to%20connect."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="
        fixed bottom-5 right-5
        w-14 h-14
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
        className="relative w-8 h-8"
      />
    </a>
  );
};

export default WhatsAppButton;
