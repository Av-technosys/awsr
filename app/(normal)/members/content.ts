export const copy = {
  en: {
    title: "Members",
    home: "Home",
    trustees: "Trustees",
    business: "Establishment / Business",
    residence: "Current Residence",
  },
  hi: {
    title: "सदस्य",
    home: "होम",
    trustees: "ट्रस्टी",
    business: "प्रतिष्ठान/व्यवसाय",
    residence: "वर्तमान निवास",
  },
};

type Member = {
  name: { en: string; hi: string };
  business: { en: string; hi: string };
  residence: { en: string; hi: string };
  photo?: string;
};

export const members: Member[] = [
  {
    name: { en: "Shri Kanhaiyalal Agrawal", hi: "श्री कन्हैयालाल अग्रवाल" },
    business: { en: "Vinayak Diamond Tools", hi: "विनायक डायमंड टूल्स" },
    residence: { en: "Jaipur / Molasar", hi: "जयपुर / मोलासर" },
  },
  {
    name: { en: "Shri Sushil Kumar Agrawal", hi: "श्री सुशील कुमार अग्रवाल" },
    business: { en: "Mamta Marble Pvt. Ltd.", hi: "ममता मार्बल प्रा. लि." },
    residence: { en: "Kishangarh / Bangalore", hi: "किशनगढ़ / बैंगलोर" },
  },
  {
    name: { en: "Shri Omprakash Modi", hi: "श्री ओमप्रकाश मोदी" },
    business: { en: "Modi Enterprises", hi: "मोदी इन्टरप्राइजेज" },
    residence: { en: "Didwana / Jodhpur", hi: "डीडवाना / जोधपुर" },
  },
  {
    name: { en: "Shri Kamal Kumar Khokhariya", hi: "श्री कमल कुमार खोखरिया" },
    business: { en: "Shri Balaji Marble", hi: "श्री बालाजी मार्बल" },
    residence: { en: "Kishangarh / Jaipur", hi: "किशनगढ़ / जयपुर" },
  },
  {
    name: { en: "Shri Nandkishore Agrawal", hi: "श्री नन्दकिशोर अग्रवाल" },
    business: { en: "Petrol Pump / Tata Motors", hi: "पेट्रोल पम्प / टाटा मोटर्स" },
    residence: { en: "Kuchaman / Jaipur", hi: "कुचामन / जयपुर" },
  },
  {
    name: { en: "Shri Rajesh Kumar Goyal", hi: "श्री राजेश कुमार गोयल" },
    business: { en: "Goyal Salt Ltd.", hi: "गोयल साल्ट लि." },
    residence: { en: "Jaipur / Gujarat", hi: "जयपुर / गुजरात" },
  },
  {
    name: { en: "Shri Bhagwaniram Bajari", hi: "श्री भगवानिराम बाजारी" },
    business: { en: "Bajari Filament Pvt. Ltd.", hi: "बाजारी फिलामेंट प्रा. लि." },
    residence: { en: "Mumbai / Silvassa", hi: "मुंबई / सिलवासा" },
  },
  {
    name: { en: "Shri Bhanwarlal Patwari", hi: "श्री भंवरलाल पटवारी" },
    business: { en: "M.M. Patwari Umbrella Group", hi: "एम.एम. पटवारी अम्ब्रेला ग्रुप" },
    residence: { en: "Kolkata / Singapore", hi: "कोलकाता / सिंगापुर" },
  },
  {
    name: { en: "Shri Sundarlal Agrawal", hi: "श्री सुंदरलाल अग्रवाल" },
    business: { en: "Jeenmata Textiles Pvt. Ltd.", hi: "जीणमाता टेक्सटाइल्स प्रा. लि." },
    residence: { en: "Bhiwandi / Mumbai", hi: "भिवंडी / मुंबई" },
  },
  {
    name: { en: "Shri Pawan Mallawat (Agrawal)", hi: "श्री पवन मल्लावत (अग्रवाल)" },
    business: { en: "Elvin Securities Pvt. Ltd.", hi: "एल्विन सिक्योरिटीज प्रा. लि." },
    residence: { en: "Mumbai", hi: "मुंबई" },
  },
  {
    name: { en: "Shri Sanjay Jethmal Agrawal (Bajari)", hi: "श्री संजय जेठमल अग्रवाल (बाजारी)" },
    business: { en: "Vishnu Lakshmi Filament Pvt. Ltd.", hi: "विष्णु लक्ष्मी फिलामेंट प्रा. लि." },
    residence: { en: "Mumbai", hi: "मुंबई" },
  },
  {
    name: { en: "Shri Rajendra Prasad Lohia", hi: "श्री राजेन्द्र प्रसाद लोहिया" },
    business: { en: "Lohia Jewellers", hi: "लोहिया ज्वेलर्स" },
    residence: { en: "Jaipur / Merta City", hi: "जयपुर / मेड़ता सिटी" },
  },
  {
    name: { en: "Shri Arun Kumar Agrawal", hi: "श्री अरुण कुमार अग्रवाल" },
    business: { en: "Fagalwa Petrol Pump", hi: "फागलवा पेट्रोल पम्प" },
    residence: { en: "Sikar", hi: "सीकर" },
  },
  {
    name: { en: "Shri Jai Prakash Goyal", hi: "श्री जयप्रकाश गोयल" },
    business: { en: "Malani Processing Mills", hi: "मालानी प्रोसेसिंग मिल्स" },
    residence: { en: "Balotra / Surat", hi: "बालोतरा / सूरत" },
  },
  {
    name: { en: "Shri Gopal Goyal", hi: "श्री गोपाल गोयल" },
    business: { en: "Baba Quartz", hi: "बाबा क्वार्ट्ज" },
    residence: { en: "Kishangarh", hi: "किशनगढ़" },
  },
  {
    name: { en: "Shri Dileep Kumar Agrawal", hi: "श्री दिलीप कुमार अग्रवाल" },
    business: { en: "S.S. Exports", hi: "एस.एस. एक्सपोर्ट" },
    residence: { en: "Kishangarh / Makrana", hi: "किशनगढ़ / मकराना" },
  },
  {
    name: { en: "Smt. Sunita Manoj Agrawal", hi: "श्रीमती सुनीता मनोज अग्रवाल" },
    business: { en: "Cutonus Tiles", hi: "क्यूटोनस टाइल्स" },
    residence: { en: "Ahmedabad / Morbi", hi: "अहमदाबाद / मोरबी" },
  },
  {
    name: { en: "Smt. Parmeshwari Devi Ranchhod Mallawat", hi: "श्रीमती परमेश्वरी देवी रणछोड़ मल्लावत" },
    business: { en: "Tibers Traders", hi: "टिबर्स ट्रेडर्स" },
    residence: { en: "Gandhinagar, Gujarat", hi: "गांधीनगर, गुजरात" },
  },
  {
    name: { en: "Smt. Pinky Ashok Agrawal", hi: "श्रीमती पिंकी अशोक अग्रवाल" },
    business: { en: "Jankilal & Brothers", hi: "जानकीलाल एण्ड ब्रदर्स" },
    residence: { en: "Dimapur (Nagaland)", hi: "दीमापुर (नागालैंड)" },
  },
  {
    name: { en: "Smt. Preeti Chandraprakash Kejriwal", hi: "श्रीमती प्रीति चन्द्रप्रकाश केजरीवाल" },
    business: { en: "Kejriwal Dyeing House", hi: "केजरीवाल डाइंग हाउस" },
    residence: { en: "Surat / Fatehpur", hi: "सूरत / फतेहपुर" },
  },
  {
    name: { en: "Smt. Shivangi Pawan Gupta", hi: "श्रीमती शिवांगी पवन गुप्ता" },
    business: { en: "Nobleseas Engineering", hi: "नोबलसीज इंजीनियरिंग" },
    residence: { en: "Perth (Western Australia)", hi: "पर्थ (वेस्टर्न ऑस्ट्रेलिया)" },
  },
  {
    name: { en: "Shri Satyanarayan Mor Borawad", hi: "श्री सत्यनारायण मोर बोरावड़" },
    business: { en: "Mor Marble", hi: "मोर मार्बल" },
    residence: { en: "Kishangarh", hi: "किशनगढ़" },
  },
  {
    name: { en: "Shri Ramgopal Agrawal", hi: "श्री रामगोपाल अग्रवाल" },
    business: { en: "Advocate", hi: "अधिवक्ता" },
    residence: { en: "Jaipur / Didwana", hi: "जयपुर / डीडवाना" },
  },
];
