import { Part, ContentType } from '../../types';

export const part9: Part = {
  id: 'part9',
  partTitle: 'الباب التاسع: تحليل البيانات واتخاذ القرار',
  icon: '📊',
  chapters: [
    {
      id: 'part9_chapter1',
      chapterTitle: 'الفصل التاسع: تحليل البيانات واتخاذ القرار في أنظمة SaaS – من التتبع إلى النمو القائم على البيانات',
      sections: [
        {
          id: 'part9_ch1_sec1',
          title: 'مقدمة: لماذا لا يمكن إدارة نظام SaaS بدون بيانات؟',
          icon: '📌',
          content: [
            {
              type: ContentType.PARAGRAPH,
              text: 'تخيل أنك تقود طائرة حديثة في ليلة عاصفة. هل ستعتمد على حدسك لتحديد الارتفاع والسرعة واتجاه الرياح؟ أم أنك ستنظر إلى لوحة العدادات أمامك، والتي تعرض كل مؤشر حيوي بدقة؟ في عالم <b>SaaS (البرنامج كخدمة)</b>، فإن إدارة منتجك بدون بيانات تحليلية دقيقة تشبه تمامًا قيادة تلك الطائرة في الظلام وأنت مغمض العينين. قد تبقى محلقًا لبعض الوقت، لكن الهبوط الآمن ليس مضمونًا.',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'تفشل العديد من أنظمة SaaS الواعدة ليس بسبب سوء التصميم أو ضعف التسويق، ولكن لأن مؤسسيها ليس لديهم صورة حقيقية عما يحدث داخل محركهم. لا يعرفون من هم أفضل عملائهم، ولماذا يغادر الآخرون. لا يفهمون أي الميزات هي الأكثر استخدامًا، وأيها مهمل تمامًا. كما يقول بيتر دراكر، أبو الإدارة الحديثة: "لا يمكنك إدارة ما لا يمكنك قياسه. إذا لم تقسه، فلا يمكنك تحسينه. وإذا لم تحسنه، فأنت تتراجع".',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'في هذا الفصل، لن نكتفي بسرد أدوات التحليل. سوف نحلل عقلية النمو القائم على البيانات. سنبني لوحة العدادات الخاصة بك معًا، ونتعلم كيفية قراءة الإشارات التي ترسلها، واتخاذ قرارات استراتيجية بناءً عليها. البيانات ليست مجرد أرقام؛ إنها <b>صوت عملائك يتحدث إليك بلغة الأفعال</b>. سندرس:',
            },
            {
              type: ContentType.LIST_UNORDERED,
              items: [
                '<b>كيفية تتبع سلوك المستخدم داخل تطبيق SaaS</b> بدقة وأخلاقية.',
                '<b>تحليل مؤشرات الأداء الرئيسية (KPIs)</b> مثل MRR، معدل التوقف، LTV، والاحتفاظ، وكيفية حسابها وتفسيرها بعمق.',
                '<b>كود عملي ومفصل</b> لجمع البيانات من الواجهة الأمامية، تخزينها في الواجهة الخلفية، وعرضها في لوحة معلومات تفاعلية.',
                '<b>استخدام اختبار A/B</b> كأداة علمية لاتخاذ قرارات قائمة على الأدلة، وليس على الآراء الشخصية.',
                '<b>دراسات حالة معمقة</b> من شركات مثل <b>Notion، Slack، وHubSpot</b> وكيف استخدموا البيانات لتغذية نموهم الأسطوري.',
                '<b>تمارين تطبيقية</b> ستساعدك على بناء لوحة تحليلات أولية لمنتجك.',
              ],
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'بعد قراءة هذا الفصل، ستتمكن من تحويل منتجك من صندوق أسود غامض إلى نظام شفاف يمكنك فهمه، تحسينه، وتوجيهه نحو نمو مستدام. ستتعلم كيف تستمع إلى ما يخبرك به المستخدمون من خلال أفعالهم، وليس فقط كلماتهم.',
            },
          ]
        },
        {
          id: 'part9_ch1_sec2',
          title: '9.1 لماذا تعتبر التحليلات ضرورية في SaaS؟',
          icon: '🔍',
          content: [
            { type: ContentType.HEADING3, text: '📘 الفرق بين SaaS والمنتجات التقليدية: مشكلة الدلو المثقوب' },
            { type: ContentType.PARAGRAPH, text: 'لفهم أهمية التحليلات، يجب أن ندرك الفرق الجوهري في نموذج العمل بين SaaS وبيع البرامج التقليدية (On-Premise). في النموذج التقليدي، تبيع منتجًا مرة واحدة، وتنتهي العلاقة عند البيع. في SaaS، البيع هو مجرد البداية. أنت تحاول ملء دلو بالماء (العملاء)، لكن هذا الدلو به ثقوب (التوقف عن الاشتراك). إذا لم تسد الثقوب (الاحتفاظ بالعملاء)، فستستمر في صب الماء إلى ما لا نهاية دون أن يمتلئ الدلو أبدًا.' },
            { type: ContentType.PARAGRAPH, text: `<div class="my-6 grid grid-cols-1 md:grid-cols-2 gap-8 font-sans" dir="ltr">
    <!-- Traditional Product -->
    <div class="bg-stone-50 border border-stone-200 rounded-lg p-6 shadow-sm text-right">
        <h4 class="text-xl font-bold text-stone-800 mb-4">📦 المنتج التقليدي (بيع لمرة واحدة)</h4>
        <ul class="space-y-3 text-sm text-stone-600">
            <li class="flex items-start gap-2"><strong class="text-sky-600">الإيرادات:</strong> تتركز بالكامل في لحظة الشراء.</li>
            <li class="flex items-start gap-2"><strong class="text-sky-600">العلاقة:</strong> قصيرة الأجل، تنتهي بعد البيع.</li>
            <li class="flex items-start gap-2"><strong class="text-sky-600">التوقف:</strong> غير ذي صلة.</li>
            <li class="flex items-start gap-2"><strong class="text-sky-600">البيانات المطلوبة:</strong> محدودة (من اشترى؟).</li>
            <li class="flex items-start gap-2"><strong class="text-sky-600">اتخاذ القرار:</strong> غير متكرر (عند التخطيط للإصدار التالي).</li>
        </ul>
    </div>

    <!-- SaaS Product -->
    <div class="bg-stone-50 border border-stone-200 rounded-lg p-6 shadow-sm text-right">
        <h4 class="text-xl font-bold text-stone-800 mb-4">☁️ نظام SaaS (اشتراك متكرر)</h4>
        <ul class="space-y-3 text-sm text-stone-600">
            <li class="flex items-start gap-2"><strong class="text-amber-600">الإيرادات:</strong> موزعة على مدى حياة العميل.</li>
            <li class="flex items-start gap-2"><strong class="text-amber-600">العلاقة:</strong> طويلة الأجل ومستمرة.</li>
            <li class="flex items-start gap-2"><strong class="text-amber-600">التوقف:</strong> المقياس الأخطر.</li>
            <li class="flex items-start gap-2"><strong class="text-amber-600">البيانات المطلوبة:</strong> مستمرة ودقيقة (من، كيف، متى، ولماذا؟).</li>
            <li class="flex items-start gap-2"><strong class="text-amber-600">اتخاذ القرار:</strong> يومي ومستمر بناءً على سلوك المستخدم.</li>
        </ul>
    </div>
</div>`},
            { type: ContentType.NOTE, text: '🔹 في SaaS، **كل يوم يمكن أن يحدث فرقًا**. أنت لا تبيع منتجًا؛ أنت تبيع نتيجة. إذا توقف المستخدم عن تحقيق تلك النتيجة، فسيتوقف عن الدفع. البيانات هي الطريقة الوحيدة لمعرفة ما إذا كان عملاؤك ينجحون أم لا. إذا لم تحلل، فأنت تمشي في الظلام.' },
            { type: ContentType.HEADING3, text: '🧩 ماذا يجب أن تحلل في SaaS؟' },
            { type: ContentType.PARAGRAPH, text: 'التحليلات ليست مجرد "تتبع النقرات". إنها قصة كاملة عن رحلة عميلك. يمكن تقسيمها إلى فئات رئيسية:'},
            { type: ContentType.DEFINITION_LIST, definitionItems: [
              { term: 'تحليلات التسويق', definition: '<b>الأسئلة:</b> من أين يأتي أفضل الزوار؟ أي قنوات التسويق هي الأكثر فعالية؟ ما هي تكلفة اكتساب العميل (CAC) من كل قناة؟' },
              { term: 'تحليلات المنتج', definition: '<b>الأسئلة:</b> ما هي الميزات الأكثر استخدامًا (والأقل استخدامًا)؟ أين يعاني المستخدمون في الواجهة؟ كم من الوقت يستغرق المستخدم للوصول إلى "لحظة الإدراك!"؟' },
              { term: 'تحليلات الإيرادات', definition: '<b>الأسئلة:</b> ما هي الإيرادات الشهرية المتكررة (MRR)؟ ما هو معدل التوقف عن الاشتراك؟ ما هي قيمة العميل مدى الحياة (LTV)؟' },
              { term: 'تحليلات الأداء', definition: '<b>الأسئلة:</b> ما هو متوسط وقت تحميل الصفحة؟ كم عدد الأخطاء التي تحدث في الواجهة الخلفية؟ هل هناك تباطؤ في وقت استجابة واجهة برمجة التطبيقات؟' },
            ]},
          ]
        },
        {
          id: 'part9_ch1_sec3',
          title: '9.2 مؤشرات الأداء الرئيسية (KPIs) في SaaS',
          icon: '📊',
          content: [
            { type: ContentType.HEADING3, text: '1. الإيرادات الشهرية المتكررة (MRR)' },
            { type: ContentType.PARAGRAPH, text: 'هذا هو شريان حياة عملك. ليس مجرد رقم، بل قصة نموك (أو تراجعك) شهرًا بعد شهر.' },
            { type: ContentType.HEADING4, text: '📈 الصيغة الأساسية' },
            { type: ContentType.PREFORMATTED_TEXT, text: `MRR = Σ (متوسط الإيرادات الشهرية لكل عميل)` },
            { type: ContentType.HEADING4, text: '🧮 تشريح تغييرات MRR (شلال MRR)'},
            { type: ContentType.PARAGRAPH, text: 'لفهم الصحة الحقيقية لعملك، يجب عليك تحليل مكونات MRR. تخيلها كشلال:'},
            { type: ContentType.IMAGE_PLACEHOLDER, alt: 'مخطط شلال MRR يوضح MRR الجديد، التوسعي، الانكماشي، والمتوقف.'},
            { type: ContentType.CODE_BLOCK, language: 'text', code: `صافي MRR الجديد = MRR الجديد + MRR التوسعي - MRR الانكماشي - MRR المتوقف` },
            { type: ContentType.DEFINITION_LIST, definitionItems: [
                { term: 'MRR الجديد', definition: 'الإيرادات من العملاء الجدد الذين اشتركوا هذا الشهر.'},
                { term: 'MRR التوسعي', definition: 'الإيرادات الإضافية من العملاء الحاليين الذين قاموا بالترقية إلى خطة أعلى أو أضافوا مستخدمين جدد.'},
                { term: 'MRR الانكماشي', definition: 'الإيرادات المفقودة من العملاء الحاليين الذين قاموا بتخفيض خطتهم.'},
                { term: 'MRR المتوقف', definition: 'الإيرادات المفقودة من العملاء الذين ألغوا اشتراكهم بالكامل هذا الشهر.'},
            ]},
            { type: ContentType.NOTE, title: '🔹 تحليل عميق', text: 'قد يكون لدى شركة MRR جديد مرتفع، ولكن إذا كان MRR المتوقف مرتفعًا أيضًا، فهذا يشبه محاولة ملء دلو مثقوب. المشكلة ليست في جذب العملاء، بل في الاحتفاظ بهم. الوصول إلى **صافي التوقف السلبي (Net Negative Churn)** (حيث يكون MRR التوسعي أكبر من MRR المتوقف) هو الهدف الأسمى، ويعني أن عملك ينمو حتى لو لم تكتسب أي عملاء جدد.' },
            { type: ContentType.HEADING3, text: '2. معدل التوقف عن الاشتراك (Churn Rate)' },
            { type: ContentType.PARAGRAPH, text: 'هذا هو العدو الصامت لكل شركة SaaS. إنها النسبة المئوية للعملاء أو الإيرادات التي تفقدها كل شهر.'},
            { type: ContentType.HEADING4, text: 'توقف العملاء مقابل توقف الإيرادات'},
            { type: ContentType.LIST_UNORDERED, items: [
              '<b>توقف العملاء:</b> النسبة المئوية للعملاء الذين يغادرون. `(عدد العملاء المتوقفين / إجمالي العملاء) * 100`',
              '<b>توقف الإيرادات:</b> النسبة المئوية للإيرادات المفقودة. `(MRR المتوقف / إجمالي MRR) * 100`'
            ]},
            { type: ContentType.PARAGRAPH, text: '<b>لماذا توقف الإيرادات أكثر أهمية؟</b> تخيل أنك فقدت 10 عملاء من الخطة الأساسية (10 دولارات لكل منهم) واكتسبت عميلاً مؤسسيًا واحدًا (500 دولار). لقد فقدت 9 عملاء (توقف عملاء مرتفع)، لكن إيراداتك زادت (قد يكون توقف الإيرادات سلبيًا). التركيز على توقف الإيرادات يجعلك تهتم بعملائك الأكثر قيمة.'},
            { type: ContentType.NOTE, title: '✅ معدل جيد', text: 'أقل من 5-7٪ سنويًا لشركات B2B التي تستهدف المؤسسات الكبيرة، وأقل من 3-5٪ شهريًا لشركات B2C أو تلك التي تستهدف الشركات الصغيرة.'},
            { type: ContentType.HEADING3, text: '3. قيمة العميل مدى الحياة (LTV)' },
            { type: ContentType.PARAGRAPH, text: 'هذا هو إجمالي الإيرادات التي تتوقع الحصول عليها من عميل واحد قبل أن يغادر. يخبرك كم يمكنك إنفاقه لاكتساب عميل جديد.'},
            { type: ContentType.PREFORMATTED_TEXT, text: `LTV = (متوسط الإيرادات لكل حساب - ARPA) / (معدل توقف العملاء)`},
            { type: ContentType.PARAGRAPH, text: '<b>مثال:</b> إذا كان متوسط اشتراكك 50 دولارًا شهريًا ومعدل التوقف 5٪ (0.05)، فإن LTV = 50 / 0.05 = **1000 دولار**.'},
            { type: ContentType.HEADING3, text: '4. تكلفة اكتساب العميل (CAC)' },
            { type: ContentType.PARAGRAPH, text: 'كم يكلفك إقناع شخص ما بأن يصبح عميلاً؟'},
            { type: ContentType.PREFORMATTED_TEXT, text: `CAC = (إجمالي تكاليف التسويق والمبيعات) / (عدد العملاء الجدد)`},
            { type: ContentType.PARAGRAPH, text: '<b>مثال:</b> أنفقت 10000 دولار على الإعلانات ورواتب فريق التسويق في شهر واحد واجتذبت 200 عميل جديد. CAC = 10000 / 200 = **50 دولارًا**.'},
            { type: ContentType.HEADING3, text: '5. نسبة LTV إلى CAC – المقياس الذهبي' },
            { type: ContentType.PARAGRAPH, text: 'تحدد هذه النسبة ما إذا كان نموذج عملك مربحًا على المدى الطويل.'},
            { type: ContentType.LIST_UNORDERED, items: [
              '<b>< 1:1</b> - أنت تخسر المال مع كل عميل جديد. كارثة.',
              '<b>1:1</b> - أنت فقط تغطي تكاليفك. غير مستدام.',
              '<b>3:1</b> - هذه نسبة صحية. لديك ما يكفي من المال لتغطية التكاليف الأخرى (مثل البحث والتطوير) وتحقيق ربح.',
              '<b>> 4:1</b> - نموذج رائع، ولكنه قد يعني أنك لا تستثمر ما يكفي في التسويق ويمكن أن تنمو بشكل أسرع.',
            ]},
            { type: ContentType.HEADING3, text: '6. فترة استرداد CAC' },
            { type: ContentType.PARAGRAPH, text: 'كم من الوقت (بالأشهر) يستغرق استرداد الأموال التي أنفقتها لاكتساب عميل؟'},
            { type: ContentType.PREFORMATTED_TEXT, text: `فترة الاسترداد = CAC / (ARPA * الهامش الإجمالي)`},
            { type: ContentType.NOTE, title: '✅ الهدف', text: 'يجب أن تكون هذه الفترة أقل من 12 شهرًا. إذا استغرق الأمر أكثر من عام لاسترداد تكلفة اكتساب العميل، فإنك تخاطر بنفاد السيولة النقدية.'},
          ]
        },
        {
          id: 'part9_ch1_sec4',
          title: '9.3 أدوات التحليل في SaaS',
          icon: '🧰',
          content: [
            {
              type: ContentType.PARAGRAPH, text: 'يعتمد اختيار الأداة المناسبة على مرحلة شركتك، ميزانيتك، وعمق التحليل الذي تحتاجه. إليك مقارنة بين الخيارات الشائعة:'
            },
            {
              type: ContentType.PARAGRAPH, text: `<div class="my-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans text-right" dir="ltr">
    
    <!-- Google Analytics 4 -->
    <div class="bg-white border border-stone-200 rounded-lg p-5 shadow-sm flex flex-col">
        <h4 class="text-lg font-bold text-stone-800">Google Analytics 4</h4>
        <p class="text-sm text-stone-500 mb-3">تحليلات الموقع</p>
        <div class="flex-grow space-y-2 text-sm">
            <p><strong>المزايا:</strong> مجاني، تكامل ممتاز مع إعلانات جوجل.</p>
            <p><strong>العيوب:</strong> لا يركز على المستخدم الفردي، ضعيف في تحليل مسارات التحويل والاحتفاظ داخل التطبيق.</p>
        </div>
        <p class="mt-4 pt-3 border-t text-xs font-semibold text-sky-700">الأفضل لـ: الشركات في مراحلها الأولى لتتبع مصادر حركة المرور.</p>
    </div>

    <!-- Mixpanel -->
    <div class="bg-white border border-stone-200 rounded-lg p-5 shadow-sm flex flex-col">
        <h4 class="text-lg font-bold text-stone-800">Mixpanel</h4>
        <p class="text-sm text-stone-500 mb-3">تحليلات المنتج (قائمة على الأحداث)</p>
        <div class="flex-grow space-y-2 text-sm">
            <p><strong>المزايا:</strong> قوي جدًا في تحليل مسارات التحويل والاحتفاظ، سهل الاستخدام.</p>
            <p><strong>العيوب:</strong> مكلف على نطاق واسع.</p>
        </div>
        <p class="mt-4 pt-3 border-t text-xs font-semibold text-sky-700">الأفضل لـ: شركات SaaS التي تركز على تحسين تجربة المنتج.</p>
    </div>
    
    <!-- Amplitude -->
    <div class="bg-white border border-stone-200 rounded-lg p-5 shadow-sm flex flex-col">
        <h4 class="text-lg font-bold text-stone-800">Amplitude</h4>
        <p class="text-sm text-stone-500 mb-3">تحليلات المنتج (قائمة على الأحداث)</p>
        <div class="flex-grow space-y-2 text-sm">
            <p><strong>المزايا:</strong> خطة مجانية سخية، تحليلات سلوكية وتنبؤية قوية.</p>
            <p><strong>العيوب:</strong> منحنى تعلم حاد، يمكن أن يكون معقدًا للمبتدئين.</p>
        </div>
        <p class="mt-4 pt-3 border-t text-xs font-semibold text-sky-700">الأفضل لـ: الشركات التي تعتمد على البيانات وتحتاج إلى فهم عميق للسلوك.</p>
    </div>

    <!-- PostHog -->
    <div class="bg-white border border-stone-200 rounded-lg p-5 shadow-sm flex flex-col">
        <h4 class="text-lg font-bold text-stone-800">PostHog</h4>
        <p class="text-sm text-stone-500 mb-3">منصة متكاملة (مفتوحة المصدر)</p>
        <div class="flex-grow space-y-2 text-sm">
            <p><strong>المزايا:</strong> استضافة ذاتية، تحليلات، تسجيل الجلسات، اختبار A/B.</p>
            <p><strong>العيوب:</strong> يتطلب إدارة تقنية إذا تم استضافته ذاتيًا.</p>
        </div>
        <p class="mt-4 pt-3 border-t text-xs font-semibold text-sky-700">الأفضل لـ: الشركات التقنية التي تريد حلاً متكاملاً وتحكمًا كاملاً في بياناتها.</p>
    </div>

    <!-- Hotjar/Clarity -->
    <div class="bg-white border border-stone-200 rounded-lg p-5 shadow-sm flex flex-col">
        <h4 class="text-lg font-bold text-stone-800">Hotjar / Microsoft Clarity</h4>
        <p class="text-sm text-stone-500 mb-3">تحليلات نوعية</p>
        <div class="flex-grow space-y-2 text-sm">
            <p><strong>المزايا:</strong> خرائط حرارية، تسجيل الجلسات، استطلاعات.</p>
            <p><strong>العيوب:</strong> لا يوفر تحليلات كمية عميقة.</p>
        </div>
        <p class="mt-4 pt-3 border-t text-xs font-semibold text-sky-700">الأفضل لـ: فهم "لماذا" وراء أفعال المستخدم وتحسين واجهة المستخدم.</p>
    </div>
</div>`
            },
          ]
        },
        {
          id: 'part9_ch1_sec5',
          title: '9.4 بناء نظام تتبع داخلي: من العميل إلى الخادم',
          icon: '🧩',
          content: [
            {
              type: ContentType.PARAGRAPH, text: 'بناء نظام تتبع خاص بك يمنحك المرونة والتحكم الكامل. المبدأ الأساسي هو إرسال "أحداث" من الواجهة الأمامية إلى نقطة نهاية مخصصة في الواجهة الخلفية، والتي تخزنها في قاعدة بيانات تحليلية.'
            },
            {
              type: ContentType.HEADING3,
              text: '1. تتبع الأحداث في الواجهة الأمامية (جافا سكريبت)'
            },
            {
              type: ContentType.CODE_EXPLANATION,
              language: 'javascript',
              codeTitle: 'دالة تتبع عامة وموثوقة',
              code: `// services/analytics.js
export function trackEvent(eventName, properties = {}) {
  // لا تقم بالتتبع في بيئة التطوير المحلية
  if (process.env.NODE_ENV === 'development') {
    console.log('حدث تحليلي:', { eventName, properties });
    return;
  }

  // إثراء الحدث ببيانات إضافية
  const eventData = {
    name: eventName,
    properties: {
      ...properties,
      current_url: window.location.pathname,
      screen_width: window.innerWidth,
    },
    // يمكن استرداد هذا من سياق المصادقة
    user_id: window.currentUser?.id, 
    tenant_id: window.currentTenant?.id,
  };

  // إرسال البيانات إلى الخادم
  // استخدام navigator.sendBeacon هو الأفضل لأنه يضمن إرسال الطلب حتى لو أغلق المستخدم الصفحة
  if (navigator.sendBeacon) {
    const blob = new Blob([JSON.stringify(eventData)], { type: 'application/json' });
    navigator.sendBeacon('/api/analytics/track', blob);
  } else {
    // كحل بديل للمتصفحات القديمة
    fetch('/api/analytics/track', {
      method: 'POST',
      body: JSON.stringify(eventData),
      headers: { 'Content-Type': 'application/json' },
      keepalive: true // لضمان الإرسال عند خروج الصفحة
    });
  }
}

// مثال على الاستخدام في مكونات React
// trackEvent('page_viewed', { page_name: 'dashboard' });
// trackEvent('task_created', { project_id: 'prj-123' });`,
              explanations: [
                { lines: '3-6', explanation: 'من المهم تجنب إرسال أحداث تحليلية من بيئة التطوير المحلية للحفاظ على نظافة بيانات الإنتاج.'},
                { lines: '9-15', explanation: 'إثراء كل حدث ببيانات سياقية مثل عنوان URL الحالي أو معرف المستخدم يزيد من قيمة التحليل لاحقًا.'},
                { lines: '21-24', explanation: '`navigator.sendBeacon` هو الخيار الأمثل لإرسال بيانات التحليلات لأنه مصمم خصيصًا لهذا الغرض ويعمل بشكل غير متزامن دون التأثير على أداء الصفحة.'}
              ]
            },
            {
              type: ContentType.HEADING3,
              text: '2. تسجيل الأحداث على الخادم (Node.js + PostgreSQL)'
            },
            { type: ContentType.PARAGRAPH, text: 'يجب أن تكون نقطة النهاية سريعة جدًا وألا تقوم بمعالجة ثقيلة. الخيار الأفضل هو وضع الحدث في قائمة انتظار للمعالجة لاحقًا.'},
            {
              type: ContentType.CODE_BLOCK,
              language: 'javascript',
              codeTitle: 'نقطة نهاية API + قائمة انتظار (BullMQ)',
              code: `// server.js
const { Pool } = require('pg');
const { Queue } = require('bullmq');

const analyticsQueue = new Queue('analytics-events', { connection: { host: 'redis' }});
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.post('/api/analytics/track', (req, res) => {
  // أضف الحدث إلى قائمة الانتظار للمعالجة غير المتزامنة
  analyticsQueue.add('process-event', req.body);
  // أعد استجابة 202 Accepted على الفور
  res.status(202).send();
});

// worker.js - عامل منفصل يعالج قائمة الانتظار
const { Worker } = require('bullmq');

new Worker('analytics-events', async job => {
  const { name, properties, user_id, tenant_id } = job.data;
  await pool.query(
    'INSERT INTO events(name, properties, user_id, tenant_id) VALUES($1, $2, $3, $4)',
    [name, properties, user_id, tenant_id]
  );
});`
            },
            {
              type: ContentType.HEADING3,
              text: '3. تصميم جدول الأحداث (SQL)'
            },
            {
              type: ContentType.CODE_BLOCK,
              language: 'sql',
              codeTitle: 'جدول الأحداث لـ PostgreSQL',
              code: `CREATE TABLE events (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    properties JSONB, -- استخدام JSONB يسمح بالبحث الفعال داخل الخصائص
    user_id UUID,
    tenant_id UUID,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- إنشاء فهارس على الأعمدة التي يتم الاستعلام عنها بشكل متكرر
CREATE INDEX idx_events_name ON events (name);
CREATE INDEX idx_events_user_id ON events (user_id);
CREATE INDEX idx_events_created_at ON events (created_at);
-- فهرس GIN للبحث داخل حقل JSONB
CREATE INDEX idx_events_properties ON events USING GIN (properties);
`
            },
          ]
        },
        {
          id: 'part9_ch1_sec6',
          title: '9.5 بناء لوحة معلومات تحليلية',
          icon: '📈',
          content: [
            { type: ContentType.HEADING3, text: '1. المقاييس الرئيسية للوحة المعلومات'},
            { type: ContentType.PARAGRAPH, text: 'يجب أن تجيب لوحة المعلومات الجيدة على أهم الأسئلة في لمحة واحدة:'},
            { type: ContentType.LIST_UNORDERED, items: [
              '<b>ما هي إيراداتي الشهرية المتكررة (MRR) وكيف تتغير؟</b> (مخطط خطي)',
              '<b>ما هو معدل التوقف عن الاشتراك؟</b> (مقياس واحد كبير)',
              '<b>كم عدد العملاء الجدد هذا الشهر؟</b> (مقياس واحد كبير)',
              '<b>من هم المستخدمون الأكثر نشاطًا؟</b> (جدول)',
              '<b>ما هي الميزات الأكثر استخدامًا؟</b> (مخطط شريطي)',
            ]},
            { type: ContentType.HEADING3, text: '2. كود عملي: عرض مخطط MRR (React + Python)'},
            { type: ContentType.CODE_BLOCK, language: 'jsx', codeTitle: 'عنصر واجهة أمامية (React + Recharts)',
            code: `import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

function MRRChartWidget() {
  const [data, setData] = useState([]); // format: [{ month: 'Jan', mrr: 1200 }, ...]

  useEffect(() => {
    fetch('/api/analytics/mrr-over-time')
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <div className="widget">
      <h3>نمو MRR</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="month" />
          <YAxis tickFormatter={(value) => \`$\${value/1000}k\`}/>
          <Tooltip formatter={(value) => \`$\${value.toLocaleString()}\`}/>
          <Line type="monotone" dataKey="mrr" stroke="#8884d8" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}`},
            { type: ContentType.CODE_BLOCK, language: 'python', codeTitle: 'نقطة نهاية خلفية (Python/Flask + SQL)',
            code: `@app.route('/api/analytics/mrr-over-time')
def get_mrr_over_time():
    # هذا الاستعلام لـ PostgreSQL. قد يختلف في قواعد البيانات الأخرى.
    query = """
    SELECT 
        to_char(date_trunc('month', created_at), 'YYYY-MM') as month,
        SUM(price_in_cents) as monthly_revenue
    FROM subscriptions
    WHERE status = 'active' OR (status = 'canceled' AND canceled_at > date_trunc('month', created_at))
    GROUP BY 1
    ORDER BY 1;
    """
    result = db.execute(query)
    # تنسيق البيانات للمخطط
    formatted_data = [{'month': row['month'], 'mrr': int(row['monthly_revenue'] / 100)} for row in result]
    return jsonify(formatted_data)`},
          ]
        },
        {
          id: 'part9_ch1_sec7',
          title: '9.6 اختبار A/B: تحسين القرارات من خلال التجريب',
          icon: '🔬',
          content: [
            { type: ContentType.PARAGRAPH, text: 'يمكن أن تكون الآراء الشخصية قاتلة. اختبار A/B هو الطريقة الوحيدة لمعرفة ما ينجح حقًا. إنها تجربة علمية تقارن بين نسختين من شيء ما (صفحة، زر، نص) لمعرفة أي منهما يحقق نتيجة أفضل.'},
            { type: ContentType.HEADING3, text: 'خطوات إجراء اختبار A/B ناجح'},
            { type: ContentType.LIST_UNORDERED, items: [
              '<b>1. تحديد فرضية واضحة:</b> "نعتقد أن تغيير لون الزر إلى الأخضر سيزيد من معدل النقر لأنه يبرز أكثر."',
              '<b>2. تصميم النسختين (A و B).</b>',
              '<b>3. توزيع المستخدمين عشوائيًا:</b> 50٪ يرون النسخة A، و 50٪ يرون النسخة B.',
              '<b>4. جمع البيانات:</b> تتبع عدد المشاهدات والنقرات لكل نسخة.',
              '<b>5. تحليل النتائج بثقة إحصائية:</b> لا يكفي أن تكون النسخة B أفضل بنسبة 1٪. يجب أن تكون النتيجة **ذات دلالة إحصائية**، مما يعني أنها لم تحدث بالصدفة. عادة ما يتم استهداف مستوى ثقة 95٪.',
              '<b>6. اتخاذ قرار وتنفيذ الفائز.</b>',
            ]},
            { type: ContentType.HEADING4, text: '🎯 دراسة حالة: كيف زادت Humana التحويلات بنسبة 433٪'},
            { type: ContentType.PARAGRAPH, text: 'كان لدى شركة التأمين Humana لافتة كبيرة واحدة على صفحتها الرئيسية. كانت فرضيتهم أن الزوار المختلفين يحتاجون إلى مسارات مختلفة. اختبروا نسخة جديدة بمسارات واضحة ("أبحث عن خطة لنفسي"، "أنا وسيط"، "أبحث عن خطط لأصحاب العمل"). <b>النتيجة:</b> زادت النسخة الجديدة النقرات بنسبة 433٪ لأنها وجهت كل شريحة من الجمهور مباشرة إلى ما كانوا يبحثون عنه. <b>الدرس:</b> التخصيص والتوجيه الواضح يفوزان دائمًا.'},
          ]
        },
        {
          id: 'part9_ch1_sec8',
          title: '9.7 دراسات حالة متقدمة: دروس من العمالقة',
          icon: '🏢',
          content: [
              {
                type: ContentType.HEADING4, text: '🎯 Notion: النمو القائم على القوالب'
              },
              {
                type: ContentType.PARAGRAPH, text: 'أدركت Notion أن المستخدمين الجدد غالبًا ما يواجهون "رعب الصفحة الفارغة". بدلاً من تحليل النقرات فقط، قاموا بتحليل **استخدام القوالب**. اكتشفوا أن المستخدمين الذين يبدأون بقالب (مثل "قائمة المهام" أو "ويكي الفريق") هم أكثر عرضة للبقاء والتحول إلى عملاء يدفعون. نتيجة لذلك، وضعوا معرض القوالب في قلب تجربة المستخدم الأولى (التأهيل)، مما يسهل على المستخدمين الوصول إلى "لحظة الإدراك!" بسرعة.'
              },
              {
                type: ContentType.HEADING4, text: '🎯 Netflix: قوة اختبار A/B للصور المصغرة'
              },
              {
                type: ContentType.PARAGRAPH, text: 'تستخدم Netflix البيانات بشكل مهووس لتحسين كل جانب من جوانب تجربتها. أحد أشهر الأمثلة هو اختبار A/B للصور المصغرة للأفلام والمسلسلات. لنفس العرض، قد يرى مستخدمون مختلفون صورًا مختلفة. تتعقب Netflix أي صورة تؤدي إلى أعلى معدل نقر ومشاهدة، ثم تعتمدها كصورة افتراضية. هذا التحسين الدقيق والمستمر يزيد بشكل كبير من وقت المشاهدة والاحتفاظ بالعملاء.'
              },
          ]
        },
        {
          id: 'part9_ch1_sec9',
          title: 'الخاتمة والتمارين العملية',
          icon: '📚',
          content: [
            { type: ContentType.PARAGRAPH, text: 'تحليل البيانات في SaaS ليس مجرد مهمة لـ "محلل بيانات". إنها **ثقافة** يجب على الشركة بأكملها تبنيها. إنها العقلية التي تقول، "دعنا لا نجادل، دعنا نختبر". إنها المحرك الذي يحول التخمين إلى معرفة، والمعرفة إلى نمو.'},
            { type: ContentType.PARAGRAPH, text: 'من خلال هذا الفصل، تعلمت كيفية بناء واستخدام لوحة العدادات الخاصة بك. أنت الآن جاهز ليس فقط لقيادة الطائرة، بل لتوجيهها نحو وجهتها بثقة ودقة.'},
            { type: ContentType.HEADING3, text: '📝 تمارين عملية'},
            { type: ContentType.DEFINITION_LIST, definitionItems: [
                { term: '1. حساب مؤشرات الأداء الرئيسية لـ SaaS', definition: 'لديك شركة SaaS بها 1000 عميل في بداية الشهر. متوسط الاشتراك 30 دولارًا. خلال الشهر، اكتسبت 150 عميلاً جديدًا، وقام 50 عميلاً حاليًا بالترقية، مضيفين 500 دولار إلى MRR. غادر 80 عميلاً. كانت تكاليف التسويق والمبيعات 10000 دولار. **احسب:** MRR الجديد، MRR المتوقف، صافي MRR الجديد، معدل توقف العملاء، LTV، CAC، ونسبة LTV:CAC.'},
                { term: '2. تصميم مخطط قمع', definition: 'صمم مخطط قمع لتحليل تفعيل المستخدم في تطبيق إدارة مهام. يجب أن يتضمن الخطوات: (1) التسجيل، (2) إنشاء أول مشروع، (3) إنشاء أول مهمة، (4) دعوة زميل واحد على الأقل. ما هو معدل التحويل الذي ستعتبره "جيدًا" بين كل خطوة؟'},
                { term: '3. كتابة استعلام SQL', definition: 'اكتب استعلام SQL لجدول `events` يعرض أفضل 10 ميزات مستخدمة (أسماء الأحداث) في آخر 30 يومًا.'},
                { term: '4. تحليل حالة توقف', definition: 'تلاحظ أن معدل التوقف عن الاشتراك يزداد. ما هي أول 3 أسئلة ستطرحها، وما هي البيانات التي ستبحث عنها في تحليلاتك لتشخيص المشكلة؟'},
                { term: '5. تصميم اختبار A/B', definition: 'صمم اختبار A/B لصفحة تسعير. **الفرضية:** "نعتقد أن إضافة خطة سنوية بخصم 20٪ ستزيد من LTV لأنها تشجع على الالتزام طويل الأجل." **المتغيرات:** صفحة التسعير الحالية (A) مقابل الصفحة مع الخيار السنوي (B). **المقاييس الرئيسية:** معدل التحويل إلى الخطة السنوية، متوسط الإيرادات لكل عميل جديد (ARPU).'}
            ]}
          ]
        }
      ]
    }
  ]
};
