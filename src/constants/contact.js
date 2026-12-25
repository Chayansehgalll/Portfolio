const phoneNumber = "917042089820";
const message =
  "Hi Chayan, I'd like to connect with you. Are you available for a quick chat?";

export const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
