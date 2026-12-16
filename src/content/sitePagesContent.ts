import type { Language } from './homepageContent';

export type PageRoute = 'home' | 'intro' | 'contact';

export type PresentationMode =
  | 'spatial-identity'
  | 'editorial-gallery'
  | 'calimera-coffee'
  | 'matt-studio';

export interface ProjectGalleryItem {
  id: string;
  tabLabel: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ClientWorkShowcase {
  id: string;
  clientId: string;
  categoryLabel: string;
  presentationMode: PresentationMode;
  title: string;
  titleIsRtl?: boolean;
  oneLiner: string;
  galleryShowcase: {
    items: ProjectGalleryItem[];
    zoomHint: string;
    closeLabel: string;
    specs?: {
      typeLabel: string;
      typeValue: string;
      industryLabel: string;
      industryValue: string;
      directionLabel: string;
      directionValue: string;
      paletteLabel: string;
      palette: { label: string; hex: string }[];
    };
  };
}

export interface SitePagesCopy {
  common: {
    backHome: string;
  };
  intro: {
    brandLineOne: string;
    brandLineTwo: string;
    backToHomeAria: string;
    navLinks: { id: 'contact'; label: string }[];
    statement: string;
    projectImages: {
      col1: { src: string; alt: string };
      col2Top: { src: string; alt: string };
      col2Bottom: { src: string; alt: string };
      col3: { src: string; alt: string };
      col4Top: { src: string; alt: string };
      col4Bottom: { src: string; alt: string };
    };
  };
  clientWorks: ClientWorkShowcase[];
  contact: {
    kicker: string;
    headline: string;
    lead: string;
    form: {
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      filesLabel: string;
      filesHint: string;
      filesLimits: string;
      filesButton: string;
      removeFile: string;
      submitBtn: string;
      errorRequired: string;
      errorEmail: string;
      errorFileTooLarge: string;
      successTitle: string;
      successBody: string;
      deliveryPendingNote: string;
      resetBtn: string;
    };
    instagram: {
      kicker: string;
      headline: string;
      body: string;
      profileUrl: string;
      handleDisplay: string;
      openInstagramLabel: string;
      copyTemplateBtn: string;
      copiedLabel: string;
      dmTemplate: string;
    };
  };
}

export const SITE_PAGES_CONTENT: Record<Language, SitePagesCopy> = {
  en: {
    common: {
      backHome: 'Back to Home',
    },
    intro: {
      brandLineOne: 'GARAGE',
      brandLineTwo: 'STUDIO',
      backToHomeAria: 'Return to Garage Studio homepage',
      navLinks: [{ id: 'contact', label: 'contact' }],
      statement:
        'Garage Studio exists somewhere between an idea and the shape it eventually takes. A space for visual identities, digital releases, and interactive experiences. Some are made in response to a brief, others begin with nothing but curiosity. Different beginnings, different directions, each finding its own way onto the screen.',
      projectImages: {
        col1: {
          src: '/assets/aistudio/IMG_4411_e5a4cf6a.PNG',
          alt: 'Painted poolside red striped picnic blanket with bread, watermelon, olives, playing cards, and drinks beside turquoise water',
        },
        col2Top: {
          src: '/assets/aistudio/editorial-ref-2-music.png',
          alt: 'Ink line drawing of musicians and figures gathered together',
        },
        col2Bottom: {
          src: '/assets/aistudio/IMG_4407_86e072f8.PNG',
          alt: 'Painted cream cafe table with a green bottle, yellow flower, glasses, olives, butter shell, and toasted bread against teal sky',
        },
        col3: {
          src: '/assets/aistudio/IMG_4410.PNG_a921b299.png',
          alt: 'Painted sky-blue table with sushi plate, chopsticks, pink sake carafe, and cherry blossom branches in an olive vase against red and white stripes',
        },
        col4Top: {
          src: '/assets/aistudio/IMG_4405_0d592f7d.PNG',
          alt: 'Vibrant yellow tabletop painting with red vase, whole fish, pasta plate, Sriracha bottle, and striped backdrop',
        },
        col4Bottom: {
          src: '/assets/aistudio/IMG_4408_4bcf18f6.PNG',
          alt: 'Pink painted tabletop with a white plate holding two blue sardines, a lemon wedge, and yellow-handled fork and knife',
        },
      },
    },
    clientWorks: [
      {
        id: 'mabda-ai-identity',
        clientId: 'client-mabda',
        categoryLabel: 'Visual & Spatial Identity',
        presentationMode: 'spatial-identity',
        title: 'MABDA AI',
        titleIsRtl: false,
        oneLiner:
          'Half-brain circuit emblem and letterspaced wordmark applied across architectural office entrance signage, hardcover notebook, ceramic mug, and natural canvas tote bag.',
        galleryShowcase: {
          zoomHint: 'Inspect visual',
          closeLabel: 'Close',
          items: [
            {
              id: 'entrance-hero',
              tabLabel: '01 · Office Entrance Signage',
              title: 'Architectural Office Entrance',
              caption:
                'Raised matte charcoal lettering and dual-tone brain-circuit emblem mounted on cream plaster at the main glass entrance.',
              imageSrc: '/assets/mabda/entrance-hero.jpg',
              imageAlt:
                'MABDA 3D matte charcoal and slate-blue wall signage installed along a sunlit cream plaster office entrance corridor beside frosted glass double doors',
            },
            {
              id: 'signage-detail',
              tabLabel: '02 · Signage Detail',
              title: 'Dimensional Signage Relief Study',
              caption:
                'Oblique detail revealing standoff depth and raking morning sunlight across warm textured plaster.',
              imageSrc: '/assets/mabda/signage-detail.jpg',
              imageAlt:
                'Oblique architectural close-up of the raised 3D MABDA emblem and charcoal lettering illuminated by diagonal sunlight on textured plaster wall',
            },
            {
              id: 'notebook',
              tabLabel: '03 · Hardcover Notebook',
              title: 'Matte Black Hardcover Notebook',
              caption:
                'Silver foil brain-circuit mark debossed onto textured matte charcoal cloth.',
              imageSrc: '/assets/aistudio/mabda-ai-notebook.png',
              imageAlt:
                'Matte black MABDA AI hardcover notebook with metallic silver brain circuit emblem under dramatic directional lighting',
            },
            {
              id: 'mug',
              tabLabel: '04 · Ceramic Mug',
              title: 'Matte Ceramic Mug',
              caption:
                'Minimal white ceramic profile balancing hairline detail with open negative space.',
              imageSrc: '/assets/aistudio/mabda-ai-mug_82b2d668.png',
              imageAlt: 'White ceramic mug imprinted with the MABDA AI logo under warm light',
            },
            {
              id: 'tote',
              tabLabel: '05 · Canvas Tote',
              title: 'Natural Cotton Tote Bag',
              caption: 'Unbleached cotton bag printed with the crisp line-art emblem and wordmark.',
              imageSrc: '/assets/aistudio/mabda-ai-tote_4d935c6b.png',
              imageAlt: 'Natural cream canvas tote bag featuring the MABDA AI logo',
            },
          ],
        },
      },
      {
        id: 'my-pajamas-identity',
        clientId: 'client-my-pajamas',
        categoryLabel: 'Complete Brand Identity Redesign',
        presentationMode: 'editorial-gallery',
        title: 'My Pajamas · ماي بيجاماز',
        titleIsRtl: false,
        oneLiner:
          'Complete brand identity redesign for a women’s and children’s sleepwear store — wordmark, monogram, color direction, shopping bags, and store stationery.',
        galleryShowcase: {
          zoomHint: 'Inspect visual',
          closeLabel: 'Close',
          specs: {
            typeLabel: 'Project Type',
            typeValue: 'Complete Brand Identity Redesign',
            industryLabel: 'Industry',
            industryValue: 'Women’s & Children’s Sleepwear',
            directionLabel: 'Creative Direction',
            directionValue: 'Artistic & Playful',
            paletteLabel: 'Brand Palette',
            palette: [
              { label: 'Lemon', hex: '#FADD8B' },
              { label: 'Sky', hex: '#A4BDE0' },
              { label: 'Cream', hex: '#F8F1E7' },
              { label: 'Charcoal', hex: '#433838' },
            ],
          },
          items: [
            {
              id: 'bags-pair',
              tabLabel: '01 · Shopping Bags',
              title: 'Dual Shopping Bags',
              caption:
                'Lemon-yellow and sky-blue paper bags featuring the script wordmark, mp monogram, and looping ribbon graphic.',
              imageSrc: '/assets/my-pajamas/page-3.png',
              imageAlt:
                'Two My Pajamas shopping bags in lemon yellow and sky blue with braided coral handles',
            },
            {
              id: 'primary-wordmark',
              tabLabel: '02 · Wordmark',
              title: 'Primary Script Wordmark',
              caption: 'Full handwritten-style wordmark set on the brand’s lemon-yellow surface.',
              imageSrc: '/assets/my-pajamas/page-1.png',
              imageAlt:
                'My Pajamas primary dark charcoal wordmark centered on lemon yellow background',
            },
            {
              id: 'lockup-monogram',
              tabLabel: '03 · Lockup & Monogram',
              title: 'Stacked Wordmark & mp Mark',
              caption:
                'Two-line lockup on warm cream paired with the standalone mp monogram on sky blue.',
              imageSrc: '/assets/my-pajamas/page-2.png',
              imageAlt:
                'Split board showing stacked my pajamas mark on cream and mp monogram on sky blue',
            },
            {
              id: 'bag-plinth',
              tabLabel: '04 · Packaging Composition',
              title: 'Bag Construction & Gusset',
              caption:
                'Yellow front panel joined with a sky-blue side gusset and braided cord handles.',
              imageSrc: '/assets/my-pajamas/page-4.png',
              imageAlt:
                'My Pajamas yellow and sky-blue shopping bag standing on a pale blue plinth',
            },
            {
              id: 'bag-detail',
              tabLabel: '05 · Tactile Details',
              title: 'Paper Texture & Braided Cord',
              caption:
                'Close view of the uncoated paper grain, rope handle eyelet, and ribbon linework.',
              imageSrc: '/assets/my-pajamas/page-5.png',
              imageAlt:
                'Macro split view of textured yellow paper with coral cord and sky-blue mp bag print',
            },
            {
              id: 'stationery-stack',
              tabLabel: '06 · Business Cards',
              title: 'Store Stationery Stack',
              caption:
                'Double-sided cards matching the yellow wordmark front with sky-blue contact details on reverse.',
              imageSrc: '/assets/my-pajamas/page-6.png',
              imageAlt:
                'Printed My Pajamas yellow and sky-blue business cards resting on textured cream paper',
            },
            {
              id: 'stationery-spec',
              tabLabel: '07 · Print Spec',
              title: 'Card Front & Reverse Layout',
              caption:
                '90 × 54 mm flat layout balancing the ribbon motif with contact information.',
              imageSrc: '/assets/my-pajamas/page-7.png',
              imageAlt: '90 by 54 mm double-sided business card layout for My Pajamas',
            },
          ],
        },
      },
      {
        id: 'calimera-coffee-identity',
        clientId: 'client-calimera',
        categoryLabel: 'Brand Identity & Packaging',
        presentationMode: 'calimera-coffee',
        title: 'Calimera Coffee',
        titleIsRtl: false,
        oneLiner:
          'Playful coastal-inspired coffee identity blending rounded typography, sunlit porcelain & cornflower hues, stickers, cups, and pastry packaging.',
        galleryShowcase: {
          zoomHint: 'Inspect visual',
          closeLabel: 'Close',
          items: [
            {
              id: 'calimera-cups-sunlit',
              tabLabel: '01 · Paper Cups',
              title: 'Hot Paper Cups',
              caption: 'Sunlit striped paper cups with rounded calimera wordmark.',
              imageSrc: '/assets/calimera/page-2.png',
              imageAlt:
                'Two Calimera Coffee hot paper cups with butter yellow and cornflower blue stripes in morning sunlight',
            },
            {
              id: 'calimera-wordmark',
              tabLabel: '02 · Wordmark',
              title: 'Primary Wordmark',
              caption: 'Soft plum rounded logotype on warm porcelain cream.',
              imageSrc: '/assets/calimera/page-1.png',
              imageAlt: 'Primary dark plum Calimera wordmark centered on warm porcelain cream',
            },
            {
              id: 'calimera-stickers',
              tabLabel: '03 · Brand Stickers',
              title: 'Stickers & C Emblem',
              caption: 'Editorial matte die-cut vinyl stickers in natural daylight.',
              imageSrc: '/assets/calimera/page-5-stickers.jpg',
              imageAlt:
                'Calimera Coffee matte die-cut vinyl stickers photographed on mist-blue surface and cream cardstock in warm morning sunlight',
            },
            {
              id: 'calimera-carry-bag',
              tabLabel: '04 · Takeaway Bag',
              title: 'Cafe Takeaway Bag',
              caption: 'Die-cut fold-over paper carry bag with striped flap and rounded calimera mark.',
              imageSrc: '/assets/calimera/page-4-carry-bag.jpg',
              imageAlt:
                'Hand holding Calimera Coffee fold-over paper takeaway carry bag with butter yellow stripes and rounded wordmark in warm sunlight',
            },
            {
              id: 'calimera-pastry-boxes',
              tabLabel: '05 · Pastry Boxes',
              title: 'Stacked Pastry Boxes',
              caption: 'Porcelain cream and cornflower blue bakery boxes sized for cafe service.',
              imageSrc: '/assets/calimera/page-4-pastry-boxes.jpg',
              imageAlt:
                'Two stacked Calimera Coffee rectangular cafe pastry boxes in porcelain cream and cornflower blue on warm studio surface',
            },
            {
              id: 'calimera-iced-cup',
              tabLabel: '06 · Cold Beverage',
              title: 'Iced Coffee Cup',
              caption: 'Clear cold cup detailed with crisp vertical striped linework.',
              imageSrc: '/assets/calimera/page-6.png',
              imageAlt:
                'Clear iced Americano cup featuring white Calimera wordmark and vertical brand stripes',
            },
          ],
        },
      },
      {
        id: 'matt-studio-inquiry',
        clientId: 'client-matt-studio',
        categoryLabel: 'Web Experience & Client Inquiry System',
        presentationMode: 'matt-studio',
        title: 'MATT STUDIO',
        titleIsRtl: false,
        oneLiner:
          'Bilingual EN / FIL tattoo inquiry portal built for a Jeddah studio — pairing a calm intake form with direct WhatsApp message handoff and Instagram integration.',
        galleryShowcase: {
          zoomHint: 'Inspect visual',
          closeLabel: 'Close',
          items: [
            {
              id: 'matt-studio-emblem',
              tabLabel: '01 · Studio Emblem',
              title: 'MATT STUDIO Emblem',
              caption: 'Circular studio seal in muted slate-teal and warm cream.',
              imageSrc: '/assets/matt-studio/matt-studio-logo.png',
              imageAlt: 'MATT STUDIO circular tattoo studio emblem',
            },
          ],
        },
      },
    ],
    contact: {
      kicker: 'Contact',
      headline: 'Send a note or say hi on Instagram.',
      lead: 'Use the form below to tell us what you’re thinking about, or message us directly at @grg.studio.co.',
      form: {
        emailLabel: 'Email',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: "What's this about?",
        messageLabel: 'Message / Project Requirements',
        messagePlaceholder: 'Tell us what you have in mind...',
        filesLabel: 'Attachments (optional)',
        filesHint: "Share anything you'd like us to see.",
        filesLimits: 'Images, PDFs, or documents · up to 10 MB per file',
        filesButton: 'Add Files',
        removeFile: 'Remove',
        submitBtn: 'Send Message',
        errorRequired: 'Please fill in your email, subject, and message.',
        errorEmail: 'Please check that your email address looks valid.',
        errorFileTooLarge: 'One or more files exceed the 10 MB limit.',
        successTitle: "Thanks for reaching out! We'll be in touch soon.",
        successBody: 'Your message and attachments passed validation.',
        deliveryPendingNote:
          'Note: Email routing is being connected to the official studio inbox. For immediate replies right now, feel free to reach out on Instagram.',
        resetBtn: 'Write Another Message',
      },
      instagram: {
        kicker: 'Instagram DM',
        headline: 'Prefer a quick DM?',
        body: 'Message Garage Studio straight from our official Instagram account, or copy a starter message below.',
        profileUrl:
          'https://www.instagram.com/grg.studio.co?knvt=d3lvYmI3YWI5MGM0&utm_source=qr',
        handleDisplay: '@grg.studio.co',
        openInstagramLabel: 'Open @grg.studio.co',
        copyTemplateBtn: 'Copy Intro Note',
        copiedLabel: 'Copied',
        dmTemplate: "Hi Garage Studio! I'd love to talk about a creative project.",
      },
    },
  },
  ar: {
    common: {
      backHome: 'العودة للرئيسية',
    },
    intro: {
      brandLineOne: 'ستوديو',
      brandLineTwo: 'جراج',
      backToHomeAria: 'العودة إلى الصفحة الرئيسية لستوديو جراج',
      navLinks: [{ id: 'contact', label: 'تواصل معنا' }],
      statement:
        'يعيش ستوديو جراج في المسافة ما بين الفكرة والشكل الذي تأخذه في النهاية. مساحة للهويات البصرية، والإصدارات الرقمية، والتجارب التفاعلية. بعضها يولد استجابةً لموجزٍ محدّد، وبعضها يبدأ بفضولٍ خالص لا أكثر. بدايات مختلفة، واتجاهات متفرّقة، يجد كلٌّ منها طريقه الخاص نحو الشاشة.',
      projectImages: {
        col1: {
          src: '/assets/aistudio/IMG_4411_e5a4cf6a.PNG',
          alt: 'لوحة مرسومة لغطاء نزهة مخطط بالأحمر بجانب المسبح مع خبز وبطيخ وزيتون وأوراق لعب ومشروبات',
        },
        col2Top: {
          src: '/assets/aistudio/editorial-ref-2-music.png',
          alt: 'رسم خطي بالحبر الأسود لمجموعة أشخاص يعزفون الموسيقى',
        },
        col2Bottom: {
          src: '/assets/aistudio/IMG_4407_86e072f8.PNG',
          alt: 'لوحة لطاولة قهوة كريمية عليها زجاجة خضراء وزهرة صفراء وكؤوس وخبز وزيتون أمام سماء تركوازية',
        },
        col3: {
          src: '/assets/aistudio/IMG_4410.PNG_a921b299.png',
          alt: 'لوحة لطاولة زرقاء سماوية تضم طبق سوشي وعيدان طعام وإبريقاً وردياً ومزهرية زيتونية بأغصان مزهرة أمام خطوط حمراء وبيضاء',
        },
        col4Top: {
          src: '/assets/aistudio/IMG_4405_0d592f7d.PNG',
          alt: 'لوحة لطاولة صفراء زاهية تضم مزهرية حمراء وأطباقاً متفرقة وزجاجة صلصة وسيارة برتقالية صغيرة',
        },
        col4Bottom: {
          src: '/assets/aistudio/IMG_4408_4bcf18f6.PNG',
          alt: 'لوحة على خلفية وردية لطبق أبيض فيه سمكتان زرقاوان وشريحة ليمون وشوكة وسكين بمقبض أصفر',
        },
      },
    },
    clientWorks: [
      {
        id: 'mabda-ai-identity',
        clientId: 'client-mabda',
        categoryLabel: 'هوية بصرية ومكانية',
        presentationMode: 'spatial-identity',
        title: 'MABDA AI',
        titleIsRtl: false,
        oneLiner:
          'شعار يجمع بين العقل البشري والمسارات التقنية مطبقاً على واجهة ومدخل المقر الرئيسي والدفتر المقوى والكوب الخزفي والحقيبة القماشية.',
        galleryShowcase: {
          zoomHint: 'اضغط على أي قطعة لاستعراضها بالحجم الكامل',
          closeLabel: 'إغلاق',
          items: [
            {
              id: 'entrance-hero',
              tabLabel: '٠١ · لافتة مدخل المقر',
              title: 'واجهة ومدخل المقر الرئيسي',
              caption:
                'تطبيق مجسم ثلاثي الأبعاد لشعار MABDA باللون الفحمي والأزرق الهادئ على جدار الجبس الدافئ بجانب الأبواب الزجاجية.',
              imageSrc: '/assets/mabda/entrance-hero.jpg',
              imageAlt:
                'لافتة MABDA ثلاثية الأبعاد على جدار مدخل المقر الرئيسي في إضاءة طبيعية هادئة بجانب الأبواب الزجاجية المصنفرة',
            },
            {
              id: 'signage-detail',
              tabLabel: '٠٢ · تفاصيل اللافتة الجدارية',
              title: 'لقطة مقربة للافتة المجسمة',
              caption:
                'زاوية معمارية جانبية تبرز عمق البروز الثلاثي الأبعاد وملمس الجدار تحت أشعة الشمس المائلة.',
              imageSrc: '/assets/mabda/signage-detail.jpg',
              imageAlt:
                'لقطة معمارية مقربة لشعار MABDA ثلاثي الأبعاد باللون الفحمي والأزرق تحت إضاءة شمس مائلة على جدار جبسي دافئ',
            },
            {
              id: 'notebook',
              tabLabel: '٠٣ · الدفتر المقوى',
              title: 'دفتر مقوى أسود مطفي',
              caption: 'طباعة فضية دقيقة للشعار فوق غلاف أسود بملمس قماشي مع شريط مرن.',
              imageSrc: '/assets/aistudio/mabda-ai-notebook.png',
              imageAlt:
                'دفتر MABDA AI الأسود المقوى يحمل الشعار الفضي الدقيق تحت إضاءة استوديو متباينة',
            },
            {
              id: 'mug',
              tabLabel: '٠٤ · الكوب الخزفي',
              title: 'كوب خزفي أبيض مطفي',
              caption: 'حضور متوازن للخطوط الدقيقة والشعار بين المساحة البيضاء النظيفة.',
              imageSrc: '/assets/aistudio/mabda-ai-mug_82b2d668.png',
              imageAlt: 'كوب خزفي أبيض يحمل شعار MABDA AI تحت إضاءة دافئة',
            },
            {
              id: 'tote',
              tabLabel: '٠٥ · الحقيبة القماشية',
              title: 'حقيبة قماش قطن طبيعي',
              caption: 'طباعة دقيقة للشعار على نسيج قطني دافئ مع توسيط واضح.',
              imageSrc: '/assets/aistudio/mabda-ai-tote_4d935c6b.png',
              imageAlt: 'حقيبة قماشية بلون كريمي تحمل شعار MABDA AI',
            },
          ],
        },
      },
      {
        id: 'my-pajamas-identity',
        clientId: 'client-my-pajamas',
        categoryLabel: 'إعادة تصميم هوية بصرية متكاملة',
        presentationMode: 'editorial-gallery',
        title: 'ماي بيجاماز · My Pajamas',
        titleIsRtl: true,
        oneLiner:
          'إعادة تصميم كاملة للهوية البصرية لمتجر بيجامات نسائية وأطفال — تشمل الشعار، المونوغرام، التوجه اللوني، أكياس التسوق، والمطبوعات.',
        galleryShowcase: {
          zoomHint: 'استعراض اللوحة',
          closeLabel: 'إغلاق',
          specs: {
            typeLabel: 'نوع المشروع',
            typeValue: 'إعادة تصميم هوية بصرية متكاملة',
            industryLabel: 'المجال',
            industryValue: 'بيجامات نسائية وأطفال',
            directionLabel: 'التوجه الإبداعي',
            directionValue: 'فني ومرح · Artistic & Playful',
            paletteLabel: 'لوحة الألوان',
            palette: [
              { label: 'أصفر ليموني', hex: '#FADD8B' },
              { label: 'أزرق سماوي', hex: '#A4BDE0' },
              { label: 'كريمي دافئ', hex: '#F8F1E7' },
              { label: 'داكن فحمي', hex: '#433838' },
            ],
          },
          items: [
            {
              id: 'bags-pair',
              tabLabel: '٠١ · أكياس التسوق',
              title: 'تطبيق الهوية على أكياس التسوق',
              caption:
                'أكياس ورقية باللون الأصفر الليموني والأزرق السماوي تحمل الشعار الخطي ومونوغرام mp والخط الملتف.',
              imageSrc: '/assets/my-pajamas/page-3.png',
              imageAlt:
                'كيسا تسوق لهوية ماي بيجاماز بالأصفر الليموني والأزرق السماوي مع مقابض حبلية',
            },
            {
              id: 'primary-wordmark',
              tabLabel: '٠٢ · الشعار الرئيسي',
              title: 'الشعار النصي الرئيسي',
              caption: 'الشعار المرسوم بأسلوب حر ومرن فوق الخلفية الصفراء الليمونية للهوية.',
              imageSrc: '/assets/my-pajamas/page-1.png',
              imageAlt: 'الشعار الرئيسي my pajamas باللون الداكن على خلفية صفراء ليمونية',
            },
            {
              id: 'lockup-monogram',
              tabLabel: '٠٣ · التموضع والمونوغرام',
              title: 'الشعار المتراص واختصار mp',
              caption:
                'نسخة الشعار من سطرين على الكريمي الدافئ مع اختصار mp على الأزرق السماوي.',
              imageSrc: '/assets/my-pajamas/page-2.png',
              imageAlt:
                'لوحة مزدوجة تعرض الشعار من سطرين على الكريمي واختصار mp على الأزرق السماوي',
            },
            {
              id: 'bag-plinth',
              tabLabel: '٠٤ · التغليف',
              title: 'تفاصيل التغليف والجوانب',
              caption: 'الواجهة الصفراء مع الجوانب الزرقاء السماوية ومقابض الحبل المجدول.',
              imageSrc: '/assets/my-pajamas/page-4.png',
              imageAlt:
                'كيس تسوق ماي بيجاماز بالأصفر والأزرق السماوي على قاعدة عرض زرقاء',
            },
            {
              id: 'bag-detail',
              tabLabel: '٠٥ · الخامات',
              title: 'ملمس الورق والمقبض والخط الرسومي',
              caption:
                'لقطة مقربة تبرز ملمس الورق الطبيعي والمقبض الحبل المجدول والخط الملتف.',
              imageSrc: '/assets/my-pajamas/page-5.png',
              imageAlt: 'تفصيل مقرب لخامة الورق الأصفر والمقبض الحبل المجدول وطباعة mp',
            },
            {
              id: 'stationery-stack',
              tabLabel: '٠٦ · بطاقات العمل',
              title: 'مطبوعات المتجر وبطاقات العمل',
              caption:
                'بطاقات بوجهين تجمع بين الشعار على الأصفر وبيانات التواصل على الأزرق السماوي.',
              imageSrc: '/assets/my-pajamas/page-6.png',
              imageAlt: 'بطاقات عمل ماي بيجاماز بالأصفر والأزرق السماوي على سطح طبيعي',
            },
            {
              id: 'stationery-spec',
              tabLabel: '٠٧ · المواصفات الطباعية',
              title: 'مقاس وتنسيق البطاقة',
              caption: 'مخطط ثنائي الوجه بمقاس ٩٠ × ٥٤ مم يوازن العنصر الخطي مع معلومات التواصل.',
              imageSrc: '/assets/my-pajamas/page-7.png',
              imageAlt: 'مخطط الطباعة بمقاس 90 في 54 ملم لبطاقة ماي بيجاماز',
            },
          ],
        },
      },
      {
        id: 'calimera-coffee-identity',
        clientId: 'client-calimera',
        categoryLabel: 'هوية بصرية وتغليف',
        presentationMode: 'calimera-coffee',
        title: 'كاليميرا كوفي · Calimera Coffee',
        titleIsRtl: true,
        oneLiner:
          'هوية بصرية دافئة ومشرقة لمقهى كاليميرا، تجمع بين الخطوط الدائرية الناعمة وألوان البورسلين والأزرق والأصفر في الأكواب والتغليف والملصقات.',
        galleryShowcase: {
          zoomHint: 'استعراض اللوحة',
          closeLabel: 'إغلاق',
          items: [
            {
              id: 'calimera-cups-sunlit',
              tabLabel: '٠١ · الأكواب الورقية',
              title: 'أكواب القهوة الساخنة',
              caption: 'أكواب ورقية مخططة بالأصفر والأزرق في إضاءة صباحية دافئة.',
              imageSrc: '/assets/calimera/page-2.png',
              imageAlt:
                'كوبا قهوة ورقيان لهوية كاليميرا بخطوط صفراء وزرقاء في إضاءة شمس طبيعية',
            },
            {
              id: 'calimera-wordmark',
              tabLabel: '٠٢ · الشعار الرئيسي',
              title: 'الشعار النصي الأساسي',
              caption: 'شعار calimera الدائري باللون البرقوقي الداكن على خلفية البورسلين.',
              imageSrc: '/assets/calimera/page-1.png',
              imageAlt: 'الشعار النصي الرئيسي لمقهى كاليميرا على خلفية كريمية دافئة',
            },
            {
              id: 'calimera-stickers',
              tabLabel: '٠٣ · الملصقات والشعارات',
              title: 'مجموعة الملصقات والرمز C',
              caption: 'ملصقات فينيل مطفية مقصوصة على سطح أزرق وورق كريمي في ضوء صباحي دافئ.',
              imageSrc: '/assets/calimera/page-5-stickers.jpg',
              imageAlt:
                'ملصقات كاليميرا كوفي المطفية فوق سطح أزرق هادئ وبطاقة كريمية في إضاءة شمس طبيعية',
            },
            {
              id: 'calimera-carry-bag',
              tabLabel: '٠٤ · كيس الطلبات',
              title: 'كيس الطلبات للمقهى',
              caption: 'كيس ورقي بطية علوية مخططة بالأصفر ومقبض علوي أنيق وشعار calimera.',
              imageSrc: '/assets/calimera/page-4-carry-bag.jpg',
              imageAlt:
                'يد تحمل كيس كاليميرا كوفي الورقي للطلبات الخارجية بخطوط صفراء وزرقاء في إضاءة دافئة',
            },
            {
              id: 'calimera-pastry-boxes',
              tabLabel: '٠٥ · علب المخبوزات',
              title: 'علب المخبوزات والحلويات',
              caption: 'علبتا مخبوزات مستطيلتان باللون الكريمي والأزرق بمقاسات عملية للمقهى.',
              imageSrc: '/assets/calimera/page-4-pastry-boxes.jpg',
              imageAlt:
                'علبتا مخبوزات متراصتان لهوية كاليميرا كوفي باللون الكريمي والأزرق على سطح استوديو هادئ',
            },
            {
              id: 'calimera-iced-cup',
              tabLabel: '٠٦ · المشروبات الباردة',
              title: 'كوب القهوة المثلجة',
              caption: 'كوب شفاف مطبوع بخطوط الهوية الرأسية والشعار الأبيض.',
              imageSrc: '/assets/calimera/page-6.png',
              imageAlt:
                'كوب قهوة مثلجة شفاف يحمل شعار كاليميرا الأبيض وخطوط الهوية الجانبية',
            },
          ],
        },
      },
      {
        id: 'matt-studio-inquiry',
        clientId: 'client-matt-studio',
        categoryLabel: 'تجربة ويب ونظام طلبات عملاء',
        presentationMode: 'matt-studio',
        title: 'MATT STUDIO · مات ستوديو',
        titleIsRtl: false,
        oneLiner:
          'نموذج حجز واستفسار ثنائي اللغة (EN / FIL) صُمم لعميل في جدة — يجمع تفاصيل التاتو ويربطها مباشرة بمحادثة واتساب جاهزة وحساب إنستغرام.',
        galleryShowcase: {
          zoomHint: 'استعراض الشعار',
          closeLabel: 'إغلاق',
          items: [
            {
              id: 'matt-studio-emblem',
              tabLabel: '٠١ · شعار الاستوديو',
              title: 'شعار MATT STUDIO',
              caption: 'الشعار الدائري الرسمي للاستوديو.',
              imageSrc: '/assets/matt-studio/matt-studio-logo.png',
              imageAlt: 'الشعار الدائري الرسمي لاستوديو MATT STUDIO',
            },
          ],
        },
      },
    ],
    contact: {
      kicker: 'تواصل معنا',
      headline: 'اكتب لنا أو راسلنا في إنستغرام.',
      lead: 'أرسل رسالتك أو تفاصيل فكرتك عبر النموذج أدناه، أو تواصل معنا مباشرة على حسابنا @grg.studio.co.',
      form: {
        emailLabel: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'الموضوع',
        subjectPlaceholder: 'عن ماذا تدور رسالتك؟',
        messageLabel: 'الرسالة أو تفاصيل المشروع',
        messagePlaceholder: 'شاركنا الفكرة التي في بالك...',
        filesLabel: 'مرفقات (اختياري)',
        filesHint: 'أرفق أي ملفات أو صور تود أن نراها.',
        filesLimits: 'صور أو PDF أو مستندات · بحد أقصى 10 ميجابايت للملف',
        filesButton: 'اختر ملفات',
        removeFile: 'حذف',
        submitBtn: 'إرسال الرسالة',
        errorRequired: 'يرجى تعبئة البريد الإلكتروني والموضوع والرسالة.',
        errorEmail: 'تأكد من كتابة بريد إلكتروني صحيح.',
        errorFileTooLarge: 'أحد الملفات يتجاوز الحد المسموح (10 ميجابايت).',
        successTitle: 'شكراً لتواصلك! سنرد عليك قريباً.',
        successBody: 'تم التحقق من رسالتك ومرفقاتك بنجاح.',
        deliveryPendingNote:
          'ملاحظة: جارٍ ربط نموذج البريد الإلكتروني ببريد الاستوديو المعتمد. وللتواصل السريع حالياً يمكنك مراسلتنا مباشرة على إنستغرام.',
        resetBtn: 'إرسال رسالة جديدة',
      },
      instagram: {
        kicker: 'رسائل إنستغرام',
        headline: 'تفضل رسالة سريعة؟',
        body: 'راسل ستوديو جراج مباشرة عبر حسابنا الرسمي في إنستغرام، أو انسخ رسالة البداية أدناه.',
        profileUrl:
          'https://www.instagram.com/grg.studio.co?knvt=d3lvYmI3YWI5MGM0&utm_source=qr',
        handleDisplay: '@grg.studio.co',
        openInstagramLabel: 'افتح @grg.studio.co',
        copyTemplateBtn: 'نسخ رسالة البداية',
        copiedLabel: 'تم النسخ',
        dmTemplate: 'أهلاً ستوديو جراج، أود التحدث معكم حول مشروع إبداعي.',
      },
    },
  },
};
