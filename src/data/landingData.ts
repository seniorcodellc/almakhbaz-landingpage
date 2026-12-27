/** Resolves a file in /public/assets (respects Vite's base path). */
export const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

export const nav = [
  { label: 'المميزات', href: '#features' },
  { label: 'إزاي بيشتغل', href: '#how' },
  { label: 'التخصصات', href: '#specialties' },
  { label: 'الأسعار', href: '#pricing' },
  { label: 'أسئلة شائعة', href: '#faq' },
  { label: 'تواصل معانا', href: '#contact' },
] as const;

export const heroBadges = ['Android و iPhone', 'دفع بمحافظ الموبايل', 'كله بالعربي'] as const;

/** Mock app screen shown inside the phone (first item sits on the right). */
export const phoneCategories = ['خباز بلدي', 'أفرنجي', 'فني فرن', 'تحميص'] as const;
export const phoneWorkers = [
  { name: 'سيد عبد الرحمن', role: 'خباز بلدي · الجيزة', rating: '٤٫٩' },
  { name: 'أحمد فتحي', role: 'خباز أفرنجي · القاهرة', rating: '٤٫٨' },
  { name: 'مصطفى حسن', role: 'فني فرن · الإسكندرية', rating: '٤٫٧' },
] as const;

/** Right-to-left, row by row (first card is the top-right one). */
export const features = [
  { icon: 'feature-media.svg', title: 'شغل بالصور والفيديو', text: 'كل عامل بيرفع صور وفيديوهات من شغله، فتشوف مستواه قبل ما تكلمه.' },
  { icon: 'feature-specialties.svg', title: '١٣ تخصص أفران', text: 'من الخباز البلدي والأفرنجي لحد فنيين أفران المعادن والزجاج والخزف.' },
  { icon: 'feature-rating.svg', title: 'الأعلى تقييماً قدامك', text: 'الرئيسية بتعرضلك العمال الأعلى تقييماً، والبحث بالتخصص والمنطقة.' },
  { icon: 'feature-wallet.svg', title: 'دفع بمحفظة موبايلك', text: 'فودافون كاش، اتصالات كاش أو أورنج كاش. حوّل وارفع صورة التحويل.' },
  { icon: 'feature-map.svg', title: 'متابعة على الخريطة', text: 'العامل بيشارك موقعه بموافقته وهو جاي، وإنت تتابعه لحد ما يوصل.' },
  { icon: 'feature-app.svg', title: 'تطبيق واحد للطرفين', text: 'صاحب الفرن والعامل في نفس التطبيق، وكل حساب ليه شاشاته.' },
] as const;

export const howItWorksGroups = [
  {
    kicker: 'لو عندك فرن',
    title: 'صاحب الفرن',
    steps: [
      { title: 'سجّل فرنك', text: 'اسمك، اسم الفرن ونوعه (بلدي أو أفرنجي)، صورته، وحدد موقعه على الخريطة.' },
      { title: 'دوّر على الصنايعي', text: 'اختار التخصص وشوف الأعلى تقييماً وصور وفيديوهات شغلهم.' },
      { title: 'افتح بيانات التواصل', text: 'ادفع عمولة التطبيق بمحفظة موبايلك وارفع صورة التحويل.' },
      { title: 'كلّمه وتابع وصوله', text: 'اتصل بيه على طول، وتابعه على الخريطة وهو جاي الفرن.' },
    ],
  },
  {
    kicker: 'لو بتدوّر على شغل',
    title: 'عامل أو فني الفرن',
    steps: [
      { title: 'سجّل ببياناتك', text: 'اسمك، رقمك، عنوانك، تخصصك، صورتك وصورة البطاقة.' },
      { title: 'اشترك شهري أو سنوي', text: 'ادفع بمحفظة موبايلك، واشتراكك يتفعّل بعد مراجعة التحويل.' },
      { title: 'ارفع شغلك', text: 'صور وفيديوهات تخلّي أصحاب الأفران يشوفوا مستواك.' },
      { title: 'شوف الأفران وكلّمها', text: 'تصفّح كل الأفران وشوف بيانات تواصل أصحابها.' },
    ],
  },
] as const;

/** First chip is the right-most one. */
export const specialties = [
  'عامل فرن',
  'خباز أفرنجي',
  'خباز بلدي',
  'مشغل أفران مخبوزات',
  'عامل أفران تحميص',
  'عامل أفران الزجاج',
  'عامل أفران الخزف والصيني',
  'عامل أفران الطوب الحراري',
  'مشغل فرن تجفيف الأخشاب',
  'مشغل أفران المعادن',
  'عامل فرن تسخين المعادن',
  'عامل فرن صهر',
  'فني فرن',
] as const;

/** First plan sits on the right. Prices are placeholders from the design. */
export const plans = [
  {
    name: 'اشتراك العامل الشهري',
    price: '[سعر الشهر]',
    unit: 'ج.م كل شهر',
    featured: false,
    perks: ['ملفك يظهر في البحث', 'بيانات تواصل كل الأفران', 'رفع صور وفيديوهات'],
  },
  {
    name: 'اشتراك العامل السنوي',
    price: '[سعر السنة]',
    unit: 'ج.م كل سنة',
    featured: true,
    perks: ['كل مميزات الشهري', '١٢ شهر بدفعة واحدة', 'تجديد من التطبيق'],
  },
  {
    name: 'عمولة صاحب الفرن',
    price: '[قيمة العمولة]',
    unit: 'ج.م لكل عامل',
    featured: false,
    perks: ['بتدفع لما تحب تتواصل بس', 'رقم العامل وعنوانه', 'متابعة وصوله على الخريطة'],
  },
] as const;

export const faqs = [
  {
    q: 'إزاي بدفع؟',
    a: 'بتحوّل المبلغ على رقم محفظة التطبيق من فودافون كاش أو اتصالات كاش أو أورنج كاش، وترفع صورة التحويل. بعد المراجعة بيتفعّل اشتراكك أو بتتفتحلك بيانات التواصل.',
  },
  { q: 'هل التطبيق بيحدد الأجر؟', a: 'لأ. المخبز وسيلة ربط وتواصل، والاتفاق على الشغل والأجر بيتم بين صاحب الفرن والعامل مباشرة.' },
  { q: 'مين بيشوف موقع العامل؟', a: 'صاحب الفرن اللي العامل رايحله بس، وبعد موافقة العامل. المشاركة بتقف أول ما يأكد الوصول أو يوقفها بنفسه.' },
  { q: 'ليه بتطلبوا صورة البطاقة من العامل؟', a: 'عشان نتأكد من هوية العامل قبل ما ملفه يظهر لأصحاب الأفران.' },
  { q: 'التطبيق متاح على إيه؟', a: 'على موبايلات Android و iPhone.' },
] as const;

/** Contact + store links are placeholders in the design — replace with real values. */
export const contact = {
  whatsapp: { value: '[رقم واتساب الدعم]', href: '#' },
  facebook: { value: '[رابط صفحة فيسبوك]', href: '#' },
};
export const stores = {
  appStore: { label: 'App Store · [رابط التحميل]', href: '#' },
  googlePlay: { label: 'Google Play · [رابط التحميل]', href: '#' },
};
export const footerLinks = [
  { label: 'سياسة الخصوصية', href: '#' },
  { label: 'الشروط والأحكام', href: '#' },
  { label: 'تواصل معانا', href: '#contact' },
] as const;
export const copyright = '© [السنة] المخبز. كل الحقوق محفوظة.';
