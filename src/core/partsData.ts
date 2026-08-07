/**
 * TriNetra — Parts Data
 * ----------------------
 * Interactive parts diagrams used by the Parts Explorer.
 * Each entry maps a class name to labelled, clickable parts.
 * Auto-generated (scripts): do not hand-edit structure — extend families instead.
 */
export interface PartDef {
  id: string
  name: { en: string; hi: string; mr: string }
  x: number
  y: number
  desc: { en: string; hi: string; mr: string }
}

export const partsData: Record<string, PartDef[]> = {
  "person": [
    {
      id: "head",
      name: { en: "Head", hi: "सिर", mr: "डोके" },
      x: 50,
      y: 12,
      desc: { en: "The top part of the body that holds the brain, eyes, ears, nose and mouth.", hi: "शरीर का ऊपरी हिस्सा जिसमें मस्तिष्क, आंखें, कान, नाक और मुंह होते हैं।", mr: "शरीराचा वरचा भाग ज्यात मेंदू, डोळे, कान, नाक आणि तोंड असते." },
    },    {
      id: "eyes",
      name: { en: "Eyes", hi: "आंखें", mr: "डोळे" },
      x: 50,
      y: 9,
      desc: { en: "The organs of sight that help us see colours, shapes and light.", hi: "दृष्टि के अंग जो हमें रंग, आकार और प्रकाश देखने में मदद करते हैं।", mr: "दृष्टीचे अवयव जे आपल्याला रंग, आकार आणि प्रकाश पाहण्यास मदत करतात." },
    },    {
      id: "ears",
      name: { en: "Ears", hi: "कान", mr: "कान" },
      x: 44,
      y: 15,
      desc: { en: "The organs of hearing that pick up sounds from all directions.", hi: "श्रवण के अंग जो सभी दिशाओं से आवाज़ पकड़ते हैं।", mr: "ऐकण्याचे अवयव जे सर्व दिशांमधून आवाज टिपतात." },
    },    {
      id: "nose",
      name: { en: "Nose", hi: "नाक", mr: "नाक" },
      x: 50,
      y: 14,
      desc: { en: "The organ of smell, used for breathing and detecting odours.", hi: "गंध का अंग, सांस लेने और गंध पहचानने के लिए।", mr: "वास घेण्याचा अवयव, श्वास घेण्यासाठी आणि वास ओळखण्यासाठी." },
    },    {
      id: "mouth",
      name: { en: "Mouth", hi: "मुंह", mr: "तोंड" },
      x: 50,
      y: 19,
      desc: { en: "Used for eating, speaking and smiling.", hi: "खाने, बोलने और मुस्कुराने के लिए।", mr: "खाण्यासाठी, बोलण्यासाठी आणि हसण्यासाठी." },
    },    {
      id: "torso",
      name: { en: "Torso", hi: "धड़", mr: "धड" },
      x: 50,
      y: 40,
      desc: { en: "The central body that protects the heart, lungs and stomach.", hi: "केंद्रीय शरीर जो हृदय, फेफड़े और पेट की रक्षा करता है।", mr: "मध्यवर्ती शरीर जे हृदय, फुफ्फुसे आणि पोटाचे रक्षण करते." },
    },    {
      id: "arms",
      name: { en: "Arms", hi: "भुजाएं", mr: "हात" },
      x: 30,
      y: 35,
      desc: { en: "Limbs from the shoulder to the hand, used for holding and reaching.", hi: "कंधे से हाथ तक के अंग, पकड़ने और पहुंचने के लिए।", mr: "खांद्यापासून हातापर्यंतचे अवयव, धरण्यासाठी आणि पोहोचण्यासाठी." },
    },    {
      id: "hands",
      name: { en: "Hands", hi: "हाथ", mr: "हात" },
      x: 30,
      y: 55,
      desc: { en: "Five-fingered tools at the end of each arm used to grasp objects.", hi: "प्रत्येक भुजा के अंत में पांच अंगुलियों वाले उपकरण जो वस्तुएं पकड़ते हैं।", mr: "प्रत्येक हाताच्या शेवटी पाच बोटांची साधने जी वस्तू पकडतात." },
    },    {
      id: "legs",
      name: { en: "Legs", hi: "पैर", mr: "पाय" },
      x: 60,
      y: 70,
      desc: { en: "Limbs used for standing and walking.", hi: "खड़े होने और चलने के लिए अंग।", mr: "उभे राहण्यासाठी आणि चालण्यासाठी अवयव." },
    },    {
      id: "feet",
      name: { en: "Feet", hi: "पैर", mr: "पाय" },
      x: 55,
      y: 88,
      desc: { en: "The base that supports the whole body when standing.", hi: "खड़े होने पर पूरे शरीर को सहारा देने वाला आधार।", mr: "उभे असताना संपूर्ण शरीराला आधार देणारा पाया." },
    },  ],

  "dog": [
    {
      id: "head",
      name: { en: "Head", hi: "सिर", mr: "डोके" },
      x: 62,
      y: 18,
      desc: { en: "The front part of the body with the eyes, nose and mouth.", hi: "शरीर का अगला हिस्सा जिसमें आंखें, नाक और मुंह होते हैं।", mr: "शरीराचा पुढचा भाग ज्यात डोळे, नाक आणि तोंड असते." },
    },    {
      id: "ears",
      name: { en: "Ears", hi: "कान", mr: "कान" },
      x: 58,
      y: 12,
      desc: { en: "Floppy or pointed ears that give dogs a great sense of hearing.", hi: "लटकते या नुकीले कान जो कुत्तों को बेहतरीन सुनने की क्षमता देते हैं।", mr: "लोंबणारे किंवा टोकदार कान जे कुत्र्यांना उत्तम ऐकण्याची क्षमता देतात." },
    },    {
      id: "eyes",
      name: { en: "Eyes", hi: "आंखें", mr: "डोळे" },
      x: 64,
      y: 18,
      desc: { en: "Loyal eyes that help dogs see movement and follow commands.", hi: "वफादार आंखें जो कुत्तों को हरकत देखने और आदेश मानने में मदद करती हैं।", mr: "वफादार डोळे जे कुत्र्यांना हालचाल पाहण्यास आणि आज्ञा पाळण्यास मदत करतात." },
    },    {
      id: "nose",
      name: { en: "Nose", hi: "नाक", mr: "नाक" },
      x: 70,
      y: 22,
      desc: { en: "A super-sensitive nose — dogs smell up to 100,000 times better than humans!", hi: "अत्यंत संवेदनशील नाक — कुत्ते इंसानों से 100,000 गुना बेहतर सूंघते हैं!", mr: "अत्यंत संवेदनशील नाक — कुत्रे माणसांपेक्षा १,००,००० पट चांगले वास घेतात!" },
    },    {
      id: "body",
      name: { en: "Body", hi: "शरीर", mr: "शरीर" },
      x: 40,
      y: 45,
      desc: { en: "The main torso covered in fur that keeps the dog warm.", hi: "फर से ढका मुख्य धड़ जो कुत्ते को गर्म रखता है।", mr: "केसांनी झाकलेला मुख्य धड जो कुत्र्याला उबदार ठेवतो." },
    },    {
      id: "tail",
      name: { en: "Tail", hi: "पूंछ", mr: "शेपूट" },
      x: 12,
      y: 40,
      desc: { en: "A wagging tail that shows a dog's mood and happiness.", hi: "हिलती हुई पूंछ जो कुत्ते की मनोदशा और खुशी दिखाती है।", mr: "हलणारा शेपूट जो कुत्र्याची मनःस्थिती आणि आनंद दाखवतो." },
    },    {
      id: "legs",
      name: { en: "Legs", hi: "पैर", mr: "पाय" },
      x: 40,
      y: 75,
      desc: { en: "Strong legs built for running, jumping and playing.", hi: "दौड़ने, कूदने और खेलने के लिए मजबूत पैर।", mr: "धावण्यासाठी, उडी मारण्यासाठी आणि खेळण्यासाठी मजबूत पाय." },
    },    {
      id: "paws",
      name: { en: "Paws", hi: "पंजे", mr: "पंजे" },
      x: 38,
      y: 90,
      desc: { en: "Soft padded feet with claws that grip the ground.", hi: "नरम गद्देदार पैर जिनमें ज़मीन पकड़ने के लिए पंजे होते हैं।", mr: "जमीन पकडण्यासाठी नखे असलेले मऊ पाय." },
    },  ],

  "cat": [
    {
      id: "head",
      name: { en: "Head", hi: "सिर", mr: "डोके" },
      x: 38,
      y: 20,
      desc: { en: "A round head with whiskers, eyes and small ears.", hi: "मूंछों, आंखों और छोटे कानों वाला गोल सिर।", mr: "मिशा, डोळे आणि लहान कान असलेले गोल डोके." },
    },    {
      id: "ears",
      name: { en: "Ears", hi: "कान", mr: "कान" },
      x: 34,
      y: 12,
      desc: { en: "Pointed ears that can rotate to catch every sound.", hi: "नुकीले कान जो हर आवाज़ पकड़ने के लिए घूम सकते हैं।", mr: "प्रत्येक आवाज पकडण्यासाठी फिरू शकणारे टोकदार कान." },
    },    {
      id: "eyes",
      name: { en: "Eyes", hi: "आंखें", mr: "डोळे" },
      x: 40,
      y: 20,
      desc: { en: "Vertical-slit eyes that see brilliantly in the dark.", hi: "खड़ी तिरछी आंखें जो अंधेरे में बेहतरीन देखती हैं।", mr: "अंधारात उत्तम पाहणारे उभे काडीचे डोळे." },
    },    {
      id: "whiskers",
      name: { en: "Whiskers", hi: "मूंछें", mr: "मिशा" },
      x: 46,
      y: 24,
      desc: { en: "Sensitive hairs that help cats measure narrow spaces.", hi: "संवेदनशील बाल जो बिल्लियों को संकरी जगह मापने में मदद करते हैं।", mr: "अरुंद जागा मोजण्यास मदत करणारे संवेदनशील केस." },
    },    {
      id: "body",
      name: { en: "Body", hi: "शरीर", mr: "शरीर" },
      x: 62,
      y: 50,
      desc: { en: "A flexible, graceful body that lets cats land on their feet.", hi: "लचीला, सुंदर शरीर जो बिल्लियों को पैरों पर गिरने देता है।", mr: "लवचिक, देखणे शरीर जे मांजरींना पायावर उतरण्यास देते." },
    },    {
      id: "tail",
      name: { en: "Tail", hi: "पूंछ", mr: "शेपूट" },
      x: 90,
      y: 45,
      desc: { en: "A long tail used for balance while walking on edges.", hi: "किनारों पर चलते समय संतुलन के लिए लंबी पूंछ।", mr: "कडेवरून चालताना संतुलनासाठी लांब शेपूट." },
    },    {
      id: "legs",
      name: { en: "Legs", hi: "पैर", mr: "पाय" },
      x: 60,
      y: 80,
      desc: { en: "Strong hind legs that let cats leap many times their height.", hi: "मजबूत पिछले पैर जो बिल्लियों को उनकी ऊंचाई से कई गुना ऊपर कूदने देते हैं।", mr: "उंचीपेक्षा अनेक पट उडी मारण्यास देणारे मजबूत मागचे पाय." },
    },    {
      id: "paws",
      name: { en: "Paws", hi: "पंजे", mr: "पंजे" },
      x: 58,
      y: 92,
      desc: { en: "Soft, silent paws with retractable claws for hunting.", hi: "शिकार के लिए वापस खिंचने वाले पंजों वाले मुलायम, शांत पंजे।", mr: "शिकारासाठी मागे घेता येणाऱ्या नखांसह मऊ, शांत पंजे." },
    },  ],

  "bird": [
    {
      id: "beak",
      name: { en: "Beak", hi: "चोंच", mr: "चोच" },
      x: 75,
      y: 18,
      desc: { en: "A hard beak used for eating seeds, fruit and insects.", hi: "बीज, फल और कीड़े खाने के लिए कठोर चोंच।", mr: "बिया, फळे आणि किडे खाण्यासाठी कठीण चोच." },
    },    {
      id: "head",
      name: { en: "Head", hi: "सिर", mr: "डोके" },
      x: 65,
      y: 14,
      desc: { en: "A small head with keen eyes and a sharp beak.", hi: "तेज आंखों और नुकीली चोंच वाला छोटा सिर।", mr: "टवटवीत डोळे आणि टोकदार चोच असलेले लहान डोके." },
    },    {
      id: "wings",
      name: { en: "Wings", hi: "पंख", mr: "पंख" },
      x: 40,
      y: 35,
      desc: { en: "Feathered wings that lift the bird into the sky.", hi: "पंखों वाले पंख जो पक्षी को आकाश में उठाते हैं।", mr: "पक्ष्याला आकाशात उचलणारे पिसांनी बनलेले पंख." },
    },    {
      id: "body",
      name: { en: "Body", hi: "शरीर", mr: "शरीर" },
      x: 45,
      y: 50,
      desc: { en: "A streamlined body covered with light, warm feathers.", hi: "हल्के, गर्म पंखों से ढका सुव्यवस्थित शरीर।", mr: "हलक्या, उबदार पिसांनी झाकलेले सुव्यवस्थित शरीर." },
    },    {
      id: "tail",
      name: { en: "Tail", hi: "पूंछ", mr: "शेपूट" },
      x: 22,
      y: 45,
      desc: { en: "Tail feathers used for steering and balance in flight.", hi: "उड़ान में दिशा और संतुलन के लिए पूंछ के पंख।", mr: "उड्डाणात दिशा आणि संतुलनासाठी शेपटीची पिसे." },
    },    {
      id: "legs",
      name: { en: "Legs", hi: "पैर", mr: "पाय" },
      x: 50,
      y: 78,
      desc: { en: "Thin legs with claws that grip branches firmly.", hi: "शाखाओं को मजबूती से पकड़ने वाले पंजों वाले पतले पैर।", mr: "फांद्या घट्ट पकडणारे नखे असलेले पातळ पाय." },
    },  ],

  "car": [
    {
      id: "roof",
      name: { en: "Roof", hi: "छत", mr: "छत" },
      x: 45,
      y: 25,
      desc: { en: "The top cover that protects passengers from sun and rain.", hi: "यात्रियों को धूप और बारिश से बचाने वाला ऊपरी आवरण।", mr: "प्रवाशांना ऊन आणि पाऊस यांपासून वाचवणारे वरचे आवरण." },
    },    {
      id: "windshield",
      name: { en: "Windshield", hi: "विंडशील्ड", mr: "विंडशील्ड" },
      x: 62,
      y: 28,
      desc: { en: "The front glass that lets the driver see the road clearly.", hi: "आगे का कांच जो चालक को सड़क साफ देखने देता है।", mr: "समोरचा काच जो चालकाला रस्ता स्वच्छ पाहू देतो." },
    },    {
      id: "headlight",
      name: { en: "Headlight", hi: "हेडलाइट", mr: "हेडलाईट" },
      x: 82,
      y: 40,
      desc: { en: "Bright front lights that illuminate the road at night.", hi: "रात में सड़क रोशन करने वाली चमकदार आगे की लाइटें।", mr: "रात्री रस्ता उजळणारे चमकदार समोरचे दिवे." },
    },    {
      id: "door",
      name: { en: "Door", hi: "दरवाजा", mr: "दरवाजा" },
      x: 55,
      y: 55,
      desc: { en: "Side doors that let passengers enter and exit safely.", hi: "यात्रियों को सुरक्षित अंदर-बाहर आने देने वाले बगल के दरवाजे।", mr: "प्रवाशांना सुरक्षित आत-बाहेर येण्यास देणारे बाजूचे दरवाजे." },
    },    {
      id: "wheel",
      name: { en: "Wheel", hi: "पहिया", mr: "चाक" },
      x: 40,
      y: 80,
      desc: { en: "Rubber tyres on rims that grip the road and roll the car.", hi: "सड़क पकड़कर कार को चलाने वाले रिम पर लगे रबर टायर।", mr: "रस्ता पकडून गाडी पुढे नेणारे रिमवरील रबर टायर." },
    },    {
      id: "body",
      name: { en: "Body", hi: "बॉडी", mr: "बॉडी" },
      x: 48,
      y: 50,
      desc: { en: "The metal shell that shapes the car and keeps it safe.", hi: "कार को आकार देने वाला और सुरक्षित रखने वाला धातु का खोल।", mr: "गाडीला आकार देणारे आणि सुरक्षित ठेवणारे धातूचे कवच." },
    },    {
      id: "taillight",
      name: { en: "Taillight", hi: "टेललाइट", mr: "टेललाईट" },
      x: 18,
      y: 42,
      desc: { en: "Red rear lights that warn drivers behind when braking.", hi: "ब्रेक लगाने पर पीछे वालों को सचेत करने वाली लाल पिछली लाइटें।", mr: "ब्रेक लागल्यावर मागील वाहनांना सूचित करणारे लाल मागचे दिवे." },
    },  ],

  "bicycle": [
    {
      id: "handlebar",
      name: { en: "Handlebar", hi: "हैंडलबार", mr: "हँडलबार" },
      x: 85,
      y: 18,
      desc: { en: "The steering bar that controls the front wheel.", hi: "आगे का पहिया नियंत्रित करने वाली स्टीयरिंग बार।", mr: "समोरचे चाक नियंत्रित करणारा स्टीयरिंग बार." },
    },    {
      id: "frame",
      name: { en: "Frame", hi: "फ्रेम", mr: "फ्रेम" },
      x: 55,
      y: 42,
      desc: { en: "The metal skeleton that connects all parts of the cycle.", hi: "साइकिल के सभी हिस्सों को जोड़ने वाला धातु का ढांचा।", mr: "सायकलचे सर्व भाग जोडणारा धातूचा सांगाडा." },
    },    {
      id: "seat",
      name: { en: "Seat", hi: "सीट", mr: "सीट" },
      x: 42,
      y: 28,
      desc: { en: "The padded saddle where the rider sits.", hi: "जहां सवार बैठता है वह गद्देदार सीट।", mr: "जिथे स्वार बसतो ती गादीदार सीट." },
    },    {
      id: "pedal",
      name: { en: "Pedal", hi: "पैडल", mr: "पॅडल" },
      x: 55,
      y: 68,
      desc: { en: "Foot levers that push the chain and make the wheels turn.", hi: "चेन चलाकर पहियों को घुमाने वाले पैर के लीवर।", mr: "चेन चालवून चाके फिरवणारे पायाचे लीव्हर." },
    },    {
      id: "front wheel",
      name: { en: "Front Wheel", hi: "अगला पहिया", mr: "पुढचे चाक" },
      x: 82,
      y: 62,
      desc: { en: "The wheel that steers the bicycle in any direction.", hi: "साइकिल को किसी भी दिशा में मोड़ने वाला पहिया।", mr: "सायकल कोणत्याही दिशेत वळवणारे चाक." },
    },    {
      id: "rear wheel",
      name: { en: "Rear Wheel", hi: "पिछला पहिया", mr: "मागचे चाक" },
      x: 25,
      y: 62,
      desc: { en: "The wheel that receives power from the chain and drives the cycle.", hi: "चेन से शक्ति पाकर साइकिल चलाने वाला पहिया।", mr: "चेनकडून शक्ती घेऊन सायकल चालवणारे चाक." },
    },    {
      id: "chain",
      name: { en: "Chain", hi: "चेन", mr: "साखळी" },
      x: 50,
      y: 58,
      desc: { en: "The loop that transfers pedal power to the rear wheel.", hi: "पैडल की शक्ति पिछले पहिये तक पहुंचाने वाली श्रृंखला।", mr: "पॅडलची शक्ती मागच्या चाकापर्यंत पोहोचवणारी साखळी." },
    },  ],

  "bottle": [
    {
      id: "cap",
      name: { en: "Cap", hi: "ढक्कन", mr: "टोपण" },
      x: 50,
      y: 8,
      desc: { en: "The screw-on lid that seals the bottle and stops leaks.", hi: "बोतल को सील करने वाला और रिसाव रोकने वाला ढक्कन।", mr: "बाटली सील करणारे आणि गळती थांबवणारे टोपण." },
    },    {
      id: "neck",
      name: { en: "Neck", hi: "गर्दन", mr: "मान" },
      x: 50,
      y: 22,
      desc: { en: "The narrow opening below the cap where liquid pours out.", hi: "ढक्कन के नीचे संकरा खुला भाग जहां से तरल बाहर आता है।", mr: "टोपणाच्या खाली अरुंद उघडा भाग जिथून द्रव बाहेर येतो." },
    },    {
      id: "label",
      name: { en: "Label", hi: "लेबल", mr: "लेबल" },
      x: 50,
      y: 48,
      desc: { en: "The paper or plastic sticker showing the brand and contents.", hi: "ब्रांड और सामग्री दिखाने वाला कागज या प्लास्टिक स्टिकर।", mr: "ब्रँड आणि सामग्री दाखवणारा कागदी किंवा प्लास्टिक स्टिकर." },
    },    {
      id: "body",
      name: { en: "Body", hi: "शरीर", mr: "शरीर" },
      x: 50,
      y: 55,
      desc: { en: "The main container that holds the liquid inside.", hi: "अंदर तरल रखने वाला मुख्य कंटेनर।", mr: "आत द्रव ठेवणारा मुख्य डबा." },
    },    {
      id: "base",
      name: { en: "Base", hi: "आधार", mr: "पाया" },
      x: 50,
      y: 90,
      desc: { en: "The flat bottom that keeps the bottle standing upright.", hi: "बोतल को सीधी खड़ी रखने वाला सपाट तल।", mr: "बाटली सरळ उभी ठेवणारा सपाट तळ." },
    },  ],

  "cup": [
    {
      id: "rim",
      name: { en: "Rim", hi: "किनारा", mr: "कड" },
      x: 50,
      y: 10,
      desc: { en: "The top edge where you sip the drink.", hi: "जहां से पेय पिया जाता है वह ऊपरी किनारा।", mr: "जिथून पेय प्यायले जाते ती वरची कड." },
    },    {
      id: "handle",
      name: { en: "Handle", hi: "हैंडल", mr: "हँडल" },
      x: 78,
      y: 40,
      desc: { en: "The loop you hold so hot drinks don't burn your hand.", hi: "गर्म पेय से हाथ न जलने देने वाला पकड़ने का फंदा।", mr: "गरम पेयामुळे हात न जळण्यासाठी धरण्याचा कडा." },
    },    {
      id: "body",
      name: { en: "Body", hi: "शरीर", mr: "शरीर" },
      x: 50,
      y: 45,
      desc: { en: "The curved wall that holds the drink.", hi: "पेय धारण करने वाली घुमावदार दीवार।", mr: "पेय धारण करणारी वक्र भिंत." },
    },    {
      id: "base",
      name: { en: "Base", hi: "आधार", mr: "पाया" },
      x: 50,
      y: 88,
      desc: { en: "The flat bottom that rests on the table.", hi: "मेज पर टिकने वाला सपाट तल।", mr: "टेबलावर टिकणारा सपाट तळ." },
    },  ],

  "laptop": [
    {
      id: "screen",
      name: { en: "Screen", hi: "स्क्रीन", mr: "स्क्रीन" },
      x: 50,
      y: 25,
      desc: { en: "The display that shows pictures, videos and text.", hi: "चित्र, वीडियो और पाठ दिखाने वाली डिस्प्ले।", mr: "चित्रे, व्हिडिओ आणि मजकूर दाखवणारी डिस्प्ले." },
    },    {
      id: "camera",
      name: { en: "Camera", hi: "कैमरा", mr: "कॅमेरा" },
      x: 50,
      y: 6,
      desc: { en: "A small lens above the screen for video calls.", hi: "वीडियो कॉल के लिए स्क्रीन के ऊपर छोटा लेंस।", mr: "व्हिडिओ कॉलसाठी स्क्रीनवरचे लहान लेन्स." },
    },    {
      id: "keyboard",
      name: { en: "Keyboard", hi: "कीबोर्ड", mr: "कीबोर्ड" },
      x: 50,
      y: 68,
      desc: { en: "Keys used for typing letters, numbers and commands.", hi: "अक्षर, संख्या और कमांड टाइप करने की कुंजियां।", mr: "अक्षरे, संख्या आणि आज्ञा टाइप करण्याच्या कळा." },
    },    {
      id: "trackpad",
      name: { en: "Trackpad", hi: "ट्रैकपैड", mr: "ट्रॅकपॅड" },
      x: 50,
      y: 85,
      desc: { en: "The touch surface that moves the cursor.", hi: "कर्सर घुमाने वाली स्पर्श सतह।", mr: "कर्सर हलवणारी स्पर्श पृष्ठभाग." },
    },    {
      id: "hinge",
      name: { en: "Hinge", hi: "कब्जा", mr: "बिजागर" },
      x: 50,
      y: 45,
      desc: { en: "The joint that opens and closes the lid.", hi: "ढक्कन खोलने और बंद करने वाला जोड़।", mr: "झाकण उघडणारा आणि बंद करणारा सांधा." },
    },  ],

  "cell phone": [
    {
      id: "screen",
      name: { en: "Screen", hi: "स्क्रीन", mr: "स्क्रीन" },
      x: 50,
      y: 40,
      desc: { en: "The touchscreen used to tap, swipe and type.", hi: "टैप, स्वाइप और टाइप करने के लिए टचस्क्रीन।", mr: "टॅप, स्वाइप आणि टाइप करण्यासाठी टचस्क्रीन." },
    },    {
      id: "camera",
      name: { en: "Camera", hi: "कैमरा", mr: "कॅमेरा" },
      x: 50,
      y: 8,
      desc: { en: "A lens for taking photos and video calls.", hi: "फोटो और वीडियो कॉल के लिए लेंस।", mr: "फोटो आणि व्हिडिओ कॉलसाठी लेन्स." },
    },    {
      id: "speaker",
      name: { en: "Speaker", hi: "स्पीकर", mr: "स्पीकर" },
      x: 50,
      y: 16,
      desc: { en: "The tiny speaker that plays call and media sound.", hi: "कॉल और मीडिया की आवाज़ बजाने वाला छोटा स्पीकर।", mr: "कॉल आणि मीडियाचा आवाज वाजवणारा लहान स्पीकर." },
    },    {
      id: "home button",
      name: { en: "Home Button", hi: "होम बटन", mr: "होम बटन" },
      x: 50,
      y: 92,
      desc: { en: "The button or gesture that returns to the home screen.", hi: "होम स्क्रीन पर लौटने का बटन या इशारा।", mr: "होम स्क्रीनवर परतण्याचे बटण किंवा हावभाव." },
    },    {
      id: "charging port",
      name: { en: "Charging Port", hi: "चार्जिंग पोर्ट", mr: "चार्जिंग पोर्ट" },
      x: 50,
      y: 97,
      desc: { en: "The socket where the charger plugs in.", hi: "जहां चार्जर जोड़ा जाता है वह सॉकेट।", mr: "जिथे चार्जर जोडला जातो तो सॉकेट." },
    },  ],

  "tv": [
    {
      id: "screen",
      name: { en: "Screen", hi: "स्क्रीन", mr: "स्क्रीन" },
      x: 50,
      y: 42,
      desc: { en: "The large display showing channels, shows and movies.", hi: "चैनल, शो और फिल्में दिखाने वाली बड़ी डिस्प्ले।", mr: "चॅनेल, शो आणि चित्रपट दाखवणारी मोठी डिस्प्ले." },
    },    {
      id: "frame",
      name: { en: "Frame", hi: "फ्रेम", mr: "फ्रेम" },
      x: 50,
      y: 8,
      desc: { en: "The border that surrounds the screen.", hi: "स्क्रीन के चारों ओर की सीमा।", mr: "स्क्रीनभोवतीची चौकट." },
    },    {
      id: "stand",
      name: { en: "Stand", hi: "स्टैंड", mr: "स्टँड" },
      x: 50,
      y: 88,
      desc: { en: "The legs or base that hold the TV upright.", hi: "टीवी को सीधा रखने वाले पैर या आधार।", mr: "टीव्ही सरळ ठेवणारे पाय किंवा आधार." },
    },    {
      id: "indicator",
      name: { en: "Power Light", hi: "पावर लाइट", mr: "पॉवर लाईट" },
      x: 50,
      y: 18,
      desc: { en: "A small light showing whether the TV is on.", hi: "टीवी चालू है या नहीं दिखाने वाली छोटी रोशनी।", mr: "टीव्ही चालू आहे का दाखवणारा लहान दिवा." },
    },  ],

  "chair": [
    {
      id: "backrest",
      name: { en: "Backrest", hi: "पीठ", mr: "पाठीचा आधार" },
      x: 50,
      y: 20,
      desc: { en: "The vertical part that supports your back.", hi: "आपकी पीठ को सहारा देने वाला ऊर्ध्वाधर भाग।", mr: "तुमच्या पाठीला आधार देणारा उभा भाग." },
    },    {
      id: "seat",
      name: { en: "Seat", hi: "सीट", mr: "आसन" },
      x: 50,
      y: 55,
      desc: { en: "The flat part where you sit.", hi: "जहां आप बैठते हैं वह सपाट भाग।", mr: "जिथे तुम्ही बसता तो सपाट भाग." },
    },    {
      id: "legs",
      name: { en: "Legs", hi: "पैर", mr: "पाय" },
      x: 35,
      y: 85,
      desc: { en: "Four supports that lift the chair off the ground.", hi: "कुर्सी को ज़मीन से ऊपर उठाने वाले चार सहारे।", mr: "खुर्ची जमिनीपासून वर उचलणारे चार आधार." },
    },    {
      id: "armrest",
      name: { en: "Armrest", hi: "आर्मरेस्ट", mr: "हाताचा आधार" },
      x: 20,
      y: 48,
      desc: { en: "A bar to rest your arms while sitting.", hi: "बैठते समय हाथ रखने की पट्टी।", mr: "बसताना हात ठेवण्याची पट्टी." },
    },  ],

  "book": [
    {
      id: "cover",
      name: { en: "Cover", hi: "आवरण", mr: "आवरण" },
      x: 50,
      y: 45,
      desc: { en: "The hard or soft outside that protects the pages.", hi: "पन्नों की रक्षा करने वाला कठोर या मुलायम बाहरी भाग।", mr: "पानांचे रक्षण करणारे कठीण किंवा मऊ बाहेरचे आवरण." },
    },    {
      id: "spine",
      name: { en: "Spine", hi: "रीढ़", mr: "कणा" },
      x: 15,
      y: 50,
      desc: { en: "The edge that holds all pages together.", hi: "सभी पन्नों को जोड़ने वाला किनारा।", mr: "सर्व पाने एकत्र ठेवणारी कड." },
    },    {
      id: "pages",
      name: { en: "Pages", hi: "पन्ने", mr: "पाने" },
      x: 60,
      y: 50,
      desc: { en: "The sheets of paper with text and pictures.", hi: "पाठ और चित्रों वाले कागज के पन्ने।", mr: "मजकूर आणि चित्रे असलेली कागदी पाने." },
    },    {
      id: "title",
      name: { en: "Title", hi: "शीर्षक", mr: "शीर्षक" },
      x: 55,
      y: 25,
      desc: { en: "The name of the book printed on the cover.", hi: "आवरण पर छपा पुस्तक का नाम।", mr: "आवरणावर छापलेले पुस्तकाचे नाव." },
    },  ],

  "apple": [
    {
      id: "stem",
      name: { en: "Stem", hi: "डंठल", mr: "देठ" },
      x: 50,
      y: 8,
      desc: { en: "The little stalk that connected the apple to the tree.", hi: "छोटा डंठल जो सेब को पेड़ से जोड़ता था।", mr: "सफरचंद झाडाला जोडणारे लहान देठ." },
    },    {
      id: "skin",
      name: { en: "Skin", hi: "छिलका", mr: "साल" },
      x: 50,
      y: 45,
      desc: { en: "The smooth colourful outside that you wash and bite.", hi: "चमकदार रंगीन बाहरी परत जिसे धोकर खाया जाता है।", mr: "धुऊन खाण्यात येणारी चमकदार रंगीत बाहेरची साल." },
    },    {
      id: "flesh",
      name: { en: "Flesh", hi: "गूदा", mr: "गर" },
      x: 50,
      y: 55,
      desc: { en: "The juicy white inside of the apple.", hi: "सेब का रसदार सफेद अंदरूनी भाग।", mr: "सफरचंदाचा रसाळ पांढरा आतील भाग." },
    },    {
      id: "core",
      name: { en: "Core", hi: "कोर", mr: "गर" },
      x: 50,
      y: 62,
      desc: { en: "The centre with the seeds — not eaten.", hi: "बीजों वाला केंद्र — जो नहीं खाया जाता।", mr: "बिया असलेले मध्यभाग — जे खाल्ले जात नाही." },
    },  ],

  "banana": [
    {
      id: "peel",
      name: { en: "Peel", hi: "छिलका", mr: "साल" },
      x: 55,
      y: 40,
      desc: { en: "The yellow skin you remove before eating.", hi: "खाने से पहले उतारी जाने वाली पीली त्वचा।", mr: "खाण्यापूर्वी काढली जाणारी पिवळी साल." },
    },    {
      id: "flesh",
      name: { en: "Flesh", hi: "गूदा", mr: "गर" },
      x: 50,
      y: 55,
      desc: { en: "The soft sweet inside that you eat.", hi: "मीठा नरम अंदरूनी भाग जिसे खाया जाता है।", mr: "गोड मऊ आतील भाग जो खाल्ला जातो." },
    },    {
      id: "stem",
      name: { en: "Stem", hi: "डंठल", mr: "देठ" },
      x: 22,
      y: 10,
      desc: { en: "The end where the banana joined the bunch.", hi: "वह सिरा जहां केला गुच्छे से जुड़ा था।", mr: "केळ घडाला जोडलेला टोक." },
    },    {
      id: "tip",
      name: { en: "Tip", hi: "नोक", mr: "टोक" },
      x: 78,
      y: 30,
      desc: { en: "The dark pointed end of the banana.", hi: "केले का गहरा नुकीला सिरा।", mr: "केळाचे गडद टोकदार टोक." },
    },  ],

  "orange": [
    {
      id: "skin",
      name: { en: "Skin", hi: "छिलका", mr: "साल" },
      x: 50,
      y: 45,
      desc: { en: "The bright orange peel rich in oils.", hi: "तेलों से भरपूर चमकीला नारंगी छिलका।", mr: "तेलांनी भरपूर चमकदार संत्र्याची साल." },
    },    {
      id: "pulp",
      name: { en: "Pulp", hi: "गूदा", mr: "गर" },
      x: 50,
      y: 60,
      desc: { en: "The juicy segments inside full of vitamin C.", hi: "विटामिन C से भरे रसदार अंदरूनी खंड।", mr: "व्हिटॅमिन सीने भरलेले रसाळ आतील खंड." },
    },    {
      id: "pores",
      name: { en: "Pores", hi: "रोमकूप", mr: "रोमकूप" },
      x: 50,
      y: 30,
      desc: { en: "Tiny dimples on the skin that release fragrance.", hi: "सुगंध छोड़ने वाले छिलके पर छोटे गड्ढे।", mr: "सुगंध सोडणारे सालीवरील लहान खड्डे." },
    },  ],

  "remote": [
    {
      id: "power",
      name: { en: "Power Button", hi: "पावर बटन", mr: "पॉवर बटण" },
      x: 50,
      y: 8,
      desc: { en: "Turns the TV on and off.", hi: "टीवी चालू और बंद करता है।", mr: "टीव्ही चालू आणि बंद करते." },
    },    {
      id: "d-pad",
      name: { en: "Direction Pad", hi: "दिशा पैड", mr: "दिशा पॅड" },
      x: 50,
      y: 40,
      desc: { en: "Up, down, left, right keys to navigate menus.", hi: "मेनू में नेविगेट करने के लिए ऊपर, नीचे, बाएं, दाएं कुंजियां।", mr: "मेनूमध्ये नेव्हिगेट करण्यासाठी वर, खाली, डावे, उजवे कळा." },
    },    {
      id: "volume",
      name: { en: "Volume Keys", hi: "वॉल्यूम कुंजी", mr: "आवाज कळा" },
      x: 85,
      y: 30,
      desc: { en: "Adjusts how loud the TV sounds.", hi: "टीवी की आवाज़ तेज या धीमी करता है।", mr: "टीव्हीचा आवाज मोठा किंवा लहान करतो." },
    },    {
      id: "channel",
      name: { en: "Channel Keys", hi: "चैनल कुंजी", mr: "चॅनेल कळा" },
      x: 15,
      y: 30,
      desc: { en: "Changes between TV channels.", hi: "टीवी चैनल बदलता है।", mr: "टीव्ही चॅनेल बदलतो." },
    },    {
      id: "numbers",
      name: { en: "Number Keys", hi: "नंबर कुंजियां", mr: "संख्या कळा" },
      x: 50,
      y: 75,
      desc: { en: "Keys 0-9 to type channel numbers directly.", hi: "सीधे चैनल नंबर टाइप करने के लिए 0-9 कुंजियां।", mr: "सरळ चॅनेल नंबर टाइप करण्यासाठी 0-9 कळा." },
    },  ],

  "keyboard": [
    {
      id: "keys",
      name: { en: "Keys", hi: "कुंजियां", mr: "कळा" },
      x: 45,
      y: 40,
      desc: { en: "Individual buttons that type letters and commands.", hi: "अक्षर और कमांड टाइप करने वाले अलग बटन।", mr: "अक्षरे आणि आज्ञा टाइप करणारी स्वतंत्र बटणे." },
    },    {
      id: "spacebar",
      name: { en: "Spacebar", hi: "स्पेसबार", mr: "स्पेसबार" },
      x: 50,
      y: 62,
      desc: { en: "The long key that adds spaces between words.", hi: "शब्दों के बीच स्थान जोड़ने वाली लंबी कुंजी।", mr: "शब्दांमध्ये स्थान जोडणारी लांब कळ." },
    },    {
      id: "enter",
      name: { en: "Enter Key", hi: "एंटर कुंजी", mr: "एंटर कळ" },
      x: 88,
      y: 55,
      desc: { en: "Confirms actions and moves to new lines.", hi: "क्रिया पूर्ण करता है और नई पंक्ति बनाता है।", mr: "कृती पूर्ण करते आणि नवीन ओळ तयार करते." },
    },    {
      id: "arrow keys",
      name: { en: "Arrow Keys", hi: "तीर कुंजियां", mr: "बाण कळा" },
      x: 88,
      y: 85,
      desc: { en: "Move the cursor up, down, left or right.", hi: "कर्सर को ऊपर, नीचे, बाएं या दाएं ले जाते हैं।", mr: "कर्सर वर, खाली, डावीकडे किंवा उजवीकडे नेतात." },
    },  ],

  "scissors": [
    {
      id: "blade",
      name: { en: "Blade", hi: "धार", mr: "पाते" },
      x: 30,
      y: 30,
      desc: { en: "The sharp metal edge that cuts paper and cloth.", hi: "कागज और कपड़ा काटने वाली नुकीली धातु की धार।", mr: "कागद आणि कापड कापणारी टोकदार धातूची धार." },
    },    {
      id: "pivot",
      name: { en: "Pivot", hi: "कील", mr: "खिळा" },
      x: 50,
      y: 55,
      desc: { en: "The screw in the middle that lets the blades cross.", hi: "बीच का पेंच जो धारों को पार करने देता है।", mr: "मधला स्क्रू जो पातींना ओलांडू देतो." },
    },    {
      id: "handle",
      name: { en: "Handle", hi: "हैंडल", mr: "हँडल" },
      x: 72,
      y: 75,
      desc: { en: "The finger loops you hold to squeeze and cut.", hi: "दबाकर काटने के लिए उंगली डालने के फंदे।", mr: "दाबून कापण्यासाठी बोटे घालण्याचे कडे." },
    },  ],

  "clock": [
    {
      id: "face",
      name: { en: "Face", hi: "डायल", mr: "डायल" },
      x: 50,
      y: 40,
      desc: { en: "The round dial where the hands move.", hi: "जहां सुइयां चलती हैं वह गोल डायल।", mr: "जिथे काटे फिरतात तो गोल डायल." },
    },    {
      id: "hour hand",
      name: { en: "Hour Hand", hi: "घंटे की सुई", mr: "तास काटा" },
      x: 45,
      y: 40,
      desc: { en: "The short hand that shows the hour.", hi: "घंटा दिखाने वाली छोटी सुई।", mr: "तास दाखवणारा लहान काटा." },
    },    {
      id: "minute hand",
      name: { en: "Minute Hand", hi: "मिनट की सुई", mr: "मिनिट काटा" },
      x: 52,
      y: 32,
      desc: { en: "The long hand that shows the minutes.", hi: "मिनट दिखाने वाली लंबी सुई।", mr: "मिनिटे दाखवणारा लांब काटा." },
    },    {
      id: "numbers",
      name: { en: "Numbers", hi: "संख्याएं", mr: "संख्या" },
      x: 50,
      y: 55,
      desc: { en: "The 12 marks that label the hours.", hi: "घंटे दर्शाने वाले 12 निशान।", mr: "तास दाखवणारे १२ खुणा." },
    },  ],

  "sink": [
    {
      id: "top",
      name: { en: "Top", hi: "ऊपरी हिस्सा", mr: "वरचा भाग" },
      x: 50,
      y: 12,
      desc: { en: "The upper part of this object.", hi: "इस वस्तु का ऊपरी हिस्सा।", mr: "या वस्तूचा वरचा भाग." },
    },    {
      id: "middle",
      name: { en: "Middle", hi: "मध्य भाग", mr: "मध्य भाग" },
      x: 50,
      y: 48,
      desc: { en: "The central part that makes up most of the object.", hi: "वस्तु का अधिकांश भाग बनाने वाला केंद्रीय भाग।", mr: "वस्तूचा बहुतांश भाग बनवणारा मध्यवर्ती भाग." },
    },    {
      id: "bottom",
      name: { en: "Bottom", hi: "निचला हिस्सा", mr: "खालचा भाग" },
      x: 50,
      y: 85,
      desc: { en: "The lower part that supports the object.", hi: "वस्तु को सहारा देने वाला निचला भाग।", mr: "वस्तूला आधार देणारा खालचा भाग." },
    },  ],

  generic: [
    {
      id: "top",
      name: { en: "Top", hi: "ऊपरी हिस्सा", mr: "वरचा भाग" },
      x: 50,
      y: 12,
      desc: { en: "The upper part of this object.", hi: "इस वस्तु का ऊपरी हिस्सा।", mr: "या वस्तूचा वरचा भाग." },
    },    {
      id: "middle",
      name: { en: "Middle", hi: "मध्य भाग", mr: "मध्य भाग" },
      x: 50,
      y: 48,
      desc: { en: "The central part that makes up most of the object.", hi: "वस्तु का अधिकांश भाग बनाने वाला केंद्रीय भाग।", mr: "वस्तूचा बहुतांश भाग बनवणारा मध्यवर्ती भाग." },
    },    {
      id: "bottom",
      name: { en: "Bottom", hi: "निचला हिस्सा", mr: "खालचा भाग" },
      x: 50,
      y: 85,
      desc: { en: "The lower part that supports the object.", hi: "वस्तु को सहारा देने वाला निचला भाग।", mr: "वस्तूला आधार देणारा खालचा भाग." },
    },  ],
}
