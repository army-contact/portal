import { Language } from '@/types';

const translations: Record<string, Record<Language, string>> = {
  // App
  'app.title': {
    hi: 'सहारा सुरक्षा',
    en: 'Sahara Suraksha',
  },
  'app.subtitle': {
    hi: 'शिकायत पोर्टल',
    en: 'Complaint Portal',
  },

  // Safety Banner
  'safety.helpline': {
    hi: 'महिला हेल्पलाइन: 181 | पुलिस: 100',
    en: 'Women Helpline: 181 | Police: 100',
  },
  'safety.exit': {
    hi: 'तुरंत बाहर निकलें',
    en: 'Quick Exit',
  },

  // Language Toggle
  'lang.hindi': { hi: 'हिन्दी', en: 'हिन्दी' },
  'lang.english': { hi: 'English', en: 'English' },

  // Steps
  'step.1': { hi: 'व्यक्तिगत जानकारी', en: 'Personal Info' },
  'step.2': { hi: 'शिकायत का प्रकार', en: 'Type of Abuse' },
  'step.3': { hi: 'विवरण', en: 'Description' },
  'step.4': { hi: 'समीक्षा और भेजें', en: 'Review & Submit' },

  // Step 1 - Personal Info
  'personal.name': { hi: 'आपका नाम', en: 'Your Name' },
  'personal.name.placeholder': { hi: 'पूरा नाम लिखें', en: 'Enter full name' },
  'personal.phone': { hi: 'फ़ोन नंबर (वैकल्पिक)', en: 'Phone Number (optional)' },
  'personal.phone.placeholder': { hi: '10 अंकों का मोबाइल नंबर', en: '10-digit mobile number' },
  'personal.email': { hi: 'ईमेल (वैकल्पिक)', en: 'Email (optional)' },
  'personal.email.placeholder': { hi: 'ईमेल पता', en: 'Email address' },

  // Step 2 - Abuse Types
  'abuse.select': { hi: 'एक या अधिक चुनें', en: 'Select one or more' },
  'abuse.physical': { hi: 'शारीरिक हिंसा', en: 'Physical Abuse' },
  'abuse.physical.desc': { hi: 'मारपीट, थप्पड़, धक्का', en: 'Hitting, slapping, pushing' },
  'abuse.emotional': { hi: 'भावनात्मक हिंसा', en: 'Emotional Abuse' },
  'abuse.emotional.desc': { hi: 'गाली, अपमान, धमकी', en: 'Insults, humiliation, threats' },
  'abuse.financial': { hi: 'आर्थिक हिंसा', en: 'Financial Abuse' },
  'abuse.financial.desc': { hi: 'पैसे न देना, संपत्ति छीनना', en: 'Withholding money, seizing property' },
  'abuse.sexual': { hi: 'यौन हिंसा', en: 'Sexual Abuse' },
  'abuse.sexual.desc': { hi: 'जबरदस्ती, अनचाहा संपर्क', en: 'Forced acts, unwanted contact' },
  'abuse.neglect': { hi: 'उपेक्षा', en: 'Neglect' },
  'abuse.neglect.desc': { hi: 'खाना-पानी न देना, देखभाल न करना', en: 'Denial of food, care, basic needs' },

  // Step 3 - Description
  'desc.text': { hi: 'लिखकर बताएं', en: 'Write Description' },
  'desc.voice': { hi: 'आवाज़ में बताएं', en: 'Voice Recording' },
  'desc.placeholder': {
    hi: 'यहाँ अपनी बात लिखें... क्या हुआ, कब हुआ, कितनी बार हुआ',
    en: 'Write here... what happened, when, how often',
  },
  'desc.or': { hi: 'या', en: 'or' },

  // Voice Recorder
  'voice.start': { hi: 'रिकॉर्डिंग शुरू करें', en: 'Start Recording' },
  'voice.stop': { hi: 'रिकॉर्डिंग बंद करें', en: 'Stop Recording' },
  'voice.recording': { hi: 'रिकॉर्डिंग हो रही है...', en: 'Recording...' },
  'voice.play': { hi: 'सुनें', en: 'Play' },
  'voice.delete': { hi: 'हटाएं', en: 'Delete' },
  'voice.max': { hi: 'अधिकतम 2 मिनट', en: 'Max 2 minutes' },
  'voice.unsupported': {
    hi: 'आपका ब्राउज़र रिकॉर्डिंग को सपोर्ट नहीं करता',
    en: 'Your browser does not support recording',
  },
  'voice.permission': {
    hi: 'माइक्रोफ़ोन की अनुमति दें',
    en: 'Please allow microphone access',
  },

  // Step 4 - Review
  'review.title': { hi: 'अपनी शिकायत की समीक्षा करें', en: 'Review Your Complaint' },
  'review.edit': { hi: 'बदलें', en: 'Edit' },
  'review.name': { hi: 'नाम', en: 'Name' },
  'review.phone': { hi: 'फ़ोन', en: 'Phone' },
  'review.email': { hi: 'ईमेल', en: 'Email' },
  'review.abuseTypes': { hi: 'शिकायत का प्रकार', en: 'Type of Abuse' },
  'review.description': { hi: 'विवरण', en: 'Description' },
  'review.voiceNote': { hi: 'आवाज़ रिकॉर्डिंग', en: 'Voice Recording' },
  'review.voiceAttached': { hi: 'रिकॉर्डिंग संलग्न', en: 'Recording attached' },
  'review.notProvided': { hi: 'नहीं दिया गया', en: 'Not provided' },

  // Navigation
  'nav.next': { hi: 'आगे बढ़ें', en: 'Next' },
  'nav.back': { hi: 'पीछे जाएं', en: 'Back' },
  'nav.submit': { hi: 'शिकायत भेजें', en: 'Submit Complaint' },
  'nav.submitting': { hi: 'भेजा जा रहा है...', en: 'Submitting...' },

  // Validation
  'validation.nameRequired': { hi: 'नाम ज़रूरी है', en: 'Name is required' },
  'validation.phoneRequired': { hi: 'फ़ोन नंबर ज़रूरी है', en: 'Phone number is required' },
  'validation.phoneInvalid': { hi: 'सही 10 अंकों का नंबर डालें', en: 'Enter a valid 10-digit number' },
  'validation.emailInvalid': { hi: 'सही ईमेल डालें', en: 'Enter a valid email' },
  'validation.abuseRequired': { hi: 'कम से कम एक प्रकार चुनें', en: 'Select at least one type' },
  'validation.descRequired': {
    hi: 'विवरण लिखें या आवाज़ रिकॉर्ड करें',
    en: 'Write a description or record voice',
  },

  // Success / Error
  'submit.success': {
    hi: 'आपकी शिकायत सफलतापूर्वक भेज दी गई है। हम जल्द ही आपसे संपर्क करेंगे।',
    en: 'Your complaint has been submitted successfully. We will contact you soon.',
  },
  'submit.error': {
    hi: 'शिकायत भेजने में समस्या हुई। कृपया दोबारा कोशिश करें।',
    en: 'There was a problem submitting. Please try again.',
  },
  'submit.newComplaint': { hi: 'नई शिकायत दर्ज करें', en: 'File New Complaint' },
};

export function t(key: string, lang: Language): string {
  return translations[key]?.[lang] ?? key;
}
