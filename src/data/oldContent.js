// All website text in English (en) and Hindi (hi).
// To change wording, edit the text here - no need to touch the components.
const T = (en, hi) => ({ en, hi });

export const NAV = [
  ["home", T("Home", "होम")],
  ["rooms", T("Rooms", "कमरे")],
  ["amenities", T("Amenities", "सुविधाएं")],
  ["gallery", T("Gallery", "गैलरी")],
  ["location", T("Location", "स्थान")],
  ["reviews", T("Reviews", "समीक्षाएं")],
  ["contact", T("Contact", "संपर्क")],
];

export const UI = {
  welcome: T("Welcome to", "आपका स्वागत है"),
  heroTitle: T("MVinn Hotel", "एमविन होटल"),
  heroSub: T(
    "Luxury rooms, a fine restaurant and warm hospitality, all under one roof.",
    "शानदार कमरे, बेहतरीन रेस्टोरेंट और आत्मीय सेवा, सब कुछ एक ही छत के नीचे।"
  ),
  exploreRooms: T("Explore Rooms", "कमरे देखें"),
  orderFood: T("Order Food", "खाना ऑर्डर करें"),
  bookNow: T("Book Now", "अभी बुक करें"),
  call: T("Call", "कॉल"),
  whatsapp: T("WhatsApp", "व्हाट्सऐप"),
  book: T("Book", "बुक"),
  checkIn: T("Check-in", "चेक-इन"),
  checkOut: T("Check-out", "चेक-आउट"),
  guests: T("Guests", "मेहमान"),
  guest1: T("1 Guest", "1 मेहमान"),
  guestN: T("Guests", "मेहमान"),
  checkAvail: T("Check Availability", "उपलब्धता देखें"),
  pickDates: T("Choose check-in and check-out dates.", "चेक-इन और चेक-आउट की तारीख चुनें।"),
  badDates: T("Check-out must be after check-in.", "चेक-आउट, चेक-इन के बाद होना चाहिए।"),
  login: T("Login", "लॉगिन"),
  logout: T("Logout", "लॉगआउट"),
  hi: T("Hi", "नमस्ते"),
  restaurant: T("Restaurant", "रेस्टोरेंट"),
  menu: T("Menu", "मेनू"),
  close: T("Close", "बंद करें"),
  theme: T("Switch light / dark theme", "लाइट / डार्क थीम बदलें"),
  language: T("Switch language", "भाषा बदलें"),
  toTop: T("Back to top", "ऊपर जाएं"),
  prev: T("Previous", "पिछला"),
  next: T("Next", "अगला"),
  nights: T("night(s)", "रात"),
};

export const WHY = {
  title: T("Why Stay With Us", "हमारे साथ क्यों ठहरें"),
  lead: T(
    "Everything you need for a comfortable, worry-free stay.",
    "आरामदायक और बेफिक्र प्रवास के लिए ज़रूरी हर सुविधा।"
  ),
  items: [
    ["clock", T("24/7 Front Desk", "24/7 फ्रंट डेस्क"), T("Our team is always available to help.", "हमारी टीम हर समय मदद के लिए उपलब्ध है।")],
    ["wifi", T("Free Wi-Fi", "मुफ़्त वाई-फ़ाई"), T("Fast internet in all rooms and common areas.", "सभी कमरों और साझा स्थानों में तेज़ इंटरनेट।")],
    ["snow", T("AC Rooms", "एसी कमरे"), T("AC and non-AC rooms available.", "एसी और नॉन-एसी दोनों कमरे उपलब्ध।")],
    ["car", T("Free Parking", "मुफ़्त पार्किंग"), T("Safe parking space for guests.", "मेहमानों के लिए सुरक्षित पार्किंग।")],
    ["luggage", T("Luggage Storage", "सामान रखने की सुविधा"), T("Leave your bags safely before check-in or after check-out.", "चेक-इन से पहले या चेक-आउट के बाद अपना सामान सुरक्षित रखें।")],
    ["bell", T("Room Service", "रूम सर्विस"), T("Order from your room and we deliver to your door.", "अपने कमरे से ऑर्डर करें, हम दरवाज़े तक पहुंचाएंगे।")],
  ],
};

