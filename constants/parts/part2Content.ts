import { Part, ContentType } from '../../types';

export const part2: Part = {
  id: 'part2',
  partTitle: 'الباب الثاني: النماذج التجارية والاستراتيجيات المالية',
  icon: '💰',
  chapters: [
    {
      id: 'part2_chapter1',
      chapterTitle: 'النماذج التجارية في أنظمة SaaS – من التسعير إلى الربحية',
      sections: [
        {
          id: 'part2_ch1_sec1',
          title: 'مقدمة: لماذا يعتبر النموذج التجاري جوهر نجاح أي نظام SaaS؟',
          icon: '📌',
          content: [
            {
              type: ContentType.PARAGRAPH,
              text: 'عندما تطلق منتجًا تقنيًا، <b>الجودة وحدها لا تكفي</b>. قد يكون لديك أفضل تطبيق في العالم، ولكن إذا لم تحدد <b>كيف ستحقق أرباحًا منه</b>، فسوف تفشل.',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'في عالم <b>SaaS (البرنامج كخدمة)</b>، لا يُنظر إلى البرنامج على أنه منتج يباع مرة واحدة، بل كـ<b>خدمة مستمرة تولد إيرادات متكررة</b>. هذا يتطلب <b>نموذجًا تجاريًا</b> دقيقًا يجيب على أسئلة حاسمة:',
            },
            {
                type: ContentType.LIST_UNORDERED,
                items: [
                    'كيف نسعر الخدمة؟',
                    'هل نقدم نسخة مجانية؟',
                    'ما هي خطط الاشتراك؟',
                    'كيف نحافظ على العملاء؟',
                    'كيف نحقق الربحية على المدى الطويل؟'
                ]
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'في هذا الفصل، لن نكتفي بسرد نماذج نظرية. سوف نتعمق في:',
            },
            {
                type: ContentType.LIST_UNORDERED,
                items: [
                    '<b>تحليل عميق لكل نموذج تجاري في SaaS</b>.',
                    '<b>أمثلة واقعية من شركات مثل Slack، Notion، Zoom، وStripe</b>.',
                    '<b>كود عملي لإدارة الاشتراكات والفواتير</b>.',
                    '<b>دراسات حالة تظهر النجاحات والإخفاقات في التسعير</b>.',
                    '<b>أدوات حسابية لتحديد الربحية (MRR، LTV، CAC)</b>.',
                    '<b>تمارين عملية</b> لإعدادك لاتخاذ القرارات الاستراتيجية.'
                ]
            },
            {
                type: ContentType.PARAGRAPH,
                text: 'بعد قراءة هذا الفصل، ستكون قادرًا على:\n1. اختيار النموذج الأمثل لفكرتك.\n2. تصميم هيكل تسعير يجذب العملاء ويحقق أرباحًا.\n3. بناء نظام داخلي لإدارة الاشتراكات.\n4. تحليل الربحية بدقة.\n5. تجنب الأخطاء الشائعة في النماذج التجارية.'
            }
          ],
        },
        {
          id: 'part2_ch1_sec2',
          title: 'ما هو النموذج التجاري في SaaS؟ التعريف والأساسيات',
          icon: '🔍',
          content: [
            { type: ContentType.HEADING3, text: '📘 التعريف البسيط' },
            {
              type: ContentType.PARAGRAPH,
              text: '<b>النموذج التجاري</b> في SaaS هو <b>الخطة التي تحدد كيف يحقق النظام أرباحًا</b> من خلال تقديم الخدمة عبر الإنترنت.<br/><br/>ببساطة: "كيف تحول المستخدم إلى عميل يدفع؟"',
            },
            { type: ContentType.HEADING3, text: '🧩 مكونات النموذج التجاري في SaaS' },
            { type: ContentType.PARAGRAPH, text: 'النموذج التجاري ليس مجرد "كم تفرض"، بل يشمل عدة عناصر مترابطة:' },
            { type: ContentType.PREFORMATTED_TEXT, text: 
`| المكون                | الوصف                                            |
|------------------------|----------------------------------------------------|
| **عرض القيمة**        | ما هي المشكلة التي تحلها للعميل؟                     |
| **الجمهور المستهدف**     | من هو العميل المثالي؟                              |
| **نموذج التسعير**      | كيف تحدد السعر؟ (شهري، سنوي، حسب الاستخدام)         |
| **قناة التوزيع**    | كيف يصل العميل إلى الخدمة؟ (مباشر، شركاء)         |
| **نموذج الإيرادات**      | كيف تحقق الربح؟ (اشتراك، عمولة، إعلانات)          |
| **تكلفة اكتساب العميل (CAC)** | كم تدفع لجذب عميل واحد؟                          |
| **قيمة العميل مدى الحياة (LTV)** | كم من الوقت يبقى العميل مشتركًا؟                   |`
            },
            { type: ContentType.HEADING3, text: '🏗️ لوحة النموذج التجاري لنظام SaaS' },
            { type: ContentType.PARAGRAPH, text: 'لتنظيم هذه العناصر، نستخدم <b>لوحة النموذج التجاري (Business Model Canvas)</b>، وهي أداة شائعة طورها <b>ألكسندر أوسترفالدر</b>.'},
            { type: ContentType.PARAGRAPH, text: 'إليك مثال تطبيقي لـ<b>لوحة نموذج تجاري لنظام إدارة مهام SaaS</b>:'},
            {
              type: ContentType.PARAGRAPH,
              text: `<div class="bg-stone-50 my-6 p-4 rounded-lg border border-stone-200 shadow-sm font-sans" dir="ltr" style="font-size: 0.9rem;">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        <!-- Center Column -->
        <div class="lg:col-span-1 space-y-4 order-2 lg:order-1">
             <div class="p-4 bg-stone-100 border border-stone-200 rounded-lg">
                <h4 class="font-bold text-stone-800 mb-2 text-sm text-right">⚙️ الأنشطة الرئيسية</h4>
                <p class="text-xs text-stone-700 text-right">تطوير النظام، التحديثات، دعم العملاء.</p>
            </div>
            <div class="p-4 bg-stone-100 border border-stone-200 rounded-lg">
                <h4 class="font-bold text-stone-800 mb-2 text-sm text-right">📦 الموارد الرئيسية</h4>
                <p class="text-xs text-stone-700 text-right">فريق التطوير، خوادم سحابية، واجهة برمجة التطبيقات.</p>
            </div>
             <div class="p-4 bg-stone-100 border border-stone-200 rounded-lg">
                <h4 class="font-bold text-stone-800 mb-2 text-sm text-right">🔗 الشركاء الرئيسيون</h4>
                <p class="text-xs text-stone-700 text-right">Stripe (للدفع)، AWS (للاستضافة)، Mailchimp (للبريد الإلكتروني).</p>
            </div>
        </div>

        <!-- Middle column with Value Proposition -->
        <div class="lg:col-span-1 p-4 bg-amber-100 border border-amber-200 rounded-lg text-center flex flex-col justify-center order-1 lg:order-2">
            <h4 class="font-bold text-amber-800 text-base mb-2">💡 عرض القيمة</h4>
            <p class="text-amber-900 text-xs">"نظام بسيط لإدارة مهام الفريق دون تعقيد"</p>
        </div>

        <!-- Right Column -->
        <div class="lg:col-span-1 space-y-4 order-3 lg:order-3">
             <div class="p-4 bg-sky-50 border border-sky-200 rounded-lg">
                <h4 class="font-bold text-sky-800 mb-2 text-sm text-right">👥 الجمهور المستهدف</h4>
                <p class="text-xs text-sky-900 text-right">الفرق العاملة عن بعد، المبتدئون في إدارة المشاريع.</p>
            </div>
            <div class="p-4 bg-sky-50 border border-sky-200 rounded-lg">
                <h4 class="font-bold text-sky-800 mb-2 text-sm text-right">🤝 علاقات العملاء</h4>
                <p class="text-xs text-sky-900 text-right">دعم عبر البريد الإلكتروني، دروس فيديو، مجتمع.</p>
            </div>
            <div class="p-4 bg-sky-50 border border-sky-200 rounded-lg">
                <h4 class="font-bold text-sky-800 mb-2 text-sm text-right">🚚 القنوات</h4>
                <p class="text-xs text-sky-900 text-right">فيسبوك، إعلانات جوجل، محتوى تعليمي على يوتيوب.</p>
            </div>
        </div>
        
        <!-- Bottom Row for Financials -->
        <div class="md:col-span-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4 order-4">
             <div class="p-4 bg-red-50 border border-red-200 rounded-lg">
                <h4 class="font-bold text-red-800 mb-2 text-sm text-right">💸 هيكل التكاليف</h4>
                <p class="text-xs text-red-900 text-right">3000 دولار/شهر (رواتب، استضافة، تسويق).</p>
            </div>
            <div class="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 class="font-bold text-green-800 mb-2 text-sm text-right">💰 مصادر الإيرادات</h4>
                <p class="text-xs text-green-900 text-right">اشتراكات شهرية: 10 دولارات/مستخدم، 80 دولارًا/فريق.</p>
            </div>
        </div>
    </div>
</div>`
            },
            { type: ContentType.NOTE, text: '🔹 يساعدك هذا النموذج على رؤية الصورة الكاملة قبل البدء في البرمجة.' },
          ],
        },
        {
            id: 'part2_ch1_sec3',
            title: 'نماذج الإيرادات الشائعة في SaaS',
            icon: '💰',
            content: [
                { type: ContentType.HEADING3, text: '1. التسعير القائم على الاشتراك'},
                { type: ContentType.HEADING4, text: '📌 الوصف'},
                { type: ContentType.PARAGRAPH, text: 'النموذج الأكثر شيوعًا في SaaS. يدفع العميل <b>رسومًا شهرية أو سنوية ثابتة</b> للوصول إلى الخدمة.'},
                { type: ContentType.HEADING4, text: '✅ المزايا'},
                { type: ContentType.LIST_UNORDERED, items: ['إيرادات متكررة يمكن التنبؤ بها.', 'سهولة إدارة المحاسبة.', 'يشجع على تحسين تجربة المستخدم للحفاظ على العميل.']},
                { type: ContentType.HEADING4, text: '❌ العيوب'},
                { type: ContentType.LIST_UNORDERED, items: ['إذا توقف العميل عن الدفع، يفقد الوصول.', 'يتطلب نظام دفع آلي.']},
                { type: ContentType.HEADING4, text: '🏢 أمثلة واقعية'},
                { type: ContentType.LIST_UNORDERED, items: ['<b>Netflix</b>: 15 دولارًا/شهر.', '<b>Spotify</b>: 10 دولارات/شهر.', '<b>Trello</b>: 5 دولارات/مستخدم/شهر.']},
                { type: ContentType.NOTE, title: '💡 درس من Trello', text: 'استخدم Trello نموذج <b>Freemium</b> (نسخة مجانية + مدفوعة). جذبت النسخة المجانية الملايين، وحققت النسخة المدفوعة (Business Class) أرباحًا عالية من فرق الشركات.'},
                
                { type: ContentType.HEADING3, text: '2. Freemium (مجاني + مدفوع)'},
                { type: ContentType.HEADING4, text: '📌 الوصف'},
                { type: ContentType.PARAGRAPH, text: 'يقدم <b>نسخة مجانية محدودة</b> ويحث المستخدمين على الترقية إلى نسخة مدفوعة للحصول على ميزات إضافية.'},
                { type: ContentType.HEADING4, text: '✅ المزايا'},
                { type: ContentType.LIST_UNORDERED, items: ['يجذب عددًا كبيرًا من المستخدمين.', 'يقلل من حاجز الدخول.', 'يمكن أن ينتشر بشكل فيروسي (نمو فيروسي).']},
                { type: ContentType.HEADING4, text: '❌ العيوب'},
                { type: ContentType.LIST_UNORDERED, items: ['يبقى معظم المستخدمين على النسخة المجانية.', 'تكلفة عالية لاستضافة المستخدمين المجانيين.']},
                { type: ContentType.HEADING4, text: '🏢 أمثلة واقعية'},
                { type: ContentType.LIST_UNORDERED, items: ['<b>Dropbox</b>: 2 جيجابايت مجانًا، 10 دولارات/شهر لمساحة إضافية.', '<b>Notion</b>: مجاني للأفراد، 8 دولارات/مستخدم/شهر للفرق.', '<b>Canva</b>: نسخة مجانية، 12.99 دولارًا/شهر للوصول إلى القوالب المميزة.']},
                { type: ContentType.NOTE, title: '📊 دراسة حالة: كيف نجحت Notion بنموذج Freemium؟', text: '- <b>الاستراتيجية</b>: جعل النسخة المجانية مفيدة جدًا.\n- <b>حافز الترقية</b>: ميزات مثل "سجل الإصدارات"، "التكاملات المتقدمة"، "ضوابط الأذونات".\n- <b>النتائج</b>: أكثر من 20 مليون مستخدم، 30٪ منهم عملاء يدفعون.'},
                { type: ContentType.NOTE, text: '🔹 <b>الدرس</b>: يجب أن تكون النسخة المجانية <b>ذات قيمة حقيقية</b>، ولكنها تظهر بوضوح "ما يفتقده المستخدم".' },

                { type: ContentType.HEADING3, text: '3. التجربة المجانية (Free Trial)'},
                { type: ContentType.HEADING4, text: '📌 الوصف'},
                { type: ContentType.PARAGRAPH, text: 'يسمح للمستخدم باستخدام الخدمة <b>مجانًا لفترة محدودة</b> (7، 14، أو 30 يومًا)، وبعدها يُطلب منه الدفع.'},
                { type: ContentType.NOTE, title: '💡 درس من HubSpot', text: 'تقدم HubSpot تجربة لمدة 14 يومًا <b>دون طلب بطاقة ائتمان في البداية</b>. ولكن بعد 10 أيام، ترسل بريدًا إلكترونيًا:\n"لإكمال تجربتك، يرجى إدخال معلومات الدفع الخاصة بك."\nهذا يقلل من التخويف ويزيد من عدد الأشخاص الذين يبدأون التجربة.'},

                { type: ContentType.HEADING3, text: '4. التسعير القائم على الاستخدام (Usage-Based)'},
                { type: ContentType.PARAGRAPH, text: 'لا تدفع رسومًا ثابتة، بل تدفع مقابل ما تستهلكه فقط. هذا النموذج يربط التكلفة مباشرة بالقيمة.'},
                { type: ContentType.NOTE, title: '📊 دراسة حالة: كيف نجحت Stripe بالنموذج القائم على الاستخدام؟', text: '- <b>الاستراتيجية</b>: لا يوجد حد أدنى، لا تكلفة ثابتة.\n- <b>الشفافية</b>: لوحة معلومات تعرض كل معاملة.\n- <b>النتائج</b>: أصبحت Stripe المزود المفضل للشركات الناشئة.'},
                { type: ContentType.NOTE, text: '🔹 <b>الدرس</b>: الشفافية + البساطة = ثقة العميل.'},

                { type: ContentType.HEADING3, text: '5. نموذج العمولة (Commission-Based)'},
                { type: ContentType.PARAGRAPH, text: 'يقدم منصة تربط بين طرفين (مثل بائع ومشتري) ويأخذ عمولة من كل معاملة.'},
                
                { type: ContentType.HEADING3, text: '6. النموذج المدعوم بالإعلانات (Ad-Supported)'},
                { type: ContentType.PARAGRAPH, text: 'الخدمة مجانية، ويأتي الدخل من عرض الإعلانات داخل التطبيق.'},
            ]
        },
        {
            id: 'part2_ch1_sec4',
            title: 'مقارنة نماذج الإيرادات: أيهما أفضل؟',
            icon: '📊',
            content: [
                 { type: ContentType.PARAGRAPH, text: `<div class="my-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-sans">
    
    <!-- Subscription -->
    <div class="bg-sky-50 border border-sky-200 rounded-lg p-4 shadow">
        <h4 class="font-bold text-sky-800 text-lg mb-2">🤝 اشتراك ثابت</h4>
        <p class="text-sm text-sky-900 mb-2"><strong>مناسب لـ:</strong> المنتجات البسيطة والفرق الصغيرة.</p>
        <p class="text-sm text-sky-900 mb-2"><strong>غير مناسب لـ:</strong> الشركات ذات الاستخدام المتغير.</p>
        <p class="text-sm text-sky-900 font-semibold"><strong>مثال ناجح:</strong> Trello</p>
    </div>

    <!-- Freemium -->
    <div class="bg-amber-50 border border-amber-200 rounded-lg p-4 shadow">
        <h4 class="font-bold text-amber-800 text-lg mb-2">🎁 Freemium</h4>
        <p class="text-sm text-amber-900 mb-2"><strong>مناسب لـ:</strong> جذب جمهور واسع، المنتجات المعقدة.</p>
        <p class="text-sm text-amber-900 mb-2"><strong>غير مناسب لـ:</strong> إذا كانت تكاليف التشغيل عالية.</p>
        <p class="text-sm text-amber-900 font-semibold"><strong>مثال ناجح:</strong> Notion</p>
    </div>

    <!-- Free Trial -->
    <div class="bg-teal-50 border border-teal-200 rounded-lg p-4 shadow">
        <h4 class="font-bold text-teal-800 text-lg mb-2">⏳ تجربة مجانية</h4>
        <p class="text-sm text-teal-900 mb-2"><strong>مناسب لـ:</strong> المنتجات المعقدة، B2B.</p>
        <p class="text-sm text-teal-900 mb-2"><strong>غير مناسب لـ:</strong> إذا كان التسويق ضعيفًا.</p>
        <p class="text-sm text-teal-900 font-semibold"><strong>مثال ناجح:</strong> HubSpot</p>
    </div>

    <!-- Usage-Based -->
    <div class="bg-indigo-50 border border-indigo-200 rounded-lg p-4 shadow">
        <h4 class="font-bold text-indigo-800 text-lg mb-2">⚡ قائم على الاستخدام</h4>
        <p class="text-sm text-indigo-900 mb-2"><strong>مناسب لـ:</strong> البنية التحتية، الأدوات التقنية.</p>
        <p class="text-sm text-indigo-900 mb-2"><strong>غير مناسب لـ:</strong> إذا كان الاستخدام غير متوقع.</p>
        <p class="text-sm text-indigo-900 font-semibold"><strong>مثال ناجح:</strong> Stripe</p>
    </div>

    <!-- Commission -->
    <div class="bg-lime-50 border border-lime-200 rounded-lg p-4 shadow">
        <h4 class="font-bold text-lime-800 text-lg mb-2">🛍️ عمولة</h4>
        <p class="text-sm text-lime-900 mb-2"><strong>مناسب لـ:</strong> الأسواق الإلكترونية.</p>
        <p class="text-sm text-lime-900 mb-2"><strong>غير مناسب لـ:</strong> إذا لم يكن هناك تدفق للمعاملات.</p>
        <p class="text-sm text-lime-900 font-semibold"><strong>مثال ناجح:</strong> Shopify</p>
    </div>

    <!-- Ad-Supported -->
    <div class="bg-rose-50 border border-rose-200 rounded-lg p-4 shadow">
        <h4 class="font-bold text-rose-800 text-lg mb-2">📢 مدعوم بالإعلانات</h4>
        <p class="text-sm text-rose-900 mb-2"><strong>مناسب لـ:</strong> جمهور واسع.</p>
        <p class="text-sm text-rose-900 mb-2"><strong>غير مناسب لـ:</strong> إذا كانت التجربة حساسة.</p>
        <p class="text-sm text-rose-900 font-semibold"><strong>مثال ناجح:</strong> Spotify</p>
    </div>
</div>`},
                { type: ContentType.NOTE, text: '🔹 <b>الخلاصة</b>: لا يوجد نموذج "أفضل"، بل <b>نموذج مناسب للفكرة والجمهور</b>.'},
            ]
        },
        {
            id: 'part2_ch1_sec5',
            title: 'استراتيجيات التسعير: كيف تحدد السعر؟',
            icon: '💵',
            content: [
                 { type: ContentType.HEADING3, text: '1. التسعير القائم على القيمة (Value-Based Pricing)'},
                 { type: ContentType.PARAGRAPH, text: 'أنت تحدد السعر بناءً على <b>القيمة التي يحصل عليها العميل</b>، وليس التكلفة.'},
                 { type: ContentType.NOTE, title: 'مثال', text: '- برنامج يوفر على شركة <b>10,000 دولار/شهر</b>.\n- يمكنك تسعيره بـ<b>1,000 دولار/شهر</b>، وهو لا يزال صفقة ممتازة.'},

                 { type: ContentType.HEADING3, text: '2. التسعير القائم على التكلفة (Cost-Plus Pricing)'},
                 { type: ContentType.PARAGRAPH, text: 'تضيف هامش ربح إلى تكلفة التشغيل. هذا النموذج <b>محدود</b> وغالبًا ما يستخدم في البداية.'},
                 
                 { type: ContentType.HEADING3, text: '3. التسعير التنافسي (Competitive Pricing)'},
                 { type: ContentType.PARAGRAPH, text: 'تحدد السعر بناءً على ما يفعله المنافسون. لكن هذا يمكن أن يؤدي إلى <b>حرب أسعار</b> تدمر الربحية.'},
            ]
        },
        {
            id: 'part2_ch1_sec6',
            title: 'تصميم هياكل التسعير: الخطط والمستويات',
            icon: '🧩',
            content: [
                { type: ContentType.HEADING3, text: '1. التسعير المتدرج (Tiered Pricing)' },
                { type: ContentType.PARAGRAPH, text: 'خطط متعددة بأسعار مختلفة، كل منها بميزات أكثر. إليك مثال حديث لتسعير أداة مثل Notion:'},
                { type: ContentType.PARAGRAPH, text: `<div class="my-8 grid grid-cols-1 lg:grid-cols-3 gap-8 font-sans" dir="ltr" style="font-size: 0.9rem;">
    <!-- Free Plan -->
    <div class="border rounded-lg p-6 shadow-sm flex flex-col">
      <h3 class="text-xl font-bold">مجاني</h3>
      <p class="text-stone-500 mt-2">ابدأ بتنظيم كل جانب من جوانب عملك وحياتك.</p>
      <p class="my-6"><span class="text-3xl font-bold">$0</span></p>
      <button class="w-full bg-stone-800 text-white py-2 rounded-lg hover:bg-stone-700">ابدأ الآن</button>
      <ul class="mt-6 space-y-3 text-xs text-stone-600">
        <li class="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>صفحات وكتل غير محدودة</li>
        <li class="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>مشاركة مع 10 ضيوف</li>
        <li class="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>سجل الصفحة لـ 7 أيام</li>
      </ul>
    </div>

    <!-- Plus Plan -->
    <div class="border-2 border-amber-500 rounded-lg p-6 shadow-lg flex flex-col relative">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">الأكثر شيوعًا</div>
      <h3 class="text-xl font-bold">بلس</h3>
      <p class="text-stone-500 mt-2">مكان مركزي لتخطيط وتتبع مشاريع فريقك.</p>
      <p class="my-6"><span class="text-3xl font-bold">$8</span><span class="text-stone-500"> / مستخدم / شهر</span></p>
      <button class="w-full bg-amber-500 text-white py-2 rounded-lg hover:bg-amber-600">جرب بلس مجانًا</button>
      <ul class="mt-6 space-y-3 text-xs text-stone-600">
        <li class="flex items-center gap-2 font-bold"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>كل شيء في الخطة المجانية، بالإضافة إلى:</li>
        <li class="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>مشاركة مع 100 ضيف</li>
        <li class="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>سجل الصفحة لـ 30 يومًا</li>
        <li class="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>تحميل ملفات غير محدود</li>
      </ul>
    </div>

    <!-- Business Plan -->
    <div class="border rounded-lg p-6 shadow-sm flex flex-col">
      <h3 class="text-xl font-bold">أعمال</h3>
      <p class="text-stone-500 mt-2">إدارة فرق وأدوات متعددة مع ضوابط متقدمة.</p>
      <p class="my-6"><span class="text-3xl font-bold">$15</span><span class="text-stone-500"> / مستخدم / شهر</span></p>
      <button class="w-full bg-stone-800 text-white py-2 rounded-lg hover:bg-stone-700">اتصل بالمبيعات</button>
      <ul class="mt-6 space-y-3 text-xs text-stone-600">
        <li class="flex items-center gap-2 font-bold"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>كل شيء في خطة بلس، بالإضافة إلى:</li>
        <li class="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>مساحات عمل خاصة للفرق</li>
        <li class="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>تصدير PDF بالجملة</li>
        <li class="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>تحليلات صفحة متقدمة</li>
      </ul>
    </div>
</div>` },

                { type: ContentType.HEADING3, text: '2. التسعير لكل مستخدم (Per-User Pricing)' },
                { type: ContentType.PARAGRAPH, text: 'كل مستخدم إضافي يكلف مبلغًا إضافيًا. مثال: Slack.'},

                { type: ContentType.HEADING3, text: '3. التسعير القائم على الميزات (Feature-Based Pricing)' },
                { type: ContentType.PARAGRAPH, text: 'تتم إضافة كل ميزة متقدمة بتكلفة إضافية. مثال: Zoom.'},
            ]
        },
        {
            id: 'part2_ch1_sec7',
            title: 'بناء نظام إدارة الاشتراكات: من الداخل',
            icon: '🧱',
            content: [
                { type: ContentType.HEADING3, text: '1. تصميم قاعدة البيانات'},
                { type: ContentType.CODE_BLOCK, language: 'sql', code:
`-- جدول الخطط
CREATE TABLE plans (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50), -- "Basic", "Pro", "Enterprise"
    price DECIMAL(10,2),
    features JSONB,
    billing_cycle VARCHAR(10) -- "monthly", "yearly"
);

-- جدول الاشتراكات
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    plan_id INTEGER REFERENCES plans(id),
    status VARCHAR(20) DEFAULT 'active', -- active, canceled, paused
    start_date TIMESTAMP,
    next_billing_date TIMESTAMP,
    stripe_subscription_id VARCHAR(255)
);`
                },
                {
                    type: ContentType.PARAGRAPH,
                    text: '<b>شرح الكود:</b> يشرح هذا الكود التصميم الأساسي لقاعدة البيانات لإدارة الاشتراكات. تكمن أهميته في فصل "الخطط" (ما تبيعه) عن "الاشتراكات" (ما يشتريه العميل). يعد حقل `stripe_subscription_id` مفتاحًا لربط نظامك الداخلي بـ Stripe، مما يسمح لك بمزامنة الحالة بين الاثنين. تُستخدم هذه البنية كجوهر لأي نظام فوترة SaaS.'
                },
                { type: ContentType.HEADING3, text: '2. دمج Stripe لإدارة الاشتراكات (Python)'},
                { type: ContentType.CODE_BLOCK, language: 'python', code:
`import stripe
stripe.api_key = "sk_test_..."

def create_subscription(customer_id, price_id):
    try:
        subscription = stripe.Subscription.create(
            customer=customer_id,
            items=[{"price": price_id}],
            payment_behavior="default_incomplete"
        )
        return subscription
    except stripe.error.CardError as e:
        return {"error": "بطاقة ائتمان غير صالحة"}
    except stripe.error.RateLimitError as e:
        return {"error": "طلب مكرر، حاول مرة أخرى لاحقًا"}
    except stripe.error.InvalidRequestError as e:
        return {"error": "طلب غير صالح"}
    except Exception as e:
        return {"error": "حدث خطأ غير متوقع"}

# مثال على الاستخدام
sub = create_subscription("cus_123", "price_pro_monthly")
if "error" not in sub:
    print("تم الاشتراك بنجاح!")`
                },
                {
                    type: ContentType.PARAGRAPH,
                    text: '<b>شرح الكود:</b> يوضح هذا الكود كيفية إنشاء اشتراك جديد برمجيًا في Stripe. تكمن فائدته في أتمتة عملية تحويل المستخدم من تجربة مجانية إلى خطة مدفوعة. يُستخدم هذا الكود في الواجهة الخلفية عندما يكمل المستخدم نموذج الدفع. يعد التعامل مع الأخطاء المختلفة (مثل بطاقة غير صالحة) أمرًا ضروريًا لتوفير تجربة مستخدم واضحة.'
                },
                { type: ContentType.HEADING3, text: '3. تحديث حالة الاشتراك عند دفع الفاتورة (Webhook)'},
                 { type: ContentType.CODE_BLOCK, language: 'python', code:
`from django.http import HttpResponse
from django.views.decorators.csrf import csrf_exempt
import json

@csrf_exempt
def stripe_webhook(request):
    payload = request.body
    sig_header = request.META['HTTP_STRIPE_SIGNATURE']
    event = None

    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, 'whsec_...'
        )
    except ValueError:
        return HttpResponse(status=400)
    except stripe.error.SignatureVerificationError:
        return HttpResponse(status=400)

    if event['type'] == 'invoice.payment_succeeded':
        subscription_id = event['data']['object']['subscription']
        # تحديث الحالة في قاعدة البيانات
        Subscription.objects.filter(stripe_subscription_id=subscription_id).update(
            status='active',
            next_billing_date=event['data']['object']['next_payment_attempt']
        )

    return HttpResponse(status=200)`
                },
                {
                    type: ContentType.PARAGRAPH,
                    text: '<b>شرح الكود:</b> يمثل هذا الكود نقطة نهاية Webhook، وهي الطريقة التي يخطرك بها Stripe بالأحداث (مثل الدفع الناجح). أهميتها حاسمة: لا يجب أن تعتمد على نتيجة طلب API الأولي، بل على هذه الإشعارات الموثوقة لتحديث حالة الاشتراك في قاعدة بياناتك. هذا يضمن أن نظامك دائمًا متزامن مع Stripe، حتى لو فقد اتصال المستخدم.'
                },
                {
                  type: ContentType.NOTE,
                  title: 'مشروع عملي: تكامل بوابة الدفع',
                  text: 'جرب عملية الدفع باستخدام Stripe في هذا المثال التفاعلي. ستحتاج إلى استبدال المفتاح العام المؤقت في الكود (`PK_test_...`) بمفتاحك الخاص من لوحة تحكم Stripe. (ملاحظة: يتطلب هذا المشروع خادمًا خلفيًا مصاحبًا يعمل على `localhost:5000` ليعمل بشكل صحيح).',
                },
                {
                    type: ContentType.PROJECT_PAYMENT_GATEWAY
                },
                {
                    type: ContentType.PARAGRAPH,
                    text: 'بعد إتمام الدفع، يتم عادةً إعادة توجيه المستخدم إلى صفحة شكر، حيث يتم التحقق من حالة الطلب في الخلفية وتسليم المنتج الرقمي. المشروع التالي يحاكي هذه العملية.'
                },
                {
                    type: ContentType.PROJECT_DIGITAL_PRODUCT
                },
            ]
        },
        {
            id: 'part2_ch1_sec8',
            title: 'المقاييس المالية الرئيسية في SaaS',
            icon: '📈',
            content: [
                { type: ContentType.HEADING3, text: '1. MRR (الإيرادات الشهرية المتكررة)'},
                { type: ContentType.PREFORMATTED_TEXT, text: 'MRR = Σ (سعر الخطة × عدد المشتركين)'},
                { type: ContentType.HEADING3, text: '2. معدل التوقف عن الاشتراك (Churn Rate)'},
                { type: ContentType.PREFORMATTED_TEXT, text: 'معدل التوقف = (عدد العملاء الذين ألغوا الاشتراك / إجمالي العملاء في البداية) × 100'},
                { type: ContentType.NOTE, text: '🔹 <b>معدل جيد</b>: أقل من 3٪ شهريًا.'},
                { type: ContentType.HEADING3, text: '3. LTV (قيمة العميل مدى الحياة)'},
                { type: ContentType.PREFORMATTED_TEXT, text: 'LTV = متوسط الإيرادات الشهرية لكل عميل / معدل التوقف'},
                { type: ContentType.HEADING3, text: '4. CAC (تكلفة اكتساب العميل)'},
                { type: ContentType.PREFORMATTED_TEXT, text: 'CAC = (إجمالي التسويق + المبيعات) / عدد العملاء الجدد'},
                { type: ContentType.HEADING3, text: '5. نسبة LTV إلى CAC'},
                { type: ContentType.NOTE, title: 'القاعدة', text: 'إذا كانت <b>LTV > 3 × CAC</b>، فإن النموذج مربح.'},
            ]
        },
        {
            id: 'part2_ch1_sec9',
            title: 'دراسات حالة: دروس من النجاح والفشل',
            icon: '📊',
            content: [
                { type: ContentType.HEADING3, text: '🎯 الحالة 1: كيف نجحت Slack في التسعير؟'},
                { type: ContentType.LIST_UNORDERED, items: ['<b>الاستراتيجية</b>: نموذج <b>Freemium</b> مع التركيز على الفرق.', '<b>حافز الترقية</b>: ميزات مثل "أرشيف الرسائل"، "التكاملات".', '<b>النتائج</b>: 10 ملايين مستخدم، معدل تحويل 30٪.']},
                { type: ContentType.HEADING3, text: '🎯 الحالة 2: لماذا فشل Google Reader؟'},
                { type: ContentType.LIST_UNORDERED, items: ['<b>النموذج</b>: خدمة مجانية بالكامل.', '<b>لا إيرادات</b>: لا اشتراكات، لا إعلانات.', '<b>النتيجة</b>: تم إغلاق الخدمة في عام 2013.']},
                { type: ContentType.NOTE, text: '🔹 <b>الدرس</b>: تحتاج الخدمة المجانية إلى دعم من منتجات أخرى.'},
            ]
        },
        {
            id: 'part2_ch1_sec10',
            title: 'تحديات النموذج التجاري الشائعة وحلولها',
            icon: '🧩',
            content: [
                { type: ContentType.PARAGRAPH, text: `<div class="my-6 space-y-4 font-sans" dir="ltr">
    <!-- High Churn -->
    <div class="bg-stone-50 border border-stone-200 rounded-lg p-4 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4">
      <div class="flex-shrink-0">
        <div class="bg-red-100 text-red-700 rounded-full h-12 w-12 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM21 12h-6" /></svg>
        </div>
      </div>
      <div class="flex-grow text-right">
        <h4 class="font-bold text-red-800">التحدي: معدل توقف مرتفع</h4>
        <p class="text-sm text-stone-600 mt-1"><strong>السبب:</strong> تجربة سيئة، قيمة غير كافية، دعم فني ضعيف.</p>
        <p class="text-sm text-stone-800 font-semibold mt-2"><strong>الحل:</strong> تحسين دعم العملاء، إرسال رسائل بريد إلكتروني تذكيرية بالميزات، بناء مجتمع للمستخدمين.</p>
      </div>
    </div>
    
    <!-- Low Conversion -->
    <div class="bg-stone-50 border border-stone-200 rounded-lg p-4 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4">
      <div class="flex-shrink-0">
        <div class="bg-amber-100 text-amber-700 rounded-full h-12 w-12 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
        </div>
      </div>
      <div class="flex-grow text-right">
        <h4 class="font-bold text-amber-800">التحدي: معدل تحويل منخفض</h4>
        <p class="text-sm text-stone-600 mt-1"><strong>السبب:</strong> تسجيل معقد، قيمة غير واضحة، سعر مرتفع.</p>
        <p class="text-sm text-stone-800 font-semibold mt-2"><strong>الحل:</strong> تبسيط التسجيل، إضافة دليل تأهيل، تقديم تجربة مجانية.</p>
      </div>
    </div>

    <!-- Billing Issues -->
    <div class="bg-stone-50 border border-stone-200 rounded-lg p-4 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-4">
      <div class="flex-shrink-0">
        <div class="bg-sky-100 text-sky-700 rounded-full h-12 w-12 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
        </div>
      </div>
      <div class="flex-grow text-right">
        <h4 class="font-bold text-sky-800">التحدي: فواتير مفاجئة</h4>
        <p class="text-sm text-stone-600 mt-1"><strong>السبب:</strong> دفع قائم على الاستخدام دون تحذير، سياسة تجديد غير واضحة.</p>
        <p class="text-sm text-stone-800 font-semibold mt-2"><strong>الحل:</strong> إرسال تنبيهات عبر البريد الإلكتروني عند الاقتراب من حد الاستخدام، توفير لوحة معلومات استهلاك واضحة.</p>
      </div>
    </div>
</div>`
                }
            ]
        },
        {
            id: 'part2_ch1_sec11',
            title: 'الخاتمة',
            icon: '📚',
            content: [
                { type: ContentType.PARAGRAPH, text: 'النموذج التجاري في SaaS ليس خيارًا تكتيكيًا، بل <b>استراتيجية حياة أو موت</b> لأي منتج.'},
                { type: ContentType.PARAGRAPH, text: 'من خلال هذا الفصل، تعلمت:'},
                { type: ContentType.LIST_UNORDERED, items: [
                    'أنواع نماذج الإيرادات (Freemium، الاشتراك، القائم على الاستخدام).',
                    'كيفية تصميم هيكل تسعير فعال.',
                    'كيفية بناء نظام إدارة اشتراكات باستخدام Stripe.',
                    'كيفية حساب MRR، Churn، LTV، CAC.',
                    'دروس من الشركات الناجحة والفاشلة.'
                ]},
                { type: ContentType.PARAGRAPH, text: 'في الفصل التالي، سننتقل إلى <b>الجانب التقني: تصميم بنية متعددة المستأجرين</b>.'}
            ]
        },
        {
          id: 'part2_ch1_sec12',
          title: 'تمارين عملية',
          icon: '📝',
          content: [
            { type: ContentType.HEADING2, text: 'التمرين 1: تصميم نموذج لوحة قماشية لفكرة SaaS' },
            { type: ContentType.HEADING3, text: 'الفكرة: "LingoFlow" – منصة SaaS لترجمة وتوطين وثائق البرامج' },
            { type: ContentType.PARAGRAPH, text: '<b>عرض القيمة:</b> أتمتة عملية ترجمة وتحديث وثائق المطورين وسلاسل واجهة المستخدم بشكل مستمر باستخدام الذكاء الاصطناعي، مع الحفاظ على اتساق المصطلحات التقنية.'},
            {
              type: ContentType.PARAGRAPH,
              text: `<div class="bg-stone-50 my-6 p-4 rounded-lg border border-stone-200 shadow-sm font-sans" dir="ltr" style="font-size: 0.9rem;">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        <!-- Left Column -->
        <div class="lg:col-span-1 space-y-4 order-2 lg:order-1">
             <div class="p-4 bg-stone-100 border border-stone-200 rounded-lg">
                <h4 class="font-bold text-stone-800 mb-2 text-sm text-right">⚙️ الأنشطة الرئيسية</h4>
                <p class="text-xs text-stone-700 text-right">تطوير التكاملات (GitHub، GitLab)، تحسين نماذج الذكاء الاصطناعي، دعم العملاء.</p>
            </div>
            <div class="p-4 bg-stone-100 border border-stone-200 rounded-lg">
                <h4 class="font-bold text-stone-800 mb-2 text-sm text-right">📦 الموارد الرئيسية</h4>
                <p class="text-xs text-stone-700 text-right">مهندسو برمجيات، واجهة برمجة تطبيقات للترجمة (مثل DeepL)، بنية تحتية سحابية.</p>
            </div>
             <div class="p-4 bg-stone-100 border border-stone-200 rounded-lg">
                <h4 class="font-bold text-stone-800 mb-2 text-sm text-right">🔗 الشركاء الرئيسيون</h4>
                <p class="text-xs text-stone-700 text-right">GitHub، Atlassian (Jira)، مزودو خدمات الترجمة بالذكاء الاصطناعي.</p>
            </div>
        </div>

        <!-- Middle column with Value Proposition -->
        <div class="lg:col-span-1 p-4 bg-amber-100 border border-amber-200 rounded-lg text-center flex flex-col justify-center order-1 lg:order-2">
            <h4 class="font-bold text-amber-800 text-base mb-2">💡 عرض القيمة</h4>
            <p class="text-amber-900 text-xs">"ترجمة وتوطين مستمر وآلي لوثائق البرامج، مدعوم بالذكاء الاصطناعي."</p>
        </div>

        <!-- Right Column -->
        <div class="lg:col-span-1 space-y-4 order-3 lg:order-3">
             <div class="p-4 bg-sky-50 border border-sky-200 rounded-lg">
                <h4 class="font-bold text-sky-800 mb-2 text-sm text-right">👥 الجمهور المستهدف</h4>
                <p class="text-xs text-sky-900 text-right">شركات البرمجيات (B2B SaaS)، المطورون المستقلون، مديرو المنتجات.</p>
            </div>
            <div class="p-4 bg-sky-50 border border-sky-200 rounded-lg">
                <h4 class="font-bold text-sky-800 mb-2 text-sm text-right">🤝 علاقات العملاء</h4>
                <p class="text-xs text-sky-900 text-right">دعم عبر Slack، وثائق ممتازة، مجتمع مطورين.</p>
            </div>
            <div class="p-4 bg-sky-50 border border-sky-200 rounded-lg">
                <h4 class="font-bold text-sky-800 mb-2 text-sm text-right">🚚 القنوات</h4>
                <p class="text-xs text-sky-900 text-right">التكامل مع سوق GitHub، محتوى تقني (SEO)، رعاية النشرات الإخبارية للمطورين.</p>
            </div>
        </div>
        
        <!-- Bottom Row for Financials -->
        <div class="md:col-span-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4 order-4">
             <div class="p-4 bg-red-50 border border-red-200 rounded-lg">
                <h4 class="font-bold text-red-800 mb-2 text-sm text-right">💸 هيكل التكاليف</h4>
                <p class="text-xs text-red-900 text-right">تكاليف واجهة برمجة تطبيقات الترجمة، رواتب الفريق، استضافة سحابية، تسويق.</p>
            </div>
            <div class="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 class="font-bold text-green-800 mb-2 text-sm text-right">💰 مصادر الإيرادات</h4>
                <p class="text-xs text-green-900 text-right">اشتراكات شهرية متدرجة بناءً على عدد الكلمات المترجمة والمشاريع.</p>
            </div>
        </div>
    </div>
</div>`
            },
            
            { type: ContentType.HEADING2, text: 'التمرين 2: تحليل نموذج تسعير SaaS' },
            { type: ContentType.HEADING3, text: 'تحليل نموذج تسعير Figma' },
            { type: ContentType.PARAGRAPH, text: 'Figma هي أداة تصميم واجهة مستخدم/تجربة مستخدم تعاونية تعمل بالكامل في المتصفح. يعد نموذج تسعيرها مثالاً نموذجيًا لاستراتيجية النمو القائم على المنتج (PLG).'},
            { type: ContentType.DEFINITION_LIST, definitionItems: [
               { term: '1. خطة المبتدئين (مجانية)', definition: '<b>الوصف:</b> سخية جدًا، تسمح بـ 3 ملفات تصميم و3 ملفات FigJam مع عدد غير محدود من المتعاونين. <b>الهدف الاستراتيجي:</b> إزالة أي حاجز أمام المستخدم الجديد لتجربة المنتج. إنها أداة تسويق فيروسية قوية، حيث يمكن لأي شخص البدء ومشاركة عمله، مما يعرض المنتج لشبكة أوسع من المستخدمين المحتملين (المطورين، مديري المنتجات).'},
               { term: '2. الخطة الاحترافية', definition: '<b>السعر:</b> حوالي 12 دولارًا/محرر/شهر. <b>محفز الترقية:</b> حد الملفات. عندما يبدأ المستقلون أو الفرق الصغيرة في العمل على أكثر من 3 مشاريع، يصبح تنظيم عملهم صعبًا، مما يجعل الترقية ضرورة للإنتاجية. تضيف هذه الخطة أيضًا ميزات فريق أساسية مثل مكتبات المكونات المشتركة.'},
               { term: '3. خطة المنظمة', definition: '<b>السعر:</b> حوالي 45 دولارًا/محرر/شهر. <b>محفز الترقية:</b> الأمان والتحكم. تستهدف هذه الخطة الشركات الكبيرة التي تحتاج إلى ميزات مثل تسجيل الدخول الموحد (SSO)، وتحليلات التصميم، وضوابط الأذونات المتقدمة. القيمة هنا ليست في أداة التصميم نفسها، ولكن في إدارة نظام تصميم على نطاق المؤسسة.'},
            ]},
            { type: ContentType.NOTE, title: 'التحليل الاستراتيجي', text: 'يكمن نجاح Figma في ربط التسعير مباشرة بالقيمة التي يتلقاها العميل في كل مرحلة. تركز الخطة المجانية على **الاستكشاف الفردي والانتشار الفيروسي**. تركز الخطة الاحترافية على **إنتاجية الفريق الصغير**. تركز خطة المنظمة على **الحوكمة والأمان للشركات الكبيرة**. كل خطة تحل مشكلة مختلفة لقطاع جمهور مختلف.'},

            { type: ContentType.HEADING2, text: 'التمرين 3: كتابة كود لإنشاء اشتراك Stripe' },
            { type: ContentType.HEADING3, text: 'الحل المقترح: دالة Python لإنشاء اشتراك جديد' },
            { type: ContentType.PARAGRAPH, text: 'يفترض هذا الكود أن لديك مستخدمًا مسجلاً في قاعدة بياناتك وأن الواجهة الأمامية قد أرسلت `payment_method_id` بعد أن أدخل المستخدم تفاصيل بطاقته.'},
            { type: ContentType.CODE_EXPLANATION,
               language: 'python',
               codeTitle: 'إنشاء اشتراك Stripe لمستخدم جديد',
               code: `import stripe
import os

# Set your Stripe secret key from environment variables
stripe.api_key = os.environ.get("STRIPE_SECRET_KEY")

def create_stripe_subscription_for_user(user_id, email, name, payment_method_id, price_id):
    """
    Creates a new customer and subscription in Stripe for a given user.
    """
    try:
        # 1. Find or create a customer to avoid duplicates
        existing_customers = stripe.Customer.list(email=email, limit=1).data
        if existing_customers:
            customer = existing_customers[0]
        else:
            customer = stripe.Customer.create(
                email=email,
                name=name,
                metadata={'app_user_id': user_id} # Very important for linking systems
            )
        
        # 2. Attach the payment method to the customer
        stripe.PaymentMethod.attach(payment_method_id, customer=customer.id)
        stripe.Customer.modify(
            customer.id,
            invoice_settings={'default_payment_method': payment_method_id}
        )

        # 3. Create the subscription
        subscription = stripe.Subscription.create(
            customer=customer.id,
            items=[{'price': price_id}],
            expand=['latest_invoice.payment_intent'] # To get the client_secret if further confirmation is needed
        )
        
        # 4. (Crucial Step) Save the IDs in your database
        # updateUserInDB(user_id, stripe_customer_id=customer.id, stripe_subscription_id=subscription.id)
        
        return {"success": True, "subscription": subscription}

    except stripe.error.StripeError as e:
        # Handle Stripe errors safely
        return {"success": False, "error": e.user_message or str(e)}
`,
               explanations: [
                   { lines: '14-20', explanation: 'قبل إنشاء عميل جديد، من الأفضل دائمًا التحقق مما إذا كان هناك عميل موجود بالفعل بنفس البريد الإلكتروني لتجنب السجلات المكررة في Stripe.' },
                   { lines: '23-28', explanation: 'ترفق هذه الخطوة المكونة من جزأين طريقة الدفع التي قدمها المستخدم بالعميل وتعينها كطريقة دفع افتراضية للفواتير المستقبلية.' },
                   { lines: '31-35', explanation: 'هنا يتم إنشاء الاشتراك الفعلي. يسمح لنا طلب `expand` بالحصول على معلومات إضافية في نفس استدعاء واجهة برمجة التطبيقات، مما يقلل من عدد الطلبات.'},
                   { lines: '38', explanation: 'بعد عملية ناجحة في Stripe، من الضروري حفظ معرفات العميل والاشتراك في قاعدة بياناتك المحلية. يتيح لك هذا ربط الأحداث المستقبلية (من Webhooks) بالمستخدم الصحيح في نظامك.' }
               ]
            },

            { type: ContentType.HEADING2, text: 'التمرين 4: حساب MRR ومعدل التوقف' },
            { type: ContentType.HEADING3, text: 'السيناريو المعطى' },
            { type: ContentType.LIST_UNORDERED, items: [
                'عدد العملاء في بداية الشهر: 100.',
                '5 منهم ألغوا اشتراكهم.',
            ]},
            { type: ContentType.NOTE, title: 'إضافة تفاصيل للتحليل', text: 'لجعل الحساب أكثر واقعية، سنفترض أن العملاء موزعون على خطتي أسعار مختلفتين، وأن العملاء الذين ألغوا اشتراكهم كانوا جميعًا من الخطة الأقل سعرًا.'},
            { type: ContentType.PARAGRAPH, text: '<b>التوزيع المفترض:</b><br/>- 80 عميلاً على الخطة الأساسية بسعر 10 دولارات/شهر.<br/>- 20 عميلاً على الخطة الاحترافية بسعر 25 دولارًا/شهر.<br/>- العملاء الخمسة الذين ألغوا اشتراكهم كانوا جميعًا على الخطة الأساسية (10 دولارات).'},
            { type: ContentType.HEADING3, text: '1. حساب الإيرادات الشهرية المتكررة (MRR) في بداية الشهر' },
            { type: ContentType.PREFORMATTED_TEXT, text: 
`MRR = (عدد عملاء الخطة الأساسية × السعر) + (عدد عملاء الخطة الاحترافية × السعر)
MRR = (80 × 10 دولارات) + (20 × 25 دولارًا)
MRR = 800 دولار + 500 دولار
MRR = 1300 دولار`
            },
            { type: ContentType.PARAGRAPH, text: 'إجمالي MRR في بداية الشهر كان <b>1300 دولار</b>.'},
            { type: ContentType.HEADING3, text: '2. حساب معدل توقف العملاء' },
            { type: ContentType.PREFORMATTED_TEXT, text: 
`معدل توقف العملاء = (عدد العملاء الذين ألغوا / إجمالي العملاء في البداية) × 100
معدل توقف العملاء = (5 / 100) × 100
معدل توقف العملاء = 5%`
            },
            { type: ContentType.PARAGRAPH, text: 'معدل توقف العملاء لهذا الشهر هو <b>5%</b>.'},
            { type: ContentType.HEADING3, text: '3. حساب معدل توقف الإيرادات' },
            { type: ContentType.PARAGRAPH, text: 'أولاً، احسب الإيرادات المفقودة (Churned MRR):'},
            { type: ContentType.PREFORMATTED_TEXT, text: 
`Churned MRR = عدد العملاء الذين ألغوا × سعر خطتهم
Churned MRR = 5 × 10 دولارات
Churned MRR = 50 دولارًا`
            },
            { type: ContentType.PARAGRAPH, text: 'ثانيًا، احسب نسبة توقف الإيرادات:'},
            { type: ContentType.PREFORMATTED_TEXT, text: 
`معدل توقف الإيرادات = (Churned MRR / إجمالي MRR في البداية) × 100
معدل توقف الإيرادات = (50 دولارًا / 1300 دولار) × 100
معدل توقف الإيرادات ≈ 3.85%`
            },
            { type: ContentType.PARAGRAPH, text: 'معدل توقف الإيرادات لهذا الشهر هو حوالي <b>3.85%</b>.'},
            { type: ContentType.NOTE, title: 'التحليل والاستنتاج', text: 'لاحظ أن معدل توقف الإيرادات (3.85%) أقل من معدل توقف العملاء (5%). هذه علامة إيجابية نسبيًا، حيث تعني أن العملاء الذين غادروا كانوا من ذوي القيمة الأقل. إذا كان العملاء الذين غادروا من الخطة الاحترافية، لكان توقف الإيرادات أعلى بكثير. يوضح هذا سبب أهمية تتبع توقف الإيرادات لفهم الصحة المالية الحقيقية لنظام SaaS.'},

            { type: ContentType.HEADING2, text: 'التمرين 5: تصميم هيكل تسعير لتطبيق إدارة مهام' },
            { type: ContentType.HEADING3, text: 'هيكل التسعير المقترح لتطبيق "TaskZen"' },
            { type: ContentType.PARAGRAPH, text: 'الفلسفة وراء هذا التصميم هي جذب المستخدمين الأفراد من خلال خطة مجانية قوية (PLG)، ثم تحويل الفرق والشركات الصغيرة من خلال تقديم ميزات تعاون وأمان متقدمة كقيمة مضافة واضحة.'},
            { type: ContentType.PREFORMATTED_TEXT, text: 
`| الميزة | مجاني | احترافي ($8/مستخدم) | أعمال ($15/مستخدم) |
|---|---|---|---|
| عدد المشاريع | 3 مشاريع | غير محدود | غير محدود |
| عدد المهام | غير محدود | غير محدود | غير محدود |
| التكاملات | 1 تكامل | 10 تكاملات | غير محدود |
| التقارير الأساسية | ✓ | ✓ | ✓ |
| التقارير المتقدمة | | ✓ | ✓ |
| أدوار المستخدمين | | ✓ | ✓ |
| تسجيل الدخول الموحد (SSO) | | | ✓ |`
            },
            { type: ContentType.PARAGRAPH, text: '<b>شرح القرارات:</b><br/>- <b>الخطة المجانية:</b> محدودة بعدد المشاريع، وليس المهام، لتشجيع الاستخدام النشط. مثالية للمستقلين والمشاريع الشخصية.<br/>- <b>الخطة الاحترافية:</b> تستهدف الفرق الصغيرة. القيمة الرئيسية هي المشاريع غير المحدودة، والتكاملات، وأدوار المستخدمين للتعاون.<br/>- <b>خطة الأعمال:</b> تستهدف الشركات الكبيرة. القيمة الرئيسية هي ميزات الأمان والامتثال مثل تسجيل الدخول الموحد (SSO) والتقارير المتقدمة.'}
          ]
        }
      ],
    },
  ],
};