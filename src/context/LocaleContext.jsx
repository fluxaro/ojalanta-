import { createContext, useContext, useState, useCallback } from 'react';

// Exchange rates relative to USD
const RATES = {
  'USD $': { rate: 1,      symbol: '$', code: 'USD' },
  'NGN ₦': { rate: 1600,   symbol: '₦', code: 'NGN' },
  'GBP £': { rate: 0.79,   symbol: '£', code: 'GBP' },
  'EUR €': { rate: 0.92,   symbol: '€', code: 'EUR' },
};

const LANGUAGES = ['English', 'Yoruba', 'Igbo', 'Hausa'];

// ── Translations ──────────────────────────────────────────────────────────────
const TRANSLATIONS = {
  English: {
    // Nav
    home: 'Home', shop: 'Shop', stores: 'Stores', vendors: 'Vendors', categories: 'Categories',
    allVendors: 'All Vendors', sellOnOjalanta: 'Sell on Ojalanta',
    searchPlaceholder: 'Search for items...', search: 'Search',
    cart: 'Cart', hello: 'Hello,', signIn: 'Sign In',
    myAccount: 'My Account', vendorDashboard: 'Vendor Dashboard', signOut: 'Sign Out',
    // Hero
    tagline: 'The Best Place To Shop',
    heroTitle1: 'Buy From', heroTitle2: 'Trusted Local', heroTitle3: 'Vendors',
    heroDesc: 'Save up to 50% on select products. Discover quality items from verified independent sellers across Nigeria.',
    shopNow: 'Shop Now', browseVendors: 'Browse Vendors',
    products: 'Products', happyBuyers: 'Happy Buyers',
    // Sections
    flashDeals: 'Flash Deals', dealsEndsIn: 'Deals ends in',
    viewAll: 'View All',
    shopByCategory: 'Shop by Category', browse: 'Browse',
    bestSellers: 'Best Sellers', mostPopular: 'Most popular',
    featuredVendors: 'Featured Vendors', trustedSellers: 'Trusted sellers',
    newThisWeek: 'New This Week', justDropped: 'Just dropped',
    youMightAlsoLike: 'You Might Also Like', exploreMore: 'Explore more',
    visitStore: 'Visit Store',
    // Trust bar
    freeShipping: 'Free Shipping', freeShippingDesc: 'Orders over $50',
    securePayment: 'Secure Payment', securePaymentDesc: '100% secure payment',
    easyReturns: 'Easy Returns', easyReturnsDesc: '30 days return policy',
    support: '24/7 Support', supportDesc: 'Dedicated support',
    // Vendor / newsletter
    becomeVendor: 'Become a Vendor Today',
    becomeVendorDesc: 'Join our marketplace and reach millions of customers globally. Setup your store in minutes with zero upfront fees.',
    registerNow: 'Register Now', learnMore: 'Learn More',
    subscribeNewsletter: 'Subscribe to Newsletter',
    subscribeDesc: 'Get updates on latest products and deals.',
    emailPlaceholder: 'Email Address', subscribe: 'Subscribe',
    // Footer
    discover: 'Discover', customerCare: 'Customer Care', contactUs: 'Contact Us',
    myAccountLink: 'My Account', trackOrder: 'Track Order',
    returnsPolicy: 'Returns Policy', helpCenter: 'Help Center',
    vendorSignUp: 'Vendor Sign Up',
    footerDesc: 'Designed for comfort, built for trust — experience smarter shopping with innovative local vendors.',
    allRights: '© 2026 Ojalanta. All rights reserved.',
    privacy: 'Privacy Policy', terms: 'Terms & Conditions',
    // Cart
    yourCart: 'Your Cart', emptyCart: 'Your cart is empty',
    continueShopping: 'Continue Shopping', checkout: 'Checkout',
    orderSummary: 'Order Summary', subtotal: 'Subtotal',
    shipping: 'Shipping', total: 'Total', free: 'Free',
    remove: 'Remove', quantity: 'Quantity',
    // Auth
    welcomeBack: 'Welcome back', signInToContinue: 'Sign in to continue',
    emailAddress: 'Email Address', password: 'Password',
    forgotPassword: 'Forgot password?', noAccount: "Don't have an account?",
    createAccount: 'Create Account', alreadyHaveAccount: 'Already have an account?',
    fullName: 'Full Name', confirmPassword: 'Confirm Password',
    // Dashboard
    dashboard: 'Dashboard', orders: 'Orders', wishlist: 'Wishlist',
    settings: 'Settings', profile: 'Profile',
    // Product card
    outOfStock: 'Out of stock', addToCart: 'Add to Cart',
    // Cart extras
    saveForLater: 'Save for later', standardShipping: 'Standard Shipping',
    expressShipping: 'Express Shipping', deliveryAddress: 'Delivery Address',
    promoCode: 'Promo Code', estimatedTax: 'Estimated Tax',
    change: 'Change', apply: 'Apply', enterCode: 'Enter code',
    discountApplied: '10% discount applied!',
    businessDays35: '3–5 Business Days', businessDays12: '1–2 Business Days',
    shippingMethodFor: 'Shipping Method for',
  },

  Yoruba: {
    home: 'Ile', shop: 'Itaja', stores: 'Awọn Itaja', vendors: 'Awọn Olutaja', categories: 'Awọn Ẹka',
    allVendors: 'Gbogbo Olutaja', sellOnOjalanta: 'Ta lori Ojalanta',
    searchPlaceholder: 'Wa awọn nkan...', search: 'Wa',
    cart: 'Agbọn', hello: 'Ẹ káàbọ̀,', signIn: 'Wọlé',
    myAccount: 'Àkọọ́lẹ̀ Mi', vendorDashboard: 'Pánẹ̀lì Olutaja', signOut: 'Jáde',
    tagline: 'Ibi Ti O Dara Julọ Lati Ra',
    heroTitle1: 'Ra Lati', heroTitle2: 'Awọn Olutaja', heroTitle3: 'Agbegbe',
    heroDesc: 'Fipamọ to 50% lori awọn ọja ti a yan. Ṣawari awọn nkan didara lati ọdọ awọn olutaja ti a fọwọsi kọja Naijiria.',
    shopNow: 'Ra Bayi', browseVendors: 'Wo Awọn Olutaja',
    products: 'Awọn Ọja', happyBuyers: 'Awọn Onibara Idunnu',
    flashDeals: 'Awọn Adehun Iyara', dealsEndsIn: 'Adehun pari ni',
    viewAll: 'Wo Gbogbo',
    shopByCategory: 'Ra nipasẹ Ẹka', browse: 'Ṣawari',
    bestSellers: 'Awọn Ti O Ta Julọ', mostPopular: 'Olokiki Julọ',
    featuredVendors: 'Awọn Olutaja Pataki', trustedSellers: 'Awọn Olutaja Ti A Gbẹkẹle',
    newThisWeek: 'Tuntun Ọsẹ Yii', justDropped: 'Ṣẹṣẹ De',
    youMightAlsoLike: 'O Le Tun Fẹran', exploreMore: 'Ṣawari Siwaju',
    visitStore: 'Ṣabẹwo si Itaja',
    freeShipping: 'Gbigbe Ọfẹ', freeShippingDesc: 'Awọn aṣẹ lori $50',
    securePayment: 'Isanwo Ailewu', securePaymentDesc: 'Isanwo ailewu 100%',
    easyReturns: 'Ipadabọ Rọrun', easyReturnsDesc: 'Eto ipadabọ ọjọ 30',
    support: 'Atilẹyin 24/7', supportDesc: 'Atilẹyin iyasọtọ',
    becomeVendor: 'Di Olutaja Loni',
    becomeVendorDesc: 'Darapọ mọ ọja wa ki o de ọdọ awọn miliọnu onibara ni agbaye.',
    registerNow: 'Forukọsilẹ Bayi', learnMore: 'Kọ Siwaju',
    subscribeNewsletter: 'Forukọsilẹ fun Iroyin',
    subscribeDesc: 'Gba awọn imudojuiwọn lori awọn ọja ati awọn adehun tuntun.',
    emailPlaceholder: 'Adirẹsi Imeeli', subscribe: 'Forukọsilẹ',
    discover: 'Ṣawari', customerCare: 'Itọju Onibara', contactUs: 'Kan Si Wa',
    myAccountLink: 'Àkọọ́lẹ̀ Mi', trackOrder: 'Tọpinpin Aṣẹ',
    returnsPolicy: 'Eto Ipadabọ', helpCenter: 'Ile-iṣẹ Iranlọwọ',
    vendorSignUp: 'Forukọsilẹ Olutaja',
    footerDesc: 'Ti a ṣe fun itunu, ti a kọ fun igbẹkẹle — ni iriri rira ọlọgbọn pẹlu awọn olutaja agbegbe.',
    allRights: '© 2026 Ojalanta. Gbogbo ẹtọ wa ni ipamọ.',
    privacy: 'Eto Aṣiri', terms: 'Awọn Ofin & Ipo',
    yourCart: 'Agbọn Rẹ', emptyCart: 'Agbọn rẹ ṣofo',
    continueShopping: 'Tẹsiwaju Rira', checkout: 'Sanwo',
    orderSummary: 'Akopọ Aṣẹ', subtotal: 'Apao Kekere',
    shipping: 'Gbigbe', total: 'Lapapọ', free: 'Ọfẹ',
    remove: 'Yọ', quantity: 'Iye',
    welcomeBack: 'E kaabo', signInToContinue: 'Wọlé lati tẹsiwaju',
    emailAddress: 'Adirẹsi Imeeli', password: 'Ọrọ Aṣina',
    forgotPassword: 'Gbagbe ọrọ aṣina?', noAccount: 'Ko ni akọọlẹ?',
    createAccount: 'Ṣẹda Akọọlẹ', alreadyHaveAccount: 'Ti o ni akọọlẹ tẹlẹ?',
    fullName: 'Orukọ Kikun', confirmPassword: 'Jẹrisi Ọrọ Aṣina',
    dashboard: 'Pánẹ̀lì', orders: 'Awọn Aṣẹ', wishlist: 'Atokọ Ifẹ',
    settings: 'Eto', profile: 'Profaili',
    outOfStock: 'Ko si ni ọja', addToCart: 'Fi si Agbọn',
    saveForLater: 'Fi pamọ fun nigbamii', standardShipping: 'Gbigbe Deede',
    expressShipping: 'Gbigbe Iyara', deliveryAddress: 'Adirẹsi Ifijiṣẹ',
    promoCode: 'Koodu Igbega', estimatedTax: 'Owo-ori Ifojusona',
    change: 'Yipada', apply: 'Lo', enterCode: 'Tẹ koodu',
    discountApplied: 'Ẹdinwo 10% ti lo!',
    businessDays35: 'Ọjọ Iṣowo 3–5', businessDays12: 'Ọjọ Iṣowo 1–2',
    shippingMethodFor: 'Ọna Gbigbe fun',
  },

  Igbo: {
    home: 'Ụlọ', shop: 'Ahịa', stores: 'Ụlọ Ahịa', vendors: 'Ndị Ọrịa', categories: 'Ụdị',
    allVendors: 'Ndị Ọrịa Niile', sellOnOjalanta: 'Ree na Ojalanta',
    searchPlaceholder: 'Chọọ ihe...', search: 'Chọọ',
    cart: 'Ụgbọ', hello: 'Nnọọ,', signIn: 'Banye',
    myAccount: 'Akaụntụ M', vendorDashboard: 'Deshbọọdụ Ọrịa', signOut: 'Pụọ',
    tagline: 'Ebe Kachasị Mma Ịzụ Ahịa',
    heroTitle1: 'Zụọ Site na', heroTitle2: 'Ndị Ọrịa', heroTitle3: 'Obodo',
    heroDesc: 'Chekwaa ruo 50% na ngwaahịa a họọrọ. Chọpụta ihe dị mma site n\'aka ndị ọrịa emenyere n\'ofe Naịjirịa.',
    shopNow: 'Zụọ Ugbu a', browseVendors: 'Lee Ndị Ọrịa',
    products: 'Ngwaahịa', happyBuyers: 'Ndị Azụtara Ọ Dị Mma',
    flashDeals: 'Azụmahịa Ngwa Ngwa', dealsEndsIn: 'Azụmahịa ga-agwụ na',
    viewAll: 'Lee Niile',
    shopByCategory: 'Zụọ site na Ụdị', browse: 'Chọọ',
    bestSellers: 'Ndị Ọrịa Kachasị Mma', mostPopular: 'Ama Ama Kachasị',
    featuredVendors: 'Ndị Ọrịa Pụtara Ìhè', trustedSellers: 'Ndị Ọrịa A Tụkwasịrị Obi',
    newThisWeek: 'Ọhụrụ Izu a', justDropped: 'Ọ Bụ Ọhụrụ',
    youMightAlsoLike: 'Ị Nwere Ike Ịhụ Mma', exploreMore: 'Chọọ Ọzọ',
    visitStore: 'Gaa Ahịa',
    freeShipping: 'Nnyefe Efu', freeShippingDesc: 'Iwu karịa $50',
    securePayment: 'Ịkwụ Ụgwọ Nchekwa', securePaymentDesc: 'Ịkwụ ụgwọ nchekwa 100%',
    easyReturns: 'Nzaghachi Dị Mfe', easyReturnsDesc: 'Iwu nzaghachi ụbọchị 30',
    support: 'Nkwado 24/7', supportDesc: 'Nkwado pụrụ iche',
    becomeVendor: 'Bụrụ Ọrịa Taa',
    becomeVendorDesc: 'Sonye ahịa anyị wee ruo ndị ahịa nde n\'ụwa niile.',
    registerNow: 'Debanye Aha Ugbu a', learnMore: 'Mụtakwuo',
    subscribeNewsletter: 'Debanye Aha maka Akụkọ',
    subscribeDesc: 'Nweta mmelite na ngwaahịa na azụmahịa ọhụrụ.',
    emailPlaceholder: 'Adreesị Ozi-e', subscribe: 'Debanye Aha',
    discover: 'Chọpụta', customerCare: 'Nlekọta Ndị Ahịa', contactUs: 'Kpọtụrụ Anyị',
    myAccountLink: 'Akaụntụ M', trackOrder: 'Soro Iwu',
    returnsPolicy: 'Iwu Nzaghachi', helpCenter: 'Ebe Enyemaka',
    vendorSignUp: 'Debanye Aha Ọrịa',
    footerDesc: 'Emere maka ọdịmma, wuru maka ntụkwasị obi — nweta ahịa ọgụgụ isi na ndị ọrịa obodo.',
    allRights: '© 2026 Ojalanta. Ikike niile echekwara.',
    privacy: 'Iwu Nzuzo', terms: 'Usoro & Ọnọdụ',
    yourCart: 'Ụgbọ Gị', emptyCart: 'Ụgbọ gị dị efu',
    continueShopping: 'Gaa n\'ihu Ịzụ Ahịa', checkout: 'Kwụọ Ụgwọ',
    orderSummary: 'Nchịkọta Iwu', subtotal: 'Ngụkọta Obere',
    shipping: 'Nnyefe', total: 'Ngụkọta', free: 'Efu',
    remove: 'Wepu', quantity: 'Ọnụọgụ',
    welcomeBack: 'Nnọọ Ọzọ', signInToContinue: 'Banye iji gaa n\'ihu',
    emailAddress: 'Adreesị Ozi-e', password: 'Okwuntughe',
    forgotPassword: 'Chefuo okwuntughe?', noAccount: 'Enweghị akaụntụ?',
    createAccount: 'Mepụta Akaụntụ', alreadyHaveAccount: 'Nwere akaụntụ?',
    fullName: 'Aha Zuru Oke', confirmPassword: 'Nwetọ Okwuntughe',
    dashboard: 'Deshbọọdụ', orders: 'Iwu', wishlist: 'Ndepụta Ifunanya',
    settings: 'Ntọala', profile: 'Profaịlụ',
    outOfStock: 'Apụtaghị n\'ahịa', addToCart: 'Tinye na Ụgbọ',
    saveForLater: 'Chekwaa maka mgbe ọzọ', standardShipping: 'Nnyefe Ọkọlọtọ',
    expressShipping: 'Nnyefe Ngwa Ngwa', deliveryAddress: 'Adreesị Nnyefe',
    promoCode: 'Koodu Mgbasa', estimatedTax: 'Ụtụ Ọnụ Atụmatụ',
    change: 'Gbanwee', apply: 'Tinye', enterCode: 'Tinye koodu',
    discountApplied: 'Mbelata 10% etinyere!',
    businessDays35: 'Ụbọchị Ọrụ 3–5', businessDays12: 'Ụbọchị Ọrụ 1–2',
    shippingMethodFor: 'Ụzọ Nnyefe maka',
  },

  Hausa: {
    home: 'Gida', shop: 'Shago', stores: 'Shaguna', vendors: 'Masu Siyarwa', categories: 'Rukunoni',
    allVendors: 'Duk Masu Siyarwa', sellOnOjalanta: 'Sayar a Ojalanta',
    searchPlaceholder: 'Nemi kayayyaki...', search: 'Nema',
    cart: 'Kwando', hello: 'Sannu,', signIn: 'Shiga',
    myAccount: 'Asusuna', vendorDashboard: 'Dashboard na Mai Siyarwa', signOut: 'Fita',
    tagline: 'Mafi Kyawun Wuri Don Siya',
    heroTitle1: 'Saya Daga', heroTitle2: 'Masu Siyarwa', heroTitle3: 'Na Gida',
    heroDesc: 'Adana har kashi 50% akan kayayyaki da aka zaɓa. Gano kayayyaki masu inganci daga masu siyarwa da aka tabbatar a fadin Najeriya.',
    shopNow: 'Saya Yanzu', browseVendors: 'Duba Masu Siyarwa',
    products: 'Kayayyaki', happyBuyers: 'Masu Siya Masu Farin Ciki',
    flashDeals: 'Ciniki na Gaggawa', dealsEndsIn: 'Ciniki ya ƙare a',
    viewAll: 'Duba Duka',
    shopByCategory: 'Saya ta Rukuni', browse: 'Bincika',
    bestSellers: 'Mafi Kyawun Masu Siyarwa', mostPopular: 'Mafi Shahara',
    featuredVendors: 'Masu Siyarwa na Musamman', trustedSellers: 'Masu Siyarwa Amintattun',
    newThisWeek: 'Sabon Wannan Mako', justDropped: 'Yanzu Ya Zo',
    youMightAlsoLike: 'Kuna Iya Son', exploreMore: 'Bincika Ƙari',
    visitStore: 'Ziyarci Shago',
    freeShipping: 'Jigilar Kyauta', freeShippingDesc: 'Oda sama da $50',
    securePayment: 'Biyan Kuɗi Mai Aminci', securePaymentDesc: 'Biyan kuɗi mai aminci 100%',
    easyReturns: 'Dawowar Sauƙi', easyReturnsDesc: 'Manufar dawowar kwana 30',
    support: 'Tallafi 24/7', supportDesc: 'Tallafi na musamman',
    becomeVendor: 'Zama Mai Siyarwa Yau',
    becomeVendorDesc: 'Shiga kasuwarmu ka kai ga miliyoyin abokan ciniki a duniya.',
    registerNow: 'Yi Rajista Yanzu', learnMore: 'Ƙara Koyo',
    subscribeNewsletter: 'Yi Rajista don Labarai',
    subscribeDesc: 'Sami sabuntawa akan kayayyaki da ciniki na ƙarshe.',
    emailPlaceholder: 'Adireshin Imel', subscribe: 'Yi Rajista',
    discover: 'Gano', customerCare: 'Kula da Abokin Ciniki', contactUs: 'Tuntuɓe Mu',
    myAccountLink: 'Asusuna', trackOrder: 'Bi Oda',
    returnsPolicy: 'Manufar Dawowar', helpCenter: 'Cibiyar Taimako',
    vendorSignUp: 'Rajista Mai Siyarwa',
    footerDesc: 'An ƙera don jin daɗi, an gina don amana — sami ƙwarewar siya mai hankali tare da masu siyarwa na gida.',
    allRights: '© 2026 Ojalanta. Duk haƙƙoƙi an kiyaye su.',
    privacy: 'Manufar Sirri', terms: 'Sharuɗɗa & Yanayi',
    yourCart: 'Kwandonka', emptyCart: 'Kwandonka yana fanko',
    continueShopping: 'Ci gaba da Siya', checkout: 'Biya',
    orderSummary: 'Taƙaitaccen Oda', subtotal: 'Ƙaramin Jimla',
    shipping: 'Jigilar Kaya', total: 'Jimla', free: 'Kyauta',
    remove: 'Cire', quantity: 'Adadi',
    welcomeBack: 'Barka da Dawowar', signInToContinue: 'Shiga don ci gaba',
    emailAddress: 'Adireshin Imel', password: 'Kalmar Sirri',
    forgotPassword: 'Manta kalmar sirri?', noAccount: 'Ba ku da asusun?',
    createAccount: 'Ƙirƙiri Asusun', alreadyHaveAccount: 'Kuna da asusun?',
    fullName: 'Cikakken Suna', confirmPassword: 'Tabbatar da Kalmar Sirri',
    dashboard: 'Dashboard', orders: 'Oda', wishlist: 'Jerin Buƙata',
    settings: 'Saiti', profile: 'Bayani',
    outOfStock: 'Ba a samu', addToCart: 'Ƙara zuwa Kwando',
    saveForLater: 'Ajiye don daga baya', standardShipping: 'Jigilar Yau da Kullum',
    expressShipping: 'Jigilar Gaggawa', deliveryAddress: 'Adireshin Isar da Kaya',
    promoCode: 'Lambar Tallace-tallace', estimatedTax: 'Haraji da Aka Kiyasta',
    change: 'Canza', apply: 'Aiwatar', enterCode: 'Shigar da lambar',
    discountApplied: 'An yi rangwame 10%!',
    businessDays35: 'Kwanaki 3–5 na Kasuwanci', businessDays12: 'Kwanaki 1–2 na Kasuwanci',
    shippingMethodFor: 'Hanyar Jigilar Kaya don',
  },
};

const LocaleContext = createContext(null);

export function LocaleProvider({ children }) {
  const [currency, setCurrency] = useState('NGN ₦');
  const [language, setLanguage] = useState('English');

  const { rate, symbol, code } = RATES[currency] || RATES['USD $'];

  /** Convert a USD price to the selected currency and format it */
  const fmt = useCallback((usdPrice) => {
    if (usdPrice == null || isNaN(usdPrice)) return `${symbol}0`;
    const { rate: r, symbol: s, code: c } = RATES[currency] || RATES['USD $'];
    const converted = usdPrice * r;
    const formatted = c === 'NGN'
      ? Math.round(converted).toLocaleString()
      : converted.toFixed(2);
    return `${s}${formatted}`;
  }, [currency]);

  /** Translate a key using the current language */
  const t = useCallback((key) => {
    return TRANSLATIONS[language]?.[key] ?? TRANSLATIONS.English[key] ?? key;
  }, [language]);

  return (
    <LocaleContext.Provider value={{ currency, setCurrency, language, setLanguage, fmt, t, symbol, rate, code, RATES, LANGUAGES }}>
      {children}
    </LocaleContext.Provider>
  );
}

export const useLocale = () => {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx;
};
