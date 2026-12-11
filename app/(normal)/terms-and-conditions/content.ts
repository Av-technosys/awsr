export const copy = {
  en: {
    home: "Home",
    title: "Terms & conditions",
  },
  hi: {
    home: "होम",
    title: "नियम और शर्तें",
  },
};

export interface TermsSection {
  id: string;
  title: { en: string; hi: string };
  summary: { en: string; hi: string };
}

export const sections: TermsSection[] = [
  {
    id: "website-information",
    title: {
      en: "Website information",
      hi: "वेबसाइट जानकारी",
    },
    summary: {
      en: "This website provides general information about Agarwal Women’s Scholars Residency, operated by Shri Agrasen Progressive Foundation, Jaipur. Details may be updated periodically as operations evolve.",
      hi: "यह वेबसाइट श्री अग्रसेन प्रोग्रेसिव फाउंडेशन, जयपुर द्वारा संचालित अग्रवाल विमेन्स स्कॉलर्स रेज़िडेंसी की सामान्य जानकारी प्रदान करती है। संचालन व्यवस्था के अनुसार विवरण समय-समय पर अद्यतन किया जा सकता है।",
    },
  },
  {
    id: "eligibility-admission",
    title: {
      en: "Eligibility & admissions",
      hi: "पात्रता और प्रवेश",
    },
    summary: {
      en: "Residence accommodation is intended for women students pursuing higher education or competitive examinations in Jaipur. Admission is subject to verification, availability, and completion of office formalities.",
      hi: "आवास जयपुर में उच्च शिक्षा या प्रतियोगी परीक्षाओं की तैयारी कर रही छात्राओं के लिए है। प्रवेश दस्तावेज़ सत्यापन, उपलब्धता और कार्यालय की औपचारिकताओं के अधीन है।",
    },
  },
  {
    id: "discipline-safety",
    title: {
      en: "Residence rules & conduct",
      hi: "आवास नियम और आचरण",
    },
    summary: {
      en: "Residents are expected to observe safety, entry, and study-friendly conduct norms, including resident warden supervision, controlled access arrangements, and respectful shared living.",
      hi: "छात्राओं से सुरक्षा, नियंत्रित प्रवेश, आवासीय वार्डन की देखरेख तथा अध्ययन के अनुकूल शांत और सम्मानजनक वातावरण के नियमों का पालन अपेक्षित है।",
    },
  },
  {
    id: "facilities-meals",
    title: {
      en: "Facilities, rooms & meals",
      hi: "सुविधाएँ, कमरे और भोजन",
    },
    summary: {
      en: "Room categories, amenities, weekly menu items, and meal timings are indicative and may vary according to availability, season, and current operating arrangements.",
      hi: "कमरे की श्रेणियाँ, सुविधाएँ, साप्ताहिक मेन्यू और भोजन का समय सांकेतिक हैं तथा उपलब्धता, मौसम और वर्तमान संचालन व्यवस्था के अनुसार बदल सकते हैं।",
    },
  },
  {
    id: "enquiries-visits",
    title: {
      en: "Fees, enquiries & visits",
      hi: "शुल्क, पूछताछ और आवास भ्रमण",
    },
    summary: {
      en: "Fee structures, room availability, and admission terms are confirmed directly by the residence office. Families are advised to confirm the operating address before visiting.",
      hi: "शुल्क, कमरे की उपलब्धता और प्रवेश संबंधी शर्तों की पुष्टि सीधे आवास कार्यालय द्वारा की जाती है। आने से पहले कृपया संचालन पते की पुष्टि अवश्य करें।",
    },
  },
  {
    id: "external-updates",
    title: {
      en: "Third-party links & updates",
      hi: "बाहरी लिंक और बदलाव",
    },
    summary: {
      en: "External links to Google Maps, Instagram, and Facebook are governed by their respective platforms. Shri Agrasen Progressive Foundation, Jaipur may revise these terms at any time.",
      hi: "Google Maps, Instagram और Facebook के बाहरी लिंक संबंधित प्लेटफ़ॉर्म के नियमों के अधीन हैं। श्री अग्रसेन प्रोग्रेसिव फाउंडेशन, जयपुर आवश्यकतानुसार इन शर्तों में संशोधन कर सकती है।",
    },
  },
];
