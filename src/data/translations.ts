import { Service, Doctor, Testimonial, BeforeAfterItem, FAQItem } from '../types';

export const servicesData: Record<'en' | 'ar', Service[]> = {
  en: [
    {
      id: 'veneers',
      name: 'Porcelain Veneers',
      category: 'cosmetic',
      shortDescription: 'Custom-crafted ceramic shells bonded to the front of teeth to correct spacing, chips, and discoloration.',
      fullDescription: 'Our signature Porcelain Veneers are designed for patients seeking a complete, high-precision smile transformation. Individually hand-sculpted from premium feldspathic porcelain, these ultra-thin shells recreate the natural light-reflecton and translucency of natural enamel.',
      benefits: [
        'Covers deep intrinsic discoloration and stains',
        'Corrects gaps, minor crowding, and asymmetrical tooth shapes',
        'Made from high-end stain-resistant biocompatible ceramic',
        'Permanently bright results in just two appointments'
      ],
      startingPrice: '$450 / tooth',
      duration: '3 weeks (2 visits)',
      processSteps: [
        { title: 'Digital Smile Design Consultation', desc: 'High-resolution photography, 3D intraoral oral scanning, and trial preview of your future smile.', duration: '60 mins' },
        { title: 'Tooth Preparation & Mockups', desc: 'Micro-sculpting of enamel (0.3mm to 0.5mm) and placement of bespoke temporary veneers.', duration: '90 mins' },
        { title: 'Laboratory Crafting Phase', desc: 'Our master ceramist sculpts your custom porcelain layers.', duration: '10-14 days' },
        { title: 'Final Bonding & Adjustment', desc: 'Secure adhesive cementation, microscopic refinement, and bite balance alignment.', duration: '90 - 120 mins' }
      ],
      faqs: [
        { q: 'How long do porcelain veneers last?', a: 'With proper oral hygiene and regular cleanings, our high-precision porcelain veneers typically last between 10 to 15 years.' },
        { q: 'Is the procedure painful?', a: 'We perform tooth preparation under local anesthesia to ensure complete comfort. Most patients report minor sensitivity for only 24-48 hours after treatment.' }
      ]
    },
    {
      id: 'implants',
      name: 'Advanced Dental Implants',
      category: 'restorative',
      shortDescription: 'Permanent titanium teeth replacements restoring full chew functionality, bone density, and natural aesthetics.',
      fullDescription: 'Our dental implant procedures leverage state-of-the-art guided surgical navigation. Using precise 3D bone imaging (CBCT), our board-certified specialists place premium medical-grade titanium implants that fuse beautifully with your jawbone.',
      benefits: [
        'Restores 100% of organic chewing forces and speech clarity',
        'Prevents facial structure collapse and jawbone resorption',
        'No grinding down of adjacent healthy teeth needed',
        'Lifetime structural durability and absolute comfort'
      ],
      startingPrice: '$1,200',
      duration: '3-6 months (3 visits)',
      processSteps: [
        { title: '3D CBCT Digital Analysis', desc: 'High-resolution bone volume imaging and virtual computer-guided surgical planning.', duration: '45 mins' },
        { title: 'Implant Placement', desc: 'Micro-surgical insertion of the premium titanium fixture under precise guided templates.', duration: '60 mins' },
        { title: 'Osseointegration (Healing Period)', desc: 'The bone fuses with the titanium implant to achieve rigid structural lock.', duration: '3 - 4 months' },
        { title: 'Crown Fitting', desc: 'Fitting of a high-end customized porcelain crown over a titanium or ceramic connector.', duration: '60 mins' }
      ],
      faqs: [
        { q: 'What is the success rate of dental implants?', a: 'At our clinic, we maintain a 98.4% success rate by utilizing computerized surgical guides and strict sterile protocols.' },
        { q: 'Are implants better than bridges?', a: 'Yes. Implants are a standalone solution that preserves neighboring teeth and keeps your jawbone healthy and active, unlike traditional dental bridges.' }
      ]
    },
    {
      id: 'orthodontics',
      name: 'Invisalign® Clear Aligners',
      category: 'orthodontics',
      shortDescription: 'Premium clear custom plastic trays to systemically align your teeth. Sleek, comfortable, and virtually invisible.',
      fullDescription: 'Say goodbye to metal brackets. Our Invisalign treatment offers a sophisticated, digitally mapped process that smoothly adjusts your teeth into place using comfortable medical-grade polyurethane trays.',
      benefits: [
        'Virtually invisible design fits professional lifestyles',
        'Removable for effortless eating, drinking, and oral hygiene',
        'Up to 50% faster movement using calculated smart force steps',
        'Custom interactive 3D plan showing every week’s progress'
      ],
      startingPrice: '$2,800',
      duration: '6-12 months',
      processSteps: [
        { title: 'Bespoke iTero 3D Scan', desc: 'No messy physical impressions. A fast intraoral scan maps thousands of digital reference points.', duration: '30 mins' },
        { title: 'ClinCheck Virtual Treatment Scripting', desc: 'Dr. Layla maps out the exact trajectory of tooth movement step by step.', duration: '1 week' },
        { title: 'Aligner Delivery', desc: 'Receive your first batches of custom clear aligners with precise care directions.', duration: '45 mins' },
        { title: 'Progress Checks', desc: 'Brief monitoring appointments every 6-8 weeks to keep your journey on track.', duration: '20 mins' }
      ],
      faqs: [
        { q: 'How many hours a day must I wear them?', a: 'For optimal results, aligners must be worn 20 to 22 hours per day, removing them only to eat, drink, brush, and floss.' },
        { q: 'Will aligners affect my speech?', a: 'Some patients notice a minor lisp for the first 2-3 days of wearing a new tray, but your tongue quickly adapts to the smooth trays.' }
      ]
    },
    {
      id: 'whitening',
      name: 'Elite Laser Whitening',
      category: 'cosmetic',
      shortDescription: 'Advanced molecular activation technology yielding up to 8 shades of whitening in a single visit.',
      fullDescription: 'Our premium medical-grade laser teeth whitening systems bypass surface enamel enamel to penetrate deep tooth molecules safely. Fully custom gum barriers guard your oral tissues, giving dramatic, even brilliance.',
      benefits: [
        'Whitens up to 8 shades in just 60 minutes',
        'Safe, certified high-end cold liquid formulation prevents nerve burn',
        'Custom desensitizing shielding gel included',
        'Longer lasting than over-the-counter home kits'
      ],
      startingPrice: '$350',
      duration: '60 mins (1 visit)',
      processSteps: [
        { title: 'Oral Hygiene Polish', desc: 'Mild professional plaque removal prepares enamel for whitening gel penetration.', duration: '15 mins' },
        { title: 'Gum Shield Isolation', desc: 'Application of a protective medical gel barrier onto sensitive gums.', duration: '10 mins' },
        { title: 'Gel Application & Laser Activation', desc: 'Three consecutive 15-minute intervals of light-activated custom whitening formulation.', duration: '45 mins' }
      ],
      faqs: [
        { q: 'Does laser whitening cause permanent sensitivity?', a: 'No. We use specialized desensitizing agents. Any minor post-procedure tingling fully resolves within 24 hours.' },
        { q: 'How long do the whitening effects last?', a: 'Typically 1 to 2 years, depending on dietary intake of coffee, tea, red wine, or tobacco use.' }
      ]
    },
    {
      id: 'preventive',
      name: 'Comprehensive Prevention & Clean',
      category: 'preventive',
      shortDescription: 'Advanced ultrasound plaque scraping, microscopic bio-film removal, and custom preventative care scripts.',
      fullDescription: 'Good aesthetic dental care rests on a pristine biological foundation. Our advanced hygiene experience utilizes targeted ultrasonic Swiss technologies that meticulously clean above and below your gums without abrasiveness.',
      benefits: [
        'Painless ultrasonic removal of mineralized tartar deposits',
        'Stain blasting for natural teeth brightening',
        'Early screening using high-resolution camera diagnostics',
        'Durable gum disease prevention'
      ],
      startingPrice: '$100',
      duration: '45 mins',
      processSteps: [
        { title: 'High-Resolution Diagnostic Imaging', desc: 'We inspect tooth structure, margins, and gums with dental cameras.', duration: '15 mins' },
        { title: 'Ultrasonic Plaque Scaling', desc: 'Gentle high-frequency scraping of calcified tartar layers.', duration: '20 mins' },
        { title: 'Airflow Stain Blasting & Fluoride', desc: 'Water-powder jet polishes surface impurities cleanly, finished with premium shielding foam.', duration: '10 mins' }
      ],
      faqs: [
        { q: 'How often should I have a professional cleaning?', a: 'We highly recommend a professional cleaning session every 6 months to maintain optimal gum strength and avoid calculus buildup.' }
      ]
    },
    {
      id: 'emergency',
      name: 'Immediate Emergency Care',
      category: 'emergency',
      shortDescription: 'Priority emergency diagnosis, immediate pain relief, and surgical repairs for traumatic dental injuries.',
      fullDescription: 'Dental crises wait for no one. Whether you have severe pulp pain, a broken crown, or a loose tooth, our emergency team provides prompt slots and immediate comfort solutions on call.',
      benefits: [
        'Dedicated standby slots every single day for emergencies',
        'Instant medical relief from active throbbing pain',
        'Expert tooth trauma management',
        'Same-day root canal therapy or dental crowning if needed'
      ],
      startingPrice: 'Based on diagnosis',
      duration: 'Variable (Same-day)',
      processSteps: [
        { title: 'Emergency Triage & Focus X-Ray', desc: 'Rapid assessment and diagnostic digital imaging of the problematic area.', duration: '15 mins' },
        { title: 'Immediate Pain Relief Block', desc: 'Targeted medical intervention to halt pain and calm active nerve irritation.', duration: '10 mins' },
        { title: 'Definitive Repair / Treatment', desc: 'Surgical extraction, urgent root canal entry, or stabilization as indicated.', duration: '30 - 60 mins' }
      ],
      faqs: [
        { q: 'What is considered a dental emergency?', a: 'Severe throbbing pain, facial swelling, a knocked-out tooth, heavy bleeding, or a broken tooth causing lip cuts require urgent attention.' }
      ]
    }
  ],
  ar: [
    {
      id: 'veneers',
      name: 'قشور الفينير التجميلية',
      category: 'cosmetic',
      shortDescription: 'عدسات خزفية رقيقة تصنع خصيصاً لتلتصق بالجهة الأمامية للأسنان وتعالج الفراغات والكسور وتصبّغ اللون.',
      fullDescription: 'ابتسامة هوليوود المميزة لدينا مصممة خصيصاً للمرضى الباحثين عن مستوى فائق من الدقة والجمال. نقوم برسم وبناء كل عدسة بشكل يدوي من البورسلين الفلدسباتي النقي، لتطابق بوضوح خواص انعكاس الضوء للأسنان الطبيعية.',
      benefits: [
        'تغطية مثالية للتصبغات العميقة المستعصية',
        'تعديل الفراغات، والاعوجاج الخفيف، والابتسامات غير المتماثلة',
        'خراميك حيوي نقي مقاوم للبقع والاصفرار',
        'نتائج ناصعة تدوم طويلاً خلال زيارتين طبيتين فقط'
      ],
      startingPrice: '٤٥٠ $ / سن',
      duration: '٣ أسابيع (زيارتان فقط)',
      processSteps: [
        { title: 'استشارة وتصميم الابتسامة الرقمي', desc: 'تصوير فوتوغرافي عالي الدقة، ومسح ثلاثي الأبعاد للفم لرؤية تجريبية مسبقة لابتسامتك المستقبلية.', duration: '٦٠ دقيقة' },
        { title: 'تحضير الأسنان وتركيب المؤقت', desc: 'نحت ميكروي لطبقة المينا بسماكة (٠.٣ إلى ٠.٥ مم) مع تركيب عدسات مؤقتة لحماية أسنانك.', duration: '٩٠ دقيقة' },
        { title: 'جلسة صياغة وتصنيع العدسات لمعملنا', desc: 'يقوم خبير تكنولوجيا البورسلين بنحت طبقات عدساتك بتفاصيل وملمس لؤلؤي ممتاز.', duration: '١٠ - ١٤ يوماً' },
        { title: 'التثبيت النهائي والضبط', desc: 'لصق العدسات الدائم باستخدام لاصق طبي متقدم، وضبط أطباق الأسنان بمنتهى الدقة والاتساق.', duration: '٩٠ - ١٢٠ دقيقة' }
      ],
      faqs: [
        { q: 'ما هي مدة بقاء عدسات الفينير البورسلين؟', a: 'مع العناية المنزلية الصحيحة والفحص الدوري، تدوم قشور البورسلين الفاخرة ما بين ١٠ إلى ١٥ عاماً.' },
        { q: 'هل عملية تحضير الفينير مؤلمة؟', a: 'نحن نجري الجلسات تحت التخدير الموضعي التام لراحة كاملة. قد يشعر بعض المرضى بحساسية طفيفة جداً تدوم ٢٤-٤٨ ساعة فقط.' }
      ]
    },
    {
      id: 'implants',
      name: 'زراعة الأسنان المتقدمة',
      category: 'restorative',
      shortDescription: 'استبدال دائم للأسنان المفقودة بجذور تيتانيوم حيوية ومظهر لؤلؤي يعيد لك كامل وظائف المضغ والابتسام الطبيعي.',
      fullDescription: 'تعتمد الزراعة لدينا على أحدث أنظمة الملاحة الجراحية ثلاثية الأبعاد (CBCT). يقوم أطباؤنا المعتمدون دولياً بوضع غرسات التيتانيوم فائقة الجودة بدقة متناهية لتلتحم بأمان مع عظام الفك.',
      benefits: [
        'استعادة كامل قوة المضغ الطبيعية بنسبة ١٠٠٪ ونسق الكلام الواضح',
        'حماية عظام الفك من الضمور والانهيار البنيوي للوجه',
        'تجنب نحت أو برد الأسنان السليمة المجاورة تماماً',
        'متانة هيكلية ترافقك مدى الحياة وراحة تضاهي سنك الطبيعي'
      ],
      startingPrice: '١٢٠٠ $',
      duration: '٣-٦ أشهر (٣ زيارات)',
      processSteps: [
        { title: 'تحليل الأشعة الرقمية ثلاثي الأبعاد', desc: 'أخذ فحص مقطعي دقيق لعظام الفك ووضع خطة الزراعة عبر الحاسوب.', duration: '٤٥ دقيقة' },
        { title: 'تثبيت الغرسة جراحياً', desc: 'إدخال جذر التيتانيوم الدقيق تحت إرشادات النماذج المطبوعة ثلاثية الأبعاد دون ألم.', duration: '٦٠ دقيقة' },
        { title: 'فترة الالتحام العظمي والشفاء', desc: 'ترك الفك ليلتحم بيولوجياً مع سطح الغرسة التيتانيوم لتشكيل قفل بنيوي متين.', duration: '٣ - ٤ أشهر' },
        { title: 'تركيب التاج النهائي الخزفي', desc: 'تصميم وتركيب تاج البورسلين الفاخر بدقة فوق الغرسة بشكل ثابت ودائم.', duration: '٦٠ دقيقة' }
      ],
      faqs: [
        { q: 'ما هي نسبة نجاح زراعة الأسنان؟', a: 'تتجاوز نسبة نجاح عمليات زراعة الأسنان في عيادتنا ٩٨.٤٪ بفضل الأدلة الجراحية الرقمية والتعقيم الصارم جداً.' },
        { q: 'هل الزراعة أفضل من جسور الأسنان؟', a: 'بالتأكيد. تحافظ الزراعة على سلامة الأسنان المجاورة والفك، بينما يتطلب الجسر حت الأسنان الطبيعية السليمة.' }
      ]
    },
    {
      id: 'orthodontics',
      name: 'تقويم الأسنان الشفاف (Invisalign®)',
      category: 'orthodontics',
      shortDescription: 'قوالب تصفيف بلاستيكية شفافة تصنع خصيصاً لك. أنيقة ومريحة وتحرك أسنانك بسلاسة دون أن يلاحظها أحد.',
      fullDescription: 'وداعاً للأسلاك المعدنية والتقويم التقليدي المحرج. علاج إنفزلاين يمنحك خطة مصممة بالكامل برمجياً لتحريك أسنانك بأمان تام وأريحية قصوى تناسب أسلوب حياتك اليومي والمهني.',
      benefits: [
        'تصميم شفاف تماماً لا يؤثر على مظهرك المهني أو الاجتماعي',
        'قوالب قابلة للإزالة بسهولة عند تناول الطعام وصيام الأسنان اليومي',
        'حركة أسرع بنسبة تصل إلى ٥٠٪ بفضل خطوات توزيع القوى المحسوبة بدقة',
        'محاكاة ثلاثية الأبعاد تظهر تقدم وتغير ابتسامتك أسبوعاً بعد أسبوع'
      ],
      startingPrice: '٢٨٠٠ $',
      duration: '٦ - ١٢ شهراً',
      processSteps: [
        { title: 'المسح الرقمي بكاميرا iTero', desc: 'وداعاً لعجائن القياس المزعجة. مسح ضوئي مجهري سريع للفم يحدد آلاف النقاط بنقاء تام.', duration: '٣٠ دقيقة' },
        { title: 'برمجة مسار الحركة عبر التكنولوجيا', desc: 'تقوم الدكتورة ليلى برسم خطة سير حركة وتعديل عظام كل سن بدقة بالغة.', duration: 'أسبوع واحد' },
        { title: 'تسليم قوالب التقويم الأولى', desc: 'الحصول على الدفعة الأولى من القوالب الشفافة مع إرشادات شاملة للعناية والاستخدام.', duration: '٤٥ دقيقة' },
        { title: 'متابعات دورية للتأكد من التقدم', desc: 'جلسات قصيرة وسريعة كل ٦-٨ أسابيع للتثبت من ملاءمة القالب والتعديلات المتبقية.', duration: '٢٠ دقيقة' }
      ],
      faqs: [
        { q: 'كم ساعة يومياً يجب ارتداء تقويم إنفزلاين؟', a: 'للحصول على النتائج المنشودة، يلزم لبس القوالب لمدة ٢٠-٢٢ ساعة يومياً، وتنزع فقط للأكل أو الشرب وتنظيف الأسنان.' },
        { q: 'هل يؤثر التقويم الشفاف على طريقة نطق الكلمات؟', a: 'قد تلاحظ لدغة خفيفة جداً في الكلام خلال أول يومين فقط، سرعان ما يعتاد اللسان على ملمس القالب الرفيع.' }
      ]
    },
    {
      id: 'whitening',
      name: 'تبييض الأسنان بالليزر النخبي',
      category: 'cosmetic',
      shortDescription: 'أحدث تقنيات تفعيل جزيئات الأوكسجين تمنحك أسناناً أكثر بياضاً حتى ٨ درجات في جلسة واحدة مريحة.',
      fullDescription: 'أنظمة التبييض الطبي لدينا تخترق بأمان عمق جزيئات العاج لمعالجة الاصفرار الداخلي. نقوم بحماية اللثة والأنسجة المحيطة بحاجز هلامي عازل لنضمن بريقاً متناسقاً وخالياً تماماً من الألم.',
      benefits: [
        'تفتيح الأسنان إلى غاية ٨ درجات في غضون ٦٠ دقيقة فحسب',
        'جل جليدي معتمد طبيًا يحمي أعصاب الأسنان من الحروق',
        'يتضمن وضع جل مهدئ خاص لمنع الحساسية اللاحقة للجلسة',
        'نتائج ناصعة تعيش طويلاً مقارنة بمنتجات وخلطات التبييض المنزلية'
      ],
      startingPrice: '٣٥٠ $',
      duration: '٦٠ دقيقة (زيارة واحدة)',
      processSteps: [
        { title: 'تنظيف الأسنان الطبي الوقائي', desc: 'إزالة الرواسب السطحية الخفيفة لتحسين تغلغل جل التبييض الفعال بالمسامات.', duration: '١٥ دقيقة' },
        { title: 'عزل اللثة بحاجز البوليمر', desc: 'تطبيق هلام طبي مصلد كدرع يحمي اللثة من ملامسة جل التبييض المركز.', duration: '١٠ دقيقة' },
        { title: 'تطبيق التبييض والتنشيط الضوئي', desc: 'ثلاث دورات متتالية من وضع مادة التبييض الطبية وتنشيطها بضوء الليزر البارد.', duration: '٤٥ دقيقة' }
      ],
      faqs: [
        { q: 'هل يسبب تبييض الأسنان حساسية دائمة؟', a: 'كلا. نحن نستخدم تركيبة ذات تركيزات معتدلة ومداواة للحساسية لضمان زوال أي دفقات تنميل خلال ٢٤ ساعة.' },
        { q: 'ما هي مدة بقاء بريق تفتيح الأسنان بالليزر؟', a: 'تتراوح بين عام إلى عامين، وتعتمد بدرجة رئيسية على مستوى شرب القهوة، الشاي، والتدخين.' }
      ]
    },
    {
      id: 'preventive',
      name: 'العناية الوقائية وتنظيف الأسنان الشامل',
      category: 'preventive',
      shortDescription: 'إزالة رواسب الجير بالموجات فوق الصوتية، وتلميع مجهري آمن وتطبيق حواجز الحماية الوقائية للأسنان.',
      fullDescription: 'الأسنان الجميلة تدوم بفضل صحة بيولوجية خالية من البكتيريا. جلسات العلاج تدمج السفع المائي والموجات السويسرية اللطيفة لتفتيت التراكمات الجيرية العميقة دون أي خدش لمينا السن.',
      benefits: [
        'إزالة تامة وخالية من الألم للرواسب الجيرية المتكلسة',
        'صقل لطيف يزيل تصبغات الشاي والدخان السطحية',
        'كشف دوري مبكر عبر كاميرات الفم الرقمية المجهرية',
        'وقاية فاعلة ضد أمراض ونزيف اللثة ورائحة الفم'
      ],
      startingPrice: '١٠٠ $',
      duration: '٤٥ دقيقة',
      processSteps: [
        { title: 'التشخيص الرقمي البصري لفمك', desc: 'فحص مجهري للأسنان وسلامة اللثة والترميمات السابقة باستخدام الكاميرا الذكية.', duration: '١٥ دقيقة' },
        { title: 'نحت الرواسب بالموجات الصوتية', desc: 'استخدام جهاز اهتزاز مائي ناعم لتكسير طبقات الجير الصعبة العالقة خلف الأسنان.', duration: '٢٠ دقيقة' },
        { title: 'تلميع Airflow ودرع الفلورايد', desc: 'سفع رذاذ الماء لتلميع دقيق للمساحات البينية، يليه طلاء الأسنان برغوة حماية اللثة والأسنان.', duration: '١٠ دقيقة' }
      ],
      faqs: [
        { q: 'كم مرة ينصح بإجراء تنظيف الأسنان الاحترافي؟', a: 'نوصي بزيارة عيادة الوقاية مرة كل ٦ أشهر للحفاظ على أربطة ولثة الأسنان مشدودة ومحمية وتجنب تآكل العظم.' }
      ]
    },
    {
      id: 'emergency',
      name: 'علاج الأسنان الإسعافي الطارئ',
      category: 'emergency',
      shortDescription: 'تشخيص فوري للمشاكل الحادة، وتدابير تسكين الآلام الفورية وعلاج كسور الأسنان والحوادث فورياً.',
      fullDescription: 'أوجاع الأسنان لا تحتمل التأجيل. سواء كنت تعانى من نبض العصب، تورم مفاجئ، أو سن مكسور جراء ارتطام، توفر عيادتنا الإسعافية أولوية الدخول الفوري للسيطرة على الألم وإعادة التأهيل.',
      benefits: [
        'مواعيد مخصصة لثبات الطوارئ يومياً دون انتظار',
        'سيطرة وتسكين طبي فوري لنبض الآلام الحادة وعصب السن',
        'طواقم مدربة لعلاج حوادث الأسنان وتخلخل الغرسات سريعاُ',
        'تطهير فوري لعلاج عصب الأسنان أو خلع وقائي وقشور ترميمية بنفس اليوم'
      ],
      startingPrice: 'حسب التشخيص',
      duration: 'متغير (نفس اليوم)',
      processSteps: [
        { title: 'فرز طارئ وتصوير أشعة مجهرية', desc: 'تقييم فوري وصورة أشعة رقمية للوقوف على أساس العصب المشتعل أو الكسر وعلاجه.', duration: '١٥ دقيقة' },
        { title: 'تخدير كلي مانع للألم', desc: 'حقن تخدير بمواد نقية تضمن تخدير موقفي كامل لإلغاء أي اضطراب أو اشتعال حاد.', duration: '١٠ دقيقة' },
        { title: 'بروتوكول العلاج أو الاستئصال الإسعافي', desc: 'سحب للعصب الملتهب، تثبيت سن متخلخل، أو ترميم لسطح مكسور لإعادة الاتساق.', duration: '٣٠ - ٦٠ دقيقة' }
      ],
      faqs: [
        { q: 'ما الذي يعتبر حاجة طارئة للأسنان؟', a: 'الآلام النابضة الشديدة، التورم الجانبي للوجه، تحرك سن جراء ضربة، النزيف المستمر أو سن مكسور ذو حافة حادة تقطع اللسان.' }
      ]
    }
  ]
};