export const ROOMS = {
  title: T("Our Rooms & Suites", "हमारे कमरे और सुइट"),
  lead: T("Choose the room that suits you.", "अपनी पसंद का कमरा चुनें।"),
  from: T("From", "शुरू"),
  perNight: T("/ night", "/ रात"),
  bookWa: T("Book on WhatsApp", "व्हाट्सऐप पर बुक करें"),
  guests: T("Guests", "मेहमान"),
  free: T("available", "उपलब्ध"),
  soldOut: T("Not available for these dates", "इन तारीखों में उपलब्ध नहीं"),
  searching: T("Checking availability...", "उपलब्धता देखी जा रही है..."),
  // images: file names inside /public/images (without extension)
  list: [
    {
      key: "standard",
      match: /standard/i,
      name: T("Standard Room", "स्टैंडर्ड रूम"),
      text: T("Simple and comfortable room for a short stay.", "छोटे प्रवास के लिए सरल और आरामदायक कमरा।"),
      guests: 2, ac: false, beds: "", size: "",
      price: "0000",
      amenities: [T("Free Wi-Fi", "मुफ़्त वाई-फ़ाई"), T("TV", "टीवी"), T("Attached Bathroom", "अटैच्ड बाथरूम")],
      images: ["room-1", "gallery-2", "service-5"],
    },
    {
      key: "deluxe",
      match: /deluxe/i,
      name: T("Deluxe Room", "डीलक्स रूम"),
      text: T("Extra space with modern interiors and AC.", "आधुनिक इंटीरियर और एसी के साथ अतिरिक्त जगह।"),
      guests: 2, ac: true, beds: "", size: "",
      price: "0000",
      amenities: [T("Free Wi-Fi", "मुफ़्त वाई-फ़ाई"), T("AC", "एसी"), T("TV", "टीवी"), T("Room Service", "रूम सर्विस")],
      images: ["room-2", "gallery-1", "services-banner"],
    },
    {
      key: "suite",
      match: /suite|family/i,
      name: T("Family Suite", "फैमिली सुइट"),
      text: T("Spacious suite, best for families and groups.", "विशाल सुइट, परिवार और समूहों के लिए सर्वोत्तम।"),
      guests: 4, ac: true, beds: "2", size: "",
      price: "0000",
      amenities: [T("Free Wi-Fi", "मुफ़्त वाई-फ़ाई"), T("AC", "एसी"), T("2 Beds", "2 बिस्तर"), T("Room Service", "रूम सर्विस")],
      images: ["room-3", "service-2", "contact-bannerrrr"],
    },
  ],
};

export const DINING = {
  title: T("Order Food From Your Room", "अपने कमरे से खाना ऑर्डर करें"),
  text: T(
    "Fresh veg and non-veg dishes, served in the dining hall or in your room. Login with your mobile number, open our restaurant menu and order your favourite dishes.",
    "ताज़ा शाकाहारी और मांसाहारी व्यंजन, डाइनिंग हॉल में या आपके कमरे में। अपने मोबाइल नंबर से लॉगिन करें, हमारा मेनू खोलें और पसंदीदा व्यंजन ऑर्डर करें।"
  ),
  cta: T("Login & Order", "लॉगिन करें और ऑर्डर करें"),
};

