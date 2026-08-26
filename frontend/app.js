const API="/api";
const LANGUAGES=[
 {code:"en",label:"English"},{code:"hi",label:"हिन्दी"},{code:"gu",label:"ગુજરાતી"},
 {code:"mr",label:"मराठी"},{code:"bn",label:"বাংলা"},{code:"ta",label:"தமிழ்"},
 {code:"te",label:"తెలుగు"},{code:"kn",label:"ಕನ್ನಡ"},{code:"ml",label:"മലയാളം"},
 {code:"pa",label:"ਪੰਜਾਬੀ"},{code:"ur",label:"اردو"}
];

const I18N={
 en:{portal:"Utility Portal",language:"Language",login:"Login",register:"Create Account",welcomeBack:"Welcome back",loginDescription:"Sign in to manage your gas connection, bills and services.",createAccountTitle:"Create your account",registerDescription:"Register once and securely access your gas services.",consumerId:"Consumer ID",password:"Password",forgotPassword:"Forgot password?",fullName:"Full Name",email:"Email",mobile:"Mobile Number",confirmPassword:"Confirm Password",acceptTerms:"I agree to the portal terms and privacy policy.",createAccount:"Create Account",dashboard:"Dashboard",gasConnection:"My Gas Connection",bills:"Bills",payments:"Payments",refunds:"Refunds",serviceRequests:"Service Requests",complaints:"Complaints",profile:"Profile",security:"Security",helpSupport:"Help & Support",logout:"Logout",currentBill:"Current Bill",lastPayment:"Last Payment",connection:"Connection",openRequests:"Open Requests",payBill:"Pay Bill",viewBills:"View Bills",newRequest:"New Request",newComplaint:"New Complaint",correctDetails:"Correct Details",submit:"Submit"},
 hi:{portal:"उपयोगिता पोर्टल",language:"भाषा",login:"लॉगिन",register:"खाता बनाएं",welcomeBack:"वापसी पर स्वागत है",loginDescription:"अपने गैस कनेक्शन, बिल और सेवाओं को प्रबंधित करने के लिए साइन इन करें।",createAccountTitle:"अपना खाता बनाएं",registerDescription:"एक बार पंजीकरण करें और सुरक्षित रूप से गैस सेवाओं तक पहुंचें।",consumerId:"उपभोक्ता आईडी",password:"पासवर्ड",forgotPassword:"पासवर्ड भूल गए?",fullName:"पूरा नाम",email:"ईमेल",mobile:"मोबाइल नंबर",confirmPassword:"पासवर्ड की पुष्टि करें",acceptTerms:"मैं पोर्टल की शर्तों और गोपनीयता नीति से सहमत हूं।",createAccount:"खाता बनाएं",dashboard:"डैशबोर्ड",gasConnection:"मेरा गैस कनेक्शन",bills:"बिल",payments:"भुगतान",refunds:"रिफंड",serviceRequests:"सेवा अनुरोध",complaints:"शिकायतें",profile:"प्रोफ़ाइल",security:"सुरक्षा",helpSupport:"सहायता और समर्थन",logout:"लॉगआउट",currentBill:"वर्तमान बिल",lastPayment:"अंतिम भुगतान",connection:"कनेक्शन",openRequests:"खुले अनुरोध",payBill:"बिल भुगतान",viewBills:"बिल देखें",newRequest:"नया अनुरोध",newComplaint:"नई शिकायत",correctDetails:"विवरण सही करें",submit:"जमा करें"},
 gu:{portal:"યુટિલિટી પોર્ટલ",language:"ભાષા",login:"લોગિન",register:"એકાઉન્ટ બનાવો",welcomeBack:"ફરી સ્વાગત છે",loginDescription:"તમારા ગેસ કનેક્શન, બિલ અને સેવાઓ મેનેજ કરવા સાઇન ઇન કરો.",createAccountTitle:"તમારું એકાઉન્ટ બનાવો",registerDescription:"એક વખત નોંધણી કરો અને સુરક્ષિત રીતે ગેસ સેવાઓ મેળવો.",consumerId:"ગ્રાહક ID",password:"પાસવર્ડ",forgotPassword:"પાસવર્ડ ભૂલી ગયા?",fullName:"પૂર્ણ નામ",email:"ઈમેલ",mobile:"મોબાઇલ નંબર",confirmPassword:"પાસવર્ડની પુષ્ટિ કરો",acceptTerms:"હું પોર્ટલની શરતો અને ગોપનીયતા નીતિ સાથે સંમત છું.",createAccount:"એકાઉન્ટ બનાવો",dashboard:"ડેશબોર્ડ",gasConnection:"મારું ગેસ કનેક્શન",bills:"બિલ",payments:"ચુકવણી",refunds:"રિફંડ",serviceRequests:"સેવા વિનંતીઓ",complaints:"ફરિયાદો",profile:"પ્રોફાઇલ",security:"સુરક્ષા",helpSupport:"મદદ અને સપોર્ટ",logout:"લોગઆઉટ",currentBill:"વર્તમાન બિલ",lastPayment:"છેલ્લી ચુકવણી",connection:"કનેક્શન",openRequests:"ખુલ્લી વિનંતીઓ",payBill:"બિલ ચૂકવો",viewBills:"બિલ જુઓ",newRequest:"નવી વિનંતી",newComplaint:"નવી ફરિયાદ",correctDetails:"વિગતો સુધારો",submit:"સબમિટ"},
 mr:{portal:"उपयोगिता पोर्टल",language:"भाषा",login:"लॉगिन",register:"खाते तयार करा",welcomeBack:"पुन्हा स्वागत आहे",loginDescription:"गॅस कनेक्शन, बिल आणि सेवा व्यवस्थापित करण्यासाठी साइन इन करा.",createAccountTitle:"तुमचे खाते तयार करा",registerDescription:"एकदा नोंदणी करा आणि सुरक्षितपणे सेवा वापरा.",consumerId:"ग्राहक आयडी",password:"पासवर्ड",forgotPassword:"पासवर्ड विसरलात?",fullName:"पूर्ण नाव",email:"ईमेल",mobile:"मोबाईल नंबर",confirmPassword:"पासवर्डची पुष्टी करा",acceptTerms:"मी पोर्टलच्या अटी व गोपनीयता धोरणास सहमत आहे.",createAccount:"खाते तयार करा",dashboard:"डॅशबोर्ड",gasConnection:"माझे गॅस कनेक्शन",bills:"बिले",payments:"पेमेंट",refunds:"परतावा",serviceRequests:"सेवा विनंत्या",complaints:"तक्रारी",profile:"प्रोफाइल",security:"सुरक्षा",helpSupport:"मदत व समर्थन",logout:"लॉगआउट",currentBill:"चालू बिल",lastPayment:"शेवटचे पेमेंट",connection:"कनेक्शन",openRequests:"उघड्या विनंत्या",payBill:"बिल भरा",viewBills:"बिले पहा",newRequest:"नवीन विनंती",newComplaint:"नवीन तक्रार",correctDetails:"तपशील दुरुस्त करा",submit:"जमा करा"},
 bn:{portal:"ইউটিলিটি পোর্টাল",language:"ভাষা",login:"লগইন",register:"অ্যাকাউন্ট তৈরি করুন",welcomeBack:"স্বাগতম",loginDescription:"গ্যাস সংযোগ, বিল ও পরিষেবা পরিচালনা করতে সাইন ইন করুন।",createAccountTitle:"অ্যাকাউন্ট তৈরি করুন",registerDescription:"একবার নিবন্ধন করে নিরাপদে পরিষেবা ব্যবহার করুন।",consumerId:"ভোক্তা আইডি",password:"পাসওয়ার্ড",forgotPassword:"পাসওয়ার্ড ভুলে গেছেন?",fullName:"পূর্ণ নাম",email:"ইমেল",mobile:"মোবাইল নম্বর",confirmPassword:"পাসওয়ার্ড নিশ্চিত করুন",acceptTerms:"আমি পোর্টালের শর্ত ও গোপনীয়তা নীতিতে সম্মত।",createAccount:"অ্যাকাউন্ট তৈরি করুন",dashboard:"ড্যাশবোর্ড",gasConnection:"আমার গ্যাস সংযোগ",bills:"বিল",payments:"পেমেন্ট",refunds:"রিফান্ড",serviceRequests:"সেবা অনুরোধ",complaints:"অভিযোগ",profile:"প্রোফাইল",security:"নিরাপত্তা",helpSupport:"সহায়তা",logout:"লগআউট",currentBill:"বর্তমান বিল",lastPayment:"শেষ পেমেন্ট",connection:"সংযোগ",openRequests:"খোলা অনুরোধ",payBill:"বিল পরিশোধ",viewBills:"বিল দেখুন",newRequest:"নতুন অনুরোধ",newComplaint:"নতুন অভিযোগ",correctDetails:"তথ্য সংশোধন",submit:"জমা দিন"},
 ta:{portal:"பயன்பாட்டு போர்டல்",language:"மொழி",login:"உள்நுழைவு",register:"கணக்கை உருவாக்கு",welcomeBack:"மீண்டும் வரவேற்கிறோம்",loginDescription:"எரிவாயு இணைப்பு, பில்கள் மற்றும் சேவைகளை நிர்வகிக்க உள்நுழைக.",createAccountTitle:"உங்கள் கணக்கை உருவாக்குங்கள்",registerDescription:"ஒருமுறை பதிவு செய்து சேவைகளை பாதுகாப்பாகப் பயன்படுத்துங்கள்.",consumerId:"நுகர்வோர் ஐடி",password:"கடவுச்சொல்",forgotPassword:"கடவுச்சொல்லை மறந்துவிட்டீர்களா?",fullName:"முழு பெயர்",email:"மின்னஞ்சல்",mobile:"மொபைல் எண்",confirmPassword:"கடவுச்சொல் உறுதி",acceptTerms:"போர்டல் விதிமுறைகள் மற்றும் தனியுரிமைக் கொள்கையை ஏற்கிறேன்.",createAccount:"கணக்கை உருவாக்கு",dashboard:"டாஷ்போர்டு",gasConnection:"என் எரிவாயு இணைப்பு",bills:"பில்கள்",payments:"கட்டணங்கள்",refunds:"திருப்பிச் செலுத்தல்",serviceRequests:"சேவை கோரிக்கைகள்",complaints:"புகார்கள்",profile:"சுயவிவரம்",security:"பாதுகாப்பு",helpSupport:"உதவி",logout:"வெளியேறு",currentBill:"தற்போதைய பில்",lastPayment:"கடைசி கட்டணம்",connection:"இணைப்பு",openRequests:"திறந்த கோரிக்கைகள்",payBill:"பில் செலுத்து",viewBills:"பில்களை பார்க்க",newRequest:"புதிய கோரிக்கை",newComplaint:"புதிய புகார்",correctDetails:"விவரங்களை திருத்து",submit:"சமர்ப்பி"},
 te:{portal:"యుటిలిటీ పోర్టల్",language:"భాష",login:"లాగిన్",register:"ఖాతా సృష్టించండి",welcomeBack:"స్వాగతం",loginDescription:"గ్యాస్ కనెక్షన్, బిల్లులు మరియు సేవలను నిర్వహించడానికి సైన్ ఇన్ చేయండి.",createAccountTitle:"మీ ఖాతాను సృష్టించండి",registerDescription:"ఒక్కసారి నమోదు చేసుకుని సేవలను సురక్షితంగా ఉపయోగించండి.",consumerId:"వినియోగదారు ID",password:"పాస్‌వర్డ్",forgotPassword:"పాస్‌వర్డ్ మర్చిపోయారా?",fullName:"పూర్తి పేరు",email:"ఈమెయిల్",mobile:"మొబైల్ నంబర్",confirmPassword:"పాస్‌వర్డ్ నిర్ధారించండి",acceptTerms:"పోర్టల్ నిబంధనలు మరియు గోప్యతా విధానాన్ని అంగీకరిస్తున్నాను.",createAccount:"ఖాతా సృష్టించండి",dashboard:"డ్యాష్‌బోర్డ్",gasConnection:"నా గ్యాస్ కనెక్షన్",bills:"బిల్లులు",payments:"చెల్లింపులు",refunds:"రిఫండ్లు",serviceRequests:"సేవా అభ్యర్థనలు",complaints:"ఫిర్యాదులు",profile:"ప్రొఫైల్",security:"భద్రత",helpSupport:"సహాయం",logout:"లాగ్‌అవుట్",currentBill:"ప్రస్తుత బిల్లు",lastPayment:"చివరి చెల్లింపు",connection:"కనెక్షన్",openRequests:"ఓపెన్ అభ్యర్థనలు",payBill:"బిల్లు చెల్లించండి",viewBills:"బిల్లులు చూడండి",newRequest:"కొత్త అభ్యర్థన",newComplaint:"కొత్త ఫిర్యాదు",correctDetails:"వివరాలు సరిచేయండి",submit:"సమర్పించండి"},
 kn:{portal:"ಯುಟಿಲಿಟಿ ಪೋರ್ಟಲ್",language:"ಭಾಷೆ",login:"ಲಾಗಿನ್",register:"ಖಾತೆ ರಚಿಸಿ",welcomeBack:"ಸ್ವಾಗತ",loginDescription:"ಗ್ಯಾಸ್ ಸಂಪರ್ಕ, ಬಿಲ್ ಮತ್ತು ಸೇವೆಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ.",createAccountTitle:"ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಚಿಸಿ",registerDescription:"ಒಮ್ಮೆ ನೋಂದಣಿ ಮಾಡಿ ಸುರಕ್ಷಿತವಾಗಿ ಸೇವೆಗಳನ್ನು ಬಳಸಿ.",consumerId:"ಗ್ರಾಹಕ ID",password:"ಪಾಸ್‌ವರ್ಡ್",forgotPassword:"ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ?",fullName:"ಪೂರ್ಣ ಹೆಸರು",email:"ಇಮೇಲ್",mobile:"ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",confirmPassword:"ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",acceptTerms:"ಪೋರ್ಟಲ್ ನಿಯಮಗಳು ಮತ್ತು ಗೌಪ್ಯತಾ ನೀತಿಯನ್ನು ಒಪ್ಪುತ್ತೇನೆ.",createAccount:"ಖಾತೆ ರಚಿಸಿ",dashboard:"ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",gasConnection:"ನನ್ನ ಗ್ಯಾಸ್ ಸಂಪರ್ಕ",bills:"ಬಿಲ್‌ಗಳು",payments:"ಪಾವತಿಗಳು",refunds:"ಮರುಪಾವತಿ",serviceRequests:"ಸೇವಾ ವಿನಂತಿಗಳು",complaints:"ದೂರುಗಳು",profile:"ಪ್ರೊಫೈಲ್",security:"ಭದ್ರತೆ",helpSupport:"ಸಹಾಯ",logout:"ಲಾಗ್‌ಔಟ್",currentBill:"ಪ್ರಸ್ತುತ ಬಿಲ್",lastPayment:"ಕೊನೆಯ ಪಾವತಿ",connection:"ಸಂಪರ್ಕ",openRequests:"ತೆರೆದ ವಿನಂತಿಗಳು",payBill:"ಬಿಲ್ ಪಾವತಿಸಿ",viewBills:"ಬಿಲ್‌ಗಳನ್ನು ನೋಡಿ",newRequest:"ಹೊಸ ವಿನಂತಿ",newComplaint:"ಹೊಸ ದೂರು",correctDetails:"ವಿವರ ಸರಿಪಡಿಸಿ",submit:"ಸಲ್ಲಿಸಿ"},
 ml:{portal:"യൂട്ടിലിറ്റി പോർട്ടൽ",language:"ഭാഷ",login:"ലോഗിൻ",register:"അക്കൗണ്ട് സൃഷ്ടിക്കുക",welcomeBack:"സ്വാഗതം",loginDescription:"ഗ്യാസ് കണക്ഷൻ, ബില്ലുകൾ, സേവനങ്ങൾ നിയന്ത്രിക്കാൻ സൈൻ ഇൻ ചെയ്യുക.",createAccountTitle:"നിങ്ങളുടെ അക്കൗണ്ട് സൃഷ്ടിക്കുക",registerDescription:"ഒരിക്കൽ രജിസ്റ്റർ ചെയ്ത് സേവനങ്ങൾ സുരക്ഷിതമായി ഉപയോഗിക്കുക.",consumerId:"ഉപഭോക്തൃ ID",password:"പാസ്‌വേഡ്",forgotPassword:"പാസ്‌വേഡ് മറന്നോ?",fullName:"പൂർണ്ണ പേര്",email:"ഇമെയിൽ",mobile:"മൊബൈൽ നമ്പർ",confirmPassword:"പാസ്‌വേഡ് സ്ഥിരീകരിക്കുക",acceptTerms:"പോർട്ടൽ നിബന്ധനകളും സ്വകാര്യതാ നയവും ഞാൻ അംഗീകരിക്കുന്നു.",createAccount:"അക്കൗണ്ട് സൃഷ്ടിക്കുക",dashboard:"ഡാഷ്ബോർഡ്",gasConnection:"എന്റെ ഗ്യാസ് കണക്ഷൻ",bills:"ബില്ലുകൾ",payments:"പേയ്മെന്റുകൾ",refunds:"റീഫണ്ടുകൾ",serviceRequests:"സേവന അഭ്യർത്ഥനകൾ",complaints:"പരാതികൾ",profile:"പ്രൊഫൈൽ",security:"സുരക്ഷ",helpSupport:"സഹായം",logout:"ലോഗൗട്ട്",currentBill:"നിലവിലെ ബിൽ",lastPayment:"അവസാന പേയ്മെന്റ്",connection:"കണക്ഷൻ",openRequests:"തുറന്ന അഭ്യർത്ഥനകൾ",payBill:"ബിൽ അടയ്ക്കുക",viewBills:"ബില്ലുകൾ കാണുക",newRequest:"പുതിയ അഭ്യർത്ഥന",newComplaint:"പുതിയ പരാതി",correctDetails:"വിവരങ്ങൾ തിരുത്തുക",submit:"സമർപ്പിക്കുക"},
 pa:{portal:"ਯੂਟਿਲਿਟੀ ਪੋਰਟਲ",language:"ਭਾਸ਼ਾ",login:"ਲਾਗਿਨ",register:"ਖਾਤਾ ਬਣਾਓ",welcomeBack:"ਜੀ ਆਇਆਂ ਨੂੰ",loginDescription:"ਗੈਸ ਕਨੈਕਸ਼ਨ, ਬਿੱਲ ਅਤੇ ਸੇਵਾਵਾਂ ਸੰਭਾਲਣ ਲਈ ਸਾਈਨ ਇਨ ਕਰੋ।",createAccountTitle:"ਆਪਣਾ ਖਾਤਾ ਬਣਾਓ",registerDescription:"ਇੱਕ ਵਾਰ ਰਜਿਸਟਰ ਕਰਕੇ ਸੇਵਾਵਾਂ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਵਰਤੋ।",consumerId:"ਖਪਤਕਾਰ ID",password:"ਪਾਸਵਰਡ",forgotPassword:"ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?",fullName:"ਪੂਰਾ ਨਾਮ",email:"ਈਮੇਲ",mobile:"ਮੋਬਾਈਲ ਨੰਬਰ",confirmPassword:"ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ",acceptTerms:"ਮੈਂ ਪੋਰਟਲ ਦੀਆਂ ਸ਼ਰਤਾਂ ਅਤੇ ਪਰਾਈਵੇਸੀ ਨੀਤੀ ਨਾਲ ਸਹਿਮਤ ਹਾਂ।",createAccount:"ਖਾਤਾ ਬਣਾਓ",dashboard:"ਡੈਸ਼ਬੋਰਡ",gasConnection:"ਮੇਰਾ ਗੈਸ ਕਨੈਕਸ਼ਨ",bills:"ਬਿੱਲ",payments:"ਭੁਗਤਾਨ",refunds:"ਰਿਫੰਡ",serviceRequests:"ਸੇਵਾ ਬੇਨਤੀਆਂ",complaints:"ਸ਼ਿਕਾਇਤਾਂ",profile:"ਪ੍ਰੋਫਾਈਲ",security:"ਸੁਰੱਖਿਆ",helpSupport:"ਮਦਦ",logout:"ਲਾਗਆਉਟ",currentBill:"ਮੌਜੂਦਾ ਬਿੱਲ",lastPayment:"ਆਖਰੀ ਭੁਗਤਾਨ",connection:"ਕਨੈਕਸ਼ਨ",openRequests:"ਖੁੱਲ੍ਹੀਆਂ ਬੇਨਤੀਆਂ",payBill:"ਬਿੱਲ ਭਰੋ",viewBills:"ਬਿੱਲ ਵੇਖੋ",newRequest:"ਨਵੀਂ ਬੇਨਤੀ",newComplaint:"ਨਵੀਂ ਸ਼ਿਕਾਇਤ",correctDetails:"ਵੇਰਵੇ ਠੀਕ ਕਰੋ",submit:"ਜਮ੍ਹਾਂ ਕਰੋ"},
 ur:{portal:"یوٹیلیٹی پورٹل",language:"زبان",login:"لاگ اِن",register:"اکاؤنٹ بنائیں",welcomeBack:"خوش آمدید",loginDescription:"اپنے گیس کنکشن، بل اور خدمات کا انتظام کرنے کے لیے سائن اِن کریں۔",createAccountTitle:"اپنا اکاؤنٹ بنائیں",registerDescription:"ایک بار رجسٹر کریں اور محفوظ طریقے سے خدمات استعمال کریں۔",consumerId:"صارف ID",password:"پاس ورڈ",forgotPassword:"پاس ورڈ بھول گئے؟",fullName:"پورا نام",email:"ای میل",mobile:"موبائل نمبر",confirmPassword:"پاس ورڈ کی تصدیق",acceptTerms:"میں پورٹل کی شرائط اور رازداری کی پالیسی سے متفق ہوں۔",createAccount:"اکاؤنٹ بنائیں",dashboard:"ڈیش بورڈ",gasConnection:"میرا گیس کنکشن",bills:"بلز",payments:"ادائیگیاں",refunds:"رقم واپسی",serviceRequests:"سروس درخواستیں",complaints:"شکایات",profile:"پروفائل",security:"سیکیورٹی",helpSupport:"مدد",logout:"لاگ آؤٹ",currentBill:"موجودہ بل",lastPayment:"آخری ادائیگی",connection:"کنکشن",openRequests:"کھلی درخواستیں",payBill:"بل ادا کریں",viewBills:"بل دیکھیں",newRequest:"نئی درخواست",newComplaint:"نئی شکایت",correctDetails:"تفصیلات درست کریں",submit:"جمع کریں"}
};