export const doctorsData: Record<'en' | 'ar', Doctor[]> = {
  en: [
    {
      id: 'dr-saad',
      name: 'Dr. Riad Saad, DDS MSc',
      title: 'Founder & Head of Cosmetic Dentistry',
      specialty: 'Cosmetic & Implant Rehabilitations',
      credentials: ['Board-Certified Prosthodontist', 'MSc in Reconstructive Dentistry (Geneva)', 'Fellow, International Congress of Oral Implantologists (ICOI)'],
      education: [
        { year: '2010', degree: 'Doctor of Dental Surgery (DDS)', institution: 'Saint Joseph University (USJ), Beirut' },
        { year: '2014', degree: 'Master of Science in Reconstructive & Aesthetic Dentistry', institution: 'University of Geneva, Switzerland' },
        { year: '2016', degree: 'Clinical Fellowship in Digital Guided Implantology', institution: 'Cologne Graduate School, Germany' }
      ],
      languages: ['Arabic', 'English', 'French'],
      bio: 'Dr. Riad Saad established Saad Dental Clinic with a simple vision: to elevate cosmetic dentistry in Beirut to peerless standards. Combining Swiss micro-reconstructive academic rigor with an artisan’s touch, he specializes in full-mouth biomimetic porcelain veneer smile designs and computer-guided implant surgeries.',
      personalNote: '"I believe dental medicine is the confluence of science, art, and genuine empathy. We do not just build symmetrical smiles; we restore our patients’ visual identity and inner confidence."',
      imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'dr-khoury',
      name: 'Dr. Layla Khoury, DDS PhD',
      title: 'Partner & Chief Orthodontist',
      specialty: 'Advanced Orthodontics & Clear Aligners',
      credentials: ['Board-Certified Orthodontist', 'Invisalign® Diamond Apex provider', 'Member, European Orthodontic Society (EOS)'],
      education: [
        { year: '2012', degree: 'Doctor of Dental Surgery (DDS)', institution: 'Saint Joseph University (USJ), Beirut' },
        { year: '2016', degree: 'PhD in Orthotropic Bone Craniofacial Development', institution: 'Paris Descartes University (Sorbonne), France' },
        { year: '2017', degree: 'Certified Master of Invisalign Systems', institution: 'Invisalign Academic Training, London' }
      ],
      languages: ['Arabic', 'English', 'French'],
      bio: 'Dr. Layla Khoury is a leading figure in clear aligner aligner therapy in Lebanon. Known for her scientific posture and warm disposition, she specializes in custom 3D aligner trajectory scripting for adults and adolescents, and biomechanical jaw alignment.',
      personalNote: '"A perfect smile is not a template; it must match your facial kinetics, gestures, and the natural harmony of your unique bone structure."',
      imageUrl: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=600'
    }
  ],
  ar: [
    {
      id: 'dr-saad',
      name: 'د. رياض سعد، جراح أسنان ماجستير',
      title: 'مؤسس العيادة ورئيس قسم تجميل الأسنان',
      specialty: 'علم تجميل الأسنان وزراعتها',
      credentials: ['أخصائي تجميل وتركيبات الأسنان البورد السويسري', 'ماجستير ترميم وتجميل الأسنان (جامعة جنيف)', 'زميل الجمعية الدولية لزراعة الأسنان في ألمانيا (ICOI)'],
      education: [
        { year: '٢٠١٠', degree: 'دكتوراه في جراحة وطب الأسنان (DDS)', institution: 'جامعة القديس يوسف (USJ)، بيروت' },
        { year: '٢٠١٤', degree: 'ماجستير في ترميم وتجميل الأسنان المجهري', institution: 'جامعة جنيف، سويسرا' },
        { year: '٢٠١٦', degree: 'زمالة إكلينيكية في الزراعة الرقمية الموجهة', institution: 'كلية كولونيا للدارسات العليا، ألمانيا' }
      ],
      languages: ['العربية', 'الإنجليزية', 'الفرنسية'],
      bio: 'أسس الدكتور رياض عيادته واضعاً نصب عينيه هدفاً سامياً: الارتقاء بطب الأسنان التجميلي في بيروت إلى أسمى المعايير الدولية. يدمج في ممارسته الدقة الأكاديمية السويسرية المتناهية بلمسة فنية حرفية، متخصّصاً في إعادة ترميم الفكوك بابتسامات الفينير البيولوجية وزراعة الأسنان الرقمية الحاسوبية.',
      personalNote: '"أؤمن أن طب الأسنان هو ملتقى العلم والفن والتعاطف الإنساني الصادق. نحن لا ننحت مجرد أسنان متراصة، بل نعيد لمرضانا الهوية البصرية الواثقة والراحة النفسية العميقة."',
      imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'dr-khoury',
      name: 'د. ليلى خوري، طبيبة أسنان دكتوراه',
      title: 'شريكة ورئيسة قسم تقويم الأسنان',
      specialty: 'تقويم الأسنان الشفاف وتعديل الفكوك',
      credentials: ['أخصائية تقويم أسنان بورد معتمد', 'طبيبة معتمدة من الفئة الماسية الفائقة لنظام Invisalign®', 'عضو الجمعية الأوروبية لتقويم الأسنان (EOS)'],
      education: [
        { year: '٢٠١٢', degree: 'دكتوراه في جراحة وطب الأسنان (DDS)', institution: 'جامعة القديس يوسف (USJ)، بيروت' },
        { year: '٢٠١٦', degree: 'دكتوراه في طب وتقويم عظام الوجه والفكين والأنسجة', institution: 'جامعة باريس ديكارت (السوربون)، فرنسا' },
        { year: '٢٠١٧', degree: 'شهادة زمالة ماجستير في تقويم إنفزلاين الشفاف', institution: 'التدريب الأكاديمي لشركة إنفزلاين، لندن' }
      ],
      languages: ['العربية', 'الإنجليزية', 'الفرنسية'],
      bio: 'تعد الدكتورة ليلى من رواد تقويم الأسنان بدون أسلاك في لبنان والشرق الأوسط. تجمع الدكتورة ليلى بين المنهجية العلمية والطبية الصارمة والتعامل الإنساني اللطيف، وتتخصص في البرمجة ثلاثية الأبعاد لحركة الأسنان وتناسق الفكوك للصغار والبالغين.',
      personalNote: '"الابتسامة المثالية ليست قالباً جاهزاً يوزع بالتساوي؛ بل يجب أن تلائم تفاصيل عظام وجهك، ونبرة ملامحك، وحركتك الطبيعية أثناء التعبير."',
      imageUrl: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=600'
    }
  ]
};

