// عدّل النص العربي أولًا ثم ترجمته الإنجليزية. احفظ الملف وأعد تحميل الصفحة.
// Edit the Arabic text first and the English translation second.
const profile = {
  name: ["حسام الخضر","Hossam Al-Khader"],
  role: ["مدرّب ذكاء اصطناعي ومطوّر ويب","AI Trainer & Full-Stack Developer"],
  location: ["صنعاء، اليمن","Sana’a, Yemen"],
  intro: [
    "أُدرّب الأفراد وفرق العمل على استخدام الذكاء الاصطناعي، وأبني مواقع ومنصات ذكية للتعليم والأعمال.",
    "I teach people and teams how to use AI in their work and build web platforms for education and business."
  ],
  about: [
    ["أنا مهندس تقنية معلومات من صنعاء. تخرّجت في جامعة سبأ عام 2026، الأول على دفعتي مع مرتبة الشرف الأولى. بدأتُ بتدريس الإنجليزية في معهد تك زون، ثم درّست في مركز جامعة الأندلس ومدرسة النبأ.",
     "I’m an IT engineer based in Sana’a. I graduated first in my class with first-class honours from Saba University in 2026. I began teaching English at TechZone and later taught at Al-Andalus University’s training centre and Al-Naba School."],
    ["في قاعة التدريب، أبدأ بمهمة يعرفها المتدرّب. مع المعلّم نُعدّ اختبارًا، ومع فريق التسويق نُنتج حملة. نختار الأداة ونجرّب أكثر من صياغة، ثم نراجع ما أنجزناه ونحمي خصوصية البيانات.",
     "My workshops start with a familiar task. With teachers, we might write a quiz. With a marketing team, we might produce a campaign. We select a tool, test different prompts, and review the output while protecting private data."],
    ["منذ أغسطس 2025 أتولّى تطوير منصتَي كاني ويمني جوبز وإدارتهما، من تصميم قواعد البيانات والواجهات إلى دمج تقنيات الذكاء الاصطناعي ونشر التحديثات.",
     "Since August 2025, I’ve managed and developed Canny and Yemeni Jobs, working on everything from databases and interfaces to AI features and production releases."]
  ],
  phone: "+967 771 544 901",
  email: "alkhaderhossam98@gmail.com",
  instagram: "eng_hossam.nabil",
  facebookName: "Hossam Al-Khader",
  facebook: "", // ألصق هنا رابط الحساب المباشر بدل البحث بالاسم
  github: "king7nhgit",
  courseLink: "", // رابط الدورة المسجلة إن توفر، وإلا يُطلب عبر واتساب
  files: {cv:"files/CV.pdf", guide:"files/Programs.pdf", portfolio:"files/Portfolio.pdf"},
  stats: [
    ["building",8,"جهات تدريبية","Training partners"],
    ["users",10,"ورش عمل","Workshops"],
    ["cap",4,"برامج تدريبية","Training programs"],
    ["code",2,"منصّات ويب","Web platforms"]
  ]
};

