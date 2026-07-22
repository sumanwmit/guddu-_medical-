export interface WhatsAppOrderPayload {
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  medicineRequired: string;
  hasPrescription: "Yes" | "No";
  preferredTime?: string;
  message?: string;
}

export const WHATSAPP_PHONE = "919572423464";
export const DISPLAY_PHONE = "+91 9572423464";
export const BUSINESS_NAME = "Guddu Medical Hall";
export const BUSINESS_ADDRESS = "Guddu Medical Belhari Belajang, Gaya, Bihar 804403";

export function generateWhatsAppOrderUrl(payload: WhatsAppOrderPayload): string {
  const text = `*NEW MEDICINE ORDER - ${BUSINESS_NAME}*
  
*Customer Name:* ${payload.customerName.trim()}
*Phone Number:* ${payload.phone.trim()}
${payload.email ? `*Email:* ${payload.email.trim()}\n` : ""}\
*Medicine Required:* ${payload.medicineRequired.trim()}
*Delivery Address:* ${payload.address.trim()}
*Prescription Available:* ${payload.hasPrescription}
${payload.preferredTime ? `*Preferred Time:* ${payload.preferredTime.trim()}\n` : ""}\
${payload.message ? `*Additional Notes:* ${payload.message.trim()}\n` : ""}\n\
_Sent via Guddu Medical Hall Website_`;

  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodedText}`;
}

export function generateWhatsAppQuickInquiryUrl(message: string): string {
  const text = `Hello ${BUSINESS_NAME}, ${message}`;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}