export const beforeAfterData: Record<'en' | 'ar', BeforeAfterItem[]> = {
  en: [
    {
      id: 'case-01',
      title: 'Complete Lower & Upper Arch Veneers',
      category: 'veneers',
      duration: '3 weeks (2 visits)',
      doctorName: 'Dr. Riad Saad',
      patientBackground: 'A 34-year-old business executive with severe intrinsic fluorosis staining and asymmetrical spacing.',
      treatmentPlan: 'Placement of 18 bespoke ultra-thin feldspathic porcelain veneers in Bleach 3 shade with dynamic light translucent margins.',
      materials: 'Hand-crafted premium feldspathic ceramic from Ivoclar Vivadent.',
      beforeImg: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800',
      afterImg: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'case-02',
      title: 'Full Implant Restoration & Bridge',
      category: 'implants',
      duration: '4 months',
      doctorName: 'Dr. Riad Saad',
      patientBackground: 'A 53-year-old patient with genetic tooth loss in the upper jaw leading to bone density resorption.',
      treatmentPlan: 'Computerized guided placement of 4 titanium implants with immediate customized temporary loading, followed by permanent zirconia oxide bridges.',
      materials: 'Straumann SLA Titanium Implants & customized Zirconia Bridges.',
      beforeImg: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
      afterImg: 'https://images.unsplash.com/photo-1613987549117-13c4781b32d3?auto=format&fit=crop&q=80&w=800'
    }
  ],
  ar: [
    {
      id: 'case-01',
      title: 'عدسات فينير كاملة للفكين العلوي والسفلي',
      category: 'veneers',
      duration: '٣ أسابيع (زيارتان فقط)',
      doctorName: 'د. رياض سعد',
      patientBackground: 'مريض يبلغ من العمر ٣٤ عامًا، رجل أعمال، يعاني من تصبغات الفلوريد المستعصية العميقة وفراغات غير متناسقة تسبّب له إحراجاً دائمًا.',
      treatmentPlan: 'تثبيت ١٨ عدسة تجميلية فائقة الرقة (٠.٤ مم) درجة البياض الطبيعي الفئة الثالثة مع دمج تفاصيل النقاء اللؤلؤي لأطراف السن.',
      materials: 'البورسلين الفلدسباتي النقي المصنوع يدويًا من شركة Ivoclar السويسرية.',
      beforeImg: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800',
      afterImg: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'case-02',
      title: 'زراعة كاملة للأسنان المفقودة بجسور الزيركون',
      category: 'implants',
      duration: '٤ أشهر برمتها',
      doctorName: 'د. رياض سعد',
      patientBackground: 'مريض يبلغ من العمر ٥٣ عامًا يعاني من فقدان وراثي للأسنان العلوية الضاحكة أدى إلى انطواء عظام الفك وضعف عضلات الوجه.',
      treatmentPlan: 'تثبيت ٤ غرسات تيتانيوم موجهة رقميًا وتصميم تيجان جسور الزيركون الصلبة لاسترجاع هيكل الوجه وقوة الإطباق والمخارج.',
      materials: 'غرسات Straumann السويسرية وتيجان الزيركون المصممة بمخرطة كاد كام الاحترافية.',
      beforeImg: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
      afterImg: 'https://images.unsplash.com/photo-1613987549117-13c4781b32d3?auto=format&fit=crop&q=80&w=800'
    }
  ]
};