export const ABOUT = {
  title: T("A Home Away From Home", "घर से दूर, घर जैसा"),
  p1: T(
    "MVinn Hotel offers comfortable rooms and a full restaurant under one roof. Our aim is simple: a peaceful stay and tasty food with friendly service.",
    "एमविन होटल में आरामदायक कमरे और पूरा रेस्टोरेंट एक ही छत के नीचे हैं। हमारा लक्ष्य सरल है: शांत प्रवास, स्वादिष्ट भोजन और मित्रवत सेवा।"
  ),
  p2: T(
    "Enjoy a comfortable stay with modern rooms, caring service and a restaurant that serves fresh, tasty food. Your comfort is our priority.",
    "आधुनिक कमरों, देखभाल भरी सेवा और ताज़ा, स्वादिष्ट भोजन वाले रेस्टोरेंट के साथ आरामदायक प्रवास का आनंद लें। आपका आराम हमारी प्राथमिकता है।"
  ),
  values: [
    [T("Warm Hospitality", "आत्मीय सत्कार"), T("Every guest is treated like family.", "हर मेहमान के साथ परिवार जैसा व्यवहार।")],
    [T("Clean & Comfortable", "स्वच्छ और आरामदायक"), T("Neat rooms and a peaceful stay.", "साफ़-सुथरे कमरे और शांत प्रवास।")],
    [T("Fresh Food", "ताज़ा भोजन"), T("Tasty dishes cooked fresh in our restaurant.", "हमारे रेस्टोरेंट में ताज़ा पकाए गए स्वादिष्ट व्यंजन।")],
    [T("Value for Money", "पूरा मूल्य"), T("Quality service at fair prices.", "उचित दामों पर गुणवत्तापूर्ण सेवा।")],
  ],
  stats: [
    ["rooms", T("Rooms", "कमरे")],
    ["guests", T("Happy Guests", "खुश मेहमान")],
    ["dishes", T("Dishes", "व्यंजन")],
    ["24/7", T("Service", "सेवा")],
  ],
};

export const GALLERY = {
  title: T("A Glimpse of MVinn", "एमविन की एक झलक"),
  lead: T("Rooms, dining and the spaces around them.", "कमरे, भोजन और आसपास की जगहें।"),
  filters: [
    ["all", T("All", "सभी")],
    ["rooms", T("Rooms", "कमरे")],
    ["dining", T("Dining", "भोजन")],
    ["property", T("Property", "परिसर")],
  ],
  open: T("Open photo", "फ़ोटो खोलें"),
  // alt = short description for accessibility
  items: [
    { id: "gallery-1", cat: "rooms", alt: T("Bright double room", "उजाला डबल रूम") },
    { id: "gallery-4", cat: "dining", alt: T("Restaurant dining hall", "रेस्टोरेंट डाइनिंग हॉल") },
    { id: "hero", cat: "property", alt: T("Hotel and pool at dusk", "शाम के समय होटल और पूल") },
    { id: "room-1", cat: "rooms", alt: T("Standard room", "स्टैंडर्ड रूम") },
    { id: "gallery-3", cat: "property", alt: T("Covered walkway with garden view", "बगीचे के नज़ारे वाला गलियारा") },
    { id: "service-1", cat: "dining", alt: T("Restaurant tables", "रेस्टोरेंट की मेज़ें") },
    { id: "room-2", cat: "rooms", alt: T("Deluxe room", "डीलक्स रूम") },
    { id: "about-banner", cat: "property", alt: T("Reception", "रिसेप्शन") },
    { id: "gallery-5", cat: "dining", alt: T("Restaurant seating", "रेस्टोरेंट में बैठने की जगह") },
    { id: "room-3", cat: "rooms", alt: T("Family suite", "फैमिली सुइट") },
    { id: "rooms-banner", cat: "property", alt: T("Pool area", "पूल क्षेत्र") },
    { id: "restaurant", cat: "dining", alt: T("Fresh dishes from our kitchen", "हमारी रसोई के ताज़ा व्यंजन") },
    { id: "service-2", cat: "rooms", alt: T("Suite bedroom", "सुइट बेडरूम") },
    { id: "service-10", cat: "property", alt: T("Parking area", "पार्किंग क्षेत्र") },
    { id: "services-banner", cat: "rooms", alt: T("Housekeeping preparing a bed", "बिस्तर तैयार करता हाउसकीपिंग स्टाफ़") },
    { id: "contact-bannerrrr", cat: "dining", alt: T("Room service tray", "रूम सर्विस ट्रे") },
    { id: "about", cat: "property", alt: T("Hotel sign", "होटल का साइनबोर्ड") },
    { id: "service-5", cat: "rooms", alt: T("Comfortable bedroom", "आरामदायक बेडरूम") },
  ],
};

export const LOCATION = {
  title: T("Find Us", "हमें यहां खोजें"),
  lead: T("Easy to reach, close to what you need.", "पहुंचना आसान, ज़रूरी जगहों के पास।"),
  directions: T("Get directions", "रास्ता देखें"),
  nearby: T("Nearby landmarks", "आसपास के प्रमुख स्थान"),
  // Replace the 00 values with real travel times.
  landmarks: [
    [T("Railway Station", "रेलवे स्टेशन"), "00"],
    [T("Bus Stand", "बस स्टैंड"), "00"],
    [T("Airport", "हवाई अड्डा"), "00"],
    [T("City Centre", "शहर का केंद्र"), "00"],
  ],
  min: T("min", "मिनट"),
};

