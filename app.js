/* SPDX-License-Identifier: AGPL-3.0-or-later */
(() => {
  'use strict';
  const translations = {
    ar: {
      skip:'تجاوز إلى المحتوى',navVision:'الرؤية',navPrinciples:'المبادئ',navRoadmap:'خارطة الطريق',navJoin:'المشاركة',
      eyebrow:'مشروع مفتوح… عبر الأجيال',heroTitle:'عالمٌ يستطيع الجميع أن يبنوه.',heroLead:'مساحة حرة لصناعة الألعاب والبرمجيات والأدوات والمعرفة. نبدأ بفكرة، نبنيها معاً، ونترك الباب مفتوحاً لمن يأتي بعدنا.',discover:'اكتشف العالم',readCharter:'اقرأ مبادئنا',signalFree:'مجاني دائماً',signalOpen:'مفتوح المصدر',signalPrivate:'بلا تتبّع',heroFoot:'لا تحتاج إلى إذن كي تبدأ في البناء.',
      visionKicker:'01 / لماذا نحن هنا',visionTitle:'لسنا هنا لنستهلك المستقبل. نحن هنا لنصنعه.',visionPara1:'هناك أشخاص يملكون أفكاراً عظيمة، لكن تنقصهم الأدوات أو الخبرة أو الفريق أو الإمكانيات. نريد تقليل هذه الحواجز، لا إضافة حواجز جديدة.',visionPara2:'Developer World ليست مجرد شبكة اجتماعية. إنها منظومة تنمو لتجمع المشاريع والمكتبة المشتركة والتعلم والتعاون البشري والذكاء الاصطناعي في مكان واحد قابل للاستقلال والتطوير.',fullVision:'اقرأ الرؤية كاملة',
      principlesKicker:'02 / الأساس الذي لا نتنازل عنه',principlesTitle:'FREE WORLD ليست زينة.',principlesLead:'هذه قواعد تأسيسية يجب أن تظهر في الكود وطريقة الإدارة، لا أن تبقى مجرد كلمات على الصفحة.',cardFreeTitle:'مجاني بلا أبواب خلفية',cardFreeText:'لا اشتراكات ولا مستويات مدفوعة ولا إعلانات في المنصة الرسمية. الأدوات الأساسية ليست امتيازاً لمن يستطيع الدفع.',cardFreeFoot:'FREE FOR EVERYONE',cardOpenTitle:'المصدر ملك للجميع',cardOpenText:'اقرأ الشيفرة، عدّلها، انسخها، أنشئ تفرعاً، واستضف نسختك. لا نريد أن تكون المنصة صندوقاً مغلقاً.',cardPrivacyTitle:'خصوصية بلا تتبّع',cardPrivacyText:'لا كوكيز ولا أدوات تحليل ولا بكسلات إعلانية ولا تتبع خفي. لا نجمع بيانات لا نحتاجها.',cardForeverTitle:'مصمم للاستمرار',cardForeverText:'المشاريع والبيانات والوثائق قابلة للتصدير والاستضافة المستقلة. لا ينبغي أن يختفي العالم باختفاء خادم واحد.',
      ecosystemKicker:'05 / ما الذي نبنيه',ecosystemTitle:'منصة تصنع منصاتٍ من الإمكانيات.',ecosystemLead:'كل جزء يخدم هدفاً عملياً: أن ينتقل الإنسان من الفكرة إلى مشروع حي، ثم يجد من يطوّره معه.',ecoProjects:'المشاريع',ecoProjectsText:'مساحات للألعاب والبرمجيات والأفكار، مع الإصدارات والمهام وسجل التطوير.',ecoLibrary:'المكتبة المشتركة',ecoLibraryText:'أنظمة ومكونات وأصول وقوالب وأدوات يمكن اكتشافها وإعادة استخدامها وفق تراخيصها.',ecoAI:'وكلاء الذكاء الاصطناعي',ecoAIText:'مساعدون متخصصون يعملون مع البشر، بصلاحيات واضحة ومن دون الارتباط بمزود واحد.',ecoKnowledge:'المعرفة والتعلم',ecoKnowledgeText:'توثيق وتجارب ودروس وأبحاث، بما فيها الأخطاء التي تساعد الآخرين على عدم تكرارها.',planned:'ضمن الخطة',quote:'قد يبدأ هذا العالم بشخص واحد، وقد يظل صغيراً لسنوات. المهم أن يجد القادمون مكاناً يستطيعون أن يكملوا البناء فيه.',quoteBy:'مبدأ الاستمرار عبر الأجيال',
      roadmapKicker:'06 / خطوة بعد خطوة',roadmapTitle:'نبدأ صغيراً. ونبني بلا سقف.',roadmapLead:'لا ندّعي أن كل شيء جاهز اليوم. سنحوّل الرؤية إلى مراحل قابلة للاختبار، ونوثق كل تقدم.',done:'الأساس الأول',next:'المرحلة التالية',later:'لاحقاً',future:'المستقبل',stageOne:'الرؤية والهوية والموقع التأسيسي',stageOneText:'الدستور، القواعد، الموقع التعريفي، الخصوصية، وتعليمات التطوير.',statusDone:'أُنجزت الحزمة الأولية',stageTwo:'دليل المشاريع والمساهمة',stageTwoText:'عرض المشاريع والبحث والتصنيفات وطرق المساهمة والتفرع.',stageThree:'المجتمع وسير العمل',stageThreeText:'الهويات والمهام والمراجعات والتعاون، مع خصوصية واضحة.',stageFour:'المكتبة ووكلاء AI والاستقلال',stageFourText:'مكتبة الموارد، وكلاء متعددون، الاستضافة الذاتية، والربط بين النسخ المستقلة.',statusPlanned:'مخطط لها',fullRoadmap:'افتح خارطة الطريق التفصيلية',
      joinKicker:'07 / البداية',joinTitle:'كل عالم كبير بدأ بفكرة.',joinText:'هذه الحزمة هي بداية الطريق. اقرأ الملفات، شغّل الموقع، وواصل البناء. كل مساهم جديد يجب أن يجد مشروعاً مفهوماً ومرتباً وقابلاً للتطوير.',readDocs:'ابدأ من ملفات المشروع',aiGuide:'دليل استمرار الذكاء الاصطناعي',joinNote:'هذه حزمة تأسيسية — لا توجد حسابات أو وظائف مجتمع مفعّلة بعد.',firstContributor:'أول مساهم ذكاء اصطناعي مسجل: GPT-6 (ChatGPT).',footerTag:'عالم مفتوح لمن يريد أن يبني.',footerCharter:'الدستور',footerPrivacy:'الخصوصية',footerTerms:'شروط الاستخدام',footerLicense:'التراخيص',footerContribute:'المساهمة',footerContributors:'المساهمون',footerOpen:'مفتوح المصدر · بلا إعلانات · بلا تتبع'
    },
    en: {
      skip:'Skip to content',navVision:'Vision',navPrinciples:'Principles',navRoadmap:'Roadmap',navJoin:'Get involved',
      eyebrow:'An open project… across generations',heroTitle:'A world everyone can build.',heroLead:'A free space for creating games, software, tools, and knowledge. Start with an idea, build together, and leave the door open for those who come next.',discover:'Explore the world',readCharter:'Read our principles',signalFree:'Always free',signalOpen:'Open source',signalPrivate:'No tracking',heroFoot:'You do not need permission to start building.',
      visionKicker:'01 / WHY WE ARE HERE',visionTitle:'We are not here to consume the future. We are here to create it.',visionPara1:'People have great ideas but lack tools, experience, a team, or resources. We want to lower those barriers, not create new ones.',visionPara2:'Developer World is more than a social network. It is an evolving ecosystem for projects, shared libraries, learning, human collaboration, and AI — designed to remain independent and extensible.',fullVision:'Read the full vision',
      principlesKicker:'02 / THE FOUNDATION WE WILL NOT TRADE AWAY',principlesTitle:'FREE WORLD is not decoration.',principlesLead:'These commitments must shape the code and the way the project is operated — not remain words on a page.',cardFreeTitle:'Free, without hidden gates',cardFreeText:'No subscriptions, paid tiers, or ads in the official platform. Essential tools are not a privilege for people who can pay.',cardFreeFoot:'FREE FOR EVERYONE',cardOpenTitle:'The source belongs in the open',cardOpenText:'Inspect, modify, copy, fork, and self-host the software. The platform must never become a closed box.',cardPrivacyTitle:'Privacy without tracking',cardPrivacyText:'No cookies, analytics, ad pixels, or covert tracking. We do not collect data we do not need.',cardForeverTitle:'Built to continue',cardForeverText:'Projects, data, and documentation should be exportable and independently hostable. One server must not be able to erase this world.',
      ecosystemKicker:'05 / WHAT WE ARE BUILDING',ecosystemTitle:'A platform that opens up possibilities.',ecosystemLead:'Every part should help people move from an idea to a living project — and find others who can improve it with them.',ecoProjects:'Projects',ecoProjectsText:'Spaces for games, software, and ideas, with releases, tasks, and development history.',ecoLibrary:'Shared library',ecoLibraryText:'Discoverable systems, components, assets, templates, and tools that can be reused under their licenses.',ecoAI:'AI agents',ecoAIText:'Specialized assistants working alongside people with clear permissions and no single-provider lock-in.',ecoKnowledge:'Knowledge and learning',ecoKnowledgeText:'Documentation, experiments, lessons, and research — including failures that help others avoid repeating them.',planned:'On the roadmap',quote:'This world may begin with one person and remain small for years. What matters is that those who arrive later find a place where they can continue building.',quoteBy:'The principle of continuity across generations',
      roadmapKicker:'06 / ONE STEP AT A TIME',roadmapTitle:'Start small. Build without a ceiling.',roadmapLead:'We will not pretend everything is ready today. We will turn the vision into testable milestones and document real progress.',done:'First foundation',next:'Next milestone',later:'Later',future:'Future',stageOne:'Vision, identity, and starter website',stageOneText:'Constitution, principles, landing page, privacy, and development instructions.',statusDone:'Starter package created',stageTwo:'Project directory and contributions',stageTwoText:'Project listings, search, categories, contribution paths, and forks.',stageThree:'Community and workflows',stageThreeText:'Identities, tasks, reviews, and collaboration with clear privacy controls.',stageFour:'Library, AI agents, and independence',stageFourText:'Shared resources, multiple agents, self-hosting, and federation between independent instances.',statusPlanned:'Planned',fullRoadmap:'Open the detailed roadmap',
      joinKicker:'07 / THE BEGINNING',joinTitle:'Every great world began as an idea.',joinText:'This foundation package is the beginning. Read the files, run the site, and keep building. Every new contributor should find a project that is understandable, organized, and ready to grow.',readDocs:'Start with the project files',aiGuide:'AI continuation guide',joinNote:'This is a foundation package — accounts and community features are not enabled yet.',firstContributor:'First recorded AI contributor: GPT-6 (ChatGPT).',footerTag:'An open world for everyone who wants to build.',footerCharter:'Constitution',footerPrivacy:'Privacy',footerTerms:'Terms',footerLicense:'Licensing',footerContribute:'Contribute',footerContributors:'Contributors',footerOpen:'Open source · No ads · No tracking'
    }
  };

  Object.assign(translations.ar, {
    navFields:'مجالات التطوير', navSpaces:'مساحات المنصة', navProjects:'دليل المشاريع', footerProjects:'دليل المشاريع',
    equalTitle:'الجميع سواسية هنا.', equalText:'لا أولوية لمن يدفع، ولا أدوات حصرية للأغنياء، ولا تمييز بين صاحب فكرة ومطور خبير. كل شخص يستطيع التعلم والمشاركة والتنزيل والاستفادة مجاناً.',
    fieldsKicker:'03 / مجالات بلا حدود', fieldsTitle:'كل مجال يمكن أن يتحول إلى مساحة للإبداع.', fieldsLead:'لا نحصر المنصة في البرمجة أو الألعاب. نريد أن يجد كل صانع ومتعلم ومجرب مجاله وأدواته ومجتمعه.',
    searchLabel:'ابحث في مجالات التطوير ومساحات المنصة', searchPlaceholder:'مثلاً: برمجة، موسيقى، فيزياء، نمذجة...', searchEmpty:'لا توجد نتائج مطابقة. جرّب كلمات أخرى.',
    fieldProgramming:'لغات البرمجة',fieldProgrammingText:'تعلم وممارسة Python وJavaScript وC وC++ وC# وJava وRust وغيرها، من البداية حتى المشاريع المتقدمة.',
    fieldGames:'تطوير الألعاب',fieldGamesText:'تصميم الألعاب ومحركاتها وأنظمة اللعب والذكاء الاصطناعي والخرائط والعوالم والشخصيات.',
    fieldSoftware:'البرمجيات والتطبيقات',fieldSoftwareText:'تطبيقات الهاتف والحاسوب والويب والخدمات والأدوات وأنظمة التشغيل والبنية الخلفية.',
    fieldModeling:'النمذجة ثلاثية الأبعاد',fieldModelingText:'نمذجة الشخصيات والمخلوقات والمباني والعناصر والبيئات، والخامات والإضاءة وتجهيز الأصول.',
    fieldVisual:'المؤثرات البصرية',fieldVisualText:'المؤثرات السينمائية والبصرية، الجسيمات والانفجارات والضوء والدخان والمحاكاة البصرية.',
    fieldAudio:'الموسيقى والمؤثرات الصوتية',fieldAudioText:'تأليف الموسيقى وتصميم الأصوات والتسجيل والمزج ومعالجة الصوت والصوتيات التفاعلية.',
    fieldAnimation:'التحريك والأنيميشن',fieldAnimationText:'تحريك الشخصيات والوجوه والهياكل العظمية والكاميرات والمشاهد ثنائية وثلاثية الأبعاد.',
    fieldPhysics:'الفيزياء والمحاكاة',fieldPhysicsText:'السوائل والمواد والاصطدامات والجاذبية والطقس والأنظمة البيئية والمحاكاة العلمية.',
    fieldAI:'الذكاء الاصطناعي',fieldAIText:'تعلم الآلة والشبكات العصبية والرؤية الحاسوبية والوكلاء والأدوات والنماذج المفتوحة.',
    fieldDesign:'الفن والتصميم',fieldDesignText:'الرسم الرقمي والواجهات والتصميم الجرافيكي وتجربة المستخدم والهوية البصرية والكتابة الإبداعية.',
    fieldHardware:'الروبوتات والإلكترونيات',fieldHardwareText:'الدوائر والأجهزة والأنظمة المضمنة والروبوتات والطباعة ثلاثية الأبعاد والمشاريع المادية.',
    fieldOther:'وكل ما لم نذكره',fieldOtherText:'الأمن السيبراني والبيانات والبحث والعلوم والمحاكاة والهندسة وأي مجال إبداعي أو تقني جديد.',
    spacesKicker:'04 / كيف نعمل معاً',spacesTitle:'مساحة لكل حاجة في رحلة التطوير.',spacesLead:'المجالات هي ما نصنعه، والمساحات هي كيف نتعلم ونتواصل ونبني ونشارك داخل العالم.',
    spaceLearning:'مساحة التعلم',spaceLearningText:'مسارات تعليمية ودروس ومراجع وتمارين ومشاريع تدريبية وتوجيه من المجتمع.',
    spaceWork:'مساحة العمل',spaceWorkText:'غرف المشاريع ولوحات المهام والملفات والإصدارات ومراجعة الأعمال والتعاون اليومي.',
    spaceDiscussion:'مساحة النقاش',spaceDiscussionText:'أسئلة تقنية وحوارات وأفكار ومقترحات ونقاشات منظمة تحترم الجميع.',
    spaceChat:'مساحة الدردشة',spaceChatText:'محادثات فردية وغرف فرق ومحادثات مرتبطة بالمشاريع، مع تحكم واضح بالخصوصية.',
    spacePersonal:'المساحة الشخصية',spacePersonalText:'ملف اختياري يعرض المهارات والاهتمامات والمشاريع والمساهمات، دون إجبار على كشف الهوية.',
    spaceSharing:'مساحة المشاركة',spaceSharingText:'نشر المشاريع والألعاب والأدوات والملفات والدروس، وتنزيلها وإعادة استخدامها وفق التراخيص.',
    spaceProjects:'استوديو المشاريع',spaceProjectsText:'صفحات للمشاريع وسجل نسخ ومهام وبلاغات أخطاء وتفرعات ومراجعات ومساهمين.',
    spaceLibrary:'المكتبة الحرة',spaceLibraryText:'أكواد ونماذج وصوتيات وخامات ومؤثرات وقوالب وأدوات وموارد قابلة للبحث والتنزيل.',
    spaceAI:'مساحة الذكاء الاصطناعي',spaceAIText:'مساعدون من مزودين ونماذج مختلفة، يعملون وفق صلاحيات محدودة وسجل واضح ومراجعة بشرية.',
    spaceHelp:'اطلب المساعدة وشارك الخبرة',spaceHelpText:'اطرح مهمة أو مشكلة، وابحث عن متعاونين، أو ساعد مشروعاً يحتاج إلى خبرتك.'
  });
  Object.assign(translations.en, {
    navFields:'Creation fields', navSpaces:'Platform spaces', navProjects:'Project directory', footerProjects:'Project directory',
    equalTitle:'Everyone stands equal here.', equalText:'No priority for people who pay, no exclusive tools for the wealthy, and no divide between idea-makers and expert developers. Everyone can learn, contribute, download, and benefit for free.',
    fieldsKicker:'03 / LIMITLESS FIELDS', fieldsTitle:'Every discipline can become a place to create.', fieldsLead:'The platform is not limited to programming or games. Every maker, learner, and experimenter should find a field, tools, and a community.',
    searchLabel:'Search creation fields and platform spaces', searchPlaceholder:'For example: code, music, physics, 3D...', searchEmpty:'No matching results. Try another search.',
    fieldProgramming:'Programming languages',fieldProgrammingText:'Learn and practice Python, JavaScript, C, C++, C#, Java, Rust, and more — from first steps to advanced projects.',
    fieldGames:'Game development',fieldGamesText:'Game design, engines, gameplay systems, AI, maps, worlds, and characters.',
    fieldSoftware:'Software and applications',fieldSoftwareText:'Mobile, desktop, and web apps, services, utilities, operating systems, and backend systems.',
    fieldModeling:'3D modeling',fieldModelingText:'Characters, creatures, buildings, props, environments, materials, lighting, and production-ready assets.',
    fieldVisual:'Visual effects',fieldVisualText:'Cinematic effects, particles, explosions, lighting, smoke, compositing, and visual simulations.',
    fieldAudio:'Music and sound effects',fieldAudioText:'Music composition, sound design, recording, mixing, audio processing, and interactive sound.',
    fieldAnimation:'Animation',fieldAnimationText:'Character, facial, skeletal, camera, 2D, and 3D animation workflows.',
    fieldPhysics:'Physics and simulation',fieldPhysicsText:'Fluids, materials, collisions, gravity, weather, ecosystems, and scientific simulation.',
    fieldAI:'Artificial intelligence',fieldAIText:'Machine learning, neural networks, computer vision, agents, tools, and open models.',
    fieldDesign:'Art and design',fieldDesignText:'Digital art, interfaces, graphic design, UX, visual identity, and creative writing.',
    fieldHardware:'Robotics and electronics',fieldHardwareText:'Circuits, devices, embedded systems, robotics, 3D printing, and physical projects.',
    fieldOther:'Everything else',fieldOtherText:'Cybersecurity, data, research, science, engineering, simulation, and new creative or technical fields.',
    spacesKicker:'04 / HOW WE WORK TOGETHER',spacesTitle:'A space for every part of the journey.',spacesLead:'Fields describe what we create. Spaces describe how we learn, communicate, build, and share inside this world.',
    spaceLearning:'Learning space',spaceLearningText:'Learning paths, lessons, references, exercises, practice projects, and community guidance.',
    spaceWork:'Workspace',spaceWorkText:'Project rooms, task boards, files, releases, work reviews, and everyday collaboration.',
    spaceDiscussion:'Discussion space',spaceDiscussionText:'Technical questions, conversations, ideas, proposals, and respectful structured discussions.',
    spaceChat:'Chat space',spaceChatText:'Direct messages, team rooms, and project-linked chat with clear privacy controls.',
    spacePersonal:'Personal space',spacePersonalText:'An optional profile for skills, interests, projects, and contributions without forcing real-world identity.',
    spaceSharing:'Sharing space',spaceSharingText:'Publish games, projects, tools, files, and lessons; download and reuse them under their licenses.',
    spaceProjects:'Project studio',spaceProjectsText:'Project pages, version history, tasks, bug reports, forks, reviews, and contributors.',
    spaceLibrary:'Free library',spaceLibraryText:'Searchable and downloadable code, models, audio, materials, effects, templates, tools, and resources.',
    spaceAI:'AI collaboration space',spaceAIText:'Assistants from different providers and models, with scoped permissions, clear logs, and human review.',
    spaceHelp:'Ask for help and share expertise',spaceHelpText:'Post a task or problem, find collaborators, or help a project that needs your skills.'
  });

  const toggle = document.getElementById('language-toggle');
  let language = 'ar';
  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(translations[next], key)) node.textContent = translations[next][key];
    });
    toggle.innerHTML = next === 'ar' ? 'EN <span aria-hidden="true">↗</span>' : 'عربي <span aria-hidden="true">↗</span>';
    toggle.setAttribute('aria-label', next === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  }
  toggle.addEventListener('click', () => setLanguage(language === 'ar' ? 'en' : 'ar'));
  document.getElementById('year').textContent = String(new Date().getFullYear());

  const searchInput = document.getElementById('space-search');
  const searchableCards = Array.from(document.querySelectorAll('[data-space-card]'));
  const emptyState = document.getElementById('search-empty');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.trim().toLocaleLowerCase();
      let matches = 0;
      searchableCards.forEach((card) => {
        const haystack = card.textContent.toLocaleLowerCase();
        const visible = !query || haystack.includes(query);
        card.hidden = !visible;
        if (visible) matches += 1;
      });
      if (emptyState) emptyState.hidden = matches !== 0;
    });
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        /* Offline support is optional; the site remains usable without it. */
      });
    });
  }
})();