let token=localStorage.getItem("gas_token");
let me=null;
let language=localStorage.getItem("gas_language")||"en";

const $=id=>document.getElementById(id);

function t(k){return (I18N[language]&&I18N[language][k])||I18N.en[k]||k}
function esc(v){return String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function money(v){return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"}).format(Number(v||0))}

async function api(path,opt={}){
  const headers={"Content-Type":"application/json",...(opt.headers||{})};
  if(token) headers.Authorization=`Bearer ${token}`;
  const r=await fetch(API+path,{...opt,headers});
  const d=await r.json().catch(()=>({}));
  if(!r.ok) throw new Error(d.error||"Request failed");
  return d;
}

let toastTimer;
function notify(msg){
  $("toast").textContent=msg;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$("toast").classList.remove("show"),3000);
}

function populateLanguages(){
  document.querySelectorAll("#authLanguage,#appLanguage").forEach(s=>{
    s.innerHTML=LANGUAGES.map(l=>`<option value="${l.code}">${l.label}</option>`).join("");
    s.value=language;
  });
}
function applyTranslations(){
  document.documentElement.lang=language;
  document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
  populateLanguages();
}
function setLanguage(code){
  language=LANGUAGES.some(x=>x.code===code)?code:"en";
  localStorage.setItem("gas_language",language);
  applyTranslations();
  if(token) api("/profile/language",{method:"POST",body:JSON.stringify({language})}).catch(()=>{});
  if(token) router();
}

function showAuthTab(tab){
  document.querySelectorAll(".auth-tab").forEach(b=>b.classList.toggle("active",b.dataset.authTab===tab));
  $("loginPanel").classList.toggle("hidden",tab!=="login");
  $("registerPanel").classList.toggle("hidden",tab!=="register");
  $("loginError").textContent=""; $("registerError").textContent=""; $("authMessage").textContent="";
}

function renderUserBadge(){
  const initials=me.name.split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase();
  $("userBadge").innerHTML=`<button class="user-badge" type="button"><div class="avatar">${esc(initials)}</div><div><strong>${esc(me.name)}</strong><div class="muted">${esc(me.consumerId||me.consumer_id)}</div></div></button>`;
}

const meta={
 dashboard:["Dashboard","Welcome back"],connection:["My Gas Connection","Connection and meter details"],bills:["Bills","Current and past bills"],
 payments:["Payments","Transactions and receipts"],refunds:["Refund Status","Track payment refunds"],requests:["Service Requests","Create and track service requests"],
 complaints:["Complaints","Report and track issues"],profile:["Profile","Verify and correct details"],security:["Security","Account security settings"],help:["Help & Support","Get assistance"]
};

function currentRoute(){
  const v=(location.hash||"#/dashboard").replace("#/","").split("?")[0];
  return meta[v]?v:"dashboard";
}
function router(){
  if(!token||!me) return;
  const r=currentRoute();
  $("pageTitle").textContent=meta[r][0];
  $("pageSubtitle").textContent=meta[r][1];
  document.querySelectorAll("#mainNav a").forEach(a=>a.classList.toggle("active",a.dataset.route===`#/${r}`));
  const pages={dashboard,connection,bills,payments,refunds,requests,complaints,profile,security,help};
  pages[r]().catch(e=>notify(e.message));
  document.querySelector(".sidebar")?.classList.remove("open");
}

function enterApp(){
  $("authView").classList.add("hidden");
  $("app").classList.remove("hidden");
  renderUserBadge();
  applyTranslations();
}

function openModal(html){$("modalBody").innerHTML=html;$("modal").classList.remove("hidden")}
function closeModal(){$("modal").classList.add("hidden")}
function downloadText(filename,text){
  const blob=new Blob([text],{type:"text/plain;charset=utf-8"});
  const url=URL.createObjectURL(blob); const a=document.createElement("a");
  a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
}
function downloadBill(b){downloadText(`${b.bill_number}.txt`,["GasConnect Utility Portal",`Bill Number: ${b.bill_number}`,`Month: ${b.bill_month}`,`Amount: ${money(b.amount)}`,`Due Date: ${b.due_date}`,`Status: ${b.status}`,`Units: ${b.units}`].join("\n"));notify("Bill downloaded.")}
function downloadReceipt(p){downloadText(`${p.transaction_id}-receipt.txt`,["GasConnect Payment Receipt",`Transaction: ${p.transaction_id}`,`Bill: ${p.bill_number||""}`,`Amount: ${money(p.amount)}`,`Method: ${p.method}`,`Status: ${p.status}`,`Date: ${p.created_at}`].join("\n"));notify("Receipt downloaded.")}

async function dashboard(){
  const d=await api("/dashboard");
  const currentBillAmount=d.currentBill?.status==="PAID"?0:d.currentBill?.amount;
  $("content").innerHTML=`
    <div class="hero"><div>${esc(t("welcomeBack"))} 👋</div><h1>${esc(t("welcomeBack"))}, ${esc(d.user.name)}</h1><p>Manage bills, payments, refunds, requests and complaints from one secure account.</p></div>
    <div class="grid stats">
      <div class="card stat"><span class="muted">${esc(t("currentBill"))}</span><b>${money(currentBillAmount)}</b>${d.currentBill?.status!=="PAID"?`<span class="danger-text">${esc(d.currentBill?.status||"-")}</span>`:""}</div>
      <div class="card stat"><span class="muted">${esc(t("lastPayment"))}</span><b>${money(d.lastPayment?.amount)}</b><span class="success-text">${esc(d.lastPayment?.status||"-")}</span></div>
      <div class="card stat"><span class="muted">${esc(t("connection"))}</span><b>${esc(d.connection?.status||"-")}</b><span class="muted">${esc(d.connection?.connection_type||"")}</span></div>
      <div class="card stat"><span class="muted">${esc(t("openRequests"))}</span><b>${d.openRequests}</b><span class="muted">Active workflows</span></div>
    </div>
    <div class="grid two">
      <div class="card"><div class="toolbar"><div><h3>${esc(t("currentBill"))}</h3><p>${esc(d.currentBill?.bill_month||"")}</p></div><span class="status ${d.currentBill?.status==="PAID"?"paid":"unpaid"}">${esc(d.currentBill?.status||"")}</span></div><h1>${money(currentBillAmount)}</h1><p class="muted">${d.currentBill?.status==="PAID"?"Paid in full":"Due: "+esc(d.currentBill?.due_date||"-")}</p>${d.currentBill?.status!=="PAID"?`<button class="primary" onclick="location.hash='#/payments'">${esc(t("payBill"))}</button>`:""}</div>
      <div class="card"><h3>Quick Actions</h3><div class="grid two"><button class="secondary" onclick="location.hash='#/bills'">${esc(t("viewBills"))}</button><button class="secondary" onclick="location.hash='#/requests'">${esc(t("newRequest"))}</button><button class="secondary" onclick="location.hash='#/complaints'">${esc(t("newComplaint"))}</button><button class="secondary" onclick="location.hash='#/profile'">${esc(t("correctDetails"))}</button></div></div>
    </div>`;
}

async function connection(){
  const d=await api("/dashboard"),c=d.connection;
  $("content").innerHTML=`<div class="card"><div class="toolbar"><div><h1>${esc(t("gasConnection"))}</h1><p>Consumer ID: ${esc(me.consumerId)}</p></div><span class="status active-status">${esc(c?.status||"-")}</span></div><div class="grid three">
    <div><span class="muted">Connection Type</span><h3>${esc(c?.connection_type||"-")}</h3></div>
    <div><span class="muted">Meter Number</span><h3>${esc(c?.meter_number||"-")}</h3></div>
    <div><span class="muted">Meter Reading</span><h3>${esc(c?.last_meter_reading||"-")} SCM</h3></div>
    <div><span class="muted">Connection Date</span><h3>${esc(c?.connection_date||"-")}</h3></div>
    <div><span class="muted">Address</span><h3>${esc(c?.address||"-")}</h3></div>
    <div><span class="muted">Status</span><h3>${esc(c?.status||"-")}</h3></div>
  </div></div>`;
}

async function bills(){
  const rows=await api("/bills");
  $("content").innerHTML=`<div class="toolbar"><div><h1>${esc(t("bills"))}</h1><p>Current and historical bills.</p></div><button class="secondary" onclick="downloadAllBills()">Download All</button></div><div class="card table-wrap"><table><thead><tr><th>Month</th><th>Bill No.</th><th>Amount</th><th>Due</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows.map(b=>`<tr><td>${esc(b.bill_month)}</td><td>${esc(b.bill_number)}</td><td>${money(b.amount)}</td><td>${esc(b.due_date)}</td><td><span class="status ${b.status==="PAID"?"paid":"unpaid"}">${esc(b.status)}</span></td><td><button class="secondary" onclick='downloadBill(${JSON.stringify(b)})'>Download</button></td></tr>`).join("")}</tbody></table></div>`;
}
async function downloadAllBills(){
  const rows=await api("/bills");
  downloadText("gasconnect-bills.txt",rows.map(b=>[b.bill_number,b.bill_month,money(b.amount),b.due_date,b.status,b.units].join(" | ")).join("\n"));
  notify("All bills downloaded.");
}

async function payments(){
  const rows=await api("/payments"),bill=await api("/bills/current");
  $("content").innerHTML=`<div class="toolbar"><div><h1>${esc(t("payments"))}</h1><p>Pay your current bill and review previous transactions.</p></div><button class="primary" onclick="payModal(${bill?.id||0},${bill?.amount||0})">${esc(t("payBill"))}</button></div><div class="card table-wrap"><table><thead><tr><th>Date</th><th>Transaction</th><th>Bill</th><th>Amount</th><th>Method</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows.length?rows.map(p=>`<tr><td>${esc(p.created_at)}</td><td>${esc(p.transaction_id)}</td><td>${esc(p.bill_number||"-")}</td><td>${money(p.amount)}</td><td>${esc(p.method)}</td><td><span class="status ${p.status==="SUCCESS"?"paid":p.status==="FAILED"?"unpaid":"processing"}">${esc(p.status)}</span></td><td><button class="secondary" onclick="recheckPayment('${esc(p.transaction_id)}')">Check Status</button>${p.status==="SUCCESS"?` <button class="secondary" onclick='downloadReceipt(${JSON.stringify(p)})'>Receipt</button>`:""}</td></tr>`).join(""):`<tr><td colspan="7">No payments found.</td></tr>`}</tbody></table></div>`;
}

function payModal(billId,amount){
  if(!billId){notify("No unpaid bill is available.");return}
  openModal(`<h2>${esc(t("payBill"))}</h2><p>Amount: <strong>${money(amount)}</strong></p><label>Payment Method<select id="paymentMethod"><option value="UPI">UPI</option><option value="CARD">Card</option><option value="NETBANKING">Net Banking</option></select></label><br><button class="primary full" onclick="processPayment(${billId})">Continue to Payment</button>`);
}

async function processPayment(billId){
  try{
    const d=await api("/payments/create-order",{method:"POST",body:JSON.stringify({billId:Number(billId),method:$("paymentMethod").value})});

    /*
      In a real gateway integration, redirect here to the provider's
      checkout URL returned by the official SDK/API.
      The mock provider returns a local demo checkout URL.
    */
    closeModal();

    openModal(`
      <h2>Payment Started</h2>
      <p>Your payment order is now <strong>PENDING</strong> until the payment provider confirms it.</p>
      <p>Order: <strong>${esc(d.order.orderId)}</strong></p>
      <button class="primary full" onclick="simulatePaymentSuccess('${esc(d.paymentId)}')">
        Demo: Complete Payment
      </button>
      <button class="secondary full" style="margin-top:8px" onclick="location.hash='#/payments';closeModal()">
        View Payment History
      </button>
    `);
  }catch(e){notify(e.message)}
}

async function simulatePaymentSuccess(internalPaymentId){
  try{
    await api("/payments/webhook",{
      method:"POST",
      body:JSON.stringify({
        internalPaymentId,
        status:"SUCCESS",
        providerPaymentId:"DEMO-"+Date.now(),
        transactionId:"TXN-"+Date.now()
      })
    });
    closeModal();
    notify("Payment confirmed.");
    location.hash="#/payments";
  }catch(e){
    notify(e.message);
  }
}

async function recheckPayment(paymentId){
  try{
    const d=await api(`/payments/${encodeURIComponent(paymentId)}/status`);
    notify(`Payment: ${d.status} | Bill: ${d.billStatus}`);
    payments();
  }catch(e){notify(e.message)}
}

async function refunds(){
  const [rows,payments]=await Promise.all([api("/refunds"),api("/payments")]);
  const refundable=payments.filter(p=>p.status==="SUCCESS"&&!rows.some(r=>r.payment_id===p.id&&!["REFUNDED","REJECTED"].includes(r.status)));
  $("content").innerHTML=`<div class="toolbar"><div><h1>${esc(t("refunds"))}</h1><p>Track payment refunds.</p></div>${refundable.length?`<button id="requestRefundButton" class="primary" type="button">Request Refund</button>`:""}</div>${rows.map(r=>`<div class="card"><div class="toolbar"><div><h3>${esc(r.refund_number)}</h3><p>Amount: ${money(r.amount)}</p></div><span class="status processing">${esc(r.status)}</span></div><div class="timeline"><div class="step done"><div class="dot">✓</div>Request</div><div class="line done"></div><div class="step done"><div class="dot">✓</div>Verified</div><div class="line"></div><div class="step"><div class="dot">3</div>Processing</div><div class="line"></div><div class="step"><div class="dot">4</div>Refunded</div></div><div class="grid three"><div><span class="muted">Expected Date</span><b>${esc(r.expected_date)}</b></div><div><span class="muted">Amount</span><b>${money(r.amount)}</b></div><div><span class="muted">Status</span><b>${esc(r.status)}</b></div></div>${r.status==="PROCESSING"?`<button class="secondary" type="button" onclick="cancelRefund(${r.id})">Cancel Request</button>`:""}</div>`).join("")||`<div class="card">No refund records.</div>`}`;
  $("requestRefundButton")?.addEventListener("click",()=>refundModal(refundable));
}
async function cancelRefund(id){
  if(!confirm("Cancel this refund request?"))return;
  try{
    const d=await api(`/refunds/${id}/cancel`,{method:"POST"});
    notify(`Refund ${d.refundNumber} cancelled.`);refunds();
  }catch(e){notify(e.message)}
}
function refundModal(payments){
  openModal(`<h2>Request Refund</h2><p class="muted">Select a successful payment and tell us why you need a refund.</p><label>Payment<select id="refundPayment">${payments.map(p=>`<option value="${p.id}">${esc(p.transaction_id)} - ${money(p.amount)} - ${esc(p.created_at)}</option>`).join("")}</select></label><label>Reason<textarea id="refundReason" placeholder="Example: Payment was duplicated"></textarea></label><button class="primary full" onclick="submitRefund()">Submit Refund Request</button>`);
}
async function submitRefund(){
  try{
    const d=await api("/refunds",{method:"POST",body:JSON.stringify({paymentId:Number($("refundPayment").value),reason:$("refundReason").value})});
    closeModal();notify(`Refund ${d.refundNumber} submitted.`);refunds();
  }catch(e){notify(e.message)}
}

async function requests(){
  const rows=await api("/requests");
  $("content").innerHTML=`<div class="toolbar"><div><h1>${esc(t("serviceRequests"))}</h1><p>Submit a request and follow its workflow.</p></div><button class="primary" onclick="requestModal()">${esc(t("newRequest"))}</button></div><div class="grid two">${rows.map(r=>`<div class="card"><div class="toolbar"><div><h3>${esc(r.type)}</h3><p>${esc(r.request_number)}</p></div><span class="status processing">${esc(r.status)}</span></div><p>${esc(r.description)}</p><div class="timeline">${[["Submitted",1],["Assigned",2],["Technician On The Way",3],["Completed",4]].map((s,i)=>{
    let stepHtml=`<div class="step ${r.current_step>=s[1]?"done":""}"${s[1]===3&&r.technician_name?` style="cursor:pointer" onclick="showTechnicianDetails('${esc(r.technician_name)}','${esc(r.technician_email)}','${esc(r.technician_phone)}','${esc(r.specialization)}')"`:""}>
      <div class="dot">${r.current_step>=s[1]?"✓":s[1]}</div>
      ${esc(s[0])}
      ${s[1]===3&&r.technician_name?`<div style="font-size:9px;margin-top:3px;color:#445066">${esc(r.technician_name)}</div>`:""}
    </div>`;
    return stepHtml + (i<3?`<div class="line ${r.current_step>s[1]?"done":""}"></div>`:"");
  }).join("")}</div><button class="secondary" onclick="trackRequest(${r.id})">Live Tracking</button></div>`).join("")||`<div class="card">No service requests.</div>`}</div>`;
}
function showTechnicianDetails(name,email,phone,specialization){
  openModal(`<h2>Technician Details</h2><div style="padding:10px 0"><div><span class="muted">Name</span><p><strong>${esc(name)}</strong></p></div><div style="margin-top:12px"><span class="muted">Specialization</span><p><strong>${esc(specialization)}</strong></p></div><div style="margin-top:12px"><span class="muted">Email</span><p><strong>${esc(email)}</strong></p></div><div style="margin-top:12px"><span class="muted">Phone</span><p><strong>${esc(phone)}</strong></p></div></div>`);
}

function requestModal(){
  openModal(`<h2>${esc(t("newRequest"))}</h2><label>Service<select id="requestType"><option>Gas Meter Inspection</option><option>New Connection</option><option>Meter Replacement</option><option>Gas Leakage</option><option>Connection Transfer</option></select></label><label>Description<textarea id="requestDescription"></textarea></label><button class="primary full" onclick="createRequest()">${esc(t("submit"))}</button>`);
}
async function createRequest(){
  try{
    await api("/requests",{method:"POST",body:JSON.stringify({type:$("requestType").value,description:$("requestDescription").value})});
    closeModal();notify("Service request submitted.");location.hash="#/requests";
  }catch(e){notify(e.message)}
}
async function trackRequest(id){
  const r=await api(`/requests/${id}/track`);
  openModal(`<h2>${esc(r.request_number)}</h2><p>${esc(r.type)}</p><div class="timeline">${r.steps.map((s,i)=>`<div class="step ${s.step<=r.current_step?"done":""}"><div class="dot">${s.step<=r.current_step?"✓":s.step}</div>${esc(s.label)}</div>${i<r.steps.length-1?`<div class="line ${s.step<r.current_step?"done":""}"></div>`:""}`).join("")}</div><p class="muted">Current status: ${esc(r.status)}</p>`);
}

async function complaints(){
  const rows=await api("/complaints");
  $("content").innerHTML=`<div class="toolbar"><div><h1>${esc(t("complaints"))}</h1><p>Report issues and track resolution.</p></div><button class="primary" onclick="complaintModal()">${esc(t("newComplaint"))}</button></div><div class="card table-wrap"><table><thead><tr><th>ID</th><th>Type</th><th>Description</th><th>Status</th><th>Date</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.complaint_number)}</td><td>${esc(r.type)}</td><td>${esc(r.description)}</td><td><span class="status processing">${esc(r.status)}</span></td><td>${esc(r.created_at)}</td></tr>`).join("")||`<tr><td colspan="5">No complaints.</td></tr>`}</tbody></table></div>`;
}
function complaintModal(){
  openModal(`<h2>${esc(t("newComplaint"))}</h2><label>Complaint Type<select id="complaintType"><option>Incorrect Bill Amount</option><option>Payment Issue</option><option>Gas Supply Issue</option><option>Meter Problem</option><option>Incorrect Consumer Details</option><option>Other</option></select></label><label>Description<textarea id="complaintDescription"></textarea></label><button class="primary full" onclick="createComplaint()">${esc(t("submit"))}</button>`);
}
async function createComplaint(){
  try{
    await api("/complaints",{method:"POST",body:JSON.stringify({type:$("complaintType").value,description:$("complaintDescription").value})});
    closeModal();notify("Complaint submitted.");location.hash="#/complaints";
  }catch(e){notify(e.message)}
}

async function profile(){
  const p=await api("/profile");
  $("content").innerHTML=`<div class="card"><div class="toolbar"><div><h1>${esc(t("profile"))}</h1><p>Review your information and request corrections.</p></div></div><div class="grid two"><div><span class="muted">${esc(t("fullName"))}</span><h3>${esc(p.name)}</h3></div><div><span class="muted">${esc(t("consumerId"))}</span><h3>${esc(p.consumer_id)}</h3></div><div><span class="muted">${esc(t("email"))}</span><h3>${esc(p.email)}</h3></div><div><span class="muted">${esc(t("mobile"))}</span><h3>${esc(p.phone)}</h3></div><div><span class="muted">Address</span><h3>${esc(p.address||"-")}</h3></div></div><hr style="border:0;border-top:1px solid #eee;margin:24px 0"><h3>${esc(t("correctDetails"))}</h3><div class="form-grid"><label>Field<select id="profileField"><option value="name">${esc(t("fullName"))}</option><option value="email">${esc(t("email"))}</option><option value="phone">${esc(t("mobile"))}</option><option value="address">Address</option></select></label><label>New Value<input id="profileValue"></label></div><br><button class="primary" onclick="submitProfileCorrection()">${esc(t("submit"))}</button></div>`;
}
async function submitProfileCorrection(){
  try{
    await api("/profile/change-request",{method:"POST",body:JSON.stringify({field:$("profileField").value,newValue:$("profileValue").value})});
    notify("Correction request submitted for verification.");
  }catch(e){notify(e.message)}
}

async function security(){
  const s=await api("/security");
  $("content").innerHTML=`<div class="grid two"><div class="card"><h3>Account Security</h3><div class="security-row"><div><strong>Two-Factor Authentication</strong><div class="muted">Add an extra verification step.</div></div><label class="toggle"><input id="twoFactor" type="checkbox" ${s.twoFactorEnabled?"checked":""} onchange="toggle2FA(this.checked)"><span></span></label></div><div class="security-row"><div><strong>Login Alerts</strong><div class="muted">Notify about new sign-ins.</div></div><strong class="success-text">ON</strong></div></div><div class="card"><h3>Security Information</h3><p class="muted">${esc(s.encryption)}</p><button class="secondary" onclick="location.hash='#/profile'">Manage Profile</button></div></div><div class="card"><h3>Recent Security Activity</h3><button class="secondary" onclick="loadAuditLogs()">View Audit Log</button></div>`;
}
async function toggle2FA(enabled){
  try{const d=await api("/security/2fa",{method:"POST",body:JSON.stringify({enabled})});notify(d.message)}catch(e){notify(e.message)}
}
async function loadAuditLogs(){
  const rows=await api("/security/audit");
  openModal(`<h2>Security Audit Log</h2><div class="table-wrap"><table><thead><tr><th>Action</th><th>Time</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.action)}</td><td>${esc(r.created_at)}</td></tr>`).join("")}</tbody></table></div>`);
}
async function help(){
  const faqs=await api("/help/faqs");
  $("content").innerHTML=`<div class="grid three"><div class="card"><h3>Customer Care</h3><p class="muted">Help with billing, payments and service requests.</p><strong>1800-123-4567</strong><br><br><a class="primary" href="tel:18001234567">Call Support</a></div><div class="card"><h3>Live Chat</h3><p class="muted">Start a support conversation.</p><button class="primary" onclick="openChat()">Start Chat</button></div><div class="card"><h3>FAQs</h3>${faqs.map(f=>`<p><strong>${esc(f.q)}</strong><br><span class="muted">${esc(f.a)}</span></p>`).join("")}</div></div>`;
}
function openChat(){
  openModal(`<h2>GasConnect Assistant</h2><div id="chatMessages" class="chat-messages"><div class="chat-message assistant">Hi! I can help you check bills, payments, service requests, complaints, and refunds.</div></div><form id="chatForm" class="chat-form"><input id="chatMessage" placeholder="Ask about your account..." autocomplete="off"><button class="primary" type="submit">Send</button></form>`);
  $("chatForm").addEventListener("submit",sendChatMessage);
}
async function sendChatMessage(e){
  e.preventDefault();
  const input=$("chatMessage"),message=input.value.trim();
  if(!message){notify("Please enter a message.");return}
  const messages=$("chatMessages");
  messages.insertAdjacentHTML("beforeend",`<div class="chat-message user">${esc(message)}</div>`);
  input.value=""; input.disabled=true;
  try{
    const d=await api("/help/chat",{method:"POST",body:JSON.stringify({message})});
    messages.insertAdjacentHTML("beforeend",`<div class="chat-message assistant">${esc(d.reply)}</div>`);
    messages.scrollTop=messages.scrollHeight;
  }catch(err){
    messages.insertAdjacentHTML("beforeend",`<div class="chat-message assistant">${esc(err.message)}</div>`);
  }finally{input.disabled=false;input.focus()}
}
function forgotPasswordModal(){
  openModal(`<h2>${esc(t("forgotPassword"))}</h2><p>Enter Consumer ID and registered email.</p><label>Consumer ID<input id="resetConsumerId"></label><label>Email<input id="resetEmail" type="email"></label><button class="primary full" onclick="requestPasswordReset()">Submit</button>`);
}
async function requestPasswordReset(){
  try{
    const d=await api("/auth/forgot-password",{method:"POST",body:JSON.stringify({consumerId:$("resetConsumerId").value,email:$("resetEmail").value})});
    closeModal();notify(d.message);
  }catch(e){notify(e.message)}
}