export const REVIEWS = {
  title: T("What Our Guests Say", "हमारे मेहमान क्या कहते हैं"),
  based: T("guest reviews", "मेहमानों की समीक्षाएं"),
  // Replace "Guest Name" with real names when you have them.
  list: [
    { rating: 5, who: T("Guest Name", "मेहमान का नाम"), text: T("Wonderful stay and delicious food. The room service was very quick.", "शानदार प्रवास और स्वादिष्ट खाना। रूम सर्विस बहुत तेज़ थी।") },
    { rating: 5, who: T("Guest Name", "मेहमान का नाम"), text: T("Clean rooms and friendly staff. Ordering food from the room is so easy.", "साफ़ कमरे और मिलनसार स्टाफ़। कमरे से खाना ऑर्डर करना बहुत आसान है।") },
    { rating: 5, who: T("Guest Name", "मेहमान का नाम"), text: T("Perfect for family stays. We will surely come back again.", "परिवार के साथ ठहरने के लिए बिल्कुल सही। हम ज़रूर दोबारा आएंगे।") },
  ],
};

export const FAQ = {
  title: T("Questions & Answers", "सवाल और जवाब"),
  lead: T("Quick answers before you book.", "बुकिंग से पहले ज़रूरी जानकारी।"),
  // {in} and {out} are replaced with the times from siteConfig.js
  list: [
    [T("What are the check-in and check-out times?", "चेक-इन और चेक-आउट का समय क्या है?"),
     T("Check-in is from {in} and check-out is by {out}. For an early arrival or late departure, message us on WhatsApp and we will do our best.", "चेक-इन {in} से और चेक-आउट {out} तक है। जल्दी पहुंचने या देर से जाने के लिए हमें व्हाट्सऐप करें, हम पूरी कोशिश करेंगे।")],
    [T("Which ID do I need at check-in?", "चेक-इन पर कौन सा पहचान पत्र चाहिए?"),
     T("Every guest needs a valid government photo ID, such as Aadhaar, driving licence or voter ID. Foreign guests need a passport and visa.", "हर मेहमान के पास मान्य सरकारी फ़ोटो पहचान पत्र होना चाहिए, जैसे आधार, ड्राइविंग लाइसेंस या वोटर आईडी। विदेशी मेहमानों के लिए पासपोर्ट और वीज़ा ज़रूरी है।")],
    [T("How do I book a room?", "कमरा कैसे बुक करूं?"),
     T("Pick your dates, choose a room and tap Book on WhatsApp. You can also call us or send an enquiry from the contact form.", "तारीख चुनें, कमरा चुनें और व्हाट्सऐप पर बुक करें दबाएं। आप हमें कॉल भी कर सकते हैं या संपर्क फ़ॉर्म से पूछताछ भेज सकते हैं।")],
    [T("What are the cancellation and stay policies?", "रद्द करने और ठहरने की नीतियां क्या हैं?"),
     T("Please tell us about changes or cancellations as early as you can. Our front desk will explain the policy for your booking.", "बदलाव या रद्दीकरण की जानकारी जितनी जल्दी हो सके दें। हमारा फ्रंट डेस्क आपकी बुकिंग की नीति समझाएगा।")],
    [T("How can I pay?", "भुगतान कैसे करूं?"),
     T("You can pay at the front desk. Ask our team about UPI and card options when you book.", "आप फ्रंट डेस्क पर भुगतान कर सकते हैं। बुकिंग के समय UPI और कार्ड के विकल्प हमारी टीम से पूछें।")],
    [T("Can I order food to my room?", "क्या मैं अपने कमरे में खाना मंगवा सकता हूं?"),
     T("Yes. Login with your mobile number, open the restaurant menu and order. We serve it right at your door.", "जी हां। अपने मोबाइल नंबर से लॉगिन करें, रेस्टोरेंट मेनू खोलें और ऑर्डर करें। हम इसे आपके दरवाज़े तक पहुंचाते हैं।")],
  ],
};