export const testimonialsData: Record<'en' | 'ar', Testimonial[]> = {
  en: [
    {
      id: 't-1',
      quote: 'After years of avoiding dental clinics due to childhood anxiety, Dr. Saad and his elite team made me feel completely at ease. My veneers look incredibly organic — people are amazed by the natural brilliance.',
      authorName: 'Lara Mansour',
      treatment: 'Porcelain Veneers',
      year: '2025',
      source: 'Google'
    },
    {
      id: 't-2',
      quote: 'The computerized implant surgery was practically painless. Dr. Saad is a true surgeon who values mathematical precision. I regained full eating comfort and a confident smile.',
      authorName: 'Michel Haddad',
      treatment: 'Dental Implants',
      year: '2024',
      source: 'Direct'
    },
    {
      id: 't-3',
      quote: 'My teenager completed Invisalign therapy under Dr. Khoury. The digital treatment previews matched the actual teeth journey 100%. Highly recommended for custom specialized treatment.',
      authorName: 'Rania Al-Ahmad',
      treatment: 'Invisalign® Aligners',
      year: '2025',
      source: 'Facebook'
    }
  ],
  ar: [
    {
      id: 't-1',
      quote: 'بعد سنوات طوال من تجنب عيادات الأسنان بسبب رهاب طفولتي، غمرني الدكتور رياض وطاقمه المحترف بالطمأنينة التامة. عدسات الفينير تبدو حيوية لا كرتونية، ويبدي من حولي دهشته من طبيعة بياضها الساحر.',
      authorName: 'لارا منصور',
      treatment: 'عدسات الفينير التجميلية',
      year: '٢٠٢٥',
      source: 'Google'
    },
    {
      id: 't-2',
      quote: 'عملية زراعة الأسنان الموجهة بالحاسوب كانت خالية من الألم والانتفاخ. الدكتور رياض جراح بارع يزن خطواته بإنصاف هندسي دقيق. لقد استعدت أخيراً أكل اللحوم بمتعة تامة ومظهر أسنان شبابي.',
      authorName: 'ميشال حداد',
      treatment: 'زراعة أسنان كاملة',
      year: '٢٠٢٤',
      source: 'Direct'
    },
    {
      id: 't-3',
      quote: 'تلقى ولدي علاج تقويم الأسنان الشفاف إنفزلاين على يد الدكتورة ليلى. التطابق تام بين مخرجات المحاكاة الرقمية والرحلة الواقعية للأسنان، عيادة رائدة تعني بالدقة والاحترافية.',
      authorName: 'رانيا الأحمد',
      treatment: 'تقويم الأسنان الشفاف',
      year: '٢٠٢٥',
      source: 'Facebook'
    }
  ]
};