async function login(e){
  e.preventDefault(); $("loginError").textContent="";
  try{
    const d=await api("/auth/login",{method:"POST",body:JSON.stringify({consumerId:$("loginConsumerId").value.trim(),password:$("loginPassword").value})});
    openOtpModal(d.challengeId,d.maskedPhone,d.demoOtp);
  }catch(err){$("loginError").textContent=err.message}
}

function openOtpModal(challengeId,maskedPhone,demoOtp){
  openModal(`<h2>Verify your login</h2><p>Enter the 6-digit OTP sent to ${esc(maskedPhone)}.</p><label>One-time password<input id="loginOtp" inputmode="numeric" maxlength="6" autocomplete="one-time-code" required></label><p class="muted">Demo OTP: <strong>${esc(demoOtp)}</strong></p><button class="primary full" onclick="verifyLoginOtp('${esc(challengeId)}')">Verify OTP</button><div id="otpError" class="error"></div>`);
  $("loginOtp").focus();
}
async function verifyLoginOtp(challengeId){
  $("otpError").textContent="";
  try{
    const d=await api("/auth/verify-otp",{method:"POST",body:JSON.stringify({challengeId,otp:$("loginOtp").value.trim()})});
    closeModal();token=d.token;me=d.user;localStorage.setItem("gas_token",token);
    language=me.preferredLanguage||language;localStorage.setItem("gas_language",language);
    enterApp();location.hash="#/dashboard";router();
  }catch(err){$("otpError").textContent=err.message}
}

