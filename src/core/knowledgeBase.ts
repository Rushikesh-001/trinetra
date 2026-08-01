/**
 * TriNetra — Object Knowledge Base
 * --------------------------------
 * Everything TriNetra "knows" about objects it can recognize.
 * Each entry has: names, description, usage steps, safety note and a fun fact
 * — all translated into English (en), Hindi (hi) and Marathi (mr).
 *
 * The `getKnowledge()` helper ALWAYS returns an entry (a generic one if the
 * object is not in the list), so the app can NEVER crash from a missing entry.
 */
import type { ObjectKnowledge } from '../types'

/** Rich knowledge for the most common objects — top quality for the demo. */
const rich: Record<string, ObjectKnowledge> = {
  person: {
    className: 'person',
    names: { en: 'Person', hi: 'व्यक्ति', mr: 'व्यक्ती' },
    category: 'misc',
    description: {
      en: 'A human being. People interact with the world using their hands, senses and tools.',
      hi: 'एक इंसान। लोग अपने हाथों, इंद्रियों और औज़ारों से दुनिया से बातचीत करते हैं।',
      mr: 'एक माणूस. लोक आपल्या हातांनी, ज्ञानेंद्रियांनी आणि साधनांनी जगाशी संवाद साधतात.',
    },
    usage: [
      { en: 'Observe their surroundings and actions.', hi: 'उनके आसपास और क्रियाओं का निरीक्षण करें।', mr: 'त्यांच्या आजूबाजूचा परिसर आणि कृतींचे निरीक्षण करा.' },
      { en: 'Communicate with respect in their language.', hi: 'उनकी भाषा में सम्मान से बात करें।', mr: 'त्यांच्या भाषेत आदराने बोला.' },
      { en: 'Help when needed and be kind.', hi: 'ज़रूरत पर मदद करें और दयालु बनें।', mr: 'गरजेच्या वेळी मदत करा आणि दयाळू रहा.' },
    ],
    safety: { en: 'Always treat people with kindness and respect.', hi: 'हमेशा लोगों के साथ दया और सम्मान से पेश आएं।', mr: 'नेहमी लोकांशी दयाळूपणे आणि आदराने वागा.' },
    funFact: { en: 'There are over 8 billion people on Earth today!', hi: 'आज पृथ्वी पर 8 अरब से अधिक लोग हैं!', mr: 'आज पृथ्वीवर ८ अब्जाहून अधिक लोक आहेत!' },
    color: '#e879f9',
    shape: 'person',
  },

  bottle: {
    className: 'bottle',
    names: { en: 'Bottle', hi: 'बोतल', mr: 'बाटली' },
    category: 'kitchen',
    description: {
      en: 'A container with a narrow neck, used to hold liquids like water, oil or drinks.',
      hi: 'संकरी गर्दन वाला कंटेनर, जिसमें पानी, तेल या पेय जैसे तरल पदार्थ रखे जाते हैं।',
      mr: 'पाणी, तेल किंवा पेय यांसारखे द्रव पदार्थ ठेवण्यासाठी अरुंद मान असलेला डबा.',
    },
    usage: [
      { en: 'Fill it with your liquid of choice.', hi: 'इसमें अपना पसंदीदा तरल भरें।', mr: 'त्यात तुमचे आवडते द्रव भरा.' },
      { en: 'Tighten the cap to prevent leaks.', hi: 'लीक रोकने के लिए ढक्कन कसें।', mr: 'गळती थांबवण्यासाठी टोपण घट्ट करा.' },
      { en: 'Wash it thoroughly before reuse.', hi: 'दोबारा उपयोग से पहले अच्छे से धोएं।', mr: 'पुन्हा वापरण्यापूर्वी चांगले धुवा.' },
    ],
    safety: { en: 'Do not reuse single-use plastic bottles for hot liquids.', hi: 'गर्म तरल पदार्थों के लिए एकल-उपयोग प्लास्टिक बोतलें दोबारा न उपयोग करें।', mr: 'गरम द्रवासाठी एक-वापर प्लास्टिक बाटल्या पुन्हा वापरू नका.' },
    funFact: { en: 'Glass bottles are 100% recyclable forever!', hi: 'कांच की बोतलें 100% पुनर्चक्रणीय हैं!', mr: 'काचेच्या बाटल्या १००% पुनर्वापर करण्यायोग्य आहेत!' },
    color: '#3b82f6',
    shape: 'bottle',
  },

  cup: {
    className: 'cup',
    names: { en: 'Cup', hi: 'कप', mr: 'कप' },
    category: 'kitchen',
    description: {
      en: 'A small open container with a handle, used for drinking tea, coffee or other drinks.',
      hi: 'चाय, कॉफी या अन्य पेय पीने के लिए हैंडल वाला छोटा खुला कंटेनर।',
      mr: 'चहा, कॉफी किंवा इतर पेय पिण्यासाठी हँडल असलेला छोटा खुला डबा.',
    },
    usage: [
      { en: 'Rinse the cup before use.', hi: 'उपयोग से पहले कप धो लें।', mr: 'वापरापूर्वी कप धुवा.' },
      { en: 'Pour your drink into it.', hi: 'इसमें अपना पेय डालें।', mr: 'त्यात तुमचे पेय ओता.' },
      { en: 'Hold by the handle while drinking.', hi: 'पीते समय हैंडल से पकड़ें।', mr: 'पिताना हँडलने धरा.' },
    ],
    safety: { en: 'Check that hot drinks are not too hot before sipping.', hi: 'पीने से पहले जांचें कि गर्म पेय ज्यादा गर्म तो नहीं।', mr: 'पिण्यापूर्वी गरम पेय जास्त गरम नाही ना तपासा.' },
    funFact: { en: 'The world’s largest cup could hold over 2,000 liters!', hi: 'दुनिया का सबसे बड़ा कप 2,000 लीटर से अधिक धारण कर सकता है!', mr: 'जगातील सर्वात मोठा कप २,००० लिटरपेक्षा जास्त धारण करू शकतो!' },
    color: '#14b8a6',
    shape: 'cup',
  },

  bowl: {
    className: 'bowl',
    names: { en: 'Bowl', hi: 'कटोरा', mr: 'वाटी' },
    category: 'kitchen',
    description: {
      en: 'A round, deep dish used for serving food like soup, rice or salad.',
      hi: 'सूप, चावल या सलाद जैसा भोजन परोसने के लिए गोल, गहरी डिश।',
      mr: 'सूप, भात किंवा सॅलड सारखे अन्न सर्व्ह करण्यासाठी गोल, खोल डिश.',
    },
    usage: [
      { en: 'Place it on a stable surface.', hi: 'इसे स्थिर सतह पर रखें।', mr: 'ते स्थिर पृष्ठभागावर ठेवा.' },
      { en: 'Fill with your food.', hi: 'इसमें अपना भोजन भरें।', mr: 'त्यात तुमचे अन्न भरा.' },
      { en: 'Wash it after meals.', hi: 'भोजन के बाद धोएं।', mr: 'जेवणानंतर धुवा.' },
    ],
    safety: { en: 'Use microwave-safe bowls for heating food.', hi: 'भोजन गर्म करने के लिए माइक्रोवेव-सुरक्षित कटोरे उपयोग करें।', mr: 'अन्न गरम करण्यासाठी मायक्रोवेव-सुरक्षित वाट्या वापरा.' },
    funFact: { en: 'Buddhist monks traditionally eat from a single bowl.', hi: 'बौद्ध भिक्षु पारंपरिक रूप से एक ही कटोरे से खाते हैं।', mr: 'बौद्ध भिक्षु पारंपरिकपणे एकाच वाटीतून खातात.' },
    color: '#fbbf24',
    shape: 'bowl',
  },

  chair: {
    className: 'chair',
    names: { en: 'Chair', hi: 'कुर्सी', mr: 'खुर्ची' },
    category: 'furniture',
    description: {
      en: 'A piece of furniture with a seat and backrest, designed for one person to sit on.',
      hi: 'एक व्यक्ति के बैठने के लिए सीट और पीठ के सहारे वाला फर्नीचर।',
      mr: 'एक व्यक्ती बसण्यासाठी आसन आणि पाठीचा आधार असलेले फर्निचर.',
    },
    usage: [
      { en: 'Place it on a flat, stable floor.', hi: 'इसे समतल, स्थिर फर्श पर रखें।', mr: 'ते सपाट, स्थिर जमिनीवर ठेवा.' },
      { en: 'Sit with your back supported.', hi: 'पीठ के सहारे बैठें।', mr: 'पाठीला आधार देऊन बसा.' },
      { en: 'Lift it to move — do not drag.', hi: 'हिलाने के लिए उठाएं — खींचें नहीं।', mr: 'हलवण्यासाठी उचला — ओढू नका.' },
    ],
    safety: { en: 'Do not stand or climb on chairs.', hi: 'कुर्सियों पर खड़े न हों या न चढ़ें।', mr: 'खुर्चीवर उभे राहू नका किंवा चढू नका.' },
    funFact: { en: 'The oldest known chair is over 5,000 years old!', hi: 'सबसे पुरानी ज्ञात कुर्सी 5,000 साल से अधिक पुरानी है!', mr: 'सर्वात जुनी ज्ञात खुर्ची ५,००० वर्षांपेक्षा जुनी आहे!' },
    color: '#d97706',
    shape: 'chair',
  },

  book: {
    className: 'book',
    names: { en: 'Book', hi: 'किताब', mr: 'पुस्तक' },
    category: 'stationery',
    description: {
      en: 'A set of printed pages bound together, containing stories, knowledge or information.',
      hi: 'कहानियों, ज्ञान या जानकारी वाले छपे पन्नों का बंधा हुआ समूह।',
      mr: 'कथा, ज्ञान किंवा माहिती असलेल्या छापील पानांचा बांधलेला समूह.',
    },
    usage: [
      { en: 'Open the cover to the first page.', hi: 'कवर से पहला पन्ना खोलें।', mr: 'कव्हरमधून पहिले पान उघडा.' },
      { en: 'Read page by page.', hi: 'पृष्ठ दर पृष्ठ पढ़ें।', mr: 'पान-पान वाचा.' },
      { en: 'Use a bookmark to save your place.', hi: 'स्थान याद रखने के लिए बुकमार्क उपयोग करें।', mr: 'जागा लक्षात ठेवण्यासाठी बुकमार्क वापरा.' },
    ],
    safety: { en: 'Keep books away from water and fire.', hi: 'किताबों को पानी और आग से दूर रखें।', mr: 'पुस्तके पाणी आणि आगीपासून दूर ठेवा.' },
    funFact: { en: 'The world’s largest book is over 5 meters tall!', hi: 'दुनिया की सबसे बड़ी किताब 5 मीटर से अधिक ऊंची है!', mr: 'जगातील सर्वात मोठे पुस्तक ५ मीटरपेक्षा उंच आहे!' },
    color: '#6366f1',
    shape: 'book',
  },

  'cell phone': {
    className: 'cell phone',
    names: { en: 'Cell Phone', hi: 'मोबाइल फ़ोन', mr: 'मोबाईल फोन' },
    category: 'electronics',
    description: {
      en: 'A portable electronic device used for calls, messages, internet and apps.',
      hi: 'कॉल, संदेश, इंटरनेट और ऐप्स के लिए उपयोग किया जाने वाला पोर्टेबल इलेक्ट्रॉनिक उपकरण।',
      mr: 'कॉल, संदेश, इंटरनेट आणि अॅप्ससाठी वापरला जाणारा पोर्टेबल इलेक्ट्रॉनिक उपकरण.',
    },
    usage: [
      { en: 'Charge it with the charger cable.', hi: 'इसे चार्जर केबल से चार्ज करें।', mr: 'ते चार्जर केबलने चार्ज करा.' },
      { en: 'Unlock with PIN, pattern or fingerprint.', hi: 'PIN, पैटर्न या फिंगरप्रिंट से अनलॉक करें।', mr: 'पिन, पॅटर्न किंवा फिंगरप्रिंटने अनलॉक करा.' },
      { en: 'Use apps, calls and messages.', hi: 'ऐप्स, कॉल और संदेशों का उपयोग करें।', mr: 'अॅप्स, कॉल आणि संदेशांचा वापर करा.' },
    ],
    safety: { en: 'Do not use a phone while driving or in flammable areas.', hi: 'गाड़ी चलाते समय या ज्वलनशील क्षेत्रों में फोन का उपयोग न करें।', mr: 'वाहन चालवताना किंवा ज्वलनशील क्षेत्रात फोन वापरू नका.' },
    funFact: { en: 'There are more phones on Earth than people!', hi: 'पृथ्वी पर लोगों से अधिक फोन हैं!', mr: 'पृथ्वीवर लोकांपेक्षा जास्त फोन आहेत!' },
    color: '#8b5cf6',
    shape: 'phone',
  },

  laptop: {
    className: 'laptop',
    names: { en: 'Laptop', hi: 'लैपटॉप', mr: 'लॅपटॉप' },
    category: 'electronics',
    description: {
      en: 'A portable computer with a screen and keyboard, used for work, study and entertainment.',
      hi: 'काम, पढ़ाई और मनोरंजन के लिए स्क्रीन और कीबोर्ड वाला पोर्टेबल कंप्यूटर।',
      mr: 'काम, अभ्यास आणि मनोरंजनासाठी स्क्रीन आणि कीबोर्ड असलेला पोर्टेबल संगणक.',
    },
    usage: [
      { en: 'Open the lid and press the power button.', hi: 'ढक्कन खोलें और पावर बटन दबाएं।', mr: 'झाकण उघडा आणि पॉवर बटण दाबा.' },
      { en: 'Use the touchpad or mouse to navigate.', hi: 'नेविगेट करने के लिए टचपैड या माउस उपयोग करें।', mr: 'नेव्हिगेट करण्यासाठी टचपॅड किंवा माउस वापरा.' },
      { en: 'Charge it when the battery is low.', hi: 'बैटरी कमी होने पर चार्ज करें।', mr: 'बॅटरी कमी असताना चार्ज करा.' },
    ],
    safety: { en: 'Do not block the cooling vents; keep away from water.', hi: 'कूलिंग वेंट्स न रोकें; पानी से दूर रखें।', mr: 'कूलिंग व्हेंट्स अडवू नका; पाण्यापासून दूर ठेवा.' },
    funFact: { en: 'The first laptop was invented in 1981 and weighed 11 kg!', hi: 'पहला लैपटॉप 1981 में बना था और उसका वजन 11 किलो था!', mr: 'पहिला लॅपटॉप १९८१ मध्ये बनला आणि त्याचे वजन ११ किलो होते!' },
    color: '#0ea5e9',
    shape: 'laptop',
  },

  remote: {
    className: 'remote',
    names: { en: 'Remote', hi: 'रिमोट', mr: 'रिमोट' },
    category: 'electronics',
    description: {
      en: 'A handheld device that wirelessly controls a TV, AC or other electronics.',
      hi: 'टीवी, एसी या अन्य इलेक्ट्रॉनिक्स को वायरलेस रूप से नियंत्रित करने वाला हैंडहेल्ड उपकरण।',
      mr: 'टीव्ही, एसी किंवा इतर इलेक्ट्रॉनिक्स वायरलेस नियंत्रित करणारे हातातील उपकरण.',
    },
    usage: [
      { en: 'Point it at the device.', hi: 'इसे डिवाइस की ओर करें।', mr: 'ते उपकरणाकडे करा.' },
      { en: 'Press the power button to switch on.', hi: 'चालू करने के लिए पावर बटन दबाएं।', mr: 'चालू करण्यासाठी पॉवर बटण दाबा.' },
      { en: 'Use the buttons to change settings.', hi: 'सेटिंग्स बदलने के लिए बटन उपयोग करें।', mr: 'सेटिंग्ज बदलण्यासाठी बटणे वापरा.' },
    ],
    safety: { en: 'Remove batteries if the remote is unused for long.', hi: 'लंबे समय तक उपयोग न होने पर बैटरियां निकाल दें।', mr: 'बराच वेळ वापर नसल्यास बॅटऱ्या काढा.' },
    funFact: { en: 'The first TV remote was wired and called “Lazy Bones”!', hi: 'पहला टीवी रिमोट तार वाला था और उसे “लेज़ी बोन्स” कहा जाता था!', mr: 'पहिला टीव्ही रिमोट तारेचा होता आणि त्याला “लेझी बोन्स” म्हणत!' },
    color: '#334155',
    shape: 'remote',
  },

  keyboard: {
    className: 'keyboard',
    names: { en: 'Keyboard', hi: 'कीबोर्ड', mr: 'कीबोर्ड' },
    category: 'electronics',
    description: {
      en: 'An input device with keys used to type letters, numbers and commands into a computer.',
      hi: 'कंप्यूटर में अक्षर, संख्याएं और कमांड टाइप करने के लिए चाबियों वाला इनपुट डिवाइस।',
      mr: 'संगणकात अक्षरे, संख्या आणि कमांड टाइप करण्यासाठी कळा असलेले इनपुट उपकरण.',
    },
    usage: [
      { en: 'Connect it to your computer.', hi: 'इसे अपने कंप्यूटर से जोड़ें।', mr: 'ते तुमच्या संगणकाशी जोडा.' },
      { en: 'Press the keys to type.', hi: 'टाइप करने के लिए चाबियां दबाएं।', mr: 'टाइप करण्यासाठी कळा दाबा.' },
      { en: 'Keep it clean from dust and crumbs.', hi: 'इसे धूल और टुकड़ों से साफ रखें।', mr: 'ते धूळ आणि तुकड्यांपासून स्वच्छ ठेवा.' },
    ],
    safety: { en: 'Unplug or switch off before cleaning with liquid.', hi: 'तरल से सफाई से पहले अनप्लग करें।', mr: 'द्रवाने सफाई करण्यापूर्वी अनप्लग करा.' },
    funFact: { en: 'The QWERTY layout was designed to slow typists down!', hi: 'QWERTY लेआउट टाइपिस्ट को धीमा करने के लिए बनाया गया था!', mr: 'QWERTY लेआउट टायपिस्टना कमी वेगाने टाइप करण्यासाठी बनवले होते!' },
    color: '#64748b',
    shape: 'keyboard',
  },

  clock: {
    className: 'clock',
    names: { en: 'Clock', hi: 'घड़ी', mr: 'घड्याळ' },
    category: 'home',
    description: {
      en: 'An instrument that shows the time of day, with hands or a digital display.',
      hi: 'दिन का समय दिखाने वाला उपकरण, सुइयों या डिजिटल डिस्प्ले के साथ।',
      mr: 'दिवसाची वेळ दाखवणारे उपकरण, काटे किंवा डिजिटल डिस्प्लेसह.',
    },
    usage: [
      { en: 'Set the correct time.', hi: 'सही समय सेट करें।', mr: 'योग्य वेळ सेट करा.' },
      { en: 'Place it where you can see it.', hi: 'इसे दिखने वाली जगह रखें।', mr: 'ते दिसणाऱ्या ठिकाणी ठेवा.' },
      { en: 'Replace batteries when it stops.', hi: 'रुकने पर बैटरियां बदलें।', mr: 'थांबल्यास बॅटऱ्या बदला.' },
    ],
    safety: { en: 'Do not let children play with clock batteries.', hi: 'बच्चों को घड़ी की बैटरियों से न खेलने दें।', mr: 'मुलांना घड्याळाच्या बॅटऱ्यांशी खेळू देऊ नका.' },
    funFact: { en: 'The first mechanical clocks were built in the 1300s!', hi: 'पहली यांत्रिक घड़ियां 1300 के दशक में बनी थीं!', mr: 'पहिली यांत्रिक घड्याळे १३०० च्या दशकात बनली!' },
    color: '#f59e0b',
    shape: 'clock',
  },

  scissors: {
    className: 'scissors',
    names: { en: 'Scissors', hi: 'कैंची', mr: 'कात्री' },
    category: 'stationery',
    description: {
      en: 'A cutting tool with two crossed blades, used for cutting paper, cloth and more.',
      hi: 'कागद, कपड़ा और अन्य चीजें काटने के लिए दो पार किए ब्लेड वाला काटने का उपकरण।',
      mr: 'कागद, कापड आणि इतर गोष्टी कापण्यासाठी दोन ओलांडलेल्या पाती असलेले कापण्याचे साधन.',
    },
    usage: [
      { en: 'Hold them comfortably in your hand.', hi: 'उन्हें हाथ में आराम से पकड़ें।', mr: 'त्या हातात आरामात धरा.' },
      { en: 'Open the blades and place material between them.', hi: 'ब्लेड खोलें और सामग्री बीच में रखें।', mr: 'पाती उघडा आणि सामग्री मध्ये ठेवा.' },
      { en: 'Close the blades to cut.', hi: 'काटने के लिए ब्लेड बंद करें।', mr: 'कापण्यासाठी पाती बंद करा.' },
    ],
    safety: { en: 'Never run with scissors and keep them away from children.', hi: 'कैंची लेकर कभी न दौड़ें और बच्चों से दूर रखें।', mr: 'कात्री घेऊन कधीही धावू नका आणि मुलांपासून दूर ठेवा.' },
    funFact: { en: 'Scissors were invented over 3,000 years ago in ancient Egypt!', hi: 'कैंची का आविष्कार 3,000 साल से अधिक पहले प्राचीन मिस्र में हुआ!', mr: 'कात्रीचा शोध ३,००० वर्षांपूर्वी प्राचीन इजिप्तमध्ये झाला!' },
    color: '#94a3b8',
    shape: 'scissors',
  },

  umbrella: {
    className: 'umbrella',
    names: { en: 'Umbrella', hi: 'छाता', mr: 'छत्री' },
    category: 'personal',
    description: {
      en: 'A folding canopy on a stick that protects you from rain or sun.',
      hi: 'बारिश या धूप से बचाने वाला डंडे पर मुड़ने वाला छत्र।',
      mr: 'पाऊस किंवा उन्हापासून संरक्षण देणारे दांडीवर घडणारे छत्र.',
    },
    usage: [
      { en: 'Press the button to open it.', hi: 'खोलने के लिए बटन दबाएं।', mr: 'उघडण्यासाठी बटण दाबा.' },
      { en: 'Hold it above your head.', hi: 'इसे अपने सिर के ऊपर रखें।', mr: 'ते डोक्यावर धरा.' },
      { en: 'Close and shake off water before storing.', hi: 'रखने से पहले बंद करें और पानी हिलाएं।', mr: 'ठेवण्यापूर्वी बंद करा आणि पाणी झटकून टाका.' },
    ],
    safety: { en: 'Keep umbrellas away from eyes when opening.', hi: 'खोलते समय छाता आंखों से दूर रखें।', mr: 'उघडताना छत्री डोळ्यांपासून दूर ठेवा.' },
    funFact: { en: 'The word “umbrella” comes from Latin “umbra” meaning shadow.', hi: '“छाता” शब्द लैटिन “उम्ब्रा” से आया है जिसका अर्थ छाया है।', mr: '“छत्री” हा शब्द लॅटिन “उम्ब्रा” पासून आला ज्याचा अर्थ सावली.' },
    color: '#7c3aed',
    shape: 'umbrella',
  },

  backpack: {
    className: 'backpack',
    names: { en: 'Backpack', hi: 'बैकपैक', mr: 'बैकपॅक' },
    category: 'personal',
    description: {
      en: 'A bag with shoulder straps worn on the back for carrying books, gear and supplies.',
      hi: 'किताबें, सामान और आपूर्ति ले जाने के लिए पीठ पर पहना जाने वाला कंधे की पट्टियों वाला बैग।',
      mr: 'पुस्तके, साहित्य आणि वस्तू नेण्यासाठी पाठीवर घातले जाणारे खांद्याच्या पट्ट्या असलेले बॅग.',
    },
    usage: [
      { en: 'Pack heavy items close to your back.', hi: 'भारी चीजें पीठ के पास रखें।', mr: 'जड वस्तू पाठीजवळ ठेवा.' },
      { en: 'Adjust both shoulder straps evenly.', hi: 'दोनों कंधे की पट्टियां समान करें।', mr: 'दोन्ही खांद्याच्या पट्ट्या समान करा.' },
      { en: 'Use side pockets for water bottles.', hi: 'पानी की बोतलों के लिए साइड पॉकेट उपयोग करें।', mr: 'पाण्याच्या बाटल्यांसाठी बाजूचे खिसे वापरा.' },
    ],
    safety: { en: 'Do not carry more than 10-15% of your body weight.', hi: 'अपने शरीर के वजन का 10-15% से अधिक न ले जाएं।', mr: 'तुमच्या शरीराच्या वजनाच्या १०-१५% पेक्षा जास्त वाहू नका.' },
    funFact: { en: 'The modern backpack was invented in the 1900s for hiking!', hi: 'आधुनिक बैकपैक 1900 के दशक में ट्रेकिंग के लिए बनाया गया था!', mr: 'आधुनिक बैकपॅक १९०० च्या दशकात ट्रेकिंगसाठी बनवला गेला!' },
    color: '#0f766e',
    shape: 'backpack',
  },

  banana: {
    className: 'banana',
    names: { en: 'Banana', hi: 'केला', mr: 'केळे' },
    category: 'food',
    description: {
      en: 'A long, curved yellow fruit with a soft sweet inside, rich in potassium.',
      hi: 'पोटेशियम से भरपूर, अंदर से मुलायम और मीठा लंबा, मुड़ा हुआ पीला फल।',
      mr: 'पोटॅशियमने समृद्ध, आतून मऊ आणि गोड लांब, वाकडे पिवळे फळ.',
    },
    usage: [
      { en: 'Peel from the top end.', hi: 'ऊपरी सिरे से छीलें।', mr: 'वरच्या टोकापासून सोलून घ्या.' },
      { en: 'Eat the soft fruit inside.', hi: 'अंदर का मुलायम फल खाएं।', mr: 'आतले मऊ फळ खा.' },
      { en: 'Store at room temperature.', hi: 'कमरे के तापमान पर रखें।', mr: 'खोलीच्या तापमानात ठेवा.' },
    ],
    safety: { en: 'Check freshness; avoid overripe or mushy bananas.', hi: 'ताजगी जांचें; अधिक पके या गीले केले से बचें।', mr: 'ताजेपणा तपासा; जास्त पिकलेली किंवा चिखल झालेली केळी टाळा.' },
    funFact: { en: 'Bananas are technically berries, but strawberries are not!', hi: 'केले तकनीकी रूप से बेरी हैं, लेकिन स्ट्रॉबेरी नहीं!', mr: 'केळी तांत्रिकदृष्ट्या बेरी आहेत, पण स्ट्रॉबेरी नाहीत!' },
    color: '#f59e0b',
    shape: 'banana',
  },

  apple: {
    className: 'apple',
    names: { en: 'Apple', hi: 'सेब', mr: 'सफरचंद' },
    category: 'food',
    description: {
      en: 'A round, crisp fruit that comes in red, green and yellow varieties.',
      hi: 'लाल, हरे और पीले रंगों में मिलने वाला गोल, कुरकुरा फल।',
      mr: 'लाल, हिरव्या आणि पिवळ्या प्रकारांत मिळणारे गोल, कुरकुरीत फळ.',
    },
    usage: [
      { en: 'Wash the apple thoroughly.', hi: 'सेब को अच्छी तरह धोएं।', mr: 'सफरचंद चांगले धुवा.' },
      { en: 'Bite into it or slice it.', hi: 'इसे काटकर खाएं या टुकड़ों में काटें।', mr: 'ते चावून खा किंवा कापून खा.' },
      { en: 'Remove the core if slicing.', hi: 'काटते समय बीच का हिस्सा हटाएं।', mr: 'कापताना आतील गर काढा.' },
    ],
    safety: { en: 'Cut apples away from your hands while slicing.', hi: 'काटते समय सेब को हाथों से दूर रखें।', mr: 'कापताना सफरचंद हातांपासून दूर ठेवा.' },
    funFact: { en: 'Apples float because 25% of their volume is air!', hi: 'सेब तैरते हैं क्योंकि उनका 25% हिस्सा हवा है!', mr: 'सफरचंद तरंगतात कारण त्यांच्या २५% भागात हवा असते!' },
    color: '#ef4444',
    shape: 'apple',
  },

  orange: {
    className: 'orange',
    names: { en: 'Orange', hi: 'संतरा', mr: 'संत्रे' },
    category: 'food',
    description: {
      en: 'A round citrus fruit with a thick peel and juicy sweet-tart segments.',
      hi: 'मोटे छिलके और रसीले मीठे-खट्टे फांकों वाला गोल साइट्रस फल।',
      mr: 'जाड साल आणि रसाळ गोड-आंबट फोडी असलेले गोल लिंबूवर्गीय फळ.',
    },
    usage: [
      { en: 'Wash the peel first.', hi: 'पहले छिलका धोएं।', mr: 'आधी साल धुवा.' },
      { en: 'Peel it or cut into wedges.', hi: 'इसे छीलें या फांकों में काटें।', mr: 'ते सोलून घ्या किंवा फोड्या करा.' },
      { en: 'Enjoy the juicy segments.', hi: 'रसीले फांके खाएं।', mr: 'रसाळ फोड्या खा.' },
    ],
    safety: { en: 'Wash fruit to remove pesticides before eating.', hi: 'खाने से पहले कीटनाशक हटाने के लिए फल धोएं।', mr: 'खाण्यापूर्वी कीटकनाशके काढण्यासाठी फळ धुवा.' },
    funFact: { en: 'One orange gives a full day’s Vitamin C!', hi: 'एक संतरा पूरे दिन का विटामिन सी देता है!', mr: 'एक संत्रे दिवसभराचे व्हिटॅमिन सी देते!' },
    color: '#f97316',
    shape: 'orange',
  },

  car: {
    className: 'car',
    names: { en: 'Car', hi: 'कार', mr: 'कार' },
    category: 'vehicle',
    description: {
      en: 'A four-wheeled motor vehicle used to transport people and goods.',
      hi: 'लोगों और सामान के परिवहन के लिए चार पहियों वाला मोटर वाहन।',
      mr: 'लोक आणि वस्तूंच्या वाहतुकीसाठी चार चाकांचे मोटर वाहन.',
    },
    usage: [
      { en: 'Fasten your seatbelt before driving.', hi: 'गाड़ी चलाने से पहले सीटबेल्ट बांधें।', mr: 'गाडी चालवण्यापूर्वी सीटबेल्ट लावा.' },
      { en: 'Adjust mirrors and seat for comfort.', hi: 'आराम के लिए शीशे और सीट समायोजित करें।', mr: 'आरामासाठी आरसे आणि सीट समायोजित करा.' },
      { en: 'Drive safely, follow signals and speed limits.', hi: 'सुरक्षित चलाएं, सिग्नल और गति सीमा का पालन करें।', mr: 'सुरक्षित चालवा, सिग्नल आणि वेग मर्यादेचे पालन करा.' },
    ],
    safety: { en: 'Wear seatbelts and never use a phone while driving.', hi: 'सीटबेल्ट पहनें और गाड़ी चलाते समय फोन न उपयोग करें।', mr: 'सीटबेल्ट लावा आणि चालवताना फोन वापरू नका.' },
    funFact: { en: 'The first modern car was built by Karl Benz in 1886!', hi: 'पहली आधुनिक कार कार्ल बेंज ने 1886 में बनाई थी!', mr: 'पहिली आधुनिक कार कार्ल बेंझ यांनी १८८६ मध्ये बनवली!' },
    color: '#ef4444',
    shape: 'car',
  },

  bicycle: {
    className: 'bicycle',
    names: { en: 'Bicycle', hi: 'साइकिल', mr: 'सायकल' },
    category: 'vehicle',
    description: {
      en: 'A two-wheeled vehicle powered by pedaling, great for exercise and eco-friendly travel.',
      hi: 'पैडल से चलने वाला दोपहिया वाहन, व्यायाम और पर्यावरण-अनुकूल यात्रा के लिए बढ़िया।',
      mr: 'पॅडलने चालणारे दुचाकी वाहन, व्यायाम आणि पर्यावरणपूरक प्रवासासाठी उत्तम.',
    },
    usage: [
      { en: 'Wear a helmet before riding.', hi: 'सवारी से पहले हेलमेट पहनें।', mr: 'स्वारीपूर्वी हेल्मेट घाला.' },
      { en: 'Check brakes and tire pressure.', hi: 'ब्रेक और टायर का दबाव जांचें।', mr: 'ब्रेक आणि टायरचा दाब तपासा.' },
      { en: 'Pedal smoothly and steer with balance.', hi: 'सुचारू रूप से पैडल चलाएं और संतुलन बनाए रखें।', mr: 'सुरळीत पेडल करा आणि संतुलन ठेवा.' },
    ],
    safety: { en: 'Always wear a helmet and follow traffic rules.', hi: 'हमेशा हेलमेट पहनें और यातायात नियमों का पालन करें।', mr: 'नेहमी हेल्मेट घाला आणि वाहतूक नियमांचे पालन करा.' },
    funFact: { en: 'There are more bicycles than cars in the world!', hi: 'दुनिया में कारों से अधिक साइकिलें हैं!', mr: 'जगात कारांपेक्षा जास्त सायकली आहेत!' },
    color: '#f97316',
    shape: 'bicycle',
  },

  dog: {
    className: 'dog',
    names: { en: 'Dog', hi: 'कुत्ता', mr: 'कुत्रा' },
    category: 'animal',
    description: {
      en: 'A loyal domestic animal known as man’s best friend for its companionship and intelligence.',
      hi: 'वफादार घरेलू जानवर, अपनी साथी भावना और बुद्धिमत्ता के लिए मनुष्य का सबसे अच्छा दोस्त।',
      mr: 'आपल्या सोबतपणा आणि बुद्धिमत्तेसाठी माणसाचा सर्वात चांगला मित्र म्हणून ओळखला जाणारा विश्वासू पाळीव प्राणी.',
    },
    usage: [
      { en: 'Walk it daily for exercise.', hi: 'व्यायाम के लिए इसे रोज टहलाएं।', mr: 'व्यायामासाठी त्याला रोज फिरवा.' },
      { en: 'Feed it a balanced diet.', hi: 'इसे संतुलित आहार दें।', mr: 'त्याला संतुलित आहार द्या.' },
      { en: 'Train it with positive reinforcement.', hi: 'सकारात्मक पुरस्कार से प्रशिक्षित करें।', mr: 'सकारात्मक पुरस्काराने प्रशिक्षित करा.' },
    ],
    safety: { en: 'Approach unfamiliar dogs slowly and let them smell you first.', hi: 'अनजान कुत्तों के पास धीरे जाएं और पहले उन्हें सूंघने दें।', mr: 'अपरिचित कुत्र्यांजवळ हळू जा आणि आधी त्यांना शिंकू द्या.' },
    funFact: { en: 'Dogs can understand more than 250 words and gestures!', hi: 'कुत्ते 250 से अधिक शब्द और संकेत समझ सकते हैं!', mr: 'कुत्रे २५० पेक्षा जास्त शब्द आणि हावभाव समजू शकतात!' },
    color: '#a16207',
    shape: 'dog',
  },

  cat: {
    className: 'cat',
    names: { en: 'Cat', hi: 'बिल्ली', mr: 'मांजर' },
    category: 'animal',
    description: {
      en: 'A small, furry domestic animal known for being playful, independent and curious.',
      hi: 'चंचल, स्वतंत्र और जिज्ञासु होने के लिए जाना जाने वाला छोटा, रोएंदार घरेलू जानवर।',
      mr: 'खेळकर, स्वतंत्र आणि जिज्ञासू म्हणून ओळखला जाणारा छोटा, केसाळ पाळीव प्राणी.',
    },
    usage: [
      { en: 'Feed it fresh food and water daily.', hi: 'इसे रोज ताजा भोजन और पानी दें।', mr: 'त्याला रोज ताजे अन्न आणि पाणी द्या.' },
      { en: 'Clean its litter box regularly.', hi: 'इसके कूड़े के डिब्बे को नियमित साफ करें।', mr: 'त्याचा कचरा पेटी नियमित स्वच्छ करा.' },
      { en: 'Play with it using toys.', hi: 'खिलौनों से इसके साथ खेलें।', mr: 'खेळण्यांनी त्याच्याशी खेळा.' },
    ],
    safety: { en: 'Cats scratch — handle gently and trim their claws.', hi: 'बिल्लियां खरोंचती हैं — धीरे संभालें और नाखून काटें।', mr: 'मांजरी ओरबाडतात — हळूवार हाताळा आणि नखे कापा.' },
    funFact: { en: 'A cat can jump up to six times its body length!', hi: 'बिल्ली अपनी शरीर लंबाई से छह गुना तक कूद सकती है!', mr: 'मांजर आपल्या शरीराच्या लांबीच्या सहा पट उडी मारू शकते!' },
    color: '#fb923c',
    shape: 'cat',
  },

  tv: {
    className: 'tv',
    names: { en: 'TV', hi: 'टीवी', mr: 'टीव्ही' },
    category: 'electronics',
    description: {
      en: 'A screen device that shows channels, movies, shows and games.',
      hi: 'चैनल, फिल्में, शो और खेल दिखाने वाला स्क्रीन उपकरण।',
      mr: 'चॅनेल, चित्रपट, शो आणि खेळ दाखवणारे स्क्रीन उपकरण.',
    },
    usage: [
      { en: 'Connect it to power and a signal source.', hi: 'इसे बिजली और सिग्नल स्रोत से जोड़ें।', mr: 'ते वीज आणि सिग्नल स्रोताशी जोडा.' },
      { en: 'Use the remote to change channels.', hi: 'चैनल बदलने के लिए रिमोट उपयोग करें।', mr: 'चॅनेल बदलण्यासाठी रिमोट वापरा.' },
      { en: 'Adjust volume with the buttons.', hi: 'वॉल्यूम बटन से आवाज समायोजित करें।', mr: 'व्हॉल्यूम बटणांनी आवाज समायोजित करा.' },
    ],
    safety: { en: 'Keep TVs stable and away from water.', hi: 'टीवी स्थिर रखें और पानी से दूर रखें।', mr: 'टीव्ही स्थिर ठेवा आणि पाण्यापासून दूर ठेवा.' },
    funFact: { en: 'The first TV broadcasts started in the 1920s!', hi: 'पहले टीवी प्रसारण 1920 के दशक में शुरू हुए!', mr: 'पहिले टीव्ही प्रसारण १९२० च्या दशकात सुरू झाले!' },
    color: '#1e293b',
    shape: 'tv',
  },

  mouse: {
    className: 'mouse',
    names: { en: 'Mouse', hi: 'माउस', mr: 'माउस' },
    category: 'electronics',
    description: {
      en: 'A handheld input device that moves the cursor on a computer screen.',
      hi: 'कंप्यूटर स्क्रीन पर कर्सर घुमाने वाला हैंडहेल्ड इनपुट डिवाइस।',
      mr: 'संगणक स्क्रीनवर कर्सर हलवणारे हातातील इनपुट उपकरण.',
    },
    usage: [
      { en: 'Connect it to the computer.', hi: 'इसे कंप्यूटर से जोड़ें।', mr: 'ते संगणकाशी जोडा.' },
      { en: 'Move it to control the cursor.', hi: 'कर्सर नियंत्रित करने के लिए इसे हिलाएं।', mr: 'कर्सर नियंत्रित करण्यासाठी ते हलवा.' },
      { en: 'Click buttons to select items.', hi: 'आइटम चुनने के लिए बटन क्लिक करें।', mr: 'आयटम निवडण्यासाठी बटणे क्लिक करा.' },
    ],
    safety: { en: 'Keep the mouse clean and on a flat surface.', hi: 'माउस को साफ और समतल सतह पर रखें।', mr: 'माउस स्वच्छ आणि सपाट पृष्ठभागावर ठेवा.' },
    funFact: { en: 'The first computer mouse was made of wood in 1964!', hi: 'पहला कंप्यूटर माउस 1964 में लकड़ी से बना था!', mr: 'पहिला संगणक माउस १९६४ मध्ये लाकडाचा बनला होता!' },
    color: '#475569',
    shape: 'mouse',
  },
}

