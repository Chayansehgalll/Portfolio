import { useState } from "react";
import emailjs from "@emailjs/browser";
import Alert from "../components/Alert";
import { CopyEmailButton } from "../components/CopyEmailButton";
import TinyDrive from "../components/TinyDrive";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState("success");
  const [alertMessage, setAlertMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showAlertMessage = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setFormData({ name: "", email: "", message: "" });
      showAlertMessage("success", "Your message has been sent!");
    } catch (error) {
      console.error("EmailJS Error:", error);
      showAlertMessage("danger", "Something went wrong! Check console.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="relative c-space section-spacing">
      {showAlert && <Alert type={alertType} text={alertMessage} />}
      <div className="grid gap-5 lg:grid-cols-12 lg:items-start lg:gap-6">
        <div className="grid gap-5 lg:col-span-9 lg:grid-cols-9 lg:gap-6">
          <div className="lg:col-span-3">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-aqua">
              Get in touch
            </p>
            <h2 className="text-heading">Let&apos;s talk.</h2>
            <p className="mt-3 text-sm leading-6 text-neutral-400">
              Have an AI or full-stack project in mind? Send me a note.
            </p>
            <div className="mt-5">
              <CopyEmailButton />
            </div>
          </div>
          <div className="lg:col-span-6">
            <form className="w-full" onSubmit={handleSubmit}>
              <div className="rounded-2xl border border-white/10 bg-[#080916]/80 p-4 sm:p-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="field-label">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="field-input field-input-focus"
                      placeholder="Your name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="field-label">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="field-input field-input-focus"
                      placeholder="you@example.com"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="mt-3">
                  <label htmlFor="message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    className="field-input field-input-focus"
                    placeholder="What would you like to build?"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="mt-4 min-h-11 rounded-lg bg-radial from-lavender to-royal px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:opacity-50"
                >
                  {isLoading ? "Sending..." : "Send message"}
                </button>
              </div>
            </form>
          </div>
        </div>
        <div className="lg:col-span-3">
          <TinyDrive />
        </div>
      </div>
    </section>
  );
};

export default Contact;