// انسخ كتلة برنامج كامل لإضافة برنامج. الرسم يتبع قيمة art.
const programs = [
  {
    art:"orbit",
    title:["الذكاء الاصطناعي التوليدي","Generative AI"],
    track:["البرنامج الأساسي","Foundations"],
    duration:["20 ساعة","20 hours"],
    schedule:["10 محاضرات خلال أسبوعين","10 sessions over two weeks"],
    summary:["تعلّم اختيار الأداة المناسبة لعملك، من إعداد تقرير إلى تحليل جدول بيانات.","Choose the right tool for a task, from drafting reports to analysing a spreadsheet."],
    topics:[
      ["اختيار النماذج وكتابة أوامر واضحة والتحقق من النتائج.","Choose models, write clear prompts and verify outputs."],
      ["إعداد المستندات والعروض والتقارير، وتصميم الصور وإنتاج الصوت والفيديو.","Create documents, slides, reports, images, audio and video."],
      ["تحليل البيانات وإجراء عمليات محاسبية في Excel.","Analyse data and work through accounting tasks in Excel."],
      ["تجربة البرمجة بمساعدة الذكاء الاصطناعي والمساعدات الذكية وقواعد المعرفة وحدود الاستخدام الآمن.","Try AI-assisted coding, assistants and knowledge bases, and identify safe limits for using agents."]
    ],
    outcome:["مشروع عملي يوظّف أدوات الذكاء الاصطناعي في مهمة من دراستك أو عملك.","Complete a practical project using AI for a task from your studies or work."]
  },
  {
    art:"core",
    title:["الذكاء الاصطناعي التوليدي","Generative AI"],
    track:["البرنامج المكثّف","Intensive"],
    duration:["40 ساعة","40 hours"],
    schedule:["20 محاضرة خلال شهر تدريبي","20 sessions over one month"],
    summary:["ابنِ مساعدًا يستند إلى ملفاتك واربطه بأدوات العمل لأتمتة المهام المتكررة.","Build an assistant grounded in your documents and connect it to tools that automate recurring tasks."],
    topics:[
      ["هندسة الأوامر المتقدمة، وإعداد تقارير Word وPDF وتحليل البيانات في Excel.","Advanced prompting, Word and PDF reports, and data analysis in Excel."],
      ["تصميم الهوية البصرية وإنتاج المحتوى التسويقي بالصوت والفيديو.","Design visual identities and produce marketing audio and video."],
      ["بناء موقع ومساعد ذكي مرتبط بقاعدة معرفة.","Build a website and an assistant connected to a knowledge base."],
      ["أتمتة Google Workspace باستخدام n8n وإنشاء وكلاء أذكياء وبوتات Telegram.","Automate Google Workspace with n8n and build AI agents and Telegram bots."]
    ],
    outcome:["مشروع متكامل يجمع إنتاج المحتوى والبرمجة وأتمتة سير العمل.","Deliver an integrated project combining content, development and workflow automation."]
  },
  {
    art:"prism",
    title:["التسويق وصناعة المحتوى","Marketing & Content Creation"],
    track:["بالذكاء الاصطناعي","AI for marketing"],
    duration:["5 أيام + مشروع","5 days + project"],
    schedule:["خمسة أيام تدريبية ويوم إضافي للمشروع الختامي","Five training days plus a dedicated project day"],
    summary:["حوّل فكرة الحملة إلى إعلانات ومنشورات وفيديوهات قصيرة جاهزة للنشر.","Turn a campaign idea into ads, social posts and short videos ready to publish."],
    topics:[
      ["تحديد الجمهور وصياغة الأوامر التسويقية وكتابة الإعلانات والسيناريوهات.","Define an audience, design marketing prompts and write ad copy and scripts."],
      ["تصميم الصور والمنشورات المتسلسلة بهوية بصرية موحّدة.","Design images and carousels with a consistent visual identity."],
      ["إنتاج مقاطع قصيرة ومونتاجها وإضافة تعليق صوتي.","Create and edit short videos and add a voice-over."],
      ["تخطيط الحملة وجدولة المحتوى وقياس الأداء.","Plan the campaign, schedule posts and measure performance."]
    ],
    outcome:["حملة رقمية متكاملة تشمل خطة النشر والمواد النصية والمرئية.","Produce a complete digital campaign with copy, visuals and a publishing calendar."]
  },
  {
    art:"cube",
    title:["البرمجة بالذكاء الاصطناعي","AI-Assisted Programming"],
    track:["Vibe Coding","Vibe Coding"],
    duration:["30 ساعة","30 hours"],
    schedule:["15 محاضرة على مدار ثلاثة أسابيع","15 sessions over three weeks"],
    summary:["طوّر موقعًا وتطبيق هاتف، واربطهما بالبيانات وأضف ميزة ذكية إلى الموقع.","Develop a website and a mobile app with data storage, then integrate an AI feature into the site."],
    topics:[
      ["استخدام Codex وAntigravity لكتابة الشيفرة وفهمها وفحص الأخطاء.","Use Codex and Antigravity to write, understand and debug code."],
      ["تطوير الواجهات والخدمات الخلفية باستخدام Laravel 12 وMySQL.","Build interfaces and backend services with Laravel 12 and MySQL."],
      ["دمج الذكاء الاصطناعي عبر واجهات API وحماية مفاتيح الوصول.","Integrate AI through APIs while protecting access keys."],
      ["بناء تطبيقات Flutter وDart، والتعامل مع SQLite وFirebase وSupabase وإدارة الإصدارات على GitHub.","Build apps in Flutter and Dart, work with SQLite, Firebase and Supabase, and manage versions on GitHub."]
    ],
    outcome:["نموذج لموقع وتطبيق هاتف قابلين للتجربة ومرتبطين بالبيانات.","Finish working prototypes of a data-connected website and mobile app."]
  }
];