/** The safe fallback — used when an object is not in the rich list. */
const genericEntry: ObjectKnowledge = {
  className: 'generic',
  names: { en: 'Object', hi: 'वस्तु', mr: 'वस्तू' },
  category: 'misc',
  description: {
    en: 'An everyday object. Point the camera at it and TriNetra will explain what it is and how to use it.',
    hi: 'एक रोज़मर्रा की वस्तु। कैमरे को उस पर रखें और TriNetra बताएगा कि यह क्या है और इसे कैसे उपयोग करें।',
    mr: 'एक दैनंदिन वस्तू. कॅमेरा तिच्याकडे करा आणि TriNetra सांगेल की ही काय आहे आणि तिचा वापर कसा करायचा.',
  },
  usage: [
    { en: 'Examine the object carefully from all sides.', hi: 'वस्तु को सभी ओर से ध्यान से देखें।', mr: 'वस्तू सर्व बाजूंनी काळजीपूर्वक तपासा.' },
    { en: 'Identify its parts and features.', hi: 'इसके हिस्सों और विशेषताओं को पहचानें।', mr: 'तिचे भाग आणि वैशिष्ट्ये ओळखा.' },
    { en: 'Use it for its intended purpose carefully.', hi: 'इसे सावधानी से अपने इच्छित उद्देश्य के लिए उपयोग करें।', mr: 'तिचा इच्छित हेतूसाठी काळजीपूर्वक वापर करा.' },
  ],
  safety: { en: 'Handle unknown objects with care and check for hazards.', hi: 'अनजान वस्तुओं को सावधानी से संभालें और खतरों की जांच करें।', mr: 'अनोळखी वस्तू काळजीपूर्वक हाताळा आणि धोके तपासा.' },
  funFact: { en: 'TriNetra recognizes 80 everyday objects with real AI!', hi: 'TriNetra वास्तविक AI से 80 रोज़मर्रा की वस्तुओं को पहचानता है!', mr: 'TriNetra वास्तविक AI ने ८० दैनंदिन वस्तू ओळखते!' },
  color: '#8b5cf6',
  shape: 'generic',
}

/**
 * Return the knowledge for a detected class name.
 * Falls back to the generic entry for anything unknown — never fails.
 */
export function getKnowledge(className: string): ObjectKnowledge {
  return rich[className] ?? genericEntry
}

/** All rich entries — useful for tests and future features. */
export { rich as knowledgeBase }