async function register(e){
  e.preventDefault(); $("registerError").textContent="";
  const p=$("registerPassword").value,c=$("registerConfirmPassword").value;
  if(p!==c){$("registerError").textContent="Passwords do not match.";return}
  if(p.length<8){$("registerError").textContent="Password must be at least 8 characters.";return}
  try{
    const d=await api("/auth/register",{method:"POST",body:JSON.stringify({
      consumerId:$("registerConsumerId").value.trim(),
      name:$("registerName").value.trim(),
      email:$("registerEmail").value.trim(),
      phone:$("registerPhone").value.trim(),
      password:p,
      preferredLanguage:language
    })});
    token=d.token;me=d.user;localStorage.setItem("gas_token",token);
    enterApp();location.hash="#/dashboard";router();notify("Account created successfully.");
  }catch(err){$("registerError").textContent=err.message}
}

function logout(){
  localStorage.removeItem("gas_token");token=null;me=null;location.hash="";
  $("app").classList.add("hidden");$("authView").classList.remove("hidden");showAuthTab("login");
}

function toggleNotifications(){
  const panel=$("notificationPanel"),button=$("notificationButton");
  const open=panel.classList.toggle("hidden");
  button.setAttribute("aria-expanded",String(!open));
}
function markNotificationsRead(){
  document.querySelectorAll(".notification-item.unread").forEach(item=>item.classList.remove("unread"));
  $("notificationCount").classList.add("hidden");
  $("notificationList").classList.add("hidden");
  $("notificationEmpty").classList.remove("hidden");
}
function closeNotifications(e){
  if(!$("notificationPanel").contains(e.target)&&!$("notificationButton").contains(e.target)){
    $("notificationPanel").classList.add("hidden");
    $("notificationButton").setAttribute("aria-expanded","false");
  }
}

