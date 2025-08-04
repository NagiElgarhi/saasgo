import { Part, ContentType } from '../../types';

export const part3: Part = {
  id: 'part3',
  partTitle: 'الباب الثالث: التصميم التقني العميق',
  icon: '🏗️',
  chapters: [
    {
      id: 'part3_chapter1',
      chapterTitle: 'الفصل الثالث: التصميم التقني لنظام SaaS – بنية متعددة المستأجرين من الألف إلى الياء',
      sections: [
        {
          id: 'part3_ch1_sec1',
          title: 'مقدمة: لماذا يعتبر التصميم التقني حجر الزاوية؟',
          icon: '📌',
          content: [
            {
              type: ContentType.PARAGRAPH,
              text: 'إذا كنت تبني نظام SaaS، فأنت لا تطور تطبيقًا عاديًا. أنت تطور <b>نظامًا مركزيًا يستضيف آلاف العملاء (المستأجرين)</b>، يقدم لهم نفس الخدمة، مع <b>عزل كامل للبيانات</b>، ويضمن <b>الأداء والأمان والقابلية للتوسع</b>. السؤال الأهم ليس: "هل يمكنني بناء هذا النظام؟" بل: "هل يمكنني بناءه بطريقة تسمح له بالنمو إلى مليون مستخدم دون أن ينهار؟"',
            },
            {
                type: ContentType.PARAGRAPH,
                text: 'في هذا الفصل، سنغوص في <b>العمق التقني لتصميم نظام SaaS</b>، مع التركيز على <b>بنية متعددة المستأجرين (Multi-Tenant Architecture)</b> — القلب النابض لأي نظام SaaS ناجح. هذا ليس مجرد خيار تقني، بل قرار استراتيجي سيحدد تكاليف التشغيل، ومستوى الأمان، والقدرة على النمو في المستقبل. سنغطي:'
            },
            {
              type: ContentType.LIST_UNORDERED,
              items: [
                '<b>ماذا تعني بنية متعددة المستأجرين؟</b> وكيف تختلف عن الأنظمة التقليدية.',
                '<b>نماذج عزل البيانات الثلاثة</b> (قاعدة بيانات مشتركة، مخطط لكل مستأجر، قاعدة بيانات لكل مستأجر) مع تشبيهات عملية.',
                '<b>كيفية تصميم قاعدة البيانات، الواجهة الخلفية، والواجهة الأمامية</b> لدعم المستأجرين.',
                '<b>كود عملي ومفصل</b> بلغات متعددة (Python, JavaScript, SQL, Docker).',
                '<b>تحليل للمخاطر الشائعة</b> مثل مشكلة "الجار المزعج" و"جحيم ترحيل البيانات".',
                '<b>أدوات، مكتبات، وأفضل الممارسات</b> لتطبيق الأمان والقابلية للتوسع.',
              ],
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'بعد قراءة هذا الفصل، ستكون قادرًا على اتخاذ قرارات معمارية مستنيرة، وتصميم هيكل نظام قابل للتطوير، وتجنب الأخطاء الشائعة التي تدمر الأنظمة في مرحلة النمو.',
            },
          ]
        },
        {
            id: 'part3_ch1_sec2',
            title: 'ما هي بنية متعددة المستأجرين؟ التعريف والأساسيات',
            icon: '🔍',
            content: [
                { type: ContentType.HEADING3, text: '📘 التعريف البسيط والموسع' },
                { type: ContentType.PARAGRAPH, text: '<b>بنية متعددة المستأجرين</b> هي نموذج تصميم برمجي يمكّن <b>تطبيقًا واحدًا من خدمة عدة عملاء (مستأجرين)</b>، مع <b>عزل بياناتهم</b> عن بعضهم البعض. المستأجر هو عميل أو منظمة تستخدم النظام (مثل شركة، فريق، أو مؤسسة تعليمية).'},
                { type: ContentType.NOTE, title: '🔹 تشبيه بسيط: مبنى سكني مقابل فيلا خاصة', text: '- <b>أحادي المستأجر (Single-Tenant)</b> يشبه امتلاكك لفيلا خاصة. تحصل على أقصى قدر من الخصوصية والأمان، وتتحكم في كل شيء، لكن التكلفة الأولية وتكاليف الصيانة مرتفعة جدًا. كل عميل يحصل على نسخته الخاصة من التطبيق، قاعدة البيانات، والخادم.\n- <b>متعدد المستأجرين (Multi-Tenant)</b> يشبه العيش في مبنى سكني. جميع السكان يتشاركون نفس المبنى (البنية التحتية والتطبيق) والمصعد (الموارد)، لكن لكل ساكن شقته الخاصة بباب مغلق (عزل البيانات). التكلفة أقل بكثير لأنها موزعة على الجميع، والصيانة مركزية ومسؤولية المالك (مزود الخدمة).'},
                 { type: ContentType.HEADING3, text: '🔄 الفرق بين أحادي المستأجر ومتعدد المستأجرين' },
                 { type: ContentType.PARAGRAPH, text: `<div class="my-6 grid grid-cols-1 md:grid-cols-2 gap-8 font-sans" dir="ltr" style="font-size: 0.9rem;">
    <!-- Single-Tenant Card -->
    <div class="bg-stone-50 border-2 border-stone-200 rounded-xl p-6 shadow-md flex flex-col text-right">
        <div class="flex items-center justify-end gap-4 mb-4">
            <h3 class="text-xl font-bold text-stone-800">أحادي المستأجر (الفيلا الخاصة)</h3>
            <div class="bg-sky-100 text-sky-700 p-3 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            </div>
        </div>
        <ul class="space-y-3 text-stone-700 flex-grow text-sm">
            <li class="flex items-start gap-3 justify-end"><div><strong>الأمان:</strong> عزل كامل للبيانات، مثالي للبيانات الحساسة.</div><span class="text-green-500 font-bold">✓</span></li>
            <li class="flex items-start gap-3 justify-end"><div><strong>التحكم:</strong> تحكم كامل في البيئة، التحديثات، والتخصيص.</div><span class="text-green-500 font-bold">✓</span></li>
            <li class="flex items-start gap-3 justify-end"><div><strong>الأداء:</strong> لا يوجد تأثير "الجار المزعج"، الموارد مخصصة بالكامل.</div><span class="text-green-500 font-bold">✓</span></li>
            <li class="flex items-start gap-3 justify-end"><div><strong>التكلفة:</strong> باهظة جدًا (خوادم، تراخيص، صيانة لكل عميل).</div><span class="text-red-500 font-bold">✗</span></li>
            <li class="flex items-start gap-3 justify-end"><div><strong>الصيانة:</strong> معقدة وتستغرق وقتًا، يجب تحديث كل نسخة على حدة.</div><span class="text-red-500 font-bold">✗</span></li>
        </ul>
    </div>

    <!-- Multi-Tenant Card -->
    <div class="bg-stone-50 border-2 border-amber-400 rounded-xl p-6 shadow-lg flex flex-col text-right">
        <div class="flex items-center justify-end gap-4 mb-4">
            <h3 class="text-xl font-bold text-stone-800">متعدد المستأجرين (المبنى السكني)</h3>
            <div class="bg-amber-100 text-amber-700 p-3 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
        </div>
        <ul class="space-y-3 text-stone-700 flex-grow text-sm">
            <li class="flex items-start gap-3 justify-end"><div><strong>التكلفة:</strong> منخفضة جدًا، حيث يتم تقاسم تكاليف البنية التحتية والصيانة.</div><span class="text-green-500 font-bold">✓</span></li>
            <li class="flex items-start gap-3 justify-end"><div><strong>الصيانة:</strong> مركزية وسهلة، تحديث واحد يصل لجميع العملاء فورًا.</div><span class="text-green-500 font-bold">✓</span></li>
            <li class="flex items-start gap-3 justify-end"><div><strong>التوسع:</strong> أسهل وأسرع لإضافة عملاء جدد.</div><span class="text-green-500 font-bold">✓</span></li>
            <li class="flex items-start gap-3 justify-end"><div><strong>الأمان:</strong> يتطلب تصميمًا دقيقًا لعزل البيانات (مثل RLS) لمنع التسرب.</div><span class="text-red-500 font-bold">✗</span></li>
            <li class="flex items-start gap-3 justify-end"><div><strong>التحكم:</strong> تخصيص محدود، جميع العملاء يستخدمون نفس إصدار البرنامج.</div><span class="text-red-500 font-bold">✗</span></li>
        </ul>
    </div>
</div>`},
            ]
        },
        {
            id: 'part3_ch1_sec3',
            title: 'نماذج عزل البيانات الثلاثة: شقة، تاون هاوس، أم فيلا؟',
            icon: '🧱',
            content: [
                { type: ContentType.PARAGRAPH, text: 'يعد اختيار نموذج عزل البيانات أهم قرار معماري في نظامك. لا يوجد حل "أفضل" للجميع؛ بل هو توازن بين التكلفة والأمان وسهولة الإدارة. دعنا نستكشف النماذج الثلاثة باستخدام تشبيهات عقارية.' },
                { type: ContentType.HEADING3, text: '📌 النموذج الأول: قاعدة بيانات مشتركة، مخطط مشترك (نموذج الشقة)' },
                { type: ContentType.PARAGRAPH, text: '<b>الوصف:</b> جميع المستأجرين يستخدمون نفس قاعدة البيانات ونفس الجداول. يتم تمييزهم بواسطة حقل `tenant_id` في كل جدول. هذا هو النموذج الأكثر شيوعًا للشركات الناشئة.' },
                {
                    type: ContentType.CODE_EXPLANATION,
                    language: 'sql',
                    codeTitle: 'جدول المهام مع tenant_id',
                    code: `CREATE TABLE tasks (
    id UUID PRIMARY KEY,
    title VARCHAR(200),
    user_id UUID REFERENCES users(id),
    tenant_id UUID NOT NULL, -- العمود الحاسم
    status VARCHAR(20) DEFAULT 'pending'
);

-- استعلام آمن
SELECT * FROM tasks WHERE tenant_id = 'uuid-for-tenant-A';

-- استعلام خطير (تسرب بيانات)
SELECT * FROM tasks; -- يعرض مهام جميع المستأجرين!`,
                    explanations: [
                        { lines: "5", explanation: "هذا العمود هو مفتاح العزل. يجب أن يرتبط كل صف في الجدول بمستأجر معين." },
                        { lines: "9", explanation: "أي استعلام لجلب البيانات يجب أن يتضمن شرط `WHERE tenant_id = ?` لضمان عدم رؤية بيانات مستأجر آخر." },
                        { lines: "12", explanation: "نسيان هذا الشرط هو الخطأ الأمني الأكثر شيوعًا وخطورة في هذا النموذج." }
                    ]
                },
                {
                    type: ContentType.PARAGRAPH,
                    text: '<b>شرح الكود:</b> يوضح هذا الكود أبسط نموذج لتعدد المستأجرين، حيث يتم تمييز بيانات كل عميل باستخدام عمود `tenant_id`. تكمن أهميته في بساطته وتكلفته المنخفضة، مما يجعله الخيار الأمثل للمنتجات الدنيا القابلة للتطبيق (MVPs). يُستخدم هذا النمط في معظم أنظمة SaaS في مراحلها الأولى، ولكنه يتطلب انضباطًا برمجيًا صارمًا لضمان إضافة جملة `WHERE tenant_id` إلى كل استعلام لتجنب تسرب البيانات.'
                },
                { type: ContentType.HEADING4, text: 'متى تختار هذا النموذج؟' },
                { type: ContentType.LIST_UNORDERED, items: [
                    "<b>عند إطلاق منتجك الأدنى القابل للتطبيق (MVP):</b> لأنه الأسرع والأرخص في التنفيذ.",
                    "<b>للتطبيقات الموجهة للمستهلك (B2C):</b> حيث يكون مستوى حساسية البيانات أقل مقارنة بالمؤسسات.",
                    "<b>عندما تكون الميزانية محدودة:</b> لأنه يتطلب أقل قدر من الموارد التشغيلية.",
                ]},
                { type: ContentType.HEADING4, text: 'المخاطر الشائعة' },
                { type: ContentType.DEFINITION_LIST, definitionItems: [
                    { term: 'تسرب البيانات', definition: 'خطأ برمجي واحد في استعلام يمكن أن يكشف بيانات جميع عملائك. يتطلب انضباطًا صارمًا من فريق التطوير أو استخدام أدوات أمان متقدمة مثل RLS.' },
                    { term: 'مشكلة الجار المزعج (Noisy Neighbor)', definition: 'إذا قام مستأجر واحد بتشغيل استعلامات ثقيلة جدًا، فإنه يبطئ أداء التطبيق لجميع المستأجرين الآخرين لأنهم يتشاركون نفس موارد قاعدة البيانات.' },
                ]},
                { type: ContentType.HEADING3, text: '📌 النموذج الثاني: قاعدة بيانات مشتركة، مخططات منفصلة (نموذج التاون هاوس)' },
                { type: ContentType.PARAGRAPH, text: '<b>الوصف:</b> نفس قاعدة البيانات، ولكن لكل مستأجر <b>مخطط (Schema) منفصل</b> يحتوي على جداوله الخاصة. يوفر هذا عزلًا منطقيًا قويًا داخل قاعدة بيانات مشتركة.' },
                 { type: ContentType.CODE_EXPLANATION,
                    language: 'sql',
                    codeTitle: 'إنشاء مخططات منفصلة',
                    code: `-- إنشاء مخطط لكل مستأجر
CREATE SCHEMA tenant_acme;
CREATE SCHEMA tenant_innovate;

-- إنشاء جداول في كل مخطط
CREATE TABLE tenant_acme.tasks (...);
CREATE TABLE tenant_innovate.tasks (...);

-- تغيير مسار البحث لتوجيه الاستعلامات
SET search_path TO tenant_acme;
SELECT * FROM tasks; -- سيقرأ من tenant_acme.tasks`,
                    explanations: [
                        { lines: "2-3", explanation: "يتم إنشاء مساحة أسماء (namespace) منفصلة لكل مستأجر داخل قاعدة البيانات." },
                        { lines: "6-7", explanation: "يتم إنشاء نفس بنية الجدول داخل كل مخطط، مما يؤدي إلى تكرار البنية وليس البيانات." },
                        { lines: "10-11", explanation: "قبل كل استعلام، يجب على التطبيق تحديد المخطط الذي سيعمل عليه. هذا يضيف طبقة من الأمان ويلغي الحاجة إلى `WHERE tenant_id`." },
                    ]
                },
                {
                    type: ContentType.PARAGRAPH,
                    text: '<b>شرح الكود:</b> يشرح هذا الكود نموذج العزل القائم على المخطط، حيث يحصل كل عميل على مجموعة الجداول الخاصة به. فائدته هي توفير عزل منطقي أقوى من النموذج المشترك، مما يقلل من خطر تسرب البيانات. يستخدم هذا النمط في تطبيقات B2B التي تتطلب درجة أعلى من الأمان ولكنها لا تزال ترغب في الاستفادة من قاعدة بيانات واحدة لإدارة أسهل.'
                },
                { type: ContentType.HEADING4, text: 'متى تختار هذا النموذج؟' },
                { type: ContentType.LIST_UNORDERED, items: [
                    "<b>تطبيقات B2B:</b> عندما يطالب العملاء بدرجة أعلى من عزل البيانات.",
                    "<b>عندما تحتاج إلى نسخ احتياطي لكل عميل على حدة:</b> يمكنك بسهولة نسخ مخطط واحد احتياطيًا.",
                    "<b>عند وجود اختلافات طفيفة في بنية البيانات بين العملاء.</b>",
                ]},
                 { type: ContentType.HEADING4, text: 'المخاطر الشائعة' },
                { type: ContentType.DEFINITION_LIST, definitionItems: [
                    { term: 'جحيم ترحيل البيانات (Migration Hell)', definition: 'عندما تحتاج إلى تغيير بنية جدول (مثل إضافة عمود)، يجب عليك تطبيق هذا التغيير على مئات أو آلاف المخططات. هذه عملية معقدة وبطيئة ومحفوفة بالمخاطر.' },
                    { term: 'حدود قاعدة البيانات', definition: 'بعض أنظمة قواعد البيانات لديها حد أقصى لعدد المخططات، مما قد يحد من قدرتك على التوسع.' },
                ]},
                { type: ContentType.HEADING3, text: '📌 النموذج الثالث: قاعدة بيانات منفصلة (نموذج الفيلا الخاصة)' },
                { type: ContentType.PARAGRAPH, text: '<b>الوصف:</b> لكل مستأجر <b>قاعدة بيانات كاملة ومنفصلة</b> خاصة به، والتي قد تكون على خادم منفصل. يوفر هذا أعلى مستوى من العزل والأمان والأداء.' },
                 { type: ContentType.CODE_EXPLANATION,
                    language: 'python',
                    codeTitle: 'الاتصال بقاعدة بيانات مختلفة',
                    code: `# دالة للحصول على اتصال قاعدة البيانات المناسب
def get_db_connection(tenant_id):
    # يتم تخزين معلومات الاتصال في جدول مركزي
    tenant_config = get_tenant_config_from_central_db(tenant_id)

    db_url = (f"postgresql://{tenant_config.user}:"
              f"{tenant_config.password}@"
              f"{tenant_config.host}/"
              f"{tenant_config.db_name}")

    return create_engine(db_url)`,
                    explanations: [
                        { lines: "3", explanation: "يجب أن يكون لديك قاعدة بيانات مركزية صغيرة (أو ملف تكوين) لتخزين تفاصيل الاتصال بقاعدة بيانات كل مستأجر." },
                        { lines: "6-9", explanation: "يقوم التطبيق ببناء سلسلة الاتصال ديناميكيًا بناءً على `tenant_id` للمستخدم الذي قام بتسجيل الدخول." },
                    ]
                },
                {
                    type: ContentType.PARAGRAPH,
                    text: '<b>شرح الكود:</b> يوضح هذا الكود كيفية الاتصال ديناميكيًا بقاعدة بيانات مختلفة بناءً على هوية المستأجر. تكمن أهميته في توفير أعلى درجة من العزل والأمان، حيث تكون بيانات كل عميل منفصلة تمامًا. يستخدم هذا النموذج لعملاء المؤسسات الكبيرة أو في الصناعات الحساسة (مثل الرعاية الصحية) التي لديها متطلبات امتثال صارمة.'
                },
                { type: ContentType.HEADING4, text: 'متى تختار هذا النموذج؟' },
                { type: ContentType.LIST_UNORDERED, items: [
                    "<b>عملاء المؤسسات:</b> الذين لديهم متطلبات أمان صارمة.",
                    "<b>الصناعات المنظمة:</b> مثل الرعاية الصحية (HIPAA) أو الخدمات المالية.",
                    "<b>عندما يحتاج كل عميل إلى أداء مخصص غير متأثر بالآخرين.</b>",
                ]},
                { type: ContentType.HEADING4, text: 'المخاطر الشائعة' },
                { type: ContentType.DEFINITION_LIST, definitionItems: [
                    { term: 'تكاليف تشغيلية عالية', definition: 'إدارة وصيانة مئات قواعد البيانات تتطلب موارد ضخمة وأتمتة متقدمة.' },
                    { term: 'تعقيد التحديثات', definition: 'يصبح نشر التحديثات وتغييرات المخطط عملية معقدة للغاية تتطلب أدوات متخصصة.' },
                ]},
            ]
        },
        {
          id: 'part3_ch1_sec4',
          title: 'تحديد المستأجر: كيف يعرف النظام من أنت؟',
          icon: '🆔',
          content: [
            { type: ContentType.PARAGRAPH, text: 'قبل أن يتمكن نظامك من عزل البيانات، يجب أن يعرف أولاً هوية المستأجر الذي يقوم بالطلب. هناك عدة طرق شائعة لتحقيق ذلك.' },
            { type: ContentType.DEFINITION_LIST, definitionItems: [
                { term: '1. عبر النطاق الفرعي (Subdomain)', definition: '<b>مثال: `acme.yoursaas.com`</b>. يستخرج التطبيق `acme` من عنوان URL ويستخدمه لتحديد المستأجر. هذه هي الطريقة الأكثر احترافية وشيوعًا لتطبيقات B2B.' },
                { term: '2. عبر النطاق المخصص (Custom Domain)', definition: '<b>مثال: `tasks.acme.com`</b>. يسمح للعملاء باستخدام نطاقاتهم الخاصة، مما يعزز علامتهم التجارية. يتطلب هذا إعدادات DNS معقدة.' },
                { term: '3. عبر مسار URL', definition: '<b>مثال: `yoursaas.com/acme/tasks`</b>. يتم تضمين معرف المستأجر في مسار URL. أبسط من النطاقات الفرعية ولكن أقل احترافية.' },
                { term: '4. عبر رمز JWT', definition: 'عند تسجيل الدخول، يتم تضمين `tenant_id` في حمولة (payload) رمز المصادقة (JWT). في كل طلب لاحق، يقوم الخادم بفك تشفير الرمز واستخراج معرف المستأجر. هذه طريقة آمنة جدًا وشائعة.' },
            ]},
            {
              type: ContentType.NOTE,
              title: '🔹 النهج الهجين هو الأفضل',
              text: 'غالبًا ما تستخدم الأنظمة القوية نهجًا هجينًا: يتم استخدام النطاق الفرعي لتحديد المستأجر في البداية (صفحة تسجيل الدخول)، وبعد المصادقة الناجحة، يتم الاعتماد على `tenant_id` المضمن في JWT لجميع طلبات API اللاحقة. هذا يجمع بين تجربة مستخدم جيدة وأمان قوي.'
            }
          ]
        },
        {
          id: 'part3_ch1_sec5',
          title: 'تصميم قاعدة البيانات: إدارة الأدوار والدعوات',
          icon: '🔑',
          content: [
            { type: ContentType.PARAGRAPH, text: 'تصميم قاعدة بيانات متعددة المستأجرين لا يقتصر فقط على عزل البيانات؛ بل يشمل أيضًا إدارة كيفية وصول المستخدمين إلى تلك البيانات داخل المستأجر الواحد. هذا يتطلب إدارة الأدوار والدعوات.' },
            { type: ContentType.HEADING3, text: 'الجداول الأساسية والمتقدمة' },
            { type: ContentType.CODE_BLOCK, language: 'sql', code: `-- جدول المستأجرين (الشركات)
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    plan VARCHAR(20) DEFAULT 'basic' -- basic, pro, enterprise
);

-- جدول المستخدمين
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL
);

-- الجدول الرابط الحاسم: يحدد أي مستخدم ينتمي إلى أي مستأجر وبأي دور
CREATE TABLE tenant_memberships (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    role VARCHAR(20) NOT NULL, -- 'owner', 'admin', 'member'
    PRIMARY KEY (user_id, tenant_id)
);

-- جدول الدعوات
CREATE TABLE invitations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    token TEXT UNIQUE NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' -- 'pending', 'accepted'
);` },
            {
                type: ContentType.PARAGRAPH,
                text: '<b>شرح الكود:</b> يوضح هذا التصميم المتقدم كيفية إدارة المستخدمين والأدوار والدعوات في نظام متعدد المستأجرين. تكمن أهميته في فصل هوية المستخدم (`users`) عن عضويته في شركة (`tenant_memberships`). يسمح هذا لمستخدم واحد بالانضمام إلى فرق متعددة بنفس الحساب، وهو سيناريو شائع جدًا. يمكّن جدول `invitations` من بناء تدفق دعوة آمن وقابل للتتبع.'
            },
            { type: ContentType.NOTE, title: 'لماذا هذا التصميم أفضل؟', text: 'فصل جدول `users` عن `tenants` والسماح بعلاقة Many-to-Many عبر `tenant_memberships` يسمح لمستخدم واحد بأن يكون عضوًا في عدة شركات (مستأجرين) مختلفة بنفس البريد الإلكتروني، وهو سيناريو شائع جدًا (مثل مستشار يعمل مع عدة عملاء).' },
             {
              type: ContentType.NOTE,
              title: 'مشروع عملي: تدفق مصادقة كامل',
              text: 'لتجربة هذه المفاهيم عمليًا، قمنا بإعداد مشروع تفاعلي يوضح تدفق التسجيل، تسجيل الدخول، وإعادة تعيين كلمة المرور. (ملاحظة: يتطلب هذا المشروع خادمًا خلفيًا مصاحبًا يعمل على `localhost:5000` ليعمل بشكل صحيح).',
            },
            {
              type: ContentType.PROJECT_AUTH_FLOW,
            },
          ]
        },
        {
          id: 'part3_ch1_sec6',
          title: 'الأمان المتقدم: تطبيق أمان على مستوى الصف (RLS)',
          icon: '🛡️',
          content: [
            { type: ContentType.PARAGRAPH, text: 'الاعتماد فقط على المطورين ليتذكروا إضافة `WHERE tenant_id = ?` هو وصفة لكارثة. <b>أمان على مستوى الصف (Row-Level Security - RLS)</b> في قواعد البيانات مثل PostgreSQL هو شبكة أمان قوية تفرض عزل البيانات على مستوى قاعدة البيانات نفسها.' },
            { type: ContentType.HEADING3, text: 'كيف يعمل RLS؟ (خطوة بخطوة)' },
            { type: ContentType.DEFINITION_LIST, definitionItems: [
                { term: '1. تمكين RLS على الجدول', definition: 'أولاً، تقوم بتمكين الميزة على الجدول المستهدف. بمجرد تمكينه، لا يمكن لأي مستخدم (حتى المالك) رؤية أي صفوف بشكل افتراضي.' },
                { term: '2. إنشاء سياسة (Policy)', definition: 'تكتب سياسة تحدد الشروط التي يجب استيفاؤها لرؤية صف معين. تستخدم هذه السياسة متغيرات جلسة (session variables) يمررها تطبيقك.' },
                { term: '3. تمرير السياق من التطبيق', definition: 'في الواجهة الخلفية، قبل تنفيذ أي استعلام، تقوم بتعيين متغير جلسة يحتوي على `tenant_id` للمستخدم الحالي. تستخدم قاعدة البيانات هذا المتغير لتطبيق السياسة تلقائيًا.' },
            ]},
            { type: ContentType.CODE_EXPLANATION,
              language: 'sql',
              codeTitle: 'سياسة RLS لجدول المهام',
              code: `-- 1. تمكين RLS على جدول المهام
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- 2. إنشاء سياسة تفرض عزل المستأجر
CREATE POLICY tenant_isolation_policy ON tasks
FOR ALL -- تنطبق على SELECT, INSERT, UPDATE, DELETE
USING (
    -- مقارنة العمود في الجدول مع متغير الجلسة
    tenant_id::text = current_setting('app.current_tenant_id', true)
);`,
              explanations: [
                { lines: '2', explanation: 'تمكين RLS يمنع كل الوصول إلى الجدول بشكل افتراضي حتى يتم إنشاء سياسة تسمح بالوصول.' },
                { lines: '5', explanation: 'ستنطبق هذه السياسة على جميع أنواع الاستعلامات.' },
                { lines: '7-9', explanation: 'الشرط الحاسم. ستضيف قاعدة البيانات هذا الشرط تلقائيًا إلى أي استعلام يتم إجراؤه على جدول `tasks`. `current_setting` هي دالة PostgreSQL تقرأ متغيرًا تم تعيينه في الجلسة الحالية. الخيار `true` يعني أنها لن تطلق خطأ إذا كان المتغير مفقودًا.' },
              ]
            },
             {
                type: ContentType.PARAGRAPH,
                text: '<b>شرح الكود:</b> يوضح هذا الكود كيفية إنشاء سياسة أمان على مستوى الصف (RLS) في PostgreSQL. هذه هي الآلية الأمنية النهائية لتعدد المستأجرين. فائدتها هي أنها تفرض عزل البيانات على مستوى قاعدة البيانات نفسها، مما يعني أنه حتى لو ارتكب مطور خطأ في كود التطبيق، فإن قاعدة البيانات ستمنع تسرب البيانات. إنها شبكة أمان حاسمة لتطبيقات SaaS التي تتعامل مع بيانات حساسة.'
            },
            { type: ContentType.CODE_EXPLANATION,
              language: 'python',
              codeTitle: 'تعيين متغير الجلسة في Python (Flask/SQLAlchemy)',
              code: `from flask import g
from sqlalchemy import text

@app.before_request
def set_tenant_context():
    # نفترض أنه تم استخراج tenant_id من JWT
    g.tenant_id = get_tenant_id_from_jwt()

    # تعيين متغير الجلسة في PostgreSQL
    # سيستمر هذا الإعداد طوال مدة الطلب الحالي
    if g.tenant_id:
        db.session.execute(
            text("SET app.current_tenant_id = :tenant_id"),
            {"tenant_id": g.tenant_id}
        )
`,
              explanations: [
                { lines: '4', explanation: '`@app.before_request` هو مزين (decorator) في Flask يضمن تشغيل هذه الدالة قبل كل طلب API.' },
                { lines: '6', explanation: 'يتم استخراج معرف المستأجر من رمز المصادقة وتخزينه في سياق الطلب (`g`).' },
                { lines: '10-13', explanation: 'هنا، يتم تنفيذ أمر `SET` في PostgreSQL لتعيين متغير الجلسة. الآن، أي استعلام SQLAlchemy لاحق ضمن هذا الطلب سيخضع تلقائيًا لسياسة RLS.' },
              ]
            },
            {
                type: ContentType.PARAGRAPH,
                text: '<b>شرح الكود:</b> يوضح هذا الكود كيف يقوم التطبيق بإبلاغ قاعدة البيانات بهوية المستأجر الحالي قبل كل طلب. تكمن أهميته في "تفعيل" سياسة RLS لتلك الجلسة المحددة. يستخدم هذا الكود كـ "برنامج وسيط" (Middleware) في الواجهة الخلفية لضمان أن كل استعلام لاحق يتم تصفيته تلقائيًا بواسطة قاعدة البيانات، مما يوفر أمانًا شفافًا وقويًا.'
            }
          ]
        },
        {
          id: 'part3_ch1_sec7',
          title: 'التوسع في نظام متعدد المستأجرين',
          icon: '📈',
          content: [
            { type: ContentType.PARAGRAPH, text: 'مع نمو قاعدة عملائك، يجب أن ينمو نظامك معها بسلاسة. التخطيط للتوسع منذ البداية يمكن أن يوفر عليك الكثير من المتاعب في المستقبل.' },
            { type: ContentType.HEADING3, text: 'التوسع الأفقي مقابل التوسع الرأسي' },
            { type: ContentType.DEFINITION_LIST, definitionItems: [
                { term: 'التوسع الرأسي (Vertical Scaling)', definition: 'زيادة موارد الخادم الحالي (مثل إضافة المزيد من وحدة المعالجة المركزية أو ذاكرة الوصول العشوائي). إنه سهل ولكنه محدود ومكلف. تصل إلى نقطة لا يمكنك فيها ترقية الخادم بعد الآن.' },
                { term: 'التوسع الأفقي (Horizontal Scaling)', definition: 'إضافة المزيد من الخوادم بدلاً من ترقية خادم واحد. هذا هو النهج المفضل في التطبيقات السحابية لأنه يوفر مرونة لا نهائية تقريبًا وتوافرًا عاليًا. يتطلب استخدام موازن أحمال (Load Balancer) لتوزيع حركة المرور بين الخوادم.' },
            ]},
            { type: ContentType.HEADING3, text: 'حل مشكلة الجار المزعج' },
            { type: ContentType.PARAGRAPH, text: 'في النماذج المشتركة، يمكن لمستأجر واحد ذي أداء سيئ أن يؤثر على الجميع. إليك بعض الاستراتيجيات للتعامل مع هذا:' },
            { type: ContentType.LIST_UNORDERED, items: [
                '<b>تحديد المعدل (Rate Limiting):</b> فرض حدود على عدد طلبات API التي يمكن لمستأجر إجراؤها في فترة زمنية معينة (على سبيل المثال، 100 طلب في الدقيقة).',
                '<b>قوائم انتظار منفصلة (Separate Queues):</b> للمهام الخلفية طويلة الأمد (مثل إنشاء التقارير أو تصدير البيانات)، ضع مهام كل مستأجر في قائمة انتظار منفصلة لضمان عدم تأخيرها لمهام الآخرين.',
                '<b>عزل الموارد للمستأجرين الكبار:</b> يمكنك نقل المستأجرين الذين يستهلكون موارد عالية إلى مجموعة خوادم وقواعد بيانات مخصصة خاصة بهم (تحويلهم إلى نموذج شبه منفصل).',
            ]},
            { type: ContentType.NOTE, title: 'الخلاصة', text: 'بناء نظام SaaS متعدد المستأجرين هو رحلة من المفاضلات. ابدأ بسيطًا (نموذج الشقة المشتركة)، ولكن صمم نظامك مع مراعاة القابلية للتوسع والأمان منذ اليوم الأول. استخدم أدوات مثل RLS لتأمين بياناتك، وخطط للتوسع الأفقي لضمان نمو سلس وموثوق.' }
          ]
        },
      ]
    }
  ]
};