const recorded = {
  title:["ابنِ موقعك باستخدام الذكاء الاصطناعي","Build Your Website with AI"],
  provider:["أكاديمية نهج الذكاء الاصطناعي","AI Approach Academy"],
  summary:["دورة مجانية مسجّلة للمبتدئين. في ساعة واحدة، أشرح لك كيف تبني موقعك وتخصّصه وتنشره باستخدام Antigravity.","A free, one-hour recorded course for beginners. I show you how to build, customise and publish a website with Antigravity."]
};

// الملصق، الفئة، الجهة، العنوان، التفاصيل. الفئات course أو workshop أو team أو online
const events = [
  ["9.jpg","team",["مدارس رواد الوطن الأهلية","Ruwad Al-Watan Schools"],["الذكاء الاصطناعي في العمل الإداري","AI for administrative work"],["27 أغسطس 2026 · ورشة للكادر الإداري في الفروع الثلاثة حول توظيف الأدوات الذكية لإنجاز المهام اليومية.","27 August 2026 · A practical workshop for administrative staff across three branches on applying AI to everyday tasks."]],
  ["3.jpg","course",["معهد لينغولاند","Lingo Land Institute"],["البرمجة بالذكاء الاصطناعي","Vibe Coding"],["مسار تدريبي للتقنيين مدته 30 ساعة، يجمع بين تطوير الويب وتطبيقات الهاتف ودمج خدمات الذكاء الاصطناعي.","A 30-hour program for technical learners covering web and mobile development and AI integration."]],
  ["7.jpg","workshop",["حاضنة الأعمال مرايا","Maraya Business Incubator"],["ما وراء الذكاء الاصطناعي","Beyond AI"],["3 ديسمبر 2026 · ورشة حول صياغة الأوامر واختيار الأدوات وتوظيفها في الحياة المهنية.","3 December 2026 · A workshop on prompt design, tool selection and practical career applications."]],
  ["10.jpg","team",["شركة نهج الذكاء الاصطناعي","AI Approach Company"],["المساعدون والوكلاء في بيئة العمل","AI assistants and agents at work"],["16 أكتوبر 2026 · ورشة عن بُعد حول ChatGPT وNotebookLM وGemini Gems وAntigravity وتطبيقاتها في العمل.","16 October 2026 · A remote workshop on workplace uses of ChatGPT, NotebookLM, Gemini Gems and Antigravity."]],
  ["1.jpg","course",["معهد تك زون","TechZone Institute"],["الذكاء الاصطناعي التطبيقي","Applied artificial intelligence"],["قدّمت دفعتين تدريبيتين في أغسطس وسبتمبر 2026، بعد ورشة تعريفية في 2 يوليو حول فوائد الأدوات الذكية ومخاطرها وأثرها على الوظائف.","I taught two cohorts in August and September 2026 following a 2 July workshop on the benefits, risks and impact of AI on jobs."]],
  ["4.jpg","course",["معهد فيجن (V.I)","Vision Institute (V.I.)"],["التسويق وصناعة المحتوى","Marketing and content creation"],["بدأت الدورة في 6 ديسمبر 2026. يتدرّب المشاركون على كتابة الإعلانات وتصميم المنشورات وإعداد حملات رقمية.","The course began on 6 December 2026. Participants practise copywriting, visual design and digital campaign production."]],
  ["2.jpg","course",["معهد لينغولاند","Lingo Land Institute"],["دورة الذكاء الاصطناعي","Artificial intelligence course"],["دفعتان في أكتوبر ونوفمبر 2026. قدّمت في المعهد أيضًا ورشة تعريفية في 5 يوليو وورشة لمعلّمي الإنجليزية في 12 نوفمبر.","Two cohorts in October and November 2026. I also taught an introductory session on 5 July and a workshop for English teachers on 12 November."]],
  ["5.jpg","workshop",["معهد تايدي للتدريب والتأهيل","TYDI Training Institute"],["مقدّمة في الذكاء الاصطناعي","Introduction to AI"],["13 أغسطس 2026 · ورشة تعريفية عن الذكاء الاصطناعي وأبرز استخداماته.","13 August 2026 · An introductory workshop on artificial intelligence and its uses."]],
  ["6.jpg","workshop",["معهد تك زون","TechZone Institute"],["أمسية الذكاء الاصطناعي","AI evening session"],["إعلان أمسية مجانية حول الذكاء الاصطناعي في معهد تك زون.","Announcement for a free evening session on AI at TechZone Institute."]],
  ["8.jpg","workshop",["معهد فيجن (V.I)","Vision Institute (V.I.)"],["ورشة التسويق وصناعة المحتوى","AI marketing workshop"],["5 ديسمبر 2026 · ورشة تمهيدية عن التسويق وصناعة المحتوى بالذكاء الاصطناعي سبقت الدورة التخصصية.","5 December 2026 · An introduction to AI for marketing and content creation ahead of the specialised course."]],
  ["11.jpg","workshop",["مركز بروكسل","Broxel Institute"],["الذكاء الاصطناعي في المذاكرة","Using AI to study"],["ورشة للطلاب حول فهم الدروس وتنظيم الأفكار وإعداد اختبارات تجريبية باستخدام الذكاء الاصطناعي.","A student workshop on understanding lessons, organising ideas and creating practice exams with AI."]],
  ["12.jpg","workshop",["معهد لينغولاند","Lingo Land Institute"],["ندوة لطلاب الشهادتين","AI for exam preparation"],["26 نوفمبر 2026 · ندوة لطلاب الصف التاسع والثالث الثانوي حول المذاكرة والاستعداد للاختبارات الوزارية.","26 November 2026 · A seminar on studying and preparing for national exams for ninth-grade and final-year secondary students."]],
  ["13.png","online",recorded.provider,recorded.title,recorded.summary]
];

