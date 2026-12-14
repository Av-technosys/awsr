"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Mail,
  MessageSquare,
  Phone,
  RotateCcw,
  Send,
  User,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";

interface EnquiryValues {
  name: string;
  phone: string;
  email: string;
  course: string;
  joiningDate: string;
  message: string;
}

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
    namePlaceholder: "Student, parent or guardian name",
    phone: "Phone Number",
    phonePlaceholder: "+91 98XXX XXXXX",
    email: "Email Address",
    optional: "(Optional)",
    emailPlaceholder: "you@example.com",
    course: "Course or Examination",
    coursePlaceholder: "e.g., UPSC / RAS, CA / CS, NEET, University Degree",
    joiningDate: "Expected Joining Date",
    message: "Message",
    messagePlaceholder:
      "Share your requirements, questions on facilities, fees or availability, or a preferred visit time.",
    requiredNote: "Fields marked with * are required.",
    submit: "Send an Enquiry",
    submitting: "Sending Enquiry...",
    submittedTitle: "Enquiry Submitted",
    submittedText:
      "Your enquiry details have been recorded. For immediate assistance or to schedule a visit, please call the residence office directly.",
    thankYou: "Thank you,",
    callNow: "Call Now",
    sendAnother: "Send another enquiry",
    errName: "Please enter the student, parent or guardian name.",
    errPhoneRequired: "Please enter a contact phone number.",
    errPhoneValid: "Please enter a valid 10-digit phone number.",
    errEmail: "Please enter a valid email address or leave it blank.",
    errSend: "Your enquiry could not be sent. Please try again or call the residence office.",
  },
  hi: {
    name: "पूरा नाम",
    namePlaceholder: "छात्रा, माता-पिता या अभिभावक का नाम",
    phone: "फ़ोन नंबर",
    phonePlaceholder: "+91 98XXX XXXXX",
    email: "ईमेल पता",
    optional: "(वैकल्पिक)",
    emailPlaceholder: "you@example.com",
    course: "पाठ्यक्रम या परीक्षा",
    coursePlaceholder: "जैसे UPSC / RAS, CA / CS, NEET, विश्वविद्यालय पाठ्यक्रम",
    joiningDate: "संभावित प्रवेश तिथि",
    message: "संदेश",
    messagePlaceholder:
      "आवास आवश्यकताओं, सुविधाओं, शुल्क, उपलब्धता या आने के संभावित समय के बारे में लिखें।",
    requiredNote: "* से चिह्नित फ़ील्ड आवश्यक हैं।",
    submit: "पूछताछ भेजें",
    submitting: "भेजा जा रहा है...",
    submittedTitle: "पूछताछ दर्ज हो गई",
    submittedText:
      "आपका विवरण दर्ज कर लिया गया है। त्वरित सहायता या आवास देखने का समय तय करने के लिए कार्यालय में सीधे कॉल करें।",
    thankYou: "धन्यवाद,",
    callNow: "अभी कॉल करें",
    sendAnother: "एक और पूछताछ भेजें",
    errName: "कृपया छात्रा, माता-पिता या अभिभावक का नाम दर्ज करें।",
    errPhoneRequired: "कृपया संपर्क फ़ोन नंबर दर्ज करें।",
    errPhoneValid: "कृपया मान्य 10-अंकीय फ़ोन नंबर दर्ज करें।",
    errEmail: "कृपया मान्य ईमेल पता दर्ज करें या इसे खाली छोड़ें।",
    errSend: "आपकी पूछताछ नहीं भेजी जा सकी। कृपया दोबारा प्रयास करें या कार्यालय में कॉल करें।",
  },
};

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
  const [submitted, setSubmitted] = useState<EnquiryValues | null>(null);
  const [submitError, setSubmitError] = useState(false);

  function validate(current: EnquiryValues): FormErrors {
    const nextErrors: FormErrors = {};
    const digits = current.phone.replace(/\D/g, "");

    if (!current.name.trim()) {
      nextErrors.name = t.errName;
    }

    if (!current.phone.trim()) {
      nextErrors.phone = t.errPhoneRequired;
    } else if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = t.errPhoneValid;
    }

    if (current.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) {
      nextErrors.email = t.errEmail;
    }

    return nextErrors;
  }

  function updateField<K extends keyof EnquiryValues>(field: K, value: EnquiryValues[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(false);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Enquiry failed");
      setSubmitted({ ...values });
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
    setSubmitted(null);
  }

  if (submitted) {
    return (
      <div className="space-y-6" role="status" aria-live="polite">
        <div className="rounded-xl border border-success/25 bg-success-bg/60 p-5">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-success text-text-inverse">
              <CheckCircle2 aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0 space-y-1">
              <h3 className="font-secondary text-xl font-medium text-primary">
                {t.submittedTitle}
              </h3>
              <p className="text-sm leading-6 text-text-primary">
                {t.thankYou} <span className="font-semibold">{submitted.name}</span>. {t.submittedText}
              </p>
            </div>
          </div>
        </div>

        <dl className="grid gap-3 rounded-xl border border-border bg-surface-alt p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-text-secondary">{t.name}</dt>
            <dd className="mt-0.5 font-medium break-words text-primary">{submitted.name}</dd>
          </div>
          <div>
            <dt className="text-text-secondary">{t.phone}</dt>
            <dd className="mt-0.5 font-medium break-words text-primary">{submitted.phone}</dd>
          </div>
          {submitted.email.trim() && (
            <div>
              <dt className="text-text-secondary">{t.email}</dt>
              <dd className="mt-0.5 font-medium break-words text-primary">{submitted.email}</dd>
            </div>
          )}
          {submitted.course.trim() && (
            <div>
              <dt className="text-text-secondary">{t.course}</dt>
              <dd className="mt-0.5 font-medium break-words text-primary">{submitted.course}</dd>
            </div>
          )}
          {submitted.joiningDate && (
            <div>
              <dt className="text-text-secondary">{t.joiningDate}</dt>
              <dd className="mt-0.5 font-medium break-words text-primary">{submitted.joiningDate}</dd>
            </div>
          )}
          {submitted.message.trim() && (
            <div className="sm:col-span-2">
              <dt className="text-text-secondary">{t.message}</dt>
              <dd className="mt-0.5 font-medium break-words whitespace-pre-line text-primary">{submitted.message}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap items-center gap-3">
          <Button asChild className="w-full sm:w-auto">
            <a href={site.phones[0].href}>
              <Phone aria-hidden="true" className="size-4" />
              {t.callNow} ({site.phones[0].label})
            </a>
          </Button>
          <Button type="button" variant="outline" onClick={handleReset} className="w-full sm:w-auto">
            <RotateCcw aria-hidden="true" className="size-4" />
            {t.sendAnother}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="enquiry-name" className="flex-wrap leading-snug text-primary">
            <User aria-hidden="true" className="size-4 text-text-secondary" />
            {t.name} <span className="text-secondary">*</span>
          </Label>
          <Input
            id="enquiry-name"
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

        <div className="space-y-2">
          <Label htmlFor="enquiry-phone" className="flex-wrap leading-snug text-primary">
            <Phone aria-hidden="true" className="size-4 text-text-secondary" />
            {t.phone} <span className="text-secondary">*</span>
          </Label>
          <Input
            id="enquiry-phone"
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

        <div className="space-y-2">
          <Label htmlFor="enquiry-email" className="flex-wrap leading-snug text-primary">
            <Mail aria-hidden="true" className="size-4 text-text-secondary" />
            {t.email} <span className="text-xs font-normal text-text-secondary">{t.optional}</span>
          </Label>
          <Input
            id="enquiry-email"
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

        <div className="space-y-2">
          <Label htmlFor="enquiry-course" className="flex-wrap leading-snug text-primary">
            <GraduationCap aria-hidden="true" className="size-4 text-text-secondary" />
            {t.course}
          </Label>
          <Input
            id="enquiry-course"
            name="course"
            type="text"
            value={values.course}
            onChange={(e) => updateField("course", e.target.value)}
            placeholder={t.coursePlaceholder}
          />
        </div>

        <div className="space-y-2 md:col-span-2 lg:col-span-1 xl:col-span-2">
          <Label htmlFor="enquiry-joining-date" className="flex-wrap leading-snug text-primary">
            <Calendar aria-hidden="true" className="size-4 text-text-secondary" />
            {t.joiningDate}
          </Label>
          <Input
            id="enquiry-joining-date"
            name="joiningDate"
            type="date"
            value={values.joiningDate}
            onChange={(e) => updateField("joiningDate", e.target.value)}
          />
        </div>

        <div className="space-y-2 md:col-span-2 lg:col-span-1 xl:col-span-2">
          <Label htmlFor="enquiry-message" className="flex-wrap leading-snug text-primary">
            <MessageSquare aria-hidden="true" className="size-4 text-text-secondary" />
            {t.message}
          </Label>
          <Textarea
            id="enquiry-message"
            name="message"
            rows={4}
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder={t.messagePlaceholder}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <p className="text-xs text-text-secondary">{t.requiredNote}</p>
        <Button type="submit" variant="secondary" size="lg" loading={isSubmitting} className="w-full sm:w-auto">
          <Send aria-hidden="true" className="size-4" />
          {isSubmitting ? t.submitting : t.submit}
        </Button>
      </div>
      {submitError && (
        <p role="alert" className="rounded-lg border border-error/20 bg-error-bg/60 px-4 py-3 text-sm leading-6 text-error">
          {t.errSend}
        </p>
      )}
    </form>
  );
}
