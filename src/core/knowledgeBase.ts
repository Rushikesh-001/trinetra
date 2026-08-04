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
  'motorcycle': {
    className: 'motorcycle',
    names: { en: 'Motorcycle', hi: 'मोटरसाइकिल', mr: 'मोटरसायकल' },
    category: 'vehicle',
    description: {
      en: 'A two-wheeled vehicle with an engine, used for quick travel on roads.',
      hi: 'सड़कों पर तेज़ यात्रा के लिए इंजन वाला दो-पहिया वाहन।',
      mr: 'रस्त्यांवर जलद प्रवासासाठी इंजिन असलेले दोन-चाकी वाहन.',
    },
    usage: [
      { en: 'Wear a helmet before riding.', hi: 'चलाने से पहले हेलमेट पहनें।', mr: 'चालवण्यापूर्वी हेल्मेट घाला.' },
      { en: 'Start the engine and ride carefully.', hi: 'इंजन चालू करें और सावधानी से चलाएं।', mr: 'इंजिन सुरू करा आणि काळजीपूर्वक चालवा.' },
      { en: 'Follow all traffic rules.', hi: 'सभी यातायात नियमों का पालन करें।', mr: 'सर्व वाहतूक नियमांचे पालन करा.' }
    ],
    safety: { en: 'Always wear a helmet and follow road safety rules.', hi: 'हमेशा हेलमेट पहनें और सड़क सुरक्षा नियमों का पालन करें।', mr: 'नेहमी हेल्मेट घाला आणि रस्ता सुरक्षा नियमांचे पालन करा.' },
    funFact: { en: 'The first motorcycle was built in 1885!', hi: 'पहली मोटरसाइकिल 1885 में बनी थी!', mr: 'पहिली मोटरसायकल १८८५ मध्ये बनली होती!' },
    color: '#f97316',
    shape: 'generic',
  },

  'airplane': {
    className: 'airplane',
    names: { en: 'Airplane', hi: 'हवाई जहाज', mr: 'विमान' },
    category: 'vehicle',
    description: {
      en: 'A flying vehicle with wings that carries people and cargo across the sky.',
      hi: 'पंखों वाला उड़ने वाला वाहन जो आकाश में लोगों और सामान को ले जाता है।',
      mr: 'पंख असलेले उडणारे वाहन जे आकाशात लोक आणि माल वाहून नेते.',
    },
    usage: [
      { en: 'Board at the airport gate.', hi: 'हवाई अड्डे के गेट पर चढ़ें।', mr: 'विमानतळाच्या गेटवर चढा.' },
      { en: 'Fasten your seatbelt for takeoff.', hi: 'उड़ान के लिए सीटबेल्ट बांधें।', mr: 'उड्डाणासाठी सीटबेल्ट बांधा.' },
      { en: 'Follow the crew instructions.', hi: 'कर्मचारियों के निर्देशों का पालन करें।', mr: 'कर्मचाऱ्यांच्या सूचनांचे पालन करा.' }
    ],
    safety: { en: 'Keep your seatbelt fastened during the flight.', hi: 'उड़ान के दौरान सीटबेल्ट बांधे रखें।', mr: 'उड्डाणादरम्यान सीटबेल्ट बांधून ठेवा.' },
    funFact: { en: 'Airplanes fly at about 900 km per hour!', hi: 'हवाई जहाज लगभग 900 किमी प्रति घंटा चलते हैं!', mr: 'विमाने ताशी सुमारे ९०० किमी वेगाने उडतात!' },
    color: '#38bdf8',
    shape: 'generic',
  },

  'bus': {
    className: 'bus',
    names: { en: 'Bus', hi: 'बस', mr: 'बस' },
    category: 'vehicle',
    description: {
      en: 'A large vehicle that carries many passengers along a fixed route.',
      hi: 'निश्चित मार्ग पर कई यात्रियों को ले जाने वाला बड़ा वाहन।',
      mr: 'निश्चित मार्गावर अनेक प्रवाशांना नेणारे मोठे वाहन.',
    },
    usage: [
      { en: 'Wait at the bus stop.', hi: 'बस स्टॉप पर प्रतीक्षा करें।', mr: 'बस स्टॉपवर प्रतीक्षा करा.' },
      { en: 'Board when the bus stops fully.', hi: 'बस पूरी तरह रुकने पर चढ़ें।', mr: 'बस पूर्ण थांबल्यावर चढा.' },
      { en: 'Pay the fare and find a seat.', hi: 'किराया दें और सीट लें।', mr: 'भाडे द्या आणि जागा घ्या.' }
    ],
    safety: { en: 'Do not board or exit a moving bus.', hi: 'चलती बस में न चढ़ें और न उतरें।', mr: 'चालत्या बसमध्ये चढू नका किंवा उतरू नका.' },
    funFact: { en: 'The first buses were horse-drawn in the 1820s!', hi: 'पहली बसें 1820 के दशक में घोड़ों से चलती थीं!', mr: 'पहिल्या बसा १८२० च्या दशकात घोड्यांनी चालत होत्या!' },
    color: '#fbbf24',
    shape: 'generic',
  },

  'train': {
    className: 'train',
    names: { en: 'Train', hi: 'रेलगाड़ी', mr: 'आगगाडी' },
    category: 'vehicle',
    description: {
      en: 'A long line of connected coaches that runs on railway tracks.',
      hi: 'रेल पटरियों पर चलने वाली जुड़ी हुई डिब्बों की लंबी श्रृंखला।',
      mr: 'रेल्वे रुळांवर चालणारी जोडलेल्या डब्यांची लांब रांग.',
    },
    usage: [
      { en: 'Arrive at the station early.', hi: 'स्टेशन पर जल्दी पहुंचें।', mr: 'स्टेशनवर लवकर पोहोचा.' },
      { en: 'Board the correct coach.', hi: 'सही डिब्बे में चढ़ें।', mr: 'योग्य डब्यात चढा.' },
      { en: 'Keep belongings safe during the journey.', hi: 'यात्रा के दौरान सामान सुरक्षित रखें।', mr: 'प्रवासादरम्यान सामान सुरक्षित ठेवा.' }
    ],
    safety: { en: 'Never cross railway tracks when a train is coming.', hi: 'ट्रेन आने पर कभी रेल पटरियां पार न करें।', mr: 'आगगाडी येत असताना रेल्वे रुळ कधीही ओलांडू नका.' },
    funFact: { en: 'Trains can carry over 1,000 passengers at once!', hi: 'ट्रेनें एक साथ 1,000 से अधिक यात्रियों को ले जा सकती हैं!', mr: 'आगगाड्या एकाच वेळी १,००० हून अधिक प्रवाशांना नेऊ शकतात!' },
    color: '#475569',
    shape: 'generic',
  },

  'truck': {
    className: 'truck',
    names: { en: 'Truck', hi: 'ट्रक', mr: 'ट्रक' },
    category: 'vehicle',
    description: {
      en: 'A large road vehicle used to transport heavy goods and cargo.',
      hi: 'भारी सामान और माल ढोने के लिए उपयोग होने वाला बड़ा सड़क वाहन।',
      mr: 'जड माल आणि वस्तू वाहून नेण्यासाठी वापरले जाणारे मोठे रस्ता वाहन.',
    },
    usage: [
      { en: 'Load the cargo safely.', hi: 'सामान सुरक्षित रूप से लादें।', mr: 'माल सुरक्षितपणे भरा.' },
      { en: 'Drive carefully with heavy load.', hi: 'भारी सामान के साथ सावधानी से चलाएं।', mr: 'जड मालासह काळजीपूर्वक चालवा.' },
      { en: 'Unload at the destination.', hi: 'गंतव्य पर सामान उतारें।', mr: 'गंतव्यस्थानी माल उतरवा.' }
    ],
    safety: { en: 'Stay away from the loading area while a truck is moving.', hi: 'ट्रक चलते समय लोडिंग क्षेत्र से दूर रहें।', mr: 'ट्रक चालत असताना लोडिंग क्षेत्रापासून दूर रहा.' },
    funFact: { en: 'Some trucks can carry 20 tons of cargo!', hi: 'कुछ ट्रक 20 टन सामान ले जा सकते हैं!', mr: 'काही ट्रक २० टन माल नेऊ शकतात!' },
    color: '#64748b',
    shape: 'generic',
  },

  'boat': {
    className: 'boat',
    names: { en: 'Boat', hi: 'नाव', mr: 'नाव' },
    category: 'vehicle',
    description: {
      en: 'A small watercraft that travels on rivers, lakes and seas.',
      hi: 'नदियों, झीलों और समुद्रों पर चलने वाली छोटी जलयान।',
      mr: 'नद्या, तलाव आणि समुद्रांवर चालणारी लहान जलवाहन.',
    },
    usage: [
      { en: 'Wear a life jacket.', hi: 'लाइफ जैकेट पहनें।', mr: 'लाइफ जॅकेट घाला.' },
      { en: 'Sit in a balanced position.', hi: 'संतुलित स्थिति में बैठें।', mr: 'संतुलित स्थितीत बसा.' },
      { en: 'Follow the boat operator instructions.', hi: 'नाव चालक के निर्देशों का पालन करें।', mr: 'नाव चालकाच्या सूचनांचे पालन करा.' }
    ],
    safety: { en: 'Always wear a life jacket on a boat.', hi: 'नाव पर हमेशा लाइफ जैकेट पहनें।', mr: 'नावेवर नेहमी लाइफ जॅकेट घाला.' },
    funFact: { en: 'The oldest known boat is over 10,000 years old!', hi: 'सबसे पुरानी ज्ञात नाव 10,000 साल से अधिक पुरानी है!', mr: 'सर्वात जुनी ज्ञात नाव १०,००० वर्षांहून अधिक जुनी आहे!' },
    color: '#0ea5e9',
    shape: 'generic',
  },

  'traffic light': {
    className: 'traffic light',
    names: { en: 'Traffic Light', hi: 'ट्रैफिक लाइट', mr: 'ट्रॅफिक लाईट' },
    category: 'street',
    description: {
      en: 'A signal with red, yellow and green lights that controls road traffic.',
      hi: 'सड़क यातायात नियंत्रित करने वाला लाल, पीले और हरे बत्तियों वाला सिग्नल।',
      mr: 'रस्त्यावरील वाहतूक नियंत्रित करणारा लाल, पिवळा आणि हिरवा दिवे असलेला सिग्नल.',
    },
    usage: [
      { en: 'Look at the signal before crossing.', hi: 'पार करने से पहले सिग्नल देखें।', mr: 'पार करण्यापूर्वी सिग्नल पहा.' },
      { en: 'Walk only when the light is green.', hi: 'हरी बत्ती पर ही चलें।', mr: 'हिरवा दिवा असतानाच चाला.' },
      { en: 'Stop when the light is red.', hi: 'लाल बत्ती पर रुकें।', mr: 'लाल दिवा असताना थांबा.' }
    ],
    safety: { en: 'Always wait for the green signal before crossing.', hi: 'पार करने से पहले हमेशा हरे सिग्नल की प्रतीक्षा करें।', mr: 'पार करण्यापूर्वी नेहमी हिरव्या सिग्नलची वाट पहा.' },
    funFact: { en: 'The first traffic light was installed in London in 1868!', hi: 'पहला ट्रैफिक लाइट 1868 में लंदन में लगाया गया था!', mr: 'पहिला ट्रॅफिक लाईट १८६८ मध्ये लंडनमध्ये बसवला गेला!' },
    color: '#ef4444',
    shape: 'generic',
  },

  'fire hydrant': {
    className: 'fire hydrant',
    names: { en: 'Fire Hydrant', hi: 'आग बुझाने का नल', mr: 'अग्निशामक नळ' },
    category: 'street',
    description: {
      en: 'A bright metal pipe connection on streets that provides water for putting out fires.',
      hi: 'आग बुझाने के लिए पानी देने वाला सड़कों पर चमकीला धातु का कनेक्शन।',
      mr: 'आग विझवण्यासाठी पाणी देणारे रस्त्यांवरील चमकदार धातूचे कनेक्शन.',
    },
    usage: [
      { en: 'Report a fire to the fire department first.', hi: 'पहले अग्निशमन विभाग को सूचित करें।', mr: 'आधी अग्निशमन दलाला कळवा.' },
      { en: 'Let firefighters connect their hoses.', hi: 'अग्निशमन कर्मचारियों को नली जोड़ने दें।', mr: 'अग्निशमन कर्मचाऱ्यांना नळी जोडू द्या.' },
      { en: 'Stay away from the area.', hi: 'क्षेत्र से दूर रहें।', mr: 'त्या भागापासून दूर रहा.' },
    ],
    safety: { en: 'Only firefighters should operate hydrants.', hi: 'हाइड्रेंट केवल अग्निशमन कर्मचारी चलाएं।', mr: 'हायड्रंट फक्त अग्निशमन कर्मचारीच चालवतात.' },
    funFact: { en: 'Fire hydrants are often painted bright red so they are easy to spot!', hi: 'आग बुझाने के नल अक्सर चमकीले लाल रंगे होते हैं ताकि वे आसानी से दिखें!', mr: 'अग्निशामक नळ अनेकदा चमकदार लाल रंगवलेले असतात जेणेकरून ते सहज दिसतात!' },
    color: '#dc2626',
    shape: 'generic',
  },

  'stop sign': {
    className: 'stop sign',
    names: { en: 'Stop Sign', hi: 'स्टॉप साइन', mr: 'स्टॉप साइन' },
    category: 'street',
    description: {
      en: 'A red octagonal road sign that tells vehicles to stop completely.',
      hi: 'वाहनों को पूरी तरह रुकने के लिए कहने वाला लाल अष्टकोणीय सड़क चिन्ह।',
      mr: 'वाहनांना पूर्ण थांबण्यास सांगणारे लाल अष्टकोनी रस्ता चिन्ह.',
    },
    usage: [
      { en: 'Slow down when approaching.', hi: 'पास आते समय धीमा करें।', mr: 'जवळ येताना वेग कमी करा.' },
      { en: 'Stop completely at the line.', hi: 'रेखा पर पूरी तरह रुकें।', mr: 'रेषेवर पूर्ण थांबा.' },
      { en: 'Check both sides before moving.', hi: 'आगे बढ़ने से पहले दोनों ओर देखें।', mr: 'पुढे जाण्यापूर्वी दोन्ही बाजू पहा.' }
    ],
    safety: { en: 'Always stop completely at a stop sign.', hi: 'स्टॉप साइन पर हमेशा पूरी तरह रुकें।', mr: 'स्टॉप साइनवर नेहमी पूर्ण थांबा.' },
    funFact: { en: 'The stop sign shape is the only octagon in road signs!', hi: 'रोड साइन में स्टॉप साइन का आकार ही एकमात्र अष्टकोण है!', mr: 'रस्ता चिन्हांमध्ये स्टॉप साइनचा आकारच एकमेव अष्टकोन आहे!' },
    color: '#dc2626',
    shape: 'generic',
  },

  'parking meter': {
    className: 'parking meter',
    names: { en: 'Parking Meter', hi: 'पार्किंग मीटर', mr: 'पार्किंग मीटर' },
    category: 'street',
    description: {
      en: 'A device on the street that charges for parking a vehicle for a set time.',
      hi: 'निश्चित समय के लिए वाहन पार्किंग का शुल्क लेने वाला सड़क उपकरण।',
      mr: 'ठराविक वेळेसाठी वाहन पार्किंगचे शुल्क घेणारे रस्त्यावरील उपकरण.',
    },
    usage: [
      { en: 'Insert coins or pay by card.', hi: 'सिक्के डालें या कार्ड से भुगतान करें।', mr: 'नाणी टाका किंवा कार्डने पैसे द्या.' },
      { en: 'Choose the parking duration.', hi: 'पार्किंग समय चुनें।', mr: 'पार्किंग वेळ निवडा.' },
      { en: 'Display the receipt in the car.', hi: 'रसीद कार में दिखाएं।', mr: 'पावती कारमध्ये दाखवा.' }
    ],
    safety: { en: 'Park only for the time you paid for.', hi: 'केवल उतने ही समय पार्क करें जितने के लिए भुगतान किया है।', mr: 'जितक्या वेळासाठी पैसे दिले तितकाच वेळ पार्क करा.' },
    funFact: { en: 'The first parking meter appeared in 1935 in Oklahoma!', hi: 'पहला पार्किंग मीटर 1935 में ओक्लाहोमा में आया!', mr: 'पहिला पार्किंग मीटर १९३५ मध्ये ओक्लाहोमामध्ये आला!' },
    color: '#84cc16',
    shape: 'generic',
  },

  'bench': {
    className: 'bench',
    names: { en: 'Bench', hi: 'बेंच', mr: 'बेंच' },
    category: 'furniture',
    description: {
      en: 'A long seat for several people, often found in parks and gardens.',
      hi: 'कई लोगों के बैठने की लंबी सीट, अक्सर पार्कों और बगीचों में मिलती है।',
      mr: 'अनेक लोक बसण्याची लांब बाक, अनेकदा उद्यानांमध्ये आढळते.',
    },
    usage: [
      { en: 'Check the bench is clean.', hi: 'बेंच साफ है यह जांचें।', mr: 'बाक स्वच्छ आहे का तपासा.' },
      { en: 'Sit comfortably.', hi: 'आराम से बैठें।', mr: 'आरामात बसा.' },
      { en: 'Leave it clean for others.', hi: 'दूसरों के लिए साफ छोड़ें।', mr: 'इतरांसाठी स्वच्छ ठेवा.' }
    ],
    safety: { en: 'Do not stand or climb on benches.', hi: 'बेंच पर खड़े न हों या न चढ़ें।', mr: 'बाकांवर उभे राहू नका किंवा चढू नका.' },
    funFact: { en: 'Some park benches can last over 50 years!', hi: 'कुछ पार्क बेंच 50 साल से अधिक चलती हैं!', mr: 'काही उद्यान बाक ५० वर्षांहून अधिक टिकतात!' },
    color: '#a16207',
    shape: 'generic',
  },

  'bird': {
    className: 'bird',
    names: { en: 'Bird', hi: 'पक्षी', mr: 'पक्षी' },
    category: 'animal',
    description: {
      en: 'A feathered animal with wings and a beak that can usually fly.',
      hi: 'पंखों और चोंच वाला पक्षी जो आमतौर पर उड़ सकता है।',
      mr: 'पंख आणि चोच असलेला प्राणी जो सहसा उडू शकतो.',
    },
    usage: [
      { en: 'Observe birds from a distance.', hi: 'पक्षियों को दूर से देखें।', mr: 'पक्ष्यांना दुरून पहा.' },
      { en: 'Do not disturb nests.', hi: 'घोंसलों को परेशान न करें।', mr: 'घरट्यांना त्रास देऊ नका.' },
      { en: 'Provide water and seeds in winter.', hi: 'सर्दियों में पानी और बीज दें।', mr: 'हिवाळ्यात पाणी आणि बिया द्या.' }
    ],
    safety: { en: 'Never touch wild birds with bare hands.', hi: 'जंगली पक्षियों को कभी नंगे हाथों न छुएं।', mr: 'जंगली पक्ष्यांना कधीही उघड्या हातांनी स्पर्श करू नका.' },
    funFact: { en: 'Hummingbirds can fly backwards!', hi: 'हमिंगबर्ड पीछे की ओर उड़ सकते हैं!', mr: 'हमिंगबर्ड मागे उडू शकतात!' },
    color: '#f59e0b',
    shape: 'bird',
  },

  'horse': {
    className: 'horse',
    names: { en: 'Horse', hi: 'घोड़ा', mr: 'घोडा' },
    category: 'animal',
    description: {
      en: 'A large four-legged animal that humans have ridden for thousands of years.',
      hi: 'हजारों सालों से मनुष्यों द्वारा सवारी के लिए उपयोग किया जाने वाला बड़ा चार-पैर वाला जानवर।',
      mr: 'हजारो वर्षांपासून मानवांनी स्वारीसाठी वापरलेला मोठा चार-पायांचा प्राणी.',
    },
    usage: [
      { en: 'Approach the horse calmly.', hi: 'घोड़े के पास शांति से जाएं।', mr: 'घोड्याजवळ शांतपणे जा.' },
      { en: 'Speak softly to avoid startling it.', hi: 'धीरे से बोलें ताकि वह डरे नहीं।', mr: 'घाबरू नये म्हणून हळू बोला.' },
      { en: 'Mount only with an experienced person.', hi: 'केवल अनुभवी व्यक्ति के साथ चढ़ें।', mr: 'फक्त अनुभवी व्यक्तीसोबत चढा.' }
    ],
    safety: { en: 'Stand behind a horse only when it is calm.', hi: 'घोड़े के पीछे केवल शांत होने पर खड़े रहें।', mr: 'घोडा शांत असतानाच त्याच्या मागे उभे रहा.' },
    funFact: { en: 'Horses can sleep standing up!', hi: 'घोड़े खड़े होकर सो सकते हैं!', mr: 'घोडे उभे राहून झोपू शकतात!' },
    color: '#92400e',
    shape: 'generic',
  },

  'sheep': {
    className: 'sheep',
    names: { en: 'Sheep', hi: 'भेड़', mr: 'मेंढी' },
    category: 'animal',
    description: {
      en: 'A woolly farm animal that provides milk, meat and wool.',
      hi: 'दूध, मांस और ऊन देने वाला ऊनी खेत जानवर।',
      mr: 'दूध, मांस आणि लोकर देणारा लोकरीचा शेतातील प्राणी.',
    },
    usage: [
      { en: 'Feed sheep grass and hay.', hi: 'भेड़ों को घास और चारा खिलाएं।', mr: 'मेंढ्यांना गवत आणि चारा द्या.' },
      { en: 'Provide clean water daily.', hi: 'रोज साफ पानी दें।', mr: 'रोज स्वच्छ पाणी द्या.' },
      { en: 'Keep them safe from predators.', hi: 'शिकारियों से उन्हें सुरक्षित रखें।', mr: 'भक्षकांपासून त्यांना सुरक्षित ठेवा.' }
    ],
    safety: { en: 'Handle sheep gently and calmly.', hi: 'भेड़ों को धीरे और शांति से संभालें।', mr: 'मेंढ्यांना हळू आणि शांतपणे हाताळा.' },
    funFact: { en: 'Sheep can recognize up to 50 other sheep faces!', hi: 'भेड़ें 50 तक अन्य भेड़ों के चेहरे पहचान सकती हैं!', mr: 'मेंढ्या ५० पर्यंत इतर मेंढ्यांची चेहरे ओळखू शकतात!' },
    color: '#e7e5e4',
    shape: 'generic',
  },

  'cow': {
    className: 'cow',
    names: { en: 'Cow', hi: 'गाय', mr: 'गाय' },
    category: 'animal',
    description: {
      en: 'A large farm animal that gives milk and is sacred in many cultures.',
      hi: 'दूध देने वाला बड़ा खेत जानवर जो कई संस्कृतियों में पवित्र माना जाता है।',
      mr: 'दूध देणारा मोठा शेतातील प्राणी जो अनेक संस्कृतींमध्ये पवित्र मानला जातो.',
    },
    usage: [
      { en: 'Feed the cow grass and fodder.', hi: 'गाय को घास और चारा खिलाएं।', mr: 'गायीला गवत आणि चारा द्या.' },
      { en: 'Provide fresh water.', hi: 'ताजा पानी दें।', mr: 'ताजे पाणी द्या.' },
      { en: 'Milk it gently in the morning.', hi: 'सुबह धीरे से दूध दुहें।', mr: 'सकाळी हळूवारपणे दूध काढा.' }
    ],
    safety: { en: 'Approach cows slowly and speak softly.', hi: 'गायों के पास धीरे जाएं और धीमी आवाज में बोलें।', mr: 'गायींजवळ हळू जा आणि हळू आवाजात बोला.' },
    funFact: { en: 'A cow has four stomachs to digest food!', hi: 'गाय के पेट में भोजन पचाने के चार हिस्से होते हैं!', mr: 'गायीला अन्न पचवण्यासाठी चार जठर असतात!' },
    color: '#fef3c7',
    shape: 'generic',
  },

  'elephant': {
    className: 'elephant',
    names: { en: 'Elephant', hi: 'हाथी', mr: 'हत्ती' },
    category: 'animal',
    description: {
      en: 'The largest land animal, known for its trunk and big ears.',
      hi: 'अपनी सूंड और बड़े कानों के लिए जाना जाने वाला सबसे बड़ा भूमि जानवर।',
      mr: 'आपल्या सोंडे आणि मोठ्या कानांसाठी ओळखला जाणारा सर्वात मोठा जमिनीवरील प्राणी.',
    },
    usage: [
      { en: 'Watch elephants from a safe distance.', hi: 'हाथियों को सुरक्षित दूरी से देखें।', mr: 'हत्तींना सुरक्षित अंतरावरून पहा.' },
      { en: 'Never feed them without a keeper.', hi: 'बिना रखवाले के उन्हें कभी न खिलाएं।', mr: 'रखवालदाराशिवाय त्यांना कधीही खाऊ देऊ नका.' },
      { en: 'Respect their space in the wild.', hi: 'जंगल में उनके स्थान का सम्मान करें।', mr: 'जंगलात त्यांच्या जागेचा आदर करा.' }
    ],
    safety: { en: 'Never approach a wild elephant closely.', hi: 'जंगली हाथी के पास कभी न जाएं।', mr: 'जंगली हत्तीजवळ कधीही जाऊ नका.' },
    funFact: { en: 'An elephant can drink 200 liters of water a day!', hi: 'एक हाथी एक दिन में 200 लीटर पानी पी सकता है!', mr: 'एक हत्ती एका दिवसात २०० लिटर पाणी पिऊ शकतो!' },
    color: '#78716c',
    shape: 'generic',
  },

  'bear': {
    className: 'bear',
    names: { en: 'Bear', hi: 'भालू', mr: 'अस्वल' },
    category: 'animal',
    description: {
      en: 'A large, strong wild animal with thick fur that lives in forests.',
      hi: 'घने बालों वाला बड़ा, मजबूत जंगली जानवर जो जंगलों में रहता है।',
      mr: 'दाट केस असलेला मोठा, बळकट जंगली प्राणी जो जंगलांत राहतो.',
    },
    usage: [
      { en: 'Keep food away while camping.', hi: 'कैंपिंग में खाना दूर रखें।', mr: 'कॅम्पिंगमध्ये अन्न दूर ठेवा.' },
      { en: 'Make noise to avoid surprising them.', hi: 'उन्हें चौंकाने से बचने के लिए आवाज करें।', mr: 'त्यांना चमकवण्यापासून वाचण्यासाठी आवाज करा.' },
      { en: 'Back away slowly if you see one.', hi: 'दिखने पर धीरे-धीरे पीछे हटें।', mr: 'दिसल्यास हळूहळू मागे जा.' }
    ],
    safety: { en: 'Never run from a bear — back away slowly.', hi: 'भालू से कभी न भागें — धीरे-धीरे पीछे हटें।', mr: 'अस्वलापासून कधीही पळू नका — हळूहळू मागे जा.' },
    funFact: { en: 'Bears can run faster than a racehorse!', hi: 'भालू रेसहॉर्स से भी तेज़ दौड़ सकते हैं!', mr: 'अस्वले शर्यतीच्या घोड्यापेक्षाही वेगाने धावू शकतात!' },
    color: '#57534e',
    shape: 'generic',
  },

  'zebra': {
    className: 'zebra',
    names: { en: 'Zebra', hi: 'ज़ेबरा', mr: 'झेब्रा' },
    category: 'animal',
    description: {
      en: 'A wild horse-like animal with black and white stripes.',
      hi: 'काले और सफेद धारियों वाला जंगली घोड़े जैसा जानवर।',
      mr: 'काळ्या-पांढऱ्या पट्ट्या असलेला जंगली घोड्यासारखा प्राणी.',
    },
    usage: [
      { en: 'Observe zebras from afar.', hi: 'ज़ेबरा को दूर से देखें।', mr: 'झेब्राला दुरून पहा.' },
      { en: 'Do not feed them in the wild.', hi: 'जंगल में उन्हें न खिलाएं।', mr: 'जंगलात त्यांना खाऊ देऊ नका.' },
      { en: 'Stay inside vehicles on safari.', hi: 'सफारी में वाहन के अंदर रहें।', mr: 'सफारीत वाहनाच्या आत रहा.' }
    ],
    safety: { en: 'Keep a safe distance from zebras in the wild.', hi: 'जंगल में ज़ेबरा से सुरक्षित दूरी रखें।', mr: 'जंगलात झेब्रापासून सुरक्षित अंतर ठेवा.' },
    funFact: { en: 'Every zebra has a unique stripe pattern!', hi: 'हर ज़ेबरा की धारियों का पैटर्न अनोखा होता है!', mr: 'प्रत्येक झेब्राची पट्ट्यांची रचना अद्वितीय असते!' },
    color: '#1c1917',
    shape: 'generic',
  },

  'giraffe': {
    className: 'giraffe',
    names: { en: 'Giraffe', hi: 'जिराफ़', mr: 'जिराफ' },
    category: 'animal',
    description: {
      en: 'The tallest land animal, with a very long neck to reach leaves.',
      hi: 'बहुत लंबी गर्दन वाला सबसे ऊंचा भूमि जानवर जो पत्तों तक पहुंचता है।',
      mr: 'खूप लांब मान असलेला सर्वात उंच जमिनीवरील प्राणी जो पानांपर्यंत पोहोचतो.',
    },
    usage: [
      { en: 'Watch giraffes from a distance.', hi: 'जिराफ़ को दूर से देखें।', mr: 'जिराफला दुरून पहा.' },
      { en: 'Never feed them by hand.', hi: 'हाथ से उन्हें कभी न खिलाएं।', mr: 'हाताने त्यांना कधीही खाऊ देऊ नका.' },
      { en: 'Enjoy them at the zoo or safari.', hi: 'चिड़ियाघर या सफारी में उनका आनंद लें।', mr: 'प्राणिसंग्रहालय किंवा सफारीत त्यांचा आनंद घ्या.' }
    ],
    safety: { en: 'Do not approach giraffes in the wild.', hi: 'जंगल में जिराफ़ के पास न जाएं।', mr: 'जंगलात जिराफजवळ जाऊ नका.' },
    funFact: { en: 'A giraffe neck can be over 2 meters long!', hi: 'जिराफ़ की गर्दन 2 मीटर से अधिक लंबी हो सकती है!', mr: 'जिराफची मान २ मीटरपेक्षा जास्त लांब असू शकते!' },
    color: '#d97706',
    shape: 'generic',
  },

  'handbag': {
    className: 'handbag',
    names: { en: 'Handbag', hi: 'हैंडबैग', mr: 'हँडबॅग' },
    category: 'personal',
    description: {
      en: 'A small bag carried by hand or on the shoulder to hold personal items.',
      hi: 'निजी सामान रखने के लिए हाथ या कंधे पर ले जाने वाला छोटा बैग।',
      mr: 'खासगी वस्तू ठेवण्यासाठी हातात किंवा खांद्यावर नेणारी लहान पिशवी.',
    },
    usage: [
      { en: 'Keep valuables inside safely.', hi: 'कीमती सामान अंदर सुरक्षित रखें।', mr: 'मौल्यवान वस्तू आत सुरक्षित ठेवा.' },
      { en: 'Close it properly when carrying.', hi: 'ले जाते समय उसे ठीक से बंद करें।', mr: 'नेताना ती व्यवस्थित बंद करा.' },
      { en: 'Hang it away from crowded areas.', hi: 'भीड़ वाले क्षेत्रों से दूर रखें।', mr: 'गर्दीच्या ठिकाणांपासून दूर ठेवा.' }
    ],
    safety: { en: 'Keep your handbag zipped and close to your body.', hi: 'अपना हैंडबैग बंद और शरीर के पास रखें।', mr: 'तुमची हँडबॅग बंद आणि शरीराजवळ ठेवा.' },
    funFact: { en: 'The first handbags appeared over 5,000 years ago!', hi: 'पहले हैंडबैग 5,000 साल पहले आए!', mr: 'पहिल्या हँडबॅग ५,००० वर्षांपूर्वी आल्या!' },
    color: '#be185d',
    shape: 'handbag',
  },

  'tie': {
    className: 'tie',
    names: { en: 'Tie', hi: 'टाई', mr: 'टाय' },
    category: 'personal',
    description: {
      en: 'A strip of cloth worn around the neck under a shirt collar for formal dress.',
      hi: 'औपचारिक पोशाक के लिए शर्ट के कॉलर के नीचे गर्दन पर पहनी जाने वाली कपड़े की पट्टी।',
      mr: 'औपचारिक पोशाखासाठी शर्टच्या कॉलरखाली गळ्यात घातलेली कापडाची पट्टी.',
    },
    usage: [
      { en: 'Place the tie around your collar.', hi: 'टाई को कॉलर के चारों ओर रखें।', mr: 'टाय कॉलरभोवती ठेवा.' },
      { en: 'Tie a neat knot at the front.', hi: 'सामने सुंदर गांठ बांधें।', mr: 'समोर व्यवस्थित गाठ बांधा.' },
      { en: 'Adjust its length to your waist.', hi: 'लंबाई कमर तक समायोजित करें।', mr: 'लांबी कंबरेपर्यंत समायोजित करा.' }
    ],
    safety: { en: 'Do not wear a tie too tight around the neck.', hi: 'टाई को गर्दन पर बहुत कसकर न बांधें।', mr: 'टाय गळ्यावर खूप घट्ट बांधू नका.' },
    funFact: { en: 'The necktie became popular in the 1600s!', hi: 'नेकटाई 1600 के दशक में लोकप्रिय हुई!', mr: 'नेकटाय १६०० च्या दशकात लोकप्रिय झाली!' },
    color: '#1d4ed8',
    shape: 'generic',
  },

  'suitcase': {
    className: 'suitcase',
    names: { en: 'Suitcase', hi: 'सूटकेस', mr: 'सुटकेस' },
    category: 'personal',
    description: {
      en: 'A large rectangular case with a handle and wheels for travel.',
      hi: 'यात्रा के लिए हैंडल और पहियों वाला बड़ा आयताकार बक्सा।',
      mr: 'प्रवासासाठी हँडल आणि चाके असलेला मोठा आयताकृती बॉक्स.',
    },
    usage: [
      { en: 'Pack clothes neatly inside.', hi: 'कपड़े अंदर साफ-सुथरे रखें।', mr: 'कपडे आत व्यवस्थित ठेवा.' },
      { en: 'Zip and lock it securely.', hi: 'उसे सुरक्षित रूप से ज़िप और लॉक करें।', mr: 'ती सुरक्षितपणे जिप आणि लॉक करा.' },
      { en: 'Pull it by the handle.', hi: 'हैंडल से खींचें।', mr: 'हँडलने ओढा.' }
    ],
    safety: { en: 'Never leave your suitcase unattended.', hi: 'अपना सूटकेस कभी अकेला न छोड़ें।', mr: 'तुमची सुटकेस कधीही एकटी सोडू नका.' },
    funFact: { en: 'Wheeled suitcases were invented in 1970!', hi: 'पहियों वाला सूटकेस 1970 में बना!', mr: 'चाकांची सुटकेस १९७० मध्ये बनली!' },
    color: '#334155',
    shape: 'suitcase',
  },

  'skis': {
    className: 'skis',
    names: { en: 'Skis', hi: 'स्की', mr: 'स्की' },
    category: 'sport',
    description: {
      en: 'Long narrow boards attached to boots for gliding over snow.',
      hi: 'बर्फ पर फिसलने के लिए जूतों से जुड़े लंबे पतले बोर्ड।',
      mr: 'बर्फावर घसरण्यासाठी बुटांना जोडलेले लांब पातळ फळ्या.',
    },
    usage: [
      { en: 'Wear proper ski boots and bindings.', hi: 'सही स्की जूते और बाइंडिंग पहनें।', mr: 'योग्य स्की बूट आणि बाइंडिंग घाला.' },
      { en: 'Learn the basic snowplow stop.', hi: 'बुनियादी रोकना सीखें।', mr: 'मूलभूत थांबणे शिका.' },
      { en: 'Ski on marked trails only.', hi: 'केवल चिह्नित पथों पर स्की करें।', mr: 'फक्त चिन्हांकित मार्गांवर स्की करा.' }
    ],
    safety: { en: 'Always wear a helmet when skiing.', hi: 'स्की करते समय हमेशा हेलमेट पहनें।', mr: 'स्की करताना नेहमी हेल्मेट घाला.' },
    funFact: { en: 'The oldest skis found are over 8,000 years old!', hi: 'सबसे पुरानी स्की 8,000 साल से अधिक पुरानी मिली है!', mr: 'सर्वात जुन्या स्की ८,००० वर्षांहून अधिक जुन्या सापडल्या आहेत!' },
    color: '#0891b2',
    shape: 'generic',
  },

  'snowboard': {
    className: 'snowboard',
    names: { en: 'Snowboard', hi: 'स्नोबोर्ड', mr: 'स्नोबोर्ड' },
    category: 'sport',
    description: {
      en: 'A single wide board used to slide down snowy slopes standing sideways.',
      hi: 'बर्फीली ढलानों पर बगल से खड़े होकर फिसलने के लिए एक चौड़ा बोर्ड।',
      mr: 'बर्फाच्या उतारांवर बाजूला उभे राहून घसरण्यासाठी एक रुंद बोर्ड.',
    },
    usage: [
      { en: 'Wear boots and bindings correctly.', hi: 'जूते और बाइंडिंग सही पहनें।', mr: 'बूट आणि बाइंडिंग योग्य घाला.' },
      { en: 'Start on gentle slopes.', hi: 'हल्की ढलानों से शुरू करें।', mr: 'हलक्या उतारांपासून सुरू करा.' },
      { en: 'Keep knees bent while riding.', hi: 'सवारी करते समय घुटने मोड़ें।', mr: 'स्वारी करताना गुडघे वाकवा.' }
    ],
    safety: { en: 'Use wrist guards and a helmet for snowboarding.', hi: 'स्नोबोर्डिंग में कलाई गार्ड और हेलमेट उपयोग करें।', mr: 'स्नोबोर्डिंगमध्ये मनगट गार्ड आणि हेल्मेट वापरा.' },
    funFact: { en: 'Snowboarding became an Olympic sport in 1998!', hi: 'स्नोबोर्डिंग 1998 में ओलंपिक खेल बनी!', mr: 'स्नोबोर्डिंग १९९८ मध्ये ऑलिम्पिक खेळ झाली!' },
    color: '#7c3aed',
    shape: 'generic',
  },

  'skateboard': {
    className: 'skateboard',
    names: { en: 'Skateboard', hi: 'स्केटबोर्ड', mr: 'स्केटबोर्ड' },
    category: 'sport',
    description: {
      en: 'A short board on wheels that you ride while standing.',
      hi: 'खड़े होकर चलाने वाला पहियों वाला छोटा बोर्ड।',
      mr: 'उभे राहून चालवणारा चाकांवरील लहान बोर्ड.',
    },
    usage: [
      { en: 'Wear a helmet and pads.', hi: 'हेलमेट और पैड पहनें।', mr: 'हेल्मेट आणि पॅड घाला.' },
      { en: 'Practice balance on flat ground.', hi: 'समतल जमीन पर संतुलन का अभ्यास करें।', mr: 'सपाट जमिनीवर संतुलनाचा सराव करा.' },
      { en: 'Start with simple moves.', hi: 'सरल चालों से शुरू करें।', mr: 'सोप्या चालींपासून सुरू करा.' }
    ],
    safety: { en: 'Always skate in safe, empty areas.', hi: 'हमेशा सुरक्षित, खाली जगहों पर स्केट करें।', mr: 'नेहमी सुरक्षित, रिकाम्या ठिकाणी स्केट करा.' },
    funFact: { en: 'Skateboarding started in California in the 1950s!', hi: 'स्केटबोर्डिंग 1950 के दशक में कैलिफोर्निया में शुरू हुई!', mr: 'स्केटबोर्डिंग १९५० च्या दशकात कॅलिफोर्नियामध्ये सुरू झाली!' },
    color: '#e11d48',
    shape: 'generic',
  },

  'surfboard': {
    className: 'surfboard',
    names: { en: 'Surfboard', hi: 'सर्फ़बोर्ड', mr: 'सर्फबोर्ड' },
    category: 'sport',
    description: {
      en: 'A long buoyant board used to ride ocean waves.',
      hi: 'समुद्री लहरों पर चलने के लिए लंबा तैरता बोर्ड।',
      mr: 'समुद्राच्या लाटांवर चालण्यासाठी लांब तरंगणारा बोर्ड.',
    },
    usage: [
      { en: 'Wear a surf leash.', hi: 'सर्फ़ लीश पहनें।', mr: 'सर्फ लीश घाला.' },
      { en: 'Start in calm, shallow water.', hi: 'शांत, उथले पानी में शुरू करें।', mr: 'शांत, उथळ पाण्यात सुरू करा.' },
      { en: 'Watch for waves and swimmers.', hi: 'लहरों और तैराकों से सावधान रहें।', mr: 'लाटा आणि पोहणाऱ्यांपासून सावध रहा.' }
    ],
    safety: { en: 'Never surf alone in deep water.', hi: 'गहरे पानी में कभी अकेले सर्फ़ न करें।', mr: 'खोल पाण्यात कधीही एकटे सर्फ करू नका.' },
    funFact: { en: 'Ancient Hawaiians surfed over 800 years ago!', hi: 'प्राचीन हवाईवासी 800 साल पहले सर्फ़ करते थे!', mr: 'प्राचीन हवाईवासी ८०० वर्षांपूर्वी सर्फ करत असत!' },
    color: '#0ea5e9',
    shape: 'generic',
  },

  'tennis racket': {
    className: 'tennis racket',
    names: { en: 'Tennis Racket', hi: 'टेनिस रैकेट', mr: 'टेनिस रॅकेट' },
    category: 'sport',
    description: {
      en: 'A handled frame with strings used to hit a tennis ball.',
      hi: 'टेनिस बॉल मारने के लिए तारों वाला हैंडल वाला फ्रेम।',
      mr: 'टेनिस बॉल मारण्यासाठी तारा असलेला हँडल असलेला फ्रेम.',
    },
    usage: [
      { en: 'Hold the grip comfortably.', hi: 'ग्रिप को आराम से पकड़ें।', mr: 'ग्रिप आरामात धरा.' },
      { en: 'Swing to hit the ball.', hi: 'गेंद मारने के लिए स्विंग करें।', mr: 'चेंडू मारण्यासाठी स्विंग करा.' },
      { en: 'Keep the strings in good condition.', hi: 'तारों को अच्छी स्थिति में रखें।', mr: 'तारा चांगल्या स्थितीत ठेवा.' }
    ],
    safety: { en: 'Warm up before playing tennis.', hi: 'टेनिस खेलने से पहले वार्म-अप करें।', mr: 'टेनिस खेळण्यापूर्वी वॉर्म-अप करा.' },
    funFact: { en: 'Tennis was once played with bare hands!', hi: 'टेनिस कभी नंगे हाथों से खेली जाती थी!', mr: 'टेनिस एकेकाळी उघड्या हातांनी खेळली जात असे!' },
    color: '#65a30d',
    shape: 'generic',
  },

  'baseball bat': {
    className: 'baseball bat',
    names: { en: 'Baseball Bat', hi: 'बेसबॉल बैट', mr: 'बेसबॉल बॅट' },
    category: 'sport',
    description: {
      en: 'A smooth wooden or metal club used to hit a baseball.',
      hi: 'बेसबॉल मारने के लिए चिकनी लकड़ी या धातु की छड़ी।',
      mr: 'बेसबॉल मारण्यासाठी गुळगुळीत लाकडी किंवा धातूची काठी.',
    },
    usage: [
      { en: 'Grip the bat with both hands.', hi: 'बैट को दोनों हाथों से पकड़ें।', mr: 'बॅट दोन्ही हातांनी धरा.' },
      { en: 'Stand sideways to the pitcher.', hi: 'पिचर की ओर बगल से खड़े हों।', mr: 'पिचरकडे बाजूला उभे रहा.' },
      { en: 'Swing at the ball with timing.', hi: 'सही समय पर गेंद को हिट करें।', mr: 'योग्य वेळी चेंडूवर मारा.' }
    ],
    safety: { en: 'Never swing a bat near other people.', hi: 'दूसरों के पास कभी बैट न घुमाएं।', mr: 'इतरांजवळ कधीही बॅट फिरवू नका.' },
    funFact: { en: 'Baseball bats were once made from wagon wheels!', hi: 'बेसबॉल बैट कभी गाड़ियों के पहियों से बनती थी!', mr: 'बेसबॉल बॅट एकेकाळी गाड्यांच्या चाकांपासून बनत होत्या!' },
    color: '#a16207',
    shape: 'generic',
  },

  'baseball glove': {
    className: 'baseball glove',
    names: { en: 'Baseball Glove', hi: 'बेसबॉल दस्ताना', mr: 'बेसबॉल हातमोजा' },
    category: 'sport',
    description: {
      en: 'A padded leather glove used to catch a baseball.',
      hi: 'बेसबॉल पकड़ने के लिए गद्देदार चमड़े का दस्ताना।',
      mr: 'बेसबॉल पकडण्यासाठी गादीदार चामड्याचा हातमोजा.',
    },
    usage: [
      { en: 'Wear the glove on your hand.', hi: 'दस्ताना हाथ में पहनें।', mr: 'हातमोजा हातात घाला.' },
      { en: 'Catch with a soft hand.', hi: 'नरम हाथ से पकड़ें।', mr: 'मऊ हाताने पकडा.' },
      { en: 'Keep the pocket facing the ball.', hi: 'गेंद की ओर पॉकेट रखें।', mr: 'चेंडूकडे पॉकेट ठेवा.' }
    ],
    safety: { en: 'Check the glove is in good condition before playing.', hi: 'खेलने से पहले दस्ताने की स्थिति जांचें।', mr: 'खेळण्यापूर्वी हातमोज्याची स्थिती तपासा.' },
    funFact: { en: 'Baseball gloves are shaped to form a pocket!', hi: 'बेसबॉल दस्ताने पॉकेट बनाने के लिए आकार दिए जाते हैं!', mr: 'बेसबॉल हातमोजे पॉकेट तयार करण्यासाठी आकार दिले जातात!' },
    color: '#92400e',
    shape: 'generic',
  },

  'wine glass': {
    className: 'wine glass',
    names: { en: 'Wine Glass', hi: 'वाइन ग्लास', mr: 'वाईन ग्लास' },
    category: 'kitchen',
    description: {
      en: 'A glass with a stem and bowl, used for serving drinks at a table.',
      hi: 'मेज पर पेय परोसने के लिए तने और कटोरे वाला गिलास।',
      mr: 'टेबलवर पेय सर्व्ह करण्यासाठी देठ आणि वाटी असलेला ग्लास.',
    },
    usage: [
      { en: 'Hold the glass by the stem.', hi: 'गिलास को तने से पकड़ें।', mr: 'ग्लास देठाने धरा.' },
      { en: 'Fill it only partway.', hi: 'उसे केवल आंशिक भरें।', mr: 'ती फक्त अर्धवट भरा.' },
      { en: 'Wash it gently after use.', hi: 'उपयोग के बाद धीरे से धोएं।', mr: 'वापरानंतर हळूवार धुवा.' }
    ],
    safety: { en: 'Handle glassware carefully to avoid breakage.', hi: 'कांच के बर्तन सावधानी से संभालें।', mr: 'काचेची भांडी काळजीपूर्वक हाताळा.' },
    funFact: { en: 'Wine glasses are designed to make the wine taste better!', hi: 'वाइन ग्लास वाइन का स्वाद बेहतर बनाने के लिए बनाए जाते हैं!', mr: 'वाईन ग्लास वाईनची चव चांगली करण्यासाठी बनवले जातात!' },
    color: '#a5d8ff',
    shape: 'generic',
  },

  'fork': {
    className: 'fork',
    names: { en: 'Fork', hi: 'कांटा', mr: 'काटा' },
    category: 'kitchen',
    description: {
      en: 'A utensil with prongs used for picking up food while eating.',
      hi: 'खाते समय भोजन उठाने के लिए नुकीले दांतों वाला बर्तन।',
      mr: 'जेवताना अन्न उचलण्यासाठी टोके असलेले भांडे.',
    },
    usage: [
      { en: 'Hold the fork in one hand.', hi: 'कांटा एक हाथ में पकड़ें।', mr: 'काटा एका हातात धरा.' },
      { en: 'Spear the food with the prongs.', hi: 'दांतों से भोजन उठाएं।', mr: 'टोकांनी अन्न उचला.' },
      { en: 'Lift it to your mouth.', hi: 'मुंह तक ले जाएं।', mr: 'तोंडापर्यंत न्या.' }
    ],
    safety: { en: 'Do not run or play with forks.', hi: 'कांटे से दौड़ें या खेलें नहीं।', mr: 'काट्याने धावू नका किंवा खेळू नका.' },
    funFact: { en: 'Forks were once seen as strange in Europe!', hi: 'कांटे कभी यूरोप में अजीब माने जाते थे!', mr: 'काटे एकेकाळी युरोपमध्ये विचित्र मानले जात!' },
    color: '#cbd5e1',
    shape: 'generic',
  },

  'knife': {
    className: 'knife',
    names: { en: 'Knife', hi: 'चाकू', mr: 'सुरी' },
    category: 'kitchen',
    description: {
      en: 'A sharp-edged tool used for cutting food and other materials.',
      hi: 'भोजन और अन्य सामग्री काटने के लिए धारदार औज़ार।',
      mr: 'अन्न आणि इतर साहित्य कापण्यासाठी धारदार साधन.',
    },
    usage: [
      { en: 'Hold it by the handle.', hi: 'इसे हैंडल से पकड़ें।', mr: 'ते हँडलने धरा.' },
      { en: 'Cut away from your body.', hi: 'शरीर से दूर काटें।', mr: 'शरीरापासून दूर कापा.' },
      { en: 'Store it safely when not in use.', hi: 'उपयोग में न होने पर सुरक्षित रखें।', mr: 'वापरात नसताना सुरक्षित ठेवा.' }
    ],
    safety: { en: 'Never touch the sharp edge of a knife.', hi: 'चाकू की धार को कभी न छुएं।', mr: 'सुरीच्या धारेला कधीही स्पर्श करू नका.' },
    funFact: { en: 'The first knives were made of stone!', hi: 'पहले चाकू पत्थर के बने थे!', mr: 'पहिल्या सुर्या दगडापासून बनल्या होत्या!' },
    color: '#94a3b8',
    shape: 'generic',
  },

  'spoon': {
    className: 'spoon',
    names: { en: 'Spoon', hi: 'चम्मच', mr: 'चमचा' },
    category: 'kitchen',
    description: {
      en: 'A utensil with a small bowl at the end, used for eating and stirring.',
      hi: 'खाने और मिलाने के लिए अंत में छोटे कटोरे वाला बर्तन।',
      mr: 'खाण्यासाठी आणि ढवळण्यासाठी शेवटी लहान वाटी असलेले भांडे.',
    },
    usage: [
      { en: 'Hold the spoon comfortably.', hi: 'चम्मच आराम से पकड़ें।', mr: 'चमचा आरामात धरा.' },
      { en: 'Scoop food into the bowl.', hi: 'कटोरे में भोजन लें।', mr: 'वाटीत अन्न घ्या.' },
      { en: 'Stir liquids gently.', hi: 'तरल पदार्थ धीरे से मिलाएं।', mr: 'द्रव हळूवार ढवळा.' }
    ],
    safety: { en: 'Do not leave spoons in hot liquids unattended.', hi: 'गर्म तरल में चम्मच को अकेला न छोड़ें।', mr: 'गरम द्रवात चमचा एकटा सोडू नका.' },
    funFact: { en: 'Spoons have been used for over 20,000 years!', hi: 'चम्मच 20,000 सालों से उपयोग हो रहे हैं!', mr: 'चमचे २०,००० वर्षांपासून वापरले जात आहेत!' },
    color: '#e2e8f0',
    shape: 'generic',
  },

  'sandwich': {
    className: 'sandwich',
    names: { en: 'Sandwich', hi: 'सैंडविच', mr: 'सँडविच' },
    category: 'food',
    description: {
      en: 'Two slices of bread with a filling like vegetables, cheese or meat.',
      hi: 'सब्ज़ियों, पनीर या मांस जैसी भराई वाली दो ब्रेड स्लाइस।',
      mr: 'भाज्या, चीज किंवा मांस सारखे भरण असलेले दोन ब्रेडचे तुकडे.',
    },
    usage: [
      { en: 'Wash your hands first.', hi: 'पहले हाथ धोएं।', mr: 'आधी हात धुवा.' },
      { en: 'Add your favorite filling.', hi: 'अपनी पसंदीदा भराई डालें।', mr: 'तुमचे आवडते भरण घाला.' },
      { en: 'Cut it and enjoy.', hi: 'इसे काटें और खाएं।', mr: 'ते कापा आणि खा.' }
    ],
    safety: { en: 'Keep sandwiches refrigerated if not eaten soon.', hi: 'जल्द न खाएं तो सैंडविच को फ्रिज में रखें।', mr: 'लवकर न खाल्ल्यास सँडविच रेफ्रिजरेटरमध्ये ठेवा.' },
    funFact: { en: 'The sandwich is named after the Earl of Sandwich!', hi: 'सैंडविच का नाम अर्ल ऑफ सैंडविच के नाम पर रखा गया!', mr: 'सँडविचला अर्ल ऑफ सँडविचच्या नावावरून नाव दिले गेले!' },
    color: '#fcd34d',
    shape: 'generic',
  },

  'broccoli': {
    className: 'broccoli',
    names: { en: 'Broccoli', hi: 'ब्रोकली', mr: 'ब्रोकोली' },
    category: 'food',
    description: {
      en: 'A green vegetable with a thick stalk and a tree-like head.',
      hi: 'मोटे तने और पेड़ जैसे सिर वाली हरी सब्ज़ी।',
      mr: 'जाड देठ आणि झाडासारखे डोके असलेली हिरवी भाजी.',
    },
    usage: [
      { en: 'Wash it under running water.', hi: 'बहते पानी से धोएं।', mr: 'वाहत्या पाण्याने धुवा.' },
      { en: 'Cut it into small florets.', hi: 'छोटे टुकड़ों में काटें।', mr: 'लहान तुकड्यांमध्ये कापा.' },
      { en: 'Steam or boil it until tender.', hi: 'नरम होने तक पकाएं।', mr: 'मऊ होईपर्यंत शिजवा.' }
    ],
    safety: { en: 'Do not eat raw broccoli without washing it.', hi: 'बिना धोए कच्ची ब्रोकली न खाएं।', mr: 'न धुतलेली कच्ची ब्रोकोली खाऊ नका.' },
    funFact: { en: 'Broccoli is full of vitamin C and fiber!', hi: 'ब्रोकली विटामिन C और फाइबर से भरपूर है!', mr: 'ब्रोकोली व्हिटॅमिन C आणि फायबरने भरपूर आहे!' },
    color: '#16a34a',
    shape: 'generic',
  },

  'carrot': {
    className: 'carrot',
    names: { en: 'Carrot', hi: 'गाजर', mr: 'गाजर' },
    category: 'food',
    description: {
      en: 'A crunchy orange root vegetable that grows underground.',
      hi: 'जमीन के नीचे उगने वाली कुरकुरीत नारंगी जड़ वाली सब्ज़ी।',
      mr: 'जमिनीखाली उगणारी कुरकुरीत नारंगी मुळांची भाजी.',
    },
    usage: [
      { en: 'Wash and peel the carrot.', hi: 'गाजर धोकर छीलें।', mr: 'गाजर धुवून सोलून घ्या.' },
      { en: 'Cut it into sticks or slices.', hi: 'टुकड़ों या स्लाइस में काटें।', mr: 'काड्या किंवा तुकड्यांमध्ये कापा.' },
      { en: 'Eat fresh or cook it.', hi: 'ताजा खाएं या पकाएं।', mr: 'ताजी खा किंवा शिजवा.' }
    ],
    safety: { en: 'Always wash vegetables before eating.', hi: 'खाने से पहले सब्ज़ियां हमेशा धोएं।', mr: 'खाण्यापूर्वी भाज्या नेहमी धुवा.' },
    funFact: { en: 'Carrots were once purple, not orange!', hi: 'गाजर कभी नारंगी नहीं, बैंगनी होती थीं!', mr: 'गाजर एकेकाळी नारंगी नाही तर जांभळी असत!' },
    color: '#f97316',
    shape: 'generic',
  },

  'hot dog': {
    className: 'hot dog',
    names: { en: 'Hot Dog', hi: 'हॉट डॉग', mr: 'हॉट डॉग' },
    category: 'food',
    description: {
      en: 'A cooked sausage served in a sliced bun, often with sauces.',
      hi: 'सॉस के साथ कटे हुए बन में परोसा जाने वाला पका हुआ सॉसेज।',
      mr: 'सॉससह कापलेल्या बनमध्ये सर्व्ह केलेले शिजवलेले सॉसेज.',
    },
    usage: [
      { en: 'Heat the sausage and bun.', hi: 'सॉसेज और बन गरम करें।', mr: 'सॉसेज आणि बन गरम करा.' },
      { en: 'Place the sausage in the bun.', hi: 'बन में सॉसेज रखें।', mr: 'बनमध्ये सॉसेज ठेवा.' },
      { en: 'Add sauces as you like.', hi: 'स्वाद के अनुसार सॉस डालें।', mr: 'आवडीनुसार सॉस घाला.' }
    ],
    safety: { en: 'Eat hot dogs while they are warm.', hi: 'हॉट डॉग गरम रहते हुए खाएं।', mr: 'हॉट डॉग गरम असतानाच खा.' },
    funFact: { en: 'The hot dog bun was invented in 1904!', hi: 'हॉट डॉग बन 1904 में बना!', mr: 'हॉट डॉग बन १९०४ मध्ये बनला!' },
    color: '#ea580c',
    shape: 'generic',
  },

  'pizza': {
    className: 'pizza',
    names: { en: 'Pizza', hi: 'पिज़्ज़ा', mr: 'पिझ्झा' },
    category: 'food',
    description: {
      en: 'A flat baked bread topped with sauce, cheese and toppings.',
      hi: 'सॉस, पनीर और टॉपिंग वाली गोल बेक की हुई रोटी।',
      mr: 'सॉस, चीज आणि टॉपिंग असलेली सपाट भाजलेली रोटी.',
    },
    usage: [
      { en: 'Slice the pizza with a cutter.', hi: 'कटर से पिज़्ज़ा काटें।', mr: 'कटरने पिझ्झा कापा.' },
      { en: 'Serve it hot.', hi: 'गरम परोसें।', mr: 'गरम सर्व्ह करा.' },
      { en: 'Enjoy with friends!', hi: 'दोस्तों के साथ आनंद लें!', mr: 'मित्रांसोबत आनंद घ्या!' }
    ],
    safety: { en: 'Let pizza cool slightly before eating.', hi: 'खाने से पहले पिज़्ज़ा थोड़ा ठंडा करें।', mr: 'खाण्यापूर्वी पिझ्झा थोडा थंड करा.' },
    funFact: { en: 'Pizza originated in Naples, Italy!', hi: 'पिज़्ज़ा इटली के नेपल्स से आया!', mr: 'पिझ्झा इटलीच्या नेपल्समधून आला!' },
    color: '#ef4444',
    shape: 'generic',
  },

  'donut': {
    className: 'donut',
    names: { en: 'Donut', hi: 'डोनट', mr: 'डोनट' },
    category: 'food',
    description: {
      en: 'A sweet fried ring-shaped bread, often covered in glaze.',
      hi: 'अक्सर ग्लेज़ से ढका मीठा तला हुआ गोल आकार का ब्रेड।',
      mr: 'अनेकदा ग्लेझने झाकलेला गोड तळलेला गोल आकाराचा ब्रेड.',
    },
    usage: [
      { en: 'Pick a fresh donut.', hi: 'ताजा डोनट चुनें।', mr: 'ताजा डोनट निवडा.' },
      { en: 'Add glaze or sprinkles.', hi: 'ग्लेज़ या स्प्रिंकल्स डालें।', mr: 'ग्लेझ किंवा स्प्रिंकल्स घाला.' },
      { en: 'Enjoy with milk or tea.', hi: 'दूध या चाय के साथ आनंद लें।', mr: 'दूध किंवा चहासोबत आनंद घ्या.' }
    ],
    safety: { en: 'Eat donuts in moderation — they are sweet!', hi: 'डोनट सीमित मात्रा में खाएं — वे मीठे हैं!', mr: 'डोनट मर्यादित प्रमाणात खा — ते गोड आहेत!' },
    funFact: { en: 'The hole in a donut helps it cook evenly!', hi: 'डोनट का छेद उसे समान रूप से पकाने में मदद करता है!', mr: 'डोनटचे भोक ते समान रीतीने शिजण्यास मदत करते!' },
    color: '#f472b6',
    shape: 'generic',
  },

  'cake': {
    className: 'cake',
    names: { en: 'Cake', hi: 'केक', mr: 'केक' },
    category: 'food',
    description: {
      en: 'A sweet baked dessert, often layered with cream or icing.',
      hi: 'अक्सर क्रीम या आइसिंग से सजा मीठा बेक किया हुआ मिष्ठान्न।',
      mr: 'अनेकदा क्रीम किंवा आयसिंगने सजवलेले गोड बेक केलेले पदार्थ.',
    },
    usage: [
      { en: 'Slice the cake evenly.', hi: 'केक समान टुकड़ों में काटें।', mr: 'केक समान तुकड्यांमध्ये कापा.' },
      { en: 'Serve on a plate.', hi: 'प्लेट में परोसें।', mr: 'प्लेटमध्ये सर्व्ह करा.' },
      { en: 'Enjoy on special occasions!', hi: 'खास अवसरों पर आनंद लें!', mr: 'खास प्रसंगी आनंद घ्या!' }
    ],
    safety: { en: 'Cakes are treats — enjoy them in moderation.', hi: 'केक मिठाई है — सीमित मात्रा में खाएं।', mr: 'केक गोड आहे — मर्यादित प्रमाणात खा.' },
    funFact: { en: 'The first cakes were more like bread!', hi: 'पहले केक रोटी जैसे होते थे!', mr: 'पहिले केक भाकरीसारखे असत!' },
    color: '#f9a8d4',
    shape: 'generic',
  },

  'couch': {
    className: 'couch',
    names: { en: 'Couch', hi: 'सोफ़ा', mr: 'सोफा' },
    category: 'furniture',
    description: {
      en: 'A comfortable seat for multiple people, with a back and armrests.',
      hi: 'पीठ और आर्मरेस्ट वाली कई लोगों के बैठने की आरामदायक सीट।',
      mr: 'पाठ आणि आर्मरेस्ट असलेली अनेक लोक बसण्याची आरामदायी जागा.',
    },
    usage: [
      { en: 'Sit down gently.', hi: 'धीरे से बैठें।', mr: 'हळूवार बसा.' },
      { en: 'Use cushions for comfort.', hi: 'आराम के लिए तकिए उपयोग करें।', mr: 'आरामासाठी उशा वापरा.' },
      { en: 'Keep it clean and dry.', hi: 'इसे साफ और सूखा रखें।', mr: 'ते स्वच्छ आणि कोरडे ठेवा.' }
    ],
    safety: { en: 'Do not jump on couches.', hi: 'सोफ़े पर न कूदें।', mr: 'सोफ्यावर उडी मारू नका.' },
    funFact: { en: 'The word couch comes from French!', hi: 'काउच शब्द फ्रेंच से आया है!', mr: 'काउच हा शब्द फ्रेंचमधून आला आहे!' },
    color: '#7c3aed',
    shape: 'couch',
  },

  'potted plant': {
    className: 'potted plant',
    names: { en: 'Potted Plant', hi: 'गमले का पौधा', mr: 'कुंडीतील रोप' },
    category: 'home',
    description: {
      en: 'A plant grown in a container with soil, kept indoors or outdoors.',
      hi: 'मिट्टी के साथ एक कंटेनर में उगाया गया पौधा, घर के अंदर या बाहर रखा जाता है।',
      mr: 'मातीसह कंटेनरमध्ये उगवलेले रोप, घरात किंवा बाहेर ठेवले जाते.',
    },
    usage: [
      { en: 'Water it regularly.', hi: 'इसे नियमित रूप से पानी दें।', mr: 'त्याला नियमित पाणी द्या.' },
      { en: 'Place it in sunlight.', hi: 'इसे धूप में रखें।', mr: 'ते सूर्यप्रकाशात ठेवा.' },
      { en: 'Trim dry leaves.', hi: 'सूखी पत्तियां काटें।', mr: 'सुकलेली पाने कापा.' }
    ],
    safety: { en: 'Keep plants away from small children and pets.', hi: 'पौधों को छोटे बच्चों और पालतू जानवरों से दूर रखें।', mr: 'रोपे लहान मुलांपासून आणि पाळीव प्राण्यांपासून दूर ठेवा.' },
    funFact: { en: 'Some indoor plants clean the air!', hi: 'कुछ इनडोर पौधे हवा साफ करते हैं!', mr: 'काही इनडोर रोपे हवा स्वच्छ करतात!' },
    color: '#22c55e',
    shape: 'potted-plant',
  },

  'bed': {
    className: 'bed',
    names: { en: 'Bed', hi: 'बिस्तर', mr: 'पलंग' },
    category: 'furniture',
    description: {
      en: 'A piece of furniture used for sleeping and resting.',
      hi: 'सोने और आराम करने के लिए उपयोग होने वाला फर्नीचर।',
      mr: 'झोपण्यासाठी आणि विश्रांतीसाठी वापरले जाणारे फर्निचर.',
    },
    usage: [
      { en: 'Make the bed in the morning.', hi: 'सुबह बिस्तर ठीक करें।', mr: 'सकाळी पलंग व्यवस्थित करा.' },
      { en: 'Use pillows for comfort.', hi: 'आराम के लिए तकिए उपयोग करें।', mr: 'आरामासाठी उशा वापरा.' },
      { en: 'Change sheets regularly.', hi: 'चादरें नियमित बदलें।', mr: 'चादरा नियमित बदला.' }
    ],
    safety: { en: 'Keep beds away from electrical sockets.', hi: 'बिस्तर को बिजली के सॉकेट से दूर रखें।', mr: 'पलंग विद्युत सॉकेटपासून दूर ठेवा.' },
    funFact: { en: 'Humans spend about one-third of life sleeping!', hi: 'मनुष्य जीवन का लगभग एक-तिहाई सोने में बिताते हैं!', mr: 'मानव आयुष्याचा सुमारे एक-तृतीयांश झोपेत घालवतो!' },
    color: '#38bdf8',
    shape: 'bed',
  },

  'dining table': {
    className: 'dining table',
    names: { en: 'Dining Table', hi: 'डाइनिंग टेबल', mr: 'डायनिंग टेबल' },
    category: 'furniture',
    description: {
      en: 'A table where people sit together to eat meals.',
      hi: 'लोग एक साथ बैठकर भोजन करने वाली मेज।',
      mr: 'लोक एकत्र बसून जेवण करणारी टेबल.',
    },
    usage: [
      { en: 'Set the table with plates.', hi: 'प्लेटों से मेज सजाएं।', mr: 'प्लेटांनी टेबल सजवा.' },
      { en: 'Sit together and eat.', hi: 'साथ में बैठकर खाएं।', mr: 'एकत्र बसून खा.' },
      { en: 'Clean the table after meals.', hi: 'भोजन के बाद मेज साफ करें।', mr: 'जेवणानंतर टेबल स्वच्छ करा.' }
    ],
    safety: { en: 'Keep hot dishes on mats on the dining table.', hi: 'गर्म बर्तन मेज पर चटाई पर रखें।', mr: 'गरम पदार्थ टेबलवर चटईवर ठेवा.' },
    funFact: { en: 'The dining table is where families share stories!', hi: 'डाइनिंग टेबल परिवार की कहानियों का स्थान है!', mr: 'डायनिंग टेबल ही कुटुंबाच्या गोष्टींचे ठिकाण आहे!' },
    color: '#92400e',
    shape: 'table',
  },

  'toilet': {
    className: 'toilet',
    names: { en: 'Toilet', hi: 'शौचालय', mr: 'शौचालय' },
    category: 'home',
    description: {
      en: 'A plumbing fixture used for sanitation and personal hygiene.',
      hi: 'स्वच्छता और व्यक्तिगत स्वच्छता के लिए उपयोग होने वाला प्लंबिंग फिक्स्चर।',
      mr: 'स्वच्छता आणि वैयक्तिक स्वच्छतेसाठी वापरले जाणारे प्लंबिंग फिक्स्चर.',
    },
    usage: [
      { en: 'Use it hygienically.', hi: 'स्वच्छता से उपयोग करें।', mr: 'स्वच्छतेने वापरा.' },
      { en: 'Flush after use.', hi: 'उपयोग के बाद फ्लश करें।', mr: 'वापरानंतर फ्लश करा.' },
      { en: 'Wash your hands after.', hi: 'बाद में हाथ धोएं।', mr: 'नंतर हात धुवा.' }
    ],
    safety: { en: 'Always wash hands after using the toilet.', hi: 'शौचालय उपयोग के बाद हमेशा हाथ धोएं।', mr: 'शौचालय वापरल्यानंतर नेहमी हात धुवा.' },
    funFact: { en: 'Flushing toilets were invented in the 1500s!', hi: 'फ्लश शौचालय 1500 के दशक में बने!', mr: 'फ्लश शौचालय १५०० च्या दशकात बनले!' },
    color: '#cbd5e1',
    shape: 'generic',
  },

  'sink': {
    className: 'sink',
    names: { en: 'Sink', hi: 'सिंक', mr: 'सिंक' },
    category: 'kitchen',
    description: {
      en: 'A basin with a tap and drain, used for washing hands and dishes.',
      hi: 'हाथ और बर्तन धोने के लिए नल और निकासी वाला बेसिन।',
      mr: 'हात आणि भांडी धुण्यासाठी नळ आणि निचरा असलेला बेसिन.',
    },
    usage: [
      { en: 'Turn on the tap.', hi: 'नल चालू करें।', mr: 'नळ चालू करा.' },
      { en: 'Wash hands or dishes.', hi: 'हाथ या बर्तन धोएं।', mr: 'हात किंवा भांडी धुवा.' },
      { en: 'Turn off the tap after.', hi: 'बाद में नल बंद करें।', mr: 'नंतर नळ बंद करा.' }
    ],
    safety: { en: 'Never leave the tap running.', hi: 'नल को बहता हुआ कभी न छोड़ें।', mr: 'नळ वाहता सोडू नका.' },
    funFact: { en: 'Saving water in the sink saves the planet!', hi: 'सिंक में पानी बचाने से ग्रह बचता है!', mr: 'सिंकमध्ये पाणी वाचवल्याने पृथ्वी वाचते!' },
    color: '#94a3b8',
    shape: 'generic',
  },

  'microwave': {
    className: 'microwave',
    names: { en: 'Microwave', hi: 'माइक्रोवेव', mr: 'मायक्रोवेव' },
    category: 'electronics',
    description: {
      en: 'An electric oven that heats food quickly using microwave radiation.',
      hi: 'माइक्रोवेव विकिरण से भोजन को जल्दी गर्म करने वाला विद्युत ओवन।',
      mr: 'मायक्रोवेव किरणांनी अन्न लवकर गरम करणारे विद्युत ओव्हन.',
    },
    usage: [
      { en: 'Place food in a safe container.', hi: 'सुरक्षित बर्तन में भोजन रखें।', mr: 'सुरक्षित भांड्यात अन्न ठेवा.' },
      { en: 'Set the time and start.', hi: 'समय सेट करें और शुरू करें।', mr: 'वेळ सेट करा आणि सुरू करा.' },
      { en: 'Carefully remove hot food.', hi: 'गर्म भोजन सावधानी से निकालें।', mr: 'गरम अन्न काळजीपूर्वक काढा.' }
    ],
    safety: { en: 'Never put metal in a microwave.', hi: 'माइक्रोवेव में कभी धातु न रखें।', mr: 'मायक्रोवेवमध्ये कधीही धातू ठेवू नका.' },
    funFact: { en: 'The microwave was invented by accident in 1945!', hi: 'माइक्रोवेव 1945 में दुर्घटना से बना!', mr: 'मायक्रोवेव १९४५ मध्ये अपघाताने बनला!' },
    color: '#475569',
    shape: 'generic',
  },

  'oven': {
    className: 'oven',
    names: { en: 'Oven', hi: 'ओवन', mr: 'ओव्हन' },
    category: 'kitchen',
    description: {
      en: 'A heated enclosed space used for baking and roasting food.',
      hi: 'भोजन पकाने और भूनने के लिए गर्म बंद स्थान।',
      mr: 'अन्न बेक करण्यासाठी आणि भाजण्यासाठी गरम बंद जागा.',
    },
    usage: [
      { en: 'Preheat the oven.', hi: 'ओवन पहले से गरम करें।', mr: 'ओव्हन आधी गरम करा.' },
      { en: 'Place the dish inside.', hi: 'बर्तन अंदर रखें।', mr: 'भांडे आत ठेवा.' },
      { en: 'Set the timer and temperature.', hi: 'समय और तापमान सेट करें।', mr: 'वेळ आणि तापमान सेट करा.' }
    ],
    safety: { en: 'Use oven mitts to handle hot trays.', hi: 'गर्म ट्रे उठाने के लिए ओवन मिट्स उपयोग करें।', mr: 'गरम ट्रे उचलण्यासाठी ओव्हन मिट्स वापरा.' },
    funFact: { en: 'Ovens can reach over 250 degrees Celsius!', hi: 'ओवन 250 डिग्री सेल्सियस से अधिक तक पहुंच सकते हैं!', mr: 'ओव्हन २५० अंश सेल्सियसपेक्षा जास्त पोहोचू शकतात!' },
    color: '#6b7280',
    shape: 'generic',
  },

  'toaster': {
    className: 'toaster',
    names: { en: 'Toaster', hi: 'टोस्टर', mr: 'टोस्टर' },
    category: 'kitchen',
    description: {
      en: 'A small appliance that toasts bread slices using electric heat.',
      hi: 'विद्युत गर्मी से ब्रेड स्लाइस टोस्ट करने वाला छोटा उपकरण।',
      mr: 'विद्युत उष्णतेने ब्रेडचे तुकडे टोस्ट करणारे लहान उपकरण.',
    },
    usage: [
      { en: 'Place bread in the slots.', hi: 'स्लॉट्स में ब्रेड रखें।', mr: 'स्लॉटमध्ये ब्रेड ठेवा.' },
      { en: 'Set the browning level.', hi: 'भूरा होने का स्तर सेट करें।', mr: 'भुरकट होण्याची पातळी सेट करा.' },
      { en: 'Press the lever down.', hi: 'लीवर नीचे दबाएं।', mr: 'लिव्हर खाली दाबा.' }
    ],
    safety: { en: 'Never insert metal objects into a toaster.', hi: 'टोस्टर में कभी धातु की चीजें न डालें।', mr: 'टोस्टरमध्ये कधीही धातूच्या वस्तू घालू नका.' },
    funFact: { en: 'Toasters can cook bread in under a minute!', hi: 'टोस्टर एक मिनट से भी कम में ब्रेड पका सकते हैं!', mr: 'टोस्टर एका मिनिटांतही ब्रेड शिजवू शकतात!' },
    color: '#9ca3af',
    shape: 'generic',
  },

  'refrigerator': {
    className: 'refrigerator',
    names: { en: 'Refrigerator', hi: 'फ्रिज', mr: 'रेफ्रिजरेटर' },
    category: 'kitchen',
    description: {
      en: 'A cooling appliance that keeps food and drinks fresh.',
      hi: 'भोजन और पेय ताज़ा रखने वाला ठंडा करने वाला उपकरण।',
      mr: 'अन्न आणि पेय ताजे ठेवणारे थंड करणारे उपकरण.',
    },
    usage: [
      { en: 'Keep it closed when not in use.', hi: 'उपयोग में न होने पर बंद रखें।', mr: 'वापरात नसताना बंद ठेवा.' },
      { en: 'Store food in sealed containers.', hi: 'भोजन बंद बर्तनों में रखें।', mr: 'अन्न बंद भांड्यांमध्ये ठेवा.' },
      { en: 'Clean it regularly.', hi: 'इसे नियमित साफ करें।', mr: 'ते नियमित स्वच्छ करा.' }
    ],
    safety: { en: 'Do not store hot food in the refrigerator.', hi: 'गर्म भोजन फ्रिज में न रखें।', mr: 'गरम अन्न रेफ्रिजरेटरमध्ये ठेवू नका.' },
    funFact: { en: 'Refrigerators keep food safe for days!', hi: 'फ्रिज भोजन को दिनों तक सुरक्षित रखते हैं!', mr: 'रेफ्रिजरेटर अन्न दिवसानुकूल सुरक्षित ठेवतात!' },
    color: '#7dd3fc',
    shape: 'generic',
  },

  'hair drier': {
    className: 'hair drier',
    names: { en: 'Hair Dryer', hi: 'हेयर ड्रायर', mr: 'हेअर ड्रायर' },
    category: 'personal',
    description: {
      en: 'A handheld electric device that blows hot air to dry hair.',
      hi: 'बाल सुखाने के लिए गर्म हवा बहाने वाला हाथ में पकड़ने वाला विद्युत उपकरण।',
      mr: 'केस सुकवण्यासाठी गरम हवा फेंकणारे हातातील विद्युत उपकरण.',
    },
    usage: [
      { en: 'Plug it in safely.', hi: 'इसे सुरक्षित रूप से जोड़ें।', mr: 'ते सुरक्षितपणे जोडा.' },
      { en: 'Dry hair on a low setting.', hi: 'कमी तापमान पर बाल सुखाएं।', mr: 'कमी तापमानात केस सुकवा.' },
      { en: 'Switch off after use.', hi: 'उपयोग के बाद बंद करें।', mr: 'वापरानंतर बंद करा.' }
    ],
    safety: { en: 'Keep hair dryers away from water.', hi: 'हेयर ड्रायर को पानी से दूर रखें।', mr: 'हेअर ड्रायर पाण्यापासून दूर ठेवा.' },
    funFact: { en: 'Hair dryers were invented in the 1890s!', hi: 'हेयर ड्रायर 1890 के दशक में बने!', mr: 'हेअर ड्रायर १८९० च्या दशकात बनले!' },
    color: '#a78bfa',
    shape: 'generic',
  },

  'sports ball': {
    className: 'sports ball',
    names: { en: 'Sports Ball', hi: 'खेल की गेंद', mr: 'खेळाचा चेंडू' },
    category: 'sport',
    description: {
      en: 'A round ball used to play sports like football, basketball or tennis.',
      hi: 'फुटबॉल, बास्केटबॉल या टेनिस जैसे खेलों में उपयोग होने वाली गोल गेंद।',
      mr: 'फुटबॉल, बास्केटबॉल किंवा टेनिस सारख्या खेळांमध्ये वापरला जाणारा गोल चेंडू.',
    },
    usage: [
      { en: 'Choose the right ball for the sport.', hi: 'खेल के लिए सही गेंद चुनें।', mr: 'खेळासाठी योग्य चेंडू निवडा.' },
      { en: 'Practice passing and catching.', hi: 'पास और पकड़ने का अभ्यास करें।', mr: 'पास आणि पकडण्याचा सराव करा.' },
      { en: 'Play in an open, safe area.', hi: 'खुले, सुरक्षित स्थान पर खेलें।', mr: 'मोकळ्या, सुरक्षित जागेत खेळा.' }
    ],
    safety: { en: 'Play with balls in safe, open spaces.', hi: 'गेंदों से सुरक्षित, खुली जगहों में खेलें।', mr: 'चेंडूंनी सुरक्षित, मोकळ्या जागेत खेळा.' },
    funFact: { en: 'The oldest ball games are over 3,000 years old!', hi: 'सबसे पुराने गेंद के खेल 3,000 साल से अधिक पुराने हैं!', mr: 'सर्वात जुने चेंडूचे खेळ ३,००० वर्षांहून अधिक जुने आहेत!' },
    color: '#f59e0b',
    shape: 'ball',
  },

  'frisbee': {
    className: 'frisbee',
    names: { en: 'Frisbee', hi: 'फ्रिसबी', mr: 'फ्रिसबी' },
    category: 'sport',
    description: {
      en: 'A plastic disc thrown between players in a park or beach.',
      hi: 'पार्क या समुद्र तट पर खिलाड़ियों के बीच फेंका जाने वाला प्लास्टिक डिस्क।',
      mr: 'उद्यानात किंवा समुद्रकिनारी खेळाडूंमध्ये फेकली जाणारी प्लास्टिक डिस्क.',
    },
    usage: [
      { en: 'Hold it flat in your hand.', hi: 'इसे हाथ में सपाट पकड़ें।', mr: 'ती हातात सपाट धरा.' },
      { en: 'Flick your wrist to throw.', hi: 'फेंकने के लिए कलाई घुमाएं।', mr: 'फेकण्यासाठी मनगट फिरवा.' },
      { en: 'Catch it with two hands.', hi: 'दोनों हाथों से पकड़ें।', mr: 'दोन्ही हातांनी पकडा.' }
    ],
    safety: { en: 'Play frisbee away from roads and traffic.', hi: 'फ्रिसबी सड़कों और यातायात से दूर खेलें।', mr: 'फ्रिसबी रस्त्यांपासून आणि वाहतुकीपासून दूर खेळा.' },
    funFact: { en: 'The frisbee was inspired by a pie company!', hi: 'फ्रिसबी एक पाई कंपनी से प्रेरित थी!', mr: 'फ्रिसबी एक पाय कंपनीने प्रेरित होती!' },
    color: '#38bdf8',
    shape: 'frisbee',
  },

  'kite': {
    className: 'kite',
    names: { en: 'Kite', hi: 'पतंग', mr: 'पतंग' },
    category: 'sport',
    description: {
      en: 'A light frame with paper or cloth that flies on a string in the wind.',
      hi: 'हवा में डोरी पर उड़ने वाला कागज़ या कपड़े वाला हल्का फ्रेम।',
      mr: 'वाऱ्यावर दोरीवर उडणारी कागद किंवा कापडाची हलकी चौकट.',
    },
    usage: [
      { en: 'Find an open field.', hi: 'खुला मैदान चुनें।', mr: 'मोकळे मैदान निवडा.' },
      { en: 'Run with the wind to launch.', hi: 'हवा के साथ दौड़कर उड़ाएं।', mr: 'वाऱ्यासोबत धावून उडवा.' },
      { en: 'Pull the string to keep it up.', hi: 'ऊपर रखने के लिए डोरी खींचें।', mr: 'वर ठेवण्यासाठी दोरी ओढा.' }
    ],
    safety: { en: 'Never fly kites near power lines.', hi: 'बिजली की लाइनों के पास कभी पतंग न उड़ाएं।', mr: 'वीजेच्या तारांजवळ कधीही पतंग उडवू नका.' },
    funFact: { en: 'Kites were invented in China over 2,000 years ago!', hi: 'पतंग चीन में 2,000 साल पहले बनाए गए!', mr: 'पतंग चीनमध्ये २,००० वर्षांपूर्वी बनवल्या गेल्या!' },
    color: '#e11d48',
    shape: 'kite',
  },

  'vase': {
    className: 'vase',
    names: { en: 'Vase', hi: 'फूलदान', mr: 'फुलदाणी' },
    category: 'home',
    description: {
      en: 'A decorative container used to hold flowers.',
      hi: 'फूल रखने के लिए उपयोग होने वाला सजावटी कंटेनर।',
      mr: 'फुले ठेवण्यासाठी वापरले जाणारे सजावटीचे कंटेनर.',
    },
    usage: [
      { en: 'Fill it with water.', hi: 'इसमें पानी भरें।', mr: 'त्यात पाणी भरा.' },
      { en: 'Arrange fresh flowers.', hi: 'ताजे फूल सजाएं।', mr: 'ताजी फुले सजवा.' },
      { en: 'Change the water daily.', hi: 'रोज पानी बदलें।', mr: 'रोज पाणी बदला.' }
    ],
    safety: { en: 'Place vases where they cannot be knocked over.', hi: 'फूलदान ऐसी जगह रखें जहां वे गिर न सकें।', mr: 'फुलदाणी अशा ठिकाणी ठेवा जिथे ती पडू नये.' },
    funFact: { en: 'The oldest vases are over 10,000 years old!', hi: 'सबसे पुराने फूलदान 10,000 साल से अधिक पुराने हैं!', mr: 'सर्वात जुनी फुलदाणी १०,००० वर्षांहून अधिक जुनी आहे!' },
    color: '#38bdf8',
    shape: 'vase',
  },

  'toothbrush': {
    className: 'toothbrush',
    names: { en: 'Toothbrush', hi: 'टूथब्रश', mr: 'दात घासण्याचा ब्रश' },
    category: 'personal',
    description: {
      en: 'A small brush used to clean teeth with toothpaste.',
      hi: 'टूथपेस्ट से दांत साफ करने के लिए उपयोग होने वाला छोटा ब्रश।',
      mr: 'टूथपेस्टने दात स्वच्छ करण्यासाठी वापरला जाणारा लहान ब्रश.',
    },
    usage: [
      { en: 'Apply a pea of toothpaste.', hi: 'मटर के दाने जितना पेस्ट लगाएं।', mr: 'मटारएवढी पेस्ट लावा.' },
      { en: 'Brush in small circles.', hi: 'छोटे गोलाकार घुमाकर ब्रश करें।', mr: 'लहान वर्तुळांनी ब्रश करा.' },
      { en: 'Rinse and store it upright.', hi: 'कुल्ला करें और सीधा रखें।', mr: 'कुळकुळा करा आणि सरळ ठेवा.' }
    ],
    safety: { en: 'Do not share your toothbrush.', hi: 'अपना टूथब्रश दूसरों से साझा न करें।', mr: 'तुमचा टूथब्रश इतरांसोबत शेअर करू नका.' },
    funFact: { en: 'The first toothbrush was invented in China in 1498!', hi: 'पहला टूथब्रश 1498 में चीन में बना!', mr: 'पहिला टूथब्रश १४९८ मध्ये चीनमध्ये बनला!' },
    color: '#22d3ee',
    shape: 'toothbrush',
  },

  'teddy bear': {
    className: 'teddy bear',
    names: { en: 'Teddy Bear', hi: 'टेडी बियर', mr: 'टेडी बेअर' },
    category: 'personal',
    description: {
      en: 'A soft stuffed toy bear loved by children all over the world.',
      hi: 'दुनिया भर के बच्चों द्वारा पसंद किया जाने वाला मुलायम भरवां खिलौना।',
      mr: 'जगभरातील मुलांना आवडणारा मऊ भरलेला खेळण्यांचा अस्वल.',
    },
    usage: [
      { en: 'Cuddle it gently.', hi: 'इसे धीरे से गले लगाएं।', mr: 'त्याला हळूवार मिठी मारा.' },
      { en: 'Keep it clean.', hi: 'इसे साफ रखें।', mr: 'ते स्वच्छ ठेवा.' },
      { en: 'Store it in a safe place.', hi: 'इसे सुरक्षित स्थान पर रखें।', mr: 'ते सुरक्षित ठिकाणी ठेवा.' }
    ],
    safety: { en: 'Keep small stuffed toys away from babies.', hi: 'छोटे भरवां खिलौने शिशुओं से दूर रखें।', mr: 'लहान भरलेली खेळणी लहान मुलांपासून दूर ठेवा.' },
    funFact: { en: 'The teddy bear is named after President Theodore Roosevelt!', hi: 'टेडी बियर का नाम राष्ट्रपति थियोडोर रूज़वेल्ट के नाम पर रखा गया!', mr: 'टेडी बेअरला अध्यक्ष थिओडोर रूझवेल्टच्या नावावरून नाव दिले गेले!' },
    color: '#a16207',
    shape: 'teddy',
  },

}

/** The safe fallback — used when an object is not in the rich list. */
const genericEntry: ObjectKnowledge = {
  className: 'generic',
  names: { en: 'Object', hi: 'वस्तु', mr: 'वस्तू' },
  category: 'misc',
  description: {
    en: 'This object is not in my detailed guide yet — but real AI still recognized it in your photo!',
    hi: 'यह वस्तु अभी मेरे विस्तृत गाइड में नहीं है — लेकिन असली AI ने इसे आपके फोटो में पहचान लिया है!',
    mr: 'ही वस्तू अजून माझ्या तपशीलवार मार्गदर्शनात नाही — पण खऱ्या AI ने ती तुमच्या फोटोमध्ये ओळखली आहे!',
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
