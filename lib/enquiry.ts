export interface EnquiryValues {
  name: string;
  phone: string;
  email: string;
  course: string;
  joiningDate: string;
  message: string;
}

export const enquiryLimits = { name: 120, phone: 40, email: 254, course: 160, joiningDate: 10, message: 3000 };

export type EnquiryErrorCode = "errName" | "errPhoneRequired" | "errPhoneValid" | "errEmail" | "errDate" | "errPastDate" | "errLength";
export type EnquiryErrors = Partial<Record<keyof EnquiryValues, EnquiryErrorCode>>;

export function getToday() {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function validateEnquiry(values: EnquiryValues, today = getToday()): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!values.name.trim()) errors.name = "errName";
  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (!phone) errors.phone = "errPhoneRequired";
  else if (!/^\+?[\d\s().-]+$/.test(phone) || digits.length < 10 || digits.length > 15) errors.phone = "errPhoneValid";
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "errEmail";

  if (values.joiningDate) {
    const date = new Date(`${values.joiningDate}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.joiningDate) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== values.joiningDate) errors.joiningDate = "errDate";
    else if (values.joiningDate < today) errors.joiningDate = "errPastDate";
  }

  for (const field of Object.keys(enquiryLimits) as (keyof EnquiryValues)[]) {
    if (values[field].trim().length > enquiryLimits[field]) errors[field] = "errLength";
  }
  return errors;
}
