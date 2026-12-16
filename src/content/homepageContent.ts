export type Language = 'en' | 'ar';

export type ClientMarkId =
  | 'mabda'
  | 'my-pajamas'
  | 'nawa-louz'
  | 'nafh'
  | 'calmera'
  | 'matt-studio';

export type ClientTokenShape = 'portrait' | 'landscape' | 'square' | 'tall';

export type DigitalCategoryId =
  | 'notebooks'
  | 'stories'
  | 'wallpapers'
  | 'games'
  | 'calendars';

export interface ClientLogoEntry {
  id: string;
  markId: ClientMarkId;
  name: string;
  swatchCode: string;
  logoSrc?: string;
  logoTreatment?: 'isolated-circle';
  shape: ClientTokenShape;
  bgColor: string;
  fgColor: string;
  accentColor: string;
  stripeAccent?: boolean;
}

export interface DigitalCategoryPreview {
  id: DigitalCategoryId;
  label: string;
  headline: string;
  body: string;
  deliveryNote: string;
  statusLabel: string;
  stageTone: 'cobalt' | 'gold' | 'crimson' | 'green' | 'ink';
  buttonBg: string;
  buttonText: string;
}

export interface HomepageCopy {
  brandName: string;
  introTagline: string;
  navMenuOpen: string;
  navMenuClose: string;
  nav: {
    intro: string;
    contact: string;
  };
  cursor: {
    explore: string;
    inspect: string;
    scroll: string;
    switch: string;
  };
  hero: {
    kicker: string;
    headlineLead: string;
    headlineAccent: string;
    lead: string;
    primaryCta: string;
    orbitText: string;
    logoAlt: string;
  };
  portal: {
    kicker: string;
    headline: string;
    statements: string[];
    subline: string;
  };
  clientsShowcase: {
    headline: string;
    selectedLabel: string;
    openClientAria: string;
    backToClientsLabel: string;
    prevClientLabel: string;
    nextClientLabel: string;
    inProgressTitle: string;
    inProgressBody: string;
    items: ClientLogoEntry[];
  };
  footer: {
    copyright: string;
    prototypeBadge: string;
    backToTop: string;
  };
}

