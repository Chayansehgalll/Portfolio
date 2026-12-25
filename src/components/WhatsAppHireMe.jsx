import { whatsappUrl } from "../constants/contact";

const WhatsAppHireMe = () => (
  <a
    aria-label="Connect with Chayan on WhatsApp."
    className="fixed bottom-16 left-5 z-50 grid size-14 place-items-center rounded-full border border-emerald-300/25 bg-[#071511]/95 text-white shadow-xl shadow-black/30 backdrop-blur-xl transition hover:scale-105 hover:bg-[#0b2119] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 sm:left-6"
    href={whatsappUrl}
    rel="noopener noreferrer"
    target="_blank"
    title="Connect with me on WhatsApp"
  >
    <span className="grid size-11 place-items-center rounded-full bg-[#25D366] text-[#062b18]">
      <svg
        aria-hidden="true"
        className="size-6"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          d="M20 11.7a8.2 8.2 0 0 1-12.2 7.1L4 20l1.2-3.6A8.2 8.2 0 1 1 20 11.7Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
        <path
          d="M9 8.5c.2-.5.5-.5.8-.5h.4c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.3 1.6 2.2 2 .2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .5-.2 1-.5 1.3-.4.4-1 .6-1.6.5-1-.1-2.3-.7-3.6-1.8-1.1-1-1.9-2.3-2.1-3.3-.2-.9.1-1.8.6-2.4Z"
          fill="currentColor"
        />
      </svg>
    </span>
  </a>
);

export default WhatsAppHireMe;
