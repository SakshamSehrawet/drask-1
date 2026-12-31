export type Locale = "en" | "hi"

export const LOCALE_COOKIE = "lang"

export const en = {
  meta: {
    skipToContent: "Skip to main content",
  },
  nav: {
    primary: "Primary",
    treatments: "Treatments",
    about: "About",
    appointments: "Appointments",
    gallery: "Gallery",
    publications: "Publications",
    contact: "Contact",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
    language: "Language",
  },
  header: {
    subtitle: "GI and cancer surgery · Hisar",
  },
  actions: {
    call: "Call",
    contact: "Contact",
    whatsapp: "WhatsApp",
    chatOnWhatsApp: "Chat on WhatsApp",
    directions: "Get directions",
    backToTop: "Back to top",
    opensInNewTab: "(opens in a new tab)",
  },
  hero: {
    headline: "GI and cancer surgery in Hisar",
    support: "Laparoscopic, robotic GI oncosurgery and minimally invasive surgery.",
    name: "Dr. Anoop Singh Khod",
    qualification: "DrNB Surgical Gastroenterology",
    meta: "Hisar, Haryana · Mon–Sat, 10 AM–5 PM",
    portraitAlt: "Portrait of Dr. Anoop Singh Khod in a white coat",
  },
  figures: {
    label: "Key figures",
    experienceLabel: "years of surgical experience",
    surgeries: "1100+",
    surgeriesLabel: "surgeries performed",
    publications: "6",
    publicationsLabel: "peer-reviewed publications",
  },
  treatments: {
    heading: "What we treat",
    intro:
      "Conditions of the digestive system, treated with laparoscopic, robotic and open surgery.",
    diagramLabel: "Schematic diagram of the digestive system",
    diagramHint:
      "Tap an organ, or use the buttons below, to see the conditions treated and the surgery offered.",
    diagramMoreLabel: "Hernia and other conditions",
    listLabel: "Organs and conditions",
    conditionsLabel: "Conditions",
    surgeriesLabel: "Surgeries",
    closeSheet: "Close",
    groups: {
      gallbladder: {
        name: "Gallbladder",
        conditions: ["Gallstones and gallbladder disease"],
        surgeries: ["Laparoscopic cholecystectomy"],
      },
      pancreas: {
        name: "Pancreas",
        conditions: ["Pancreatic cysts and tumours", "Pancreatic cancer"],
        surgeries: ["Cancer surgery, including the Whipple procedure"],
      },
      upper: {
        name: "Food pipe and stomach",
        conditions: ["Disorders of the food pipe (oesophagus) and stomach"],
        surgeries: ["Upper GI surgery"],
      },
      small: {
        name: "Small intestine and appendix",
        conditions: [
          "Small intestine disorders",
          "Appendicitis and appendix-related problems",
        ],
        surgeries: ["Small intestine surgery", "Appendix surgery"],
      },
      colorectal: {
        name: "Colon and rectum",
        conditions: ["Colon and rectal disorders", "Colorectal cancer"],
        surgeries: ["Colorectal surgery"],
      },
      hernia: {
        name: "Hernia",
        conditions: ["Laparoscopic and complex hernias"],
        surgeries: ["Laparoscopic hernia repair", "Complex hernia repair"],
      },
      others: {
        name: "Other conditions",
        conditions: [
          "GI cancers of the digestive system",
          "Acute abdominal emergencies",
        ],
        surgeries: [
          "Laparoscopic and robotic surgery",
          "GI cancer surgery",
          "Emergency GI surgery",
        ],
      },
    },
    cards: {
      cancer: {
        title: "GI cancer surgery",
        body: "Surgery for cancers of the food pipe, stomach, gallbladder, pancreas, small intestine, colon and rectum.",
      },
      laparoscopy: {
        title: "Laparoscopic and robotic surgery",
        body: "Minimally invasive procedures for gallbladder, hernia, colorectal and other GI conditions.",
      },
      emergency: {
        title: "Emergency care",
        body: "Emergency gastrointestinal surgery for acute abdominal conditions.",
      },
    },
  },
  about: {
    heading: "About Dr. Khod",
    paragraphs: [
      "Dr. Anoop Singh Khod is a surgical gastroenterologist in Hisar, Haryana, specialising in laparoscopic and robotic gastrointestinal surgery, GI oncosurgery and advanced minimally invasive procedures. He is a consultant in surgical gastroenterology at Shanti Devi GI Institute & Advanced Endoscopy Centre, Hisar.",
      "He treats complex conditions of the stomach, intestines, liver, gallbladder, pancreas and colorectal system, both benign and malignant. His approach combines modern surgical technology with evidence-based practice, so patients recover faster with minimal discomfort.",
      "He is actively involved in academic research, clinical training and continuing medical education, and his peer-reviewed publications include work in the Journal of Minimal Access Surgery, Annals of Surgical Oncology and HPB.",
    ],
    educationHeading: "Education and training",
  },
  appointments: {
    heading: "Appointments",
    intro: "Consulting hours, clinic address and directions.",
    hoursHeading: "Consulting hours",
    weekdays: "Monday – Saturday",
    weekdayHours: "10:00 AM – 5:00 PM",
    sunday: "Sunday",
    sundayHours: "Emergency only",
    addressLabel: "Clinic address",
    directionsNote: "Opens Google Maps",
    mapTitle: "Map showing the clinic location in Hisar",
    mapLoading: "Loading map…",
  },
  gallery: {
    heading: "Gallery",
    intro: "Conferences, training and the surgical team.",
    captions: {
      conferenceBuchler:
        "With Prof. Markus W. Büchler (Germany) at an international surgical conference",
      conferenceNimura:
        "With Prof. Yuji Nimura (Japan) at an HPB surgery conference",
      conferenceMunikrishnan:
        "With Dr. Venkatesh Munikrishnan at a surgical conference",
      blkTeam: "With the surgical team",
      iasgCourse:
        "IASG–AIG advanced laparoscopic and robotics skill course, AIG Hospitals, Hyderabad",
      iasgCertificate:
        "Receiving the course certificate at the IASG–AIG skill course",
    },
  },
  publications: {
    heading: "Publications",
    intro: "Peer-reviewed research in gastrointestinal surgery.",
    viewAll: "View all publications",
    showFewer: "Show fewer",
    externalHint: "Opens the journal page in a new tab",
  },
  contact: {
    heading: "Contact",
    intro:
      "Send a message for a patient enquiry or a hospital referral. For urgent problems, please call.",
    detailsHeading: "Clinic contact",
    tabsLabel: "Enquiry type",
    tabs: {
      patients: "Patients",
      hospitals: "Hospitals",
    },
    form: {
      name: "Your name",
      hospitalName: "Hospital name",
      contactPerson: "Contact person",
      phone: "Phone number",
      email: "Email",
      city: "City",
      message: "Message",
      optional: "Optional",
      namePlaceholder: "Full name",
      hospitalNamePlaceholder: "Hospital or clinic name",
      contactPersonPlaceholder: "Name of the person to contact",
      phonePlaceholder: "10-digit mobile number",
      emailPlaceholder: "name@example.com",
      cityPlaceholder: "City",
      messagePlaceholder: "Briefly describe the problem and how long it has been present.",
      hospitalMessagePlaceholder: "Briefly describe the referral or requirement.",
      consent: "I agree to be contacted about this enquiry.",
      submit: "Send message",
      sending: "Sending…",
      successTitle: "Message sent",
      successBody: "Thank you. The clinic will get in touch with you.",
      errorTitle: "Message could not be sent",
      errorBody: "Please try again, or call the clinic directly.",
      privacyNote: "Your details are used only to respond to this enquiry.",
    },
    errors: {
      name: "Please enter your full name.",
      hospitalName: "Please enter the hospital name.",
      phone: "Enter a valid 10-digit mobile number.",
      email: "Enter a valid email address.",
      message: "Please add a little more detail (at least 10 characters).",
      consent: "Please give consent to be contacted.",
      sendFailed: "The message could not be sent. Please try again or call.",
      notConfigured: "Messages cannot be sent right now. Please call the clinic.",
    },
  },
  footer: {
    explore: "Explore",
    contactHeading: "Contact",
    hoursHeading: "Hours",
    disclaimer:
      "This website is for general information only. It is not a substitute for medical advice, diagnosis or treatment.",
    emergency: "For a medical emergency, go to the nearest hospital or call",
    rights: "Dr. Anoop Singh Khod. All rights reserved.",
  },
}

