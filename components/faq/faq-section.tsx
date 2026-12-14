"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";

const faqs = [
  {
    question: {
      en: "Who is the hostel for?",
      hi: "यह हॉस्टल किनके लिए है?",
    },
    answer: {
      en: "It is for girl students living in Jaipur who are preparing for IAS, RAS, RPS, CA, CS, CMA, MBA, NEET, JEE, engineering, and other competitive exams or higher education.",
      hi: "यह जयपुर में रहकर आईएएस, आरएएस, आरपीएस, सीए, सीएस, सीएमए, एमबीए, नीट, जेईई, इंजीनियरिंग तथा अन्य प्रतियोगी परीक्षाओं या उच्च शिक्षा की तैयारी कर रही छात्राओं के लिए है।",
    },
  },
  {
    question: {
      en: "Is the hostel safe for girls?",
      hi: "क्या यह हॉस्टल लड़कियों के लिए सुरक्षित है?",
    },
    answer: {
      en: "Yes. It has 24x7 CCTV surveillance, controlled entry, and resident women wardens.",
      hi: "हाँ। यहाँ चौबीसों घंटे सीसीटीवी निगरानी, नियंत्रित प्रवेश और परिसर में रहने वाली महिला वार्डन हैं।",
    },
  },
  {
    question: {
      en: "What kind of food is served?",
      hi: "किस प्रकार का भोजन दिया जाता है?",
    },
    answer: {
      en: "Pure vegetarian meals are served. You can see the weekly meal menu on the Facilities page of the website.",
      hi: "शुद्ध शाकाहारी भोजन दिया जाता है। साप्ताहिक भोजन मेनू वेबसाइट के सुविधाएँ पेज पर देख सकते हैं।",
    },
    link: {
      href: "/facilities#weekly-menu",
      en: "View weekly menu",
      hi: "साप्ताहिक मेन्यू देखें",
    },
  },
  {
    question: {
      en: "Is the environment peaceful for studying? Is Wi-Fi available?",
      hi: "क्या पढ़ाई के लिए शांत वातावरण है? क्या वाई-फाई उपलब्ध है?",
    },
    answer: {
      en: "Yes. There is a quiet atmosphere with study arrangements, and Wi-Fi is available. The aim is to help students focus on their studies and exam preparation.",
      hi: "हाँ। यहाँ पढ़ाई की व्यवस्था के साथ शांत वातावरण है और वाई-फाई भी उपलब्ध है। इसका उद्देश्य छात्राओं को पढ़ाई और परीक्षा की तैयारी पर ध्यान देने में मदद करना है।",
    },
  },
  {
    question: {
      en: "What other facilities are available?",
      hi: "अन्य कौन-सी सुविधाएँ उपलब्ध हैं?",
    },
    answer: {
      en: "RO drinking water, a washing machine, and a fridge are also available.",
      hi: "आरओ पीने का पानी, वॉशिंग मशीन और फ्रिज भी उपलब्ध हैं।",
    },
  },
  {
    question: {
      en: "What are the rooms like, and what facilities are provided?",
      hi: "कमरे कैसे हैं और उनमें क्या सुविधाएँ दी जाती हैं?",
    },
    answer: {
      en: "The rooms are AC. Beds, clean bedding, cupboards, and other essentials are provided.",
      hi: "कमरे एसी हैं। बिस्तर, साफ बिस्तर का सामान, अलमारियाँ और अन्य ज़रूरी चीज़ें दी जाती हैं।",
    },
  },
  {
    question: {
      en: "What are the fees? Is there fee support for any students?",
      hi: "शुल्क कितना है? क्या किसी छात्रा को शुल्क में सहायता मिलती है?",
    },
    answer: {
      en: "Room pricing is on the Facilities page of the website. There is also a provision of nominal or full-support fees for meritorious and needy students. Please contact the hostel for full details.",
      hi: "कमरों का शुल्क वेबसाइट के सुविधाएँ पेज पर दिया गया है। मेधावी और ज़रूरतमंद छात्राओं के लिए नाममात्र शुल्क या पूरी शुल्क सहायता का भी प्रावधान है। पूरी जानकारी के लिए हॉस्टल से संपर्क करें।",
    },
    link: {
      href: "/facilities#pricing",
      en: "View room pricing",
      hi: "कमरे का शुल्क देखें",
    },
  },
  {
    question: {
      en: "How can I contact the hostel for admission?",
      hi: "प्रवेश के लिए हॉस्टल से कैसे संपर्क करें?",
    },
    answer: {
      en: "You can send an enquiry through the Contact page of the website, or call 99284 77410 or 72402 59000. The hostel is at 147, Krishna Vihar, 60 Feet Road, Suraj Nagar, near Triveni Chauraha, Gopalpura Mod, Jaipur.",
      hi: "आप वेबसाइट के संपर्क पेज से पूछताछ भेज सकते हैं या 99284 77410 या 72402 59000 पर कॉल कर सकते हैं। हॉस्टल का पता है: 147, कृष्णा विहार, 60 फीट रोड, सूरज नगर, त्रिवेणी चौराहा के पास, गोपालपुरा मोड़, जयपुर।",
    },
    link: {
      href: "/contact#enquiry-form",
      en: "Send an enquiry",
      hi: "पूछताछ भेजें",
    },
  },
];