$("closeModal").onclick=closeModal;
$("modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
document.querySelectorAll(".auth-tab").forEach(b=>b.addEventListener("click",()=>showAuthTab(b.dataset.authTab)));
$("loginForm").addEventListener("submit",login);
$("registerForm").addEventListener("submit",register);
$("forgotPasswordButton").addEventListener("click",forgotPasswordModal);
$("logoutButton").addEventListener("click",logout);
$("authLanguage").addEventListener("change",e=>setLanguage(e.target.value));
$("appLanguage").addEventListener("change",e=>setLanguage(e.target.value));
$("mobileMenu").addEventListener("click",()=>document.querySelector(".sidebar").classList.toggle("open"));
$("sidebarClose").addEventListener("click",()=>document.querySelector(".sidebar").classList.remove("open"));
$("notificationButton").addEventListener("click",toggleNotifications);
$("markNotificationsRead").addEventListener("click",markNotificationsRead);
document.querySelectorAll(".notification-item").forEach(item=>item.addEventListener("click",()=>location.hash=item.dataset.route));
document.addEventListener("click",closeNotifications);
document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("notificationPanel").classList.add("hidden");$("notificationButton").setAttribute("aria-expanded","false")}});
$("userBadge").addEventListener("click",()=>location.hash="#/profile");
$("homeButton").addEventListener("click",()=>location.hash="#/dashboard");
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>location.hash=a.dataset.route));
window.addEventListener("hashchange",router);

async function bootstrap(){
  applyTranslations();
  if(!token)return;
  try{
    const d=await api("/dashboard");
    me=d.user;
    language=me.preferred_language||me.preferredLanguage||language;
    localStorage.setItem("gas_language",language);
    enterApp(); router();
  }catch{
    localStorage.removeItem("gas_token");token=null;
  }
}
bootstrap();
