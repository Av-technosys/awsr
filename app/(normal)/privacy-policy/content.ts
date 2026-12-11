export const copy = {
  en: {
    home: "Home",
    title: "Privacy policy",
  },
  hi: {
    home: "होम",
    title: "गोपनीयता नीति",
  },
};

export interface PolicySection {
  id: string;
  title: { en: string; hi: string };
  summary: { en: string; hi: string };
}

export const sections: PolicySection[] = [
  {
    id: "collection",
    title: {
      en: "Information we collect",
      hi: "हम कौन-सी जानकारी एकत्र करते हैं",
    },
    summary: {
      en: "When you submit an enquiry or call the residence office, we collect only your name, phone number, optional email address, course or examination, expected joining date, and message.",
      hi: "जब आप वेबसाइट पर पूछताछ दर्ज करते हैं या आवास कार्यालय में कॉल करते हैं, तो हम केवल आपका नाम, फ़ोन नंबर, वैकल्पिक ईमेल पता, पाठ्यक्रम या परीक्षा, संभावित प्रवेश तिथि और आपका संदेश एकत्र करते हैं।",
    },
  },
  {
    id: "usage",
    title: {
      en: "How we use your information",
      hi: "जानकारी का उपयोग",
    },
    summary: {
      en: "Your details are used solely to respond to enquiries about accommodation, facilities, fees, and availability, and to coordinate admissions or residence visits.",
      hi: "आपकी जानकारी का उपयोग केवल आवास, सुविधाओं, शुल्क और उपलब्धता से जुड़ी पूछताछ का उत्तर देने तथा प्रवेश या आवास भ्रमण के समन्वय के लिए किया जाता है।",
    },
  },
  {
    id: "safety-media",
    title: {
      en: "Safety & photographs",
      hi: "सुरक्षा और तस्वीरें",
    },
    summary: {
      en: "Common areas maintain CCTV surveillance and controlled entry under resident warden supervision, with guardian arrival notification. Any photograph or video identifying a student is published only with appropriate permission.",
      hi: "सामान्य क्षेत्रों में आवासीय वार्डन की देखरेख में सीसीटीवी निगरानी और नियंत्रित प्रवेश व्यवस्था तथा अभिभावक आगमन सूचना प्रक्रिया लागू है। किसी छात्रा की पहचान दिखाने वाली कोई भी तस्वीर या वीडियो केवल उचित अनुमति के साथ ही प्रकाशित किया जाता है।",
    },
  },
  {
    id: "sharing",
    title: {
      en: "Sharing & confidentiality",
      hi: "गोपनीयता और साझाकरण",
    },
    summary: {
      en: "We do not sell or share personal details with third parties for marketing. Access is limited to authorised personnel of Shri Agrasen Progressive Foundation, Jaipur, except where required by law.",
      hi: "हम विपणन के लिए किसी तीसरे पक्ष को व्यक्तिगत विवरण बेचते या साझा नहीं करते। जानकारी तक पहुँच केवल श्री अग्रसेन प्रोग्रेसिव फाउंडेशन, जयपुर के अधिकृत कर्मियों तक सीमित रहती है, सिवाय इसके कि कानून द्वारा आवश्यक हो।",
    },
  },
  {
    id: "third-party",
    title: {
      en: "Maps & social links",
      hi: "मानचित्र और सोशल लिंक",
    },
    summary: {
      en: "Our embedded location map and external links to Google Maps, Instagram, and Facebook are governed by the privacy policies of those respective platforms.",
      hi: "हमारा एम्बेडेड लोकेशन मैप तथा Google Maps, Instagram और Facebook के बाहरी लिंक संबंधित प्लेटफ़ॉर्म की अपनी गोपनीयता नीतियों के अधीन हैं।",
    },
  },
  {
    id: "updates",
    title: {
      en: "Updates & queries",
      hi: "बदलाव और पूछताछ",
    },
    summary: {
      en: "You may contact the residence office by phone at any time to update or remove your enquiry details. This policy may be updated periodically as operations evolve.",
      hi: "आप अपनी पूछताछ संबंधी जानकारी को अपडेट या हटाने के लिए किसी भी समय आवास कार्यालय से फ़ोन द्वारा संपर्क कर सकते हैं। संचालन आवश्यकताओं के अनुसार इस नीति को समय-समय पर अद्यतन किया जा सकता है।",
    },
  },
];