export type Dictionary = typeof en

export const hi: Dictionary = {
  meta: {
    skipToContent: "मुख्य सामग्री पर जाएँ",
  },
  nav: {
    primary: "मुख्य मेन्यू",
    treatments: "उपचार",
    about: "परिचय",
    appointments: "अपॉइंटमेंट",
    gallery: "गैलरी",
    publications: "प्रकाशन",
    contact: "संपर्क",
    menu: "मेन्यू",
    openMenu: "मेन्यू खोलें",
    closeMenu: "मेन्यू बंद करें",
    menuTitle: "मेन्यू",
    language: "भाषा",
  },
  header: {
    subtitle: "जीआई और कैंसर सर्जरी · हिसार",
  },
  actions: {
    call: "कॉल करें",
    contact: "संपर्क करें",
    whatsapp: "व्हाट्सऐप",
    chatOnWhatsApp: "व्हाट्सऐप पर चैट करें",
    directions: "रास्ता देखें",
    backToTop: "ऊपर जाएँ",
    opensInNewTab: "(नए टैब में खुलता है)",
  },
  hero: {
    headline: "हिसार में जीआई और कैंसर सर्जरी",
    support: "लैप्रोस्कोपिक, रोबोटिक जीआई ऑन्कोसर्जरी और न्यूनतम इनवेसिव सर्जरी।",
    name: "डॉ. अनूप सिंह खोड",
    qualification: "DrNB सर्जिकल गैस्ट्रोएंटरोलॉजी",
    meta: "हिसार, हरियाणा · सोम–शनि, सुबह 10 – शाम 5 बजे",
    portraitAlt: "सफ़ेद कोट में डॉ. अनूप सिंह खोड का चित्र",
  },
  figures: {
    label: "मुख्य आँकड़े",
    experienceLabel: "वर्षों का सर्जिकल अनुभव",
    surgeries: "1100+",
    surgeriesLabel: "सर्जरी की गईं",
    publications: "6",
    publicationsLabel: "सहकर्मी-समीक्षित प्रकाशन",
  },
  treatments: {
    heading: "हम किन रोगों का इलाज करते हैं",
    intro:
      "पाचन तंत्र के रोग, जिनका इलाज लैप्रोस्कोपिक, रोबोटिक और ओपन सर्जरी से किया जाता है।",
    diagramLabel: "पाचन तंत्र का सरल चित्र",
    diagramHint:
      "किसी अंग पर टैप करें, या नीचे दिए बटन दबाएँ, और देखें कि किन रोगों का इलाज और कौन-सी सर्जरी की जाती है।",
    diagramMoreLabel: "हर्निया और अन्य समस्याएँ",
    listLabel: "अंग और रोग",
    conditionsLabel: "रोग",
    surgeriesLabel: "सर्जरी",
    closeSheet: "बंद करें",
    groups: {
      gallbladder: {
        name: "पित्ताशय",
        conditions: ["पित्ताशय की पथरी और पित्ताशय रोग"],
        surgeries: ["लैप्रोस्कोपिक कोलेसिस्टेक्टॉमी (पित्ताशय निकालना)"],
      },
      pancreas: {
        name: "अग्न्याशय",
        conditions: ["अग्न्याशय की गाँठें और ट्यूमर", "अग्न्याशय कैंसर"],
        surgeries: ["कैंसर सर्जरी, जिसमें व्हिपल प्रक्रिया शामिल है"],
      },
      upper: {
        name: "भोजन नली और पेट",
        conditions: ["भोजन नली (इसोफ़ेगस) और पेट के रोग"],
        surgeries: ["अपर जीआई सर्जरी"],
      },
      small: {
        name: "छोटी आंत और अपेंडिक्स",
        conditions: ["छोटी आंत के रोग", "अपेंडिसाइटिस और अपेंडिक्स से जुड़ी समस्याएँ"],
        surgeries: ["छोटी आंत की सर्जरी", "अपेंडिक्स की सर्जरी"],
      },
      colorectal: {
        name: "कोलन और मलाशय",
        conditions: ["कोलन और मलाशय के रोग", "कोलोरेक्टल कैंसर"],
        surgeries: ["कोलोरेक्टल सर्जरी"],
      },
      hernia: {
        name: "हर्निया",
        conditions: ["लैप्रोस्कोपिक और जटिल हर्निया"],
        surgeries: ["लैप्रोस्कोपिक हर्निया रिपेयर", "जटिल हर्निया रिपेयर"],
      },
      others: {
        name: "अन्य समस्याएँ",
        conditions: ["पाचन तंत्र के जीआई कैंसर", "पेट की तीव्र आपात स्थितियाँ"],
        surgeries: [
          "लैप्रोस्कोपिक और रोबोटिक सर्जरी",
          "जीआई कैंसर सर्जरी",
          "आपातकालीन जीआई सर्जरी",
        ],
      },
    },
    cards: {
      cancer: {
        title: "जीआई कैंसर सर्जरी",
        body: "भोजन नली, पेट, पित्ताशय, अग्न्याशय, छोटी आंत, कोलन और मलाशय के कैंसर की सर्जरी।",
      },
      laparoscopy: {
        title: "लैप्रोस्कोपिक और रोबोटिक सर्जरी",
        body: "पित्ताशय, हर्निया, कोलोरेक्टल और अन्य जीआई समस्याओं के लिए न्यूनतम इनवेसिव प्रक्रियाएँ।",
      },
      emergency: {
        title: "आपातकालीन देखभाल",
        body: "तेज़ पेट दर्द जैसी आपात स्थितियों के लिए आपातकालीन जीआई सर्जरी।",
      },
    },
  },
  about: {
    heading: "डॉ. खोड के बारे में",
    paragraphs: [
      "डॉ. अनूप सिंह खोड हिसार, हरियाणा में सर्जिकल गैस्ट्रोएंटेरोलॉजिस्ट हैं। वे लैप्रोस्कोपिक और रोबोटिक जीआई सर्जरी, जीआई ऑन्कोसर्जरी और उन्नत न्यूनतम इनवेसिव प्रक्रियाओं में विशेषज्ञ हैं। वे शांति देवी जीआई इंस्टीट्यूट एंड एडवांस्ड एंडोस्कोपी सेंटर, हिसार में सर्जिकल गैस्ट्रोएंटरोलॉजी के सलाहकार हैं।",
      "वे पेट, आंतों, लीवर, पित्ताशय, अग्न्याशय और कोलोरेक्टल तंत्र की जटिल समस्याओं का इलाज करते हैं, चाहे वे सामान्य हों या कैंसर। वे आधुनिक सर्जिकल तकनीक को साक्ष्य-आधारित तरीकों के साथ जोड़ते हैं, जिससे मरीज़ जल्दी ठीक होते हैं और परेशानी कम होती है।",
      "वे शैक्षणिक शोध, क्लिनिकल प्रशिक्षण और निरंतर चिकित्सा शिक्षा से सक्रिय रूप से जुड़े हैं। उनके सहकर्मी-समीक्षित प्रकाशन Journal of Minimal Access Surgery, Annals of Surgical Oncology और HPB जैसी पत्रिकाओं में आए हैं।",
    ],
    educationHeading: "शिक्षा और प्रशिक्षण",
  },
  appointments: {
    heading: "अपॉइंटमेंट",
    intro: "परामर्श का समय, क्लिनिक का पता और रास्ता।",
    hoursHeading: "परामर्श समय",
    weekdays: "सोमवार – शनिवार",
    weekdayHours: "सुबह 10:00 – शाम 5:00",
    sunday: "रविवार",
    sundayHours: "केवल आपातकाल",
    addressLabel: "क्लिनिक का पता",
    directionsNote: "Google Maps में खुलता है",
    mapTitle: "हिसार में क्लिनिक की जगह दिखाने वाला नक्शा",
    mapLoading: "नक्शा लोड हो रहा है…",
  },
  gallery: {
    heading: "गैलरी",
    intro: "सम्मेलन, प्रशिक्षण और सर्जिकल टीम।",
    captions: {
      conferenceBuchler:
        "एक अंतरराष्ट्रीय सर्जिकल सम्मेलन में प्रो. मार्कस डब्ल्यू. बुकलर (जर्मनी) के साथ",
      conferenceNimura:
        "एक एचपीबी सर्जरी सम्मेलन में प्रो. युजी निमुरा (जापान) के साथ",
      conferenceMunikrishnan:
        "एक सर्जिकल सम्मेलन में डॉ. वेंकटेश मुनीकृष्णन के साथ",
      blkTeam: "सर्जिकल टीम के साथ",
      iasgCourse:
        "आईएएसजी–एआईजी एडवांस्ड लैप्रोस्कोपिक एंड रोबोटिक्स स्किल कोर्स, एआईजी हॉस्पिटल्स, हैदराबाद",
      iasgCertificate:
        "आईएएसजी–एआईजी स्किल कोर्स में कोर्स सर्टिफिकेट लेते हुए",
    },
  },
  publications: {
    heading: "प्रकाशन",
    intro: "जीआई सर्जरी में सहकर्मी-समीक्षित शोध।",
    viewAll: "सभी प्रकाशन देखें",
    showFewer: "कम दिखाएँ",
    externalHint: "जर्नल पृष्ठ नए टैब में खुलता है",
  },
  contact: {
    heading: "संपर्क",
    intro:
      "मरीज़ की पूछताछ या अस्पताल रेफ़रल के लिए संदेश भेजें। आपात स्थिति में कृपया कॉल करें।",
    detailsHeading: "क्लिनिक संपर्क",
    tabsLabel: "पूछताछ का प्रकार",
    tabs: {
      patients: "मरीज़",
      hospitals: "अस्पताल",
    },
    form: {
      name: "आपका नाम",
      hospitalName: "अस्पताल का नाम",
      contactPerson: "संपर्क व्यक्ति",
      phone: "फ़ोन नंबर",
      email: "ईमेल",
      city: "शहर",
      message: "संदेश",
      optional: "वैकल्पिक",
      namePlaceholder: "पूरा नाम",
      hospitalNamePlaceholder: "अस्पताल या क्लिनिक का नाम",
      contactPersonPlaceholder: "संपर्क करने वाले व्यक्ति का नाम",
      phonePlaceholder: "10 अंकों का मोबाइल नंबर",
      emailPlaceholder: "name@example.com",
      cityPlaceholder: "शहर",
      messagePlaceholder: "समस्या और उसकी अवधि संक्षेप में लिखें।",
      hospitalMessagePlaceholder: "रेफ़रल या आवश्यकता संक्षेप में लिखें।",
      consent: "मैं सहमत हूँ कि इस पूछताछ के संबंध में मुझसे संपर्क किया जाए।",
      submit: "संदेश भेजें",
      sending: "भेजा जा रहा है…",
      successTitle: "संदेश भेज दिया गया",
      successBody: "धन्यवाद। क्लिनिक आपसे संपर्क करेगा।",
      errorTitle: "संदेश नहीं भेजा जा सका",
      errorBody: "कृपया पुनः प्रयास करें या सीधे क्लिनिक को कॉल करें।",
      privacyNote: "आपकी जानकारी केवल इस पूछताछ का उत्तर देने के लिए उपयोग की जाती है।",
    },
    errors: {
      name: "कृपया अपना पूरा नाम लिखें।",
      hospitalName: "कृपया अस्पताल का नाम लिखें।",
      phone: "कृपया सही 10 अंकों का मोबाइल नंबर लिखें।",
      email: "कृपया सही ईमेल पता लिखें।",
      message: "कृपया थोड़ा विस्तार से लिखें (कम से कम 10 अक्षर)।",
      consent: "कृपया संपर्क की सहमति दें।",
      sendFailed: "संदेश नहीं भेजा जा सका। कृपया पुनः प्रयास करें या कॉल करें।",
      notConfigured: "अभी संदेश नहीं भेजे जा सकते। कृपया क्लिनिक को कॉल करें।",
    },
  },
  footer: {
    explore: "ज़रूरी लिंक",
    contactHeading: "संपर्क",
    hoursHeading: "समय",
    disclaimer:
      "यह वेबसाइट केवल सामान्य जानकारी के लिए है। यह चिकित्सा सलाह, निदान या उपचार का विकल्प नहीं है।",
    emergency: "आपात स्थिति में नज़दीकी अस्पताल जाएँ या कॉल करें",
    rights: "डॉ. अनूप सिंह खोड। सर्वाधिकार सुरक्षित।",
  },
}

export const dictionaries: Record<Locale, Dictionary> = { en, hi }