export const generalTranslations = {
  en: {
    // Nav links
    navHome: 'Home',
    navServices: 'Services',
    navAbout: 'About',
    navDoctors: 'Doctors',
    navResults: 'Before & After',
    navTestimonials: 'Testimonials',
    navContact: 'Contact Us',
    navBook: 'Book Appointment',
    
    // UI General
    toggleLanguage: 'العربية',
    learnMore: 'Learn More',
    bookNow: 'Book Consult Now',
    close: 'Close',
    back: 'Back',
    continue: 'Continue',
    confirm: 'Confirm',
    submit: 'Submit Message',
    loading: 'Loading...',

    // Hero Section
    heroOverline: 'Specialist Dental Care · Beirut',
    heroTitle: 'Your smile is our precision.',
    heroSubhead: 'Cosmetic and restorative dentistry for clinics and patients who expect more than adequate.',
    heroCTA1: 'Book a Consultation',
    heroCTA2: 'View Real Results',
    heroStatsPatients: 'Patient Histories',
    heroStatsYears: 'Years in Practice',
    heroStatsRating: 'Google Rating',
    heroStatsBoard: 'Certified Specialists',

    // About Page Texts
    aboutOverline: 'Our Story & Ethos',
    aboutTitle: 'Built on one belief: you deserve dentistry that respects you.',
    aboutPara1: 'Saad Dental Clinic was founded in Achrafieh, Beirut, to disrupt standard sterile dental experiences. We treat patients as guests, prioritizing emotional comfort alongside biological excellence.',
    aboutPara2: 'We reject high-volume commercial schedules. Every treatment is designed using computerized microscopes and digital smile previews, ensuring every crown and veneer is hand-finished to a high standard.',
    aboutValuesHeading: 'Three things we will never compromise on',
    aboutVal1Title: 'Clinical Honesty',
    aboutVal1Desc: 'We explain what you actually need. We do not manufacture unnecessary treatments for pricing gains.',
    aboutVal2Title: 'Swiss-Grade Precision',
    aboutVal2Desc: 'Using custom microscopes, digital guide templates, and bio-compatible Swiss components for ultimate longevity.',
    aboutVal3Title: 'Anxiety-Free Comfort',
    aboutVal3Desc: 'Anxiety is real. We respect it. Enjoy desensitizing medical locks, noise-cancelling headphones, and warm hospitality.',

    // Services General
    servicesOverline: 'What We Treat',
    servicesTitle: 'Every service under one roof.',
    servicesSubtext: 'From routine preventative cleanings to comprehensive full-mouth reconstructive rehabilitation.',
    allCategories: 'All Treatments',
    cosmetic: 'Cosmetic',
    restorative: 'Restorative',
    preventive: 'Preventive',
    orthodontics: 'Orthodontics',
    emergency: 'Emergency',

    // Service Detail Extra Labels
    benefitsLabel: 'Key Clinical Benefits',
    treatmentProcess: 'Treatment Journey Step-by-Step',
    pricingNote: 'Transparent Starting Price',
    pricingDetail: '*A definitive customized plan is provided during your free initial consultation context.',
    avgDuration: 'Average Time',

    // FAQ Section Home
    faqTitle: 'Frequently Asked Questions',
    faqHeading: 'Clear answers to direct concerns.',
    faqsList: [
      { q: 'Do you accept international dental insurance plans?', a: 'Yes. We provide complete ICD-coded clinical forms and surgical reports allowing you to submit claims seamlessly for all major international providers.' },
      { q: 'Is secure patient parking available at the Beirut clinic?', a: 'Yes. We offer fully secure underground valet parking inside our clinical complex in Achrafieh, ensuring a completely stress-free arrival.' },
      { q: 'Can I pay for cosmetic procedures in structured installments?', a: 'Absolutely. We offer interest-free in-house payment packages spanning 3 to 6 months specifically for Porcelain Veneers and Invisalign treatments.' },
      { q: 'Do you provide emergency treatment outside business hours?', a: 'Yes, we maintain a 24/7 dedicated emergency line specifically for teeth trauma, heavy bleeding, or severe pulpal complications.' }
    ],

    // Before/after Page Labels
    baOverline: 'Clinical Evidence',
    baTitle: 'Real Patients. Unretouched Results.',
    baSlogan: 'Interactive slider. Touch or drag to reveal the full chemical and aesthetic difference.',
    patientNotes: 'Patient Diagnosis',
    clinicalApproach: 'Clinical Protocol',
    materialsUsed: 'Ceramic Materials',
    durationLabel: 'Treatment Duration',

    // Testimonial Spotlight Section
    testOverline: 'Patient Voices',
    testHeading: 'In their own words.',
    testSubtext: 'Real reviews of patients who trusted our specialists with their clinical smile journeys.',

    // Contact Section
    contactOverline: 'Location & Contact',
    contactTitle: 'Reach us through your preferred channel.',
    addressLabel: 'Clinic Location',
    addressText: '4th Floor, Achrafieh Medical Tower, Alfred Naccache Street, Achrafieh, Beirut, Lebanon',
    parkingTitle: 'Stress-Free Parking Notes',
    parkingText: 'Valet parking is free for all scheduled clinic visitors. Drive directly to the tower main underground entrance.',
    openingHours: 'Opening Hours',
    weekdays: 'Monday – Friday: 9am – 7pm',
    saturdays: 'Saturday: 9am – 3pm',
    sundays: 'Sunday: Closed (Emergency Hotline Active)',
    whatsappLabel: 'WhatsApp the Clinic',
    callUsLabel: 'Direct Phone',
    emailUsLabel: 'Email Desk',
    formHeading: 'Send a Message',
    fullNamePlaceholder: 'Full Name *',
    phonePlaceholder: 'Mobile Phone *',
    emailPlaceholder: 'Email Address *',
    subjectLabel: 'Primary Treatment Interest',
    subjectOptions: ['General Query', 'Porcelain Veneers', 'Dental Implants', 'Invisalign Aligners', 'Teeth Whitening', 'Urgent / Emergency Case'],
    messagePlaceholder: 'Tell us about your dental needs...',
    formSuccess: 'Your message has been sent successfully. Our clinic director will call/message you within 2 business hours.',

    // Booking Wizard Labels
    bookOverline: 'Direct Access',
    bookTitle: 'Book Your Free Consultation',
    bookSubtitle: 'Takes 3 minutes. Zero commitment. Select your options below.',
    step1Tab: 'Select treatment',
    step2Tab: 'Choose Slot',
    step3Tab: 'Patient Information',
    noPreferenceDoc: 'No Preference (Match with available specialist)',
    leadSpecDoc: 'Request Lead Doctor / Dr. Saad',
    doctorTitle: 'Preferred specialist',
    selectServiceWarning: 'Click and select one of the core treatments below to activate the scheduler.',
    bookingSummary: 'Appointment Summary',
    selectedTreatment: 'Treatment selected',
    selectedDoc: 'Specialist requested',
    selectedDate: 'Scheduled date',
    selectedTime: 'Selected slot',
    morningGroup: 'Morning (9am - 12pm)',
    afternoonGroup: 'Afternoon (1pm - 4pm)',
    eveningGroup: 'Evening (5pm - 7pm)',
    whatsAppConsent: 'I consent to receive timely appointment confirmations and reminders through WhatsApp.',
    newPatientLabel: 'Are you a new patient?',
    yesOption: 'Yes, this is my first visit',
    noOption: 'No, I am a returning patient',
    lastVisitLabel: 'Year of last clinic visit (approximate)',
    notesPlaceholder: 'Any relevant medical history, medications, or tooth anxiety we should know about (optional)...',
    bookingFormError: 'Please complete all required fields correctly to finish reservation.',
    bookBtnAction: 'Confirm Final Booking',
    bookSuccessTitle: 'You are custom booked.',
    bookSuccessText: 'We have reserved your dedicated medical consultation. An instant PDF confirmation is on its way to your inbox.',
    icsDownloadBtn: 'Save Appointment to Calendar',
    whatsAppDirectBtn: 'WhatsApp Clinic Coordinator',
    contactClinicForChanges: 'Need to cancel or shift hours? Call us anytime: '
  },
  ar: {
    // Nav links
    navHome: 'الرئيسية',
    navServices: 'الخدمات',
    navAbout: 'من نحن',
    navDoctors: 'أطباؤنا',
    navResults: 'قبل وبعد',
    navTestimonials: 'آراء المرضى',
    navContact: 'اتصل بنا',
    navBook: 'احجز موعداً',
    
    // UI General
    toggleLanguage: 'English',
    learnMore: 'المزيد من التفاصيل',
    bookNow: 'احجز استشارة الآن',
    close: 'إغلاق',
    back: 'السابق',
    continue: 'التالي',
    confirm: 'تأكيد',
    submit: 'إرسال الرسالة',
    loading: 'جاري التحميل...',

    // Hero Section
    heroOverline: 'رعاية أسنان تخصصية نخبوية · بيروت',
    heroTitle: 'ابتسامتك هي دقة صنعتنا.',
    heroSubhead: 'خدمات تجميل وزراعة وترميم الأسنان للمرضى الذين يعنون بالدقة والذوق الرفيع.',
    heroCTA1: 'احجز استشارة مجانية',
    heroCTA2: 'شاهد نتائج العلاج الواقعية',
    heroStatsPatients: 'حالات طبية معالجة',
    heroStatsYears: 'عاماً من الخبرة',
    heroStatsRating: 'تقييم جوجل الموثّق',
    heroStatsBoard: 'أطقم بورد دولية معتمدة',

    // About Page Texts
    aboutOverline: 'قصتنا ومفاهيم عيادتنا',
    aboutTitle: 'بنينا ممارستنا على يقين واحد: أنت تستحق رعاية صحية تحترم خصوصيتك وراحتك.',
    aboutPara1: 'تأسست عيادة سعد في منطقة الأشرفية العريقة ببيروت، لتغيير السلوك الجاف والسائد في طب الأسنان. نحن نعامل مرضانا كضيوف كرام، ونعطي أولوية مطلقة للراحة النفسية والهدوء بموازاة الدقة الفنية.',
    aboutPara2: 'نحن نرفض المواعيد المتراصة والسريعة كالمصانع التجارية. يتم تصميم وصناعة كل تاج سنوي أو عدسة تجميلية يدوياً بالاعتماد على الفحص المجهري المكبّر والمحاكاة الرقمية المسبقة لضمان أطول ديمومة.',
    aboutValuesHeading: 'ثلاث قيم رئيسية لا نقبل المساومة عليها',
    aboutVal1Title: 'الأمانة والصدق الطبي',
    aboutVal1Desc: 'نشرح لك حالتك الفعلية وما تحتاجه حقاً دون أي مداورة. لن تجد لدينا علاجات تجارية مصطنعة لغرض رفع الفاتورة المادية.',
    aboutVal2Title: 'دقة سويسرية مجهرية',
    aboutVal2Desc: 'نستخدم المجهر الإلكتروني، النماذج الافتراضية للزراعة، وخامات البورسلين وزرعات التيتانيوم السويسرية الحائزة على أعلى الاعتمادات الطبية.',
    aboutVal3Title: 'جلسات خالية من الرهاب والتوتر',
    aboutVal3Desc: 'رهاب الأسنان حقيقة نقدرها. استمتع بتخدير موضعي جليدي واقٍ، وسماعات عازلة للضوضاء، وضيافة دافئة كالفنادق الفاخرة.',

    // Services General
    servicesOverline: 'ماذا نعالج',
    servicesTitle: 'رعاية أسنان متكاملة في صرح فردي.',
    servicesSubtext: 'من غسيل الأسنان وتنظيف الجير المجهري الأبسط، وصولاً إلى ترميم وزراعة الفكوك الأشد تعقيداً.',
    allCategories: 'جميع العلاجات',
    cosmetic: 'التجميل والعدسات',
    restorative: 'الزراعة والترميم',
    preventive: 'العناية والوقاية',
    orthodontics: 'تقويم الأسنان',
    emergency: 'حالات الطوارئ الإسعافية',

    // Service Detail Extra Labels
    benefitsLabel: 'الفوائد العلاجية والطبية الهامة',
    treatmentProcess: 'مسار وخطوات رحلة العلاج تفصيلياً',
    pricingNote: 'سعر البداية التقريبي للخدمة',
    pricingDetail: '*يتم تقديم خطة الدفع الدقيقة والمعتمدة لأسنانك خلال الجلسة الاستشارية الأولى.',
    avgDuration: 'المدة المقدرة للجلسة',

    // FAQ Section Home
    faqTitle: 'الأسئلة الشائعة للأعضاء',
    faqHeading: 'إجابات مباشرة وواضحة عن شواغلكم.',
    faqsList: [
      { q: 'هل تقبل عيادتكم بطاقات التأمين الصحي الدولية؟', a: 'نعم. نحن نوفر تقارير طبية وفواتير مرمزة وفق الدليل الدولي (ICD) لتسهيل استرداد وتغطية النفقات مع كبرى شركات التأمين العالمية.' },
      { q: 'هل تتوفر مواقف سيارات آمنة لدى العيادة في بيروت؟', a: 'نعم. تتوفر خدمة ركن السيارات المجانية (Valet) داخل مجمع البرج الطبي التابع لعيادتنا في الأشرفية، لتجربة مريحة وخالية من التوتر.' },
      { q: 'هل يمكن دفع مبالغ تجميل الأسنان على أقساط ميسرة؟', a: 'بكل تأكيد. نوفر لمرضانا خطط تقسيط مريحة بدون فوائد تمتد بين ٣ إلى ٦ أشهر مخصصة بشكل رئيسي لعدسات الفينير وتقويم إنفزلاين.' },
      { q: 'هل تستقبلون الحالات الطارئة خارج أوقات العمل الرسمية؟', a: 'نعم، نوفر خطاً ساخناً للطوارئ يعمل على مدار الساعة ٢٤/٧ للتعامل الفوري مع كسور الحوادث، الإنزاف الشديد أو التهاب العصب المفاجئ.' }
    ],

    // Before/after Page Labels
    baOverline: 'شواهد طبية علمية',
    baTitle: 'مرضى حقيقيون. صور معملية غير معدلة.',
    baSlogan: 'قم بتحريك الفاصل الدقيق بإصبعك أو الماوس لمشاهدة الفرق العلاجي المذهل للابتسامة.',
    patientNotes: 'تشخيص وتخوف المريض',
    clinicalApproach: 'بروتوكول العلاج الطبي',
    materialsUsed: 'نوع خامات السيراميك',
    durationLabel: 'المدة الإجمالية للعلاج',

    // Testimonial Spotlight Section
    testOverline: 'أصوات مرضانا',
    testHeading: 'يتحدثون عن تجربتهم بصدق.',
    testSubtext: 'آراء وشهادات موثقة من مرضى كرام أسندوا رعاية ابتسامتهم لأطبائنا الأخصائيين.',

    // Contact Section
    contactOverline: 'الموقع وجهات الاتصال',
    contactTitle: 'تواصل معنا في أي لحظة عبر وسيلتك المفضلة.',
    addressLabel: 'موقع العيادة الجغرافي',
    addressText: 'الطابق الرابع، برج الأشرفية الطبي، شارع ألفريد نقاش، الأشرفية، بيروت، لبنان',
    parkingTitle: 'ملاحظة ركن السيارات المريحة',
    parkingText: 'خدمة صف السيارات (Valet) مجانية تماماً لكافة زوار عيادتنا. تودد بالسيارة مباشرة لمدخل البرج الرئيسي السفلي.',
    openingHours: 'ساعات العمل الرسمية',
    weekdays: 'الإثنين – الجمعة: ٩:٠٠ صباحاً – ٧:٠٠ مساءً',
    saturdays: 'السبت: ٩:٠٠ صباحاً – ٣:٠٠ بعد الظهر',
    sundays: 'الأحد: مغلق (طوارئ الخط الساخن مفعلة على مدار الساعة)',
    whatsappLabel: 'دردشة عاجلة عبر الواتساب',
    callUsLabel: 'رقم الهاتف المباشر',
    emailUsLabel: 'البريد الإلكتروني للعيادة',
    formHeading: 'أرسل لنا استشارة سريعة',
    fullNamePlaceholder: 'الأسم الكامل بالكامل *',
    phonePlaceholder: 'رقم الهاتف الخلوي *',
    emailPlaceholder: 'البريد الإلكتروني *',
    subjectLabel: 'ما هو العلاج الذي يثير اهتمامك؟',
    subjectOptions: ['استعلام عام وخطة دفع', 'عدسات قشور الفينير', 'زراعة الأسنان الدائمة', 'التقويم الشفاف إنفزلاين', 'جلسات تبييض هوليوود بالليزر', 'حالة طوارئ مستعجلة'],
    messagePlaceholder: 'اكتب لنا نبذة عن رغبتك أو تخوفك بخصوص أسنانك...',
    formSuccess: 'شكراً لك. تم إرسال رسالتك بسلام. سيتصل بك مدير العيادة هاتفياً أو عبر الواتساب في غضون ساعتي عمل فقط لتنسيق طلبك.',

    // Booking Wizard Labels
    bookOverline: 'دخول مباشر ميسر',
    bookTitle: 'احجز موعد استشارتك المجانية',
    bookSubtitle: 'يستغرق الحجز دقيقتين فقط. بدون أي التزام مالي. يرجى اختيار تفضيلاتك.',
    step1Tab: 'اختيار العلاج',
    step2Tab: 'اختيار الموعد',
    step3Tab: 'بيانات المريض والاتصال',
    noPreferenceDoc: 'لا أفضل طبيباً محدداً (التعيين التلقائي للأخصائي المتاح)',
    leadSpecDoc: 'الحجز عند طبيب التجميل الرئيسي د. رياض سعد',
    doctorTitle: ' الطبيب المعالج المفضل',
    selectServiceWarning: 'يرجى النقر واختيار أحد العلاجات التالية لتفعيل واختيار رزنامة المواعيد.',
    bookingSummary: 'ملخص حجز الجلسة الطبية',
    selectedTreatment: 'العلاج المطلوب',
    selectedDoc: 'الطبيب المعالج',
    selectedDate: 'تاريخ الاستشارة',
    selectedTime: 'التوقيت المختار',
    morningGroup: 'الفترة الصباحية (٩:٠٠ صباحاً - ١٢:٠٠ ظهراً)',
    afternoonGroup: 'فترة بعد الظهر (١:٠٠ ظهراً - ٤:٠٠ عصراً)',
    eveningGroup: 'الفترة المسائية (٥:٠٠ مساءً - ٧:٠٠ مساءً)',
    whatsAppConsent: 'أوافق على تلقي إشعارات الحجز المباشرة وتذكيرات المواعيد تلقائياً عبر تطبيق الواتساب.',
    newPatientLabel: 'هل هذه زيارتك الأولى لعيادتنا؟',
    yesOption: 'نعم، هذه أول زيارة استشارية لي',
    noOption: 'لا، أنا مريض سابق مسجّل في العيادة',
    lastVisitLabel: 'تاريخ آخر زيارة تقريبية للعيادة (في أي سنة)',
    notesPlaceholder: 'يرجى كتابة أي تخوفات، أدوية منتظمة، رهاب أسنان أو تاريخ طبي يهم الأخصائي معرفته (اختياري)...',
    bookingFormError: 'يرجى إكمال وتدقيق كافة الحقول المطلوبة لضمان حجز موفق دون ازدواجية.',
    bookBtnAction: 'تأكيد الحجز النهائي المباشر',
    bookSuccessTitle: 'ثبت حجز استشارتك الخاصة!',
    bookSuccessText: 'تم تأكيد موعد حجزك وحفظ مكانك في الرزنامة بنجاح. أرسلنا لك أيضاً رسالة تأكيد إلكترونية بملف PDF يحتوي تفاصيل زيارتك.',
    icsDownloadBtn: 'تنزيل الموعد لرزنامة هاتفك (Calendar)',
    whatsAppDirectBtn: 'مراسلة منسق العيادة فوراً لتأكيد إضافي',
    contactClinicForChanges: 'هل طرأ تعديل على حجزك؟ اتصل بنا في أي وقت مباشرة عبر هاتفنا: '
  }
};