export const HOMEPAGE_CONTENT: Record<Language, HomepageCopy> = {
  en: {
    brandName: 'Garage Studio',
    introTagline: 'Open for ideas',
    navMenuOpen: 'Open menu',
    navMenuClose: 'Close menu',
    nav: {
      intro: 'Overview',
      contact: 'Contact',
    },
    cursor: {
      explore: 'Explore',
      inspect: 'Open',
      scroll: 'Scroll',
      switch: 'Switch',
    },
    hero: {
      kicker: 'Garage Studio',
      headlineLead: 'Less template,',
      headlineAccent: 'more nerve, colour & play.',
      lead: 'Garage Studio is a home for custom creative projects, visual experiments, and original digital downloads.',
      primaryCta: 'Enter Studio',
      orbitText: 'GARAGE STUDIO · DESIGN · DIGITAL GOODS · CUSTOM WORK · ',
      logoAlt: 'Official Garage Studio monogram logo',
    },
    portal: {
      kicker: 'How We Think',
      headline: 'Nothing begins with a fixed answer.',
      statements: [
        'Every project has its own starting point.',
        'Sometimes it’s a clear idea, sometimes a small detail worth following,',
        'and sometimes a question that leads somewhere unexpected.',
      ],
      subline:
        'We pay attention to how things come together: the choices, the details, the way one element changes the meaning of another. We don’t believe every project needs to look or feel the same, or that good design has to follow what’s already familiar.\n\nWhat matters is that the final experience feels considered, has a character of its own, and leaves something behind beyond the moment it’s seen.',
    },
    clientsShowcase: {
      headline: 'Garage Clients',
      selectedLabel: 'SELECTED PROJECTS',
      openClientAria: 'View project for',
      backToClientsLabel: 'Back to Clients',
      prevClientLabel: 'Previous Client',
      nextClientLabel: 'Next Client',
      inProgressTitle: 'Project presentation in preparation',
      inProgressBody: 'Completed identity visuals and deliverables for this client will be published here soon.',
      items: [
        {
          id: 'client-mabda',
          markId: 'mabda',
          name: 'MABDA AI',
          swatchCode: '01 · SLATE MIST',
          logoSrc: '/assets/aistudio/logo_mabda_1377c253.PNG',
          logoTreatment: 'isolated-circle',
          shape: 'portrait',
          bgColor: '#DCE5EC',
          fgColor: '#2B1A12',
          accentColor: '#3B5F9E',
        },
        {
          id: 'client-my-pajamas',
          markId: 'my-pajamas',
          name: 'My Pajamas',
          swatchCode: '02 · LEMON PAJAMA',
          logoSrc: '/assets/my-pajamas/wordmark-transparent.png',
          shape: 'landscape',
          bgColor: '#FADD8B',
          fgColor: '#433838',
          accentColor: '#A4BDE0',
        },
        {
          id: 'client-nawa-louz',
          markId: 'nawa-louz',
          name: 'Nawa & Louz',
          swatchCode: '03 · ALMOND CREAM',
          logoSrc: '/assets/aistudio/nawa-louz-logo.png',
          shape: 'portrait',
          bgColor: '#EDE2D6',
          fgColor: '#3B2C1E',
          accentColor: '#DF8B99',
        },
        {
          id: 'client-nafh',
          markId: 'nafh',
          name: 'Nafh',
          swatchCode: '04 · ESPRESSO 4625',
          logoSrc: '/assets/aistudio/nafh-logo.png',
          shape: 'square',
          bgColor: '#4B2B1E',
          fgColor: '#F6F3E8',
          accentColor: '#C9C0A6',
        },
        {
          id: 'client-calimera',
          markId: 'calmera',
          name: 'Calimera Coffee',
          swatchCode: '05',
          logoSrc: '/assets/aistudio/calimera-logo.png',
          shape: 'portrait',
          bgColor: '#8298B0',
          fgColor: '#F6F3E8',
          accentColor: '#FAF6EE',
        },
        {
          id: 'client-matt-studio',
          markId: 'matt-studio',
          name: 'MATT STUDIO',
          swatchCode: '06 · DEEP SLATE',
          logoSrc: '/assets/matt-studio/matt-studio-logo.png',
          shape: 'tall',
          bgColor: '#283E40',
          fgColor: '#F1F1EE',
          accentColor: '#E5C5B5',
        },
      ],
    },
    footer: {
      copyright: '© Garage Studio',
      prototypeBadge: 'Made to stay curious.',
      backToTop: 'Back to top',
    },
  },
  ar: {
    brandName: 'ستوديو جراج',
    introTagline: 'مساحة للأفكار الحرة',
    navMenuOpen: 'افتح القائمة',
    navMenuClose: 'أغلق القائمة',
    nav: {
      intro: 'نظرة عامة',
      contact: 'تواصل معنا',
    },
    cursor: {
      explore: 'استكشف',
      inspect: 'افتح',
      scroll: 'مرّر',
      switch: 'بدّل',
    },
    hero: {
      kicker: 'ستوديو جراج',
      headlineLead: 'أبعد عن القوالب،',
      headlineAccent: 'أقرب للّون والجرأة واللعب.',
      lead: 'هنا تجتمع المشاريع المخصصة، والتجارب البصرية، والإصدارات الرقمية التي نصنعها في ستوديو جراج.',
      primaryCta: 'ادخل الاستوديو',
      orbitText: 'ستوديو جراج · تصميم · منتجات رقمية · مشاريع خاصة · ',
      logoAlt: 'الشعار الرسمي لستوديو جراج',
    },
    portal: {
      kicker: 'كيف نفكر',
      headline: 'لا شيء يبدأ بإجابة جاهزة.',
      statements: [
        'لكل مشروع نقطة انطلاق تخصّه.',
        'أحياناً يكون فكرة واضحة، وأحياناً تفصيلاً صغيراً يستحق المتابعة،',
        'وأحياناً سؤالاً يقود إلى مكان غير متوقّع.',
      ],
      subline:
        'ننتبه للطريقة التي تجتمع بها الأشياء: الاختيارات، والتفاصيل، وكيف يغيّر عنصرٌ واحد معنى عنصرٍ آخر. لا نؤمن بأن كل مشروع يجب أن يبدو أو يُشعر بالطريقة نفسها، ولا بأن التصميم الجيد لا بد أن يتبع ما هو مألوف سلفاً.\n\nما يهمّنا هو أن تبدو التجربة النهائية مدروسة، ولها شخصيتها الخاصة، وتترك أثراً يتجاوز لحظة مشاهدتها.',
    },
    clientsShowcase: {
      headline: 'عملاء قراج',
      selectedLabel: 'أعمال مختارة',
      openClientAria: 'عرض أعمال العميل',
      backToClientsLabel: 'العودة للعملاء',
      prevClientLabel: 'العميل السابق',
      nextClientLabel: 'العميل التالي',
      inProgressTitle: 'عرض المشروع قيد التجهيز',
      inProgressBody: 'ستُضاف لوحات وتفاصيل الهوية البصرية الخاصة بهذا العميل هنا فور اكتمالها.',
      items: [
        {
          id: 'client-mabda',
          markId: 'mabda',
          name: 'MABDA AI',
          swatchCode: '01 · SLATE MIST',
          logoSrc: '/assets/aistudio/logo_mabda_1377c253.PNG',
          logoTreatment: 'isolated-circle',
          shape: 'portrait',
          bgColor: '#DCE5EC',
          fgColor: '#2B1A12',
          accentColor: '#3B5F9E',
        },
        {
          id: 'client-my-pajamas',
          markId: 'my-pajamas',
          name: 'ماي بيجاماز',
          swatchCode: '02 · LEMON PAJAMA',
          logoSrc: '/assets/my-pajamas/wordmark-transparent.png',
          shape: 'landscape',
          bgColor: '#FADD8B',
          fgColor: '#433838',
          accentColor: '#A4BDE0',
        },
        {
          id: 'client-nawa-louz',
          markId: 'nawa-louz',
          name: 'نواة ولوز',
          swatchCode: '03 · ALMOND CREAM',
          logoSrc: '/assets/aistudio/nawa-louz-logo.png',
          shape: 'portrait',
          bgColor: '#EDE2D6',
          fgColor: '#3B2C1E',
          accentColor: '#DF8B99',
        },
        {
          id: 'client-nafh',
          markId: 'nafh',
          name: 'نفح',
          swatchCode: '04 · ESPRESSO 4625',
          logoSrc: '/assets/aistudio/nafh-logo.png',
          shape: 'square',
          bgColor: '#4B2B1E',
          fgColor: '#F6F3E8',
          accentColor: '#C9C0A6',
        },
        {
          id: 'client-calimera',
          markId: 'calmera',
          name: 'كاليميرا كوفي',
          swatchCode: '05',
          logoSrc: '/assets/aistudio/calimera-logo.png',
          shape: 'portrait',
          bgColor: '#8298B0',
          fgColor: '#F6F3E8',
          accentColor: '#FAF6EE',
        },
        {
          id: 'client-matt-studio',
          markId: 'matt-studio',
          name: 'مات ستوديو',
          swatchCode: '06 · DEEP SLATE',
          logoSrc: '/assets/matt-studio/matt-studio-logo.png',
          shape: 'tall',
          bgColor: '#283E40',
          fgColor: '#F1F1EE',
          accentColor: '#E5C5B5',
        },
      ],
    },
    footer: {
      copyright: '© ستوديو جراج',
      prototypeBadge: 'مساحة لا تتوقف عن التجريب.',
      backToTop: 'للأعلى',
    },
  },
};
