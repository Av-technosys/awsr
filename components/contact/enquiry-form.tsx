"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, Send } from "lucide-react";
import { useToast } from "@/components/providers/toast-provider";
import { enquiryLimits, validateEnquiry, type EnquiryValues } from "@/lib/enquiry";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FormErrors = Partial<Record<keyof EnquiryValues, string>>;

const initialValues: EnquiryValues = {
  name: "",
  phone: "",
  email: "",
  course: "",
  joiningDate: "",
  message: "",
};

const labels = {
  en: {
    name: "Full Name",
    namePlaceholder: "Your full name",
    phone: "Phone Number",
    phonePlaceholder: "+91 98XXX XXXXX",
    email: "Email Address",
    optional: "(Optional)",
    emailPlaceholder: "you@example.com",
    course: "Course or Examination",
    coursePlaceholder: "e.g., UPSC, RAS or NEET",
    joiningDate: "Expected Joining Date",
    message: "Message",
    messagePlaceholder:
      "Share your requirements, questions on facilities, fees or availability, or a preferred visit time.",
    requiredNote: "Fields marked with * are required.",
    submit: "Send an Enquiry",
    submitting: "Sending Enquiry...",
    submittedTitle: "Enquiry Submitted",
    errName: "Please enter the student, parent or guardian name.",
    errPhoneRequired: "Please enter a contact phone number.",
    errPhoneValid: "Enter a valid phone number with 10–15 digits. You may include a country code.",
    errEmail: "Please enter a valid email address or leave it blank.",
    errSend: "We couldn’t send your enquiry. Your details are still here. Please try again or call the residence office.",
    errDate: "Please choose a valid joining date.",
    errPastDate: "Please choose today or a future joining date.",
    errLength: "This entry is too long. Please shorten it.",
    checkTitle: "Please check your details",
    checkText: "Correct the highlighted fields and send your enquiry again.",
    errorTitle: "Enquiry not sent",
    errOffline: "You appear to be offline. Reconnect to the internet and try again. Your details have been kept.",
    errNetwork: "We couldn’t connect. Check your internet connection and try again. Your details have been kept.",
    errTimeout: "This is taking longer than expected. Your enquiry may have been received. Please call the residence office before sending it again.",
    errUnavailable: "Online enquiries are temporarily unavailable. Please call the residence office for assistance.",
    errRate: "Too many attempts. Please wait a minute before trying again.",
    successToast: "Your enquiry has been sent to the residence office. Thank you for getting in touch.",
  },
  hi: {
    name: "पूरा नाम",
    namePlaceholder: "अपना पूरा नाम लिखें",
    phone: "फ़ोन नंबर",
    phonePlaceholder: "+91 98XXX XXXXX",
    email: "ईमेल पता",
    optional: "(वैकल्पिक)",
    emailPlaceholder: "you@example.com",
    course: "पाठ्यक्रम या परीक्षा",
    coursePlaceholder: "जैसे UPSC, RAS या NEET",
    joiningDate: "संभावित प्रवेश तिथि",
    message: "संदेश",
    messagePlaceholder:
      "आवास आवश्यकताओं, सुविधाओं, शुल्क, उपलब्धता या आने के संभावित समय के बारे में लिखें।",
    requiredNote: "* से चिह्नित फ़ील्ड आवश्यक हैं।",
    submit: "पूछताछ भेजें",
    submitting: "भेजा जा रहा है...",
    submittedTitle: "पूछताछ दर्ज हो गई",
    errName: "कृपया छात्रा, माता-पिता या अभिभावक का नाम दर्ज करें।",
    errPhoneRequired: "कृपया संपर्क फ़ोन नंबर दर्ज करें।",
    errPhoneValid: "कृपया 10–15 अंकों का मान्य फ़ोन नंबर लिखें। देश का कोड भी जोड़ सकते हैं।",
    errEmail: "कृपया मान्य ईमेल पता दर्ज करें या इसे खाली छोड़ें।",
    errSend: "पूछताछ नहीं भेजी जा सकी। आपका विवरण सुरक्षित है। कृपया दोबारा प्रयास करें या कार्यालय में कॉल करें।",
    errDate: "कृपया प्रवेश की मान्य तिथि चुनें।",
    errPastDate: "कृपया आज या भविष्य की प्रवेश तिथि चुनें।",
    errLength: "यह विवरण बहुत लंबा है। कृपया इसे छोटा करें।",
    checkTitle: "कृपया अपना विवरण जाँचें",
    checkText: "चिह्नित फ़ील्ड ठीक करके पूछताछ दोबारा भेजें।",
    errorTitle: "पूछताछ नहीं भेजी गई",
    errOffline: "आप इंटरनेट से जुड़े नहीं हैं। कृपया कनेक्शन चालू करके दोबारा प्रयास करें। आपका विवरण सुरक्षित है।",
    errNetwork: "कनेक्शन नहीं हो सका। इंटरनेट जाँचकर दोबारा प्रयास करें। आपका विवरण सुरक्षित है।",
    errTimeout: "अपेक्षा से अधिक समय लग रहा है। पूछताछ प्राप्त हो चुकी हो सकती है। दोबारा भेजने से पहले कृपया कार्यालय में कॉल करें।",
    errUnavailable: "ऑनलाइन पूछताछ अभी उपलब्ध नहीं है। सहायता के लिए कृपया कार्यालय में कॉल करें।",
    errRate: "बहुत अधिक प्रयास हुए हैं। कृपया एक मिनट बाद दोबारा प्रयास करें।",
    successToast: "आपकी पूछताछ आवास कार्यालय को भेज दी गई है। संपर्क करने के लिए धन्यवाद।",
  },
};