const projects = [
  {
    title:["منصّة كاني التعليمية","Canny Educational Platform"],
    description:["أطوّر المنصّة وأديرها لتنظيم الدورات وتسهيل متابعة التعلّم. أدمج فيها ميزات تقدّم للطالب ملاحظات فورية بالذكاء الاصطناعي.","I build and manage tools for course administration and student learning, including AI features that give learners immediate feedback."],
    url:"https://cannyplatform.com/",logo:"assets/canny.png",skills:["Laravel 12","MySQL","REST API"]
  },
  {
    title:["منصّة يمني جوبز","Yemeni Jobs"],
    description:["أطوّر منصّة تربط الباحثين عن عمل بأصحاب الأعمال، وأعمل على مطابقة مهارات المتقدّمين مع الوظائف واقتراح الفرص المناسبة.","I develop a platform connecting employers and job seekers, with AI-assisted features that match skills to openings and suggest relevant roles."],
    url:"https://yemenijobs.com/",logo:"assets/jobs.png",skills:["Laravel 12","MySQL","AI"]
  },
  {
    title:["نماذج الرؤية الحاسوبية","Computer vision prototypes"],
    description:["طوّرت نماذج لاكتشاف الألوان والتعرّف على العملات الورقية والأجسام، ودرّبتها وقيّمت أداءها باستخدام مجموعات بيانات مخصّصة.","I built prototypes to detect colours and recognise banknotes and objects, training and evaluating the models on custom datasets."],
    skills:["Python","Computer Vision"]
  }
];