export function FaqSection() {
  const { language } = useLanguage();
  const hindi = language === "hi";
  const [openItem, setOpenItem] = useState<string>("faq-0");

  return (
    <section
      aria-labelledby="faq-title"
      className="border-t border-border py-12 sm:py-16 lg:py-20"
    >
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-5">
          <p className="text-xs font-medium tracking-widest text-secondary uppercase">
            {hindi ? "सामान्य प्रश्न" : "FAQ"}
          </p>
          <h2
            id="faq-title"
            className="mt-4 font-secondary font-normal text-primary"
          >
            {hindi ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Questions"}
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-text-secondary">
            {hindi
              ? "प्रवेश, सुरक्षा, भोजन, कमरों की सुविधाओं और शुल्क सहायता से जुड़े सामान्य प्रश्नों के उत्तर।"
              : "Answers to common questions on eligibility, safety, meals, room facilities, and fee support."}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1 border-t border-border pt-4">
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:text-secondary"
            >
              {hindi ? "संपर्क करें" : "Contact us"}
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
            <Link
              href="/facilities"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:text-secondary"
            >
              {hindi ? "सुविधाएँ देखें" : "Explore facilities"}
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </div>
        </div>

        <Accordion
          type="single"
          collapsible
          value={openItem}
          onValueChange={setOpenItem}
          className="divide-y divide-border border-y border-border lg:col-span-7"
        >
          {faqs.map((faq, index) => {
            const value = `faq-${index}`;
            const isOpen = openItem === value;

            return (
              <AccordionItem key={faq.question.en} value={value} className="border-border">
                <AccordionTrigger className="min-h-16 items-center py-5 text-left hover:no-underline [&>svg]:size-4 [&>svg]:text-primary">
                  <span className="flex items-baseline gap-4 pr-2">
                    <span
                      aria-hidden="true"
                      className="text-xs font-medium tracking-widest text-secondary tabular-nums"
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`font-secondary text-base leading-7 font-medium transition-colors sm:text-lg ${
                        isOpen ? "text-secondary" : "text-primary hover:text-secondary"
                      }`}
                    >
                      {faq.question[language]}
                    </span>
                  </span>
                </AccordionTrigger>

                <AccordionContent className="pb-6 pl-8 text-sm leading-7 text-text-secondary sm:text-base sm:leading-8">
                  <p>{faq.answer[language]}</p>
                  {faq.link && (
                    <Link
                      href={faq.link.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-secondary"
                    >
                      {faq.link[language]}
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </Link>
                  )}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </Container>
    </section>
  );
}