const fieldClassName = "min-h-11 rounded-none border-0 border-b border-border bg-transparent px-0 py-2 shadow-none transition-colors placeholder:text-text-secondary/70 focus-visible:border-b-2 focus-visible:border-primary focus-visible:ring-0 dark:bg-transparent";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="flex items-center gap-1.5 text-xs font-medium text-error">
      <AlertCircle aria-hidden="true" className="size-3.5 shrink-0" />
      {message}
    </p>
  );
}

export function EnquiryForm() {
  const { language } = useLanguage();
  const t = labels[language];
  const [values, setValues] = useState<EnquiryValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const notify = useToast();
  const submittingRef = useRef(false);

  function translatedErrors(codes: Record<string, unknown>): FormErrors {
    const result: FormErrors = {};
    for (const field of Object.keys(initialValues) as (keyof EnquiryValues)[]) {
      const code = codes[field];
      if (typeof code === "string" && code.startsWith("err") && Object.hasOwn(t, code)) {
        result[field] = t[code as keyof typeof t];
      }
    }
    return result;
  }

  function focusError(nextErrors: FormErrors) {
    const first = Object.keys(nextErrors)[0];
    if (!first) return;
    requestAnimationFrame(() => {
      document.getElementById(first === "joiningDate" ? "enquiry-joining-date" : `enquiry-${first}`)?.focus();
    });
  }

  function updateField<K extends keyof EnquiryValues>(field: K, value: EnquiryValues[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;
    setSubmitError(null);
    const nextErrors = translatedErrors(validateEnquiry(values));
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusError(nextErrors);
      notify({ variant: "error", title: t.checkTitle, description: t.checkText });
      return;
    }
    if (!navigator.onLine) {
      setSubmitError(t.errOffline);
      notify({ variant: "error", title: t.errorTitle, description: t.errOffline });
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.sent !== true) {
        let message = t.errSend;
        if (response.status === 400) {
          message = t.checkText;
          if (result?.fieldErrors && typeof result.fieldErrors === "object") {
            const serverErrors = translatedErrors(result.fieldErrors);
            setErrors(serverErrors);
            focusError(serverErrors);
          }
        } else if (response.status === 429) message = t.errRate;
        else if (response.status === 503) message = t.errUnavailable;
        else if (response.status === 504) message = t.errTimeout;
        setSubmitError(message);
        notify({ variant: "error", title: t.errorTitle, description: message });
        return;
      }
      setValues(initialValues);
      setErrors({});
      notify({ variant: "success", title: t.submittedTitle, description: t.successToast });
    } catch (error) {
      const message = error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError")
        ? t.errTimeout : navigator.onLine ? t.errNetwork : t.errOffline;
      setSubmitError(message);
      notify({ variant: "error", title: t.errorTitle, description: message });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="flex flex-col gap-6">
      <fieldset disabled={isSubmitting} className="m-0 grid min-w-0 gap-x-6 gap-y-6 border-0 p-0 sm:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <Label htmlFor="enquiry-name" className="flex-wrap leading-snug text-primary">
            {t.name} <span className="text-secondary">*</span>
          </Label>
          <Input
            className={fieldClassName}
            id="enquiry-name"
            maxLength={enquiryLimits.name}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            placeholder={t.namePlaceholder}
          />
          <FieldError id="enquiry-name-error" message={errors.name} />
        </div>

        <div className="min-w-0 space-y-1">
          <Label htmlFor="enquiry-phone" className="flex-wrap leading-snug text-primary">
            {t.phone} <span className="text-secondary">*</span>
          </Label>
          <Input
            className={fieldClassName}
            id="enquiry-phone"
            maxLength={enquiryLimits.phone}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
            placeholder={t.phonePlaceholder}
          />
          <FieldError id="enquiry-phone-error" message={errors.phone} />
        </div>

        <div className="min-w-0 space-y-1">
          <Label htmlFor="enquiry-email" className="flex-wrap leading-snug text-primary">
            {t.email} <span className="text-xs font-normal text-text-secondary">{t.optional}</span>
          </Label>
          <Input
            className={fieldClassName}
            id="enquiry-email"
            maxLength={enquiryLimits.email}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            placeholder={t.emailPlaceholder}
          />
          <FieldError id="enquiry-email-error" message={errors.email} />
        </div>

        <div className="min-w-0 space-y-1">
          <Label htmlFor="enquiry-course" className="flex-wrap leading-snug text-primary">
            {t.course}
          </Label>
          <Input
            className={fieldClassName}
            id="enquiry-course"
            maxLength={enquiryLimits.course}
            name="course"
            type="text"
            aria-invalid={Boolean(errors.course)}
            aria-describedby={errors.course ? "enquiry-course-error" : undefined}
            value={values.course}
            onChange={(e) => updateField("course", e.target.value)}
            placeholder={t.coursePlaceholder}
          />
          <FieldError id="enquiry-course-error" message={errors.course} />
        </div>

        <div className="min-w-0 space-y-1 sm:col-span-2">
          <Label htmlFor="enquiry-joining-date" className="flex-wrap leading-snug text-primary">
            {t.joiningDate}
          </Label>
          <Input
            className={fieldClassName}
            id="enquiry-joining-date"
            name="joiningDate"
            type="date"
            aria-invalid={Boolean(errors.joiningDate)}
            aria-describedby={errors.joiningDate ? "enquiry-joining-date-error" : undefined}
            value={values.joiningDate}
            onChange={(e) => updateField("joiningDate", e.target.value)}
          />
          <FieldError id="enquiry-joining-date-error" message={errors.joiningDate} />
        </div>

        <div className="min-w-0 space-y-1 sm:col-span-2">
          <Label htmlFor="enquiry-message" className="flex-wrap leading-snug text-primary">
            {t.message}
          </Label>
          <Textarea
            className={`${fieldClassName} min-h-24 resize-y leading-6`}
            id="enquiry-message"
            maxLength={enquiryLimits.message}
            name="message"
            rows={3}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "enquiry-message-error" : undefined}
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder={t.messagePlaceholder}
          />
          <FieldError id="enquiry-message-error" message={errors.message} />
        </div>
      </fieldset>

      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <p className="text-xs text-text-secondary">{t.requiredNote}</p>
        <Button type="submit" variant="secondary" size="lg" loading={isSubmitting} className="w-full sm:w-auto">
          <Send aria-hidden="true" className="size-4" />
          {isSubmitting ? t.submitting : t.submit}
        </Button>
      </div>
      {submitError && (
        <p role="alert" className="rounded-lg border border-error/20 bg-error-bg/60 px-4 py-3 text-sm leading-6 text-error">
          {submitError}
        </p>
      )}
    </form>
  );
}