export const CONTACT = {
  title: T("Visit or Call Us", "आइए या कॉल करें"),
  lead: T("We would love to hear from you.", "हमें आपसे बात करके खुशी होगी।"),
  formTitle: T("Send an enquiry", "पूछताछ भेजें"),
  name: T("Your name", "आपका नाम"),
  mobile: T("Mobile number", "मोबाइल नंबर"),
  email: T("Email (optional)", "ईमेल (वैकल्पिक)"),
  message: T("Your message", "आपका संदेश"),
  send: T("Send Message", "संदेश भेजें"),
  sending: T("Sending...", "भेजा जा रहा है..."),
  thanks: T("Thank you! We will contact you soon.", "धन्यवाद! हम जल्द ही आपसे संपर्क करेंगे।"),
  failed: T("Could not send. Please message us on WhatsApp.", "भेजा नहीं जा सका। कृपया हमें व्हाट्सऐप करें।"),
  badMobile: T("Enter a valid 10 digit mobile number.", "10 अंकों का सही मोबाइल नंबर दर्ज करें।"),
  address: T("Address", "पता"),
  phone: T("Phone", "फ़ोन"),
  mail: T("Email", "ईमेल"),
  hours: T("Open 24/7", "24/7 खुला"),
  openMap: T("Open in Google Maps", "गूगल मैप्स में खोलें"),
};

export const FOOTER = {
  about: T("Luxury rooms, a fine restaurant and warm hospitality, all under one roof.", "शानदार कमरे, बेहतरीन रेस्टोरेंट और आत्मीय सेवा, सब कुछ एक ही छत के नीचे।"),
  links: T("Quick links", "त्वरित लिंक"),
  reach: T("Reach us", "संपर्क"),
  rights: T("All rights reserved.", "सर्वाधिकार सुरक्षित।"),
};

export const AUTH = {
  tabLogin: T("Already registered? Login", "पहले से रजिस्टर हैं? लॉगिन"),
  tabRegister: T("New user? Register", "नए हैं? रजिस्टर करें"),
  loginBtn: T("Login", "लॉगिन"),
  registerBtn: T("Register", "रजिस्टर"),
  notRegistered: T("This number is not registered. Please register first.", "यह नंबर रजिस्टर नहीं है। कृपया पहले रजिस्टर करें।"),
  alreadyRegistered: T("This number is already registered. Please login.", "यह नंबर पहले से रजिस्टर है। कृपया लॉगिन करें।"),
  regDone: T("Registered successfully!", "रजिस्ट्रेशन सफल रहा!"),
  loginTitle: T("Login", "लॉगिन"),
  loginSub: T("Enter your mobile number to continue", "जारी रखने के लिए अपना मोबाइल नंबर दर्ज करें"),
  mobilePh: T("Mobile number", "मोबाइल नंबर"),
  continue: T("Continue", "आगे बढ़ें"),
  wait: T("Please wait...", "कृपया प्रतीक्षा करें..."),
  regTitle: T("Register", "रजिस्टर"),
  regSub: T("New here? Create your account", "नए हैं? अपना खाता बनाएं"),
  fullName: T("Full name", "पूरा नाम"),
  change: T("Change mobile number", "मोबाइल नंबर बदलें"),
  badMobile: T("Enter a valid 10 digit mobile number", "10 अंकों का सही मोबाइल नंबर दर्ज करें"),
  needName: T("Please enter your name", "कृपया अपना नाम दर्ज करें"),
  badResponse: T("Invalid server response. Please try again.", "सर्वर का उत्तर सही नहीं है। कृपया दोबारा प्रयास करें।"),
  unreachable: T("Server not reachable. Please try again.", "सर्वर से संपर्क नहीं हो सका। कृपया दोबारा प्रयास करें।"),
  regFailed: T("Registration failed", "रजिस्ट्रेशन विफल रहा"),
  welcome: T("Welcome", "स्वागत है"),
  soon: T("Menu and food ordering will be added in the next step.", "मेनू और खाना ऑर्डर करने की सुविधा अगले चरण में जोड़ी जाएगी।"),
};
