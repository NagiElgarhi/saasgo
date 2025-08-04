import { Part, ContentType } from '../../types';

export const part4: Part = {
  id: 'part4',
  partTitle: 'الباب الرابع: تطوير الواجهات الأمامية الحديثة',
  icon: '🎨',
  chapters: [
    {
      id: 'part4_chapter1',
      chapterTitle: 'الفصل الرابع: تطوير الواجهات الأمامية لأنظمة SaaS – من التصميم إلى التفاعل',
      sections: [
        {
          id: 'part4_ch1_sec1',
          title: 'مقدمة: الواجهة الأمامية هي المنتج',
          icon: '📌',
          content: [
            {
              type: ContentType.PARAGRAPH,
              text: 'في عالم <b>SaaS (البرنامج كخدمة)</b>، لا يُقاس نجاح النظام بقوته التقنية أو كفاءة خوادمه فقط، بل بـ<b>تجربة المستخدم (UX)</b> التي يقدمها. الواجهة الأمامية ليست مجرد "وجه" النظام؛ بل هي <b>المنتج نفسه</b> في نظر العميل. إنها المنصة التي يقضي عليها كل وقته، وإذا كانت بطيئة، معقدة، أو غير بديهية—فسيغادر العميل في غضون 30 ثانية، بغض النظر عن مدى تفوق الواجهة الخلفية.',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'في هذا الفصل، لن نكتفي بسرد نصائح عامة حول "تصميم واجهات جميلة". بدلاً من ذلك، سنغوص في الأعماق التقنية لبناء <b>تطبيقات ويب قوية وتفاعلية وقابلة للتطوير</b>. سنتعلم كيف تطورت الواجهة الأمامية من مجرد "طبقة عرض" إلى تطبيق كامل له تحدياته الخاصة في الأداء، وإدارة الحالة، والأمان. سندرس:',
            },
            {
              type: ContentType.LIST_UNORDERED,
              items: [
                '<b>تحليل معمق لهيكلية الواجهة الأمامية الحديثة</b> (React, Next.js, Tailwind CSS, TanStack Query).',
                '<b>أنماط تصميم المكونات المتقدمة</b> (جداول تفاعلية، لوحات الأوامر، نماذج معقدة).',
                '<b>إدارة الحالة الفعالة</b>، وفصلها إلى حالة العميل وحالة الخادم.',
                '<b>تحسين الأداء المتقدم</b> (تقسيم الكود، المحاكاة الافتراضية، التحديثات المتفائلة).',
                '<b>ضمان الجودة</b> من خلال الاختبارات الآلية وإمكانية الوصول.',
                '<b>التدويل (i18n)</b> ودعم اللغات من اليمين إلى اليسار (RTL).',
              ],
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'بعد قراءة هذا الفصل، ستكون قادرًا على اتخاذ قرارات معمارية سليمة لبناء واجهة SaaS احترافية لا تبدو جيدة فحسب، بل تعمل بسرعة وموثوقية، مما يوفر تجربة مستخدم ممتعة تساهم في الاحتفاظ بالعملاء ونموهم.',
            },
          ],
        },
        {
          id: 'part4_ch1_sec2',
          title: 'هيكلية الواجهة الأمامية الحديثة في أنظمة SaaS',
          icon: '🏛️',
          content: [
            {
              type: ContentType.PARAGRAPH,
              text: 'لقد تجمعت هيكلية الواجهة الأمامية الحديثة لأنظمة SaaS حول حزمة تقنية قوية وقابلة للتطوير. الهدف هو الجمع بين تجربة مطور رائعة وتجربة مستخدم سريعة وموثوقة. تُبنى هذه الهيكلية على عدد قليل من الركائز الأساسية.',
            },
            {
              type: ContentType.HEADING3,
              text: '1. React: أساس المكونات',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'يظل <b>React</b> الملك بلا منازع لبناء واجهات مستخدم معقدة. يسمح لك نموذجه القائم على المكونات بتقسيم تطبيق كبير إلى أجزاء صغيرة وقابلة لإعادة الاستخدام ومعزولة. هذا مثالي لتطبيقات SaaS، التي غالبًا ما تكون كبيرة وغنية بالميزات.',
            },
            {
              type: ContentType.HEADING3,
              text: '2. Next.js: إطار العمل للإنتاج',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'استخدام React وحده لا يكفي لتطبيق جاهز للإنتاج. أنت بحاجة إلى إطار عمل للتعامل مع التوجيه (routing)، والتصيير من جانب الخادم (server-side rendering)، والتحسينات. أصبح <b>Next.js</b> هو المعيار لهذا الغرض. فهو يوفر:',
            },
            {
              type: ContentType.LIST_UNORDERED,
              items: [
                '<b>التوجيه القائم على الملفات:</b> يبسط التنقل وتنظيم الكود.',
                '<b>التصيير الهجين:</b> يسمح لك باختيار أفضل استراتيجية تصيير لكل صفحة: التصيير من جانب الخادم (SSR) للمحتوى الديناميكي، وإنشاء المواقع الثابتة (SSG) للصفحات التسويقية، والتصيير من جانب العميل (CSR) للوحات التحكم التفاعلية.',
                '<b>تقسيم الكود التلقائي:</b> يضمن تحميل جافا سكريبت الضروري فقط لكل صفحة، مما يحسن بشكل كبير أوقات التحميل الأولية.',
                '<b>مسارات API:</b> يسمح لك ببناء واجهة برمجة التطبيقات الخلفية الخاصة بك مباشرة داخل تطبيق Next.js، مما يبسط عملية النشر.',
              ],
            },
            {
              type: ContentType.HEADING3,
              text: '3. TypeScript: القابلية للتطوير والأمان',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'لأي مشروع أكبر من نموذج أولي بسيط، يعد <b>TypeScript</b> ضرورة. فهو يضيف الكتابة الثابتة (static typing) إلى جافا سكريبت، مما يكتشف الأخطاء قبل وصولها إلى الإنتاج. يجعل الكود أسهل في القراءة وإعادة الهيكلة والصيانة مع نمو فريقك وقاعدة الكود.',
            },
            {
              type: ContentType.HEADING3,
              text: '4. Tailwind CSS: ثورة "Utility-First"',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'بدلاً من كتابة ملفات CSS مخصصة، يسمح لك <b>Tailwind CSS</b> ببناء التصاميم مباشرة في HTML/JSX الخاص بك عن طريق تكوين فئات مساعدة (utility classes). هذا النهج سريع بشكل لا يصدق، ويفرض الاتساق، ويمنع CSS من أن يصبح فوضى متشابكة.',
            },
            {
              type: ContentType.CODE_BLOCK,
              language: 'jsx',
              code: `// مكون بطاقة بسيط يستخدم هذه الحزمة الحديثة
import React from 'react';

// TypeScript يحدد خصائص المكون (props)
interface CardProps {
  title: string;
  children: React.ReactNode;
}

// مكون React مصمم باستخدام فئات Tailwind CSS المساعدة
const Card: React.FC<CardProps> = ({ title, children }) => {
  return (
    <div className="bg-white border border-stone-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-xl font-bold text-stone-800 mb-4">{title}</h3>
      <div className="text-sm text-stone-600">
        {children}
      </div>
    </div>
  );
};

export default Card;`,
            },
          ],
        },
        {
          id: 'part4_ch1_sec3',
          title: 'أنماط تصميم المكونات المتقدمة',
          icon: '🧩',
          content: [
            {
              type: ContentType.PARAGRAPH,
              text: 'بناء مكونات قابلة لإعادة الاستخدام أمر جيد، لكن بناء واجهات برمجة تطبيقات للمكونات (APIs) مرنة وقابلة للتكوين أمر رائع. هذا هو المكان الذي تبرز فيه أنماط التصميم المتقدمة.',
            },
            {
              type: ContentType.HEADING3,
              text: '1. المكونات المركبة (Compound Components)',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'يسمح لك هذا النمط بإنشاء مكونات تعمل معًا لإدارة حالة وسلوك مشترك، مع منح المستخدم تحكمًا كاملاً في الترميز. إنه يشبه عنصري `<select>` و `<option>` في HTML. يدير المكون الأصل الحالة، وتعرض المكونات الأبناء أجزاءً من واجهة المستخدم.',
            },
            {
              type: ContentType.CODE_BLOCK,
              language: 'jsx',
              code: `// استخدام مكون مركب
<Accordion>
  <Accordion.Item id="item-1">
    <Accordion.Header>القسم 1</Accordion.Header>
    <Accordion.Panel>محتوى القسم 1.</Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item id="item-2">
    <Accordion.Header>القسم 2</Accordion.Header>
    <Accordion.Panel>محتوى القسم 2.</Accordion.Panel>
  </Accordion.Item>
</Accordion>`,
            },
            {
              type: ContentType.HEADING3,
              text: '2. مكتبات الواجهة الأمامية بدون رأس (Headless UI)',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'في بعض الأحيان، تريد وظائف مكون معقد (مثل قائمة منسدلة، نافذة منبثقة، أو مربع تحرير وسرد) دون أن تكون مقيدًا بأنماطه المحددة. توفر مكتبات **Headless UI** مثل **Radix UI** أو **Headless UI by Tailwind Labs** الخطافات (hooks) والمنطق للسلوك وإمكانية الوصول، لكنها تترك التصيير والأنماط بالكامل لك. هذا يمنحك أقصى قدر من المرونة لإنشاء نظام تصميم مخصص تمامًا.',
            },
            {
              type: ContentType.HEADING3,
              text: '3. لوحة الأوامر (Command Palette)',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'ميزة مميزة للعديد من أدوات SaaS الحديثة (مثل VS Code، Slack، Linear) هي **لوحة الأوامر** (غالبًا ما يتم فتحها باستخدام Ctrl+K أو Cmd+K). إنها واجهة مركزية تعتمد على لوحة المفاتيح تسمح للمستخدمين المحترفين بالتنقل في التطبيق، وأداء الإجراءات، والبحث عن المحتوى بسرعة البرق. مكتبات مثل **cmdk** تجعل بناء هذه الواجهات أمرًا سهلاً.',
            },
          ],
        },
        {
          id: 'part4_ch1_sec4',
          title: 'حالة إدارة الحالة (State Management)',
          icon: '🔄',
          content: [
            {
              type: ContentType.PARAGRAPH,
              text: 'غالبًا ما تكون إدارة الحالة هي الجزء الأكثر تعقيدًا في تطبيق الواجهة الأمامية. النهج الحديث هو إدراك أنه لا يوجد نوع واحد فقط من الحالة؛ بل هناك نوعان.',
            },
            {
              type: ContentType.HEADING3,
              text: '1. حالة العميل مقابل حالة الخادم',
            },
            {
              type: ContentType.DEFINITION_LIST,
              definitionItems: [
                {
                  term: 'حالة العميل (Client State)',
                  definition: 'الحالة التي تعيش بالكامل داخل المتصفح. أمثلة: هل النافذة المنبثقة مفتوحة؟ ما هو السمة الحالية (داكن/فاتح)؟ ما هو محتوى حقل الإدخال في نموذج؟ هذه الحالة مؤقتة ويمتلكها العميل. أدوات مثل <b>`useState` و `useReducer` في React</b> أو مكتبات خفيفة الوزن مثل <b>Zustand</b> مثالية لهذا الغرض.',
                },
                {
                  term: 'حالة الخادم (Server State)',
                  definition: 'الحالة التي هي في الواقع نسخة مخبأة (cached) من البيانات التي تعيش على الخادم الخاص بك. أمثلة: قائمة المشاريع، معلومات ملف تعريف المستخدم، محتوى مستند. هذه الحالة دائمة، يتم جلبها بشكل غير متزامن، ويمكن مشاركتها عبر عدة عملاء. محاولة إدارة هذه الحالة باستخدام أدوات حالة العميل هو خطأ.',
                },
              ],
            },
            {
              type: ContentType.HEADING3,
              text: '2. TanStack Query (React Query): القطعة المفقودة لإدارة حالة الخادم',
            },
            {
              type: ContentType.PARAGRAPH,
              text: '<b>TanStack Query</b> ليس مدير حالة عالمي؛ إنه **مدير لحالة الخادم**. إنه يتعامل مع جميع تعقيدات جلب بيانات الخادم، وتخزينها مؤقتًا، ومزامنتها، وتحديثها نيابة عنك. استخدامه يبسط الكود الخاص بك بشكل كبير ويوفر تجربة مستخدم أفضل بكثير بشكل افتراضي.',
            },
            {
              type: ContentType.CODE_EXPLANATION,
              language: 'jsx',
              codeTitle: 'جلب البيانات باستخدام TanStack Query',
              code: `import { useQuery } from '@tanstack/react-query';

async function fetchProjects(tenantId) {
  const res = await fetch(\`/api/tenants/\${tenantId}/projects\`);
  if (!res.ok) {
    throw new Error('فشل في جلب المشاريع');
  }
  return res.json();
}

function ProjectsList({ tenantId }) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['projects', tenantId], // مفتاح فريد لهذا الاستعلام
    queryFn: () => fetchProjects(tenantId),
  });

  if (isLoading) return <div>جاري تحميل المشاريع...</div>;
  if (isError) return <div>خطأ: {error.message}</div>;

  return (
    <ul>
      {data.map(project => (
        <li key={project.id}>{project.name}</li>
      ))}
    </ul>
  );
}`,
              explanations: [
                {
                  lines: '11-14',
                  explanation: 'يأخذ الخطاف `useQuery` `queryKey` فريدًا و `queryFn` التي تعيد وعدًا (promise). يتعامل TanStack Query تلقائيًا مع حالات التحميل والخطأ نيابة عنك.',
                },
                {
                  lines: '12',
                  explanation: 'يتم استخدام `queryKey` للتخزين المؤقت. إذا انتقلت بعيدًا وعدت، فسيتم تقديم البيانات على الفور من ذاكرة التخزين المؤقت أثناء إعادة جلبها في الخلفية.',
                },
              ],
            },
            {
              type: ContentType.NOTE,
              title: 'القاعدة الذهبية',
              text: 'إذا تم جلب البيانات من واجهة برمجة تطبيقات، فاستخدم TanStack Query. إذا كانت حالة واجهة مستخدم بحتة، فاستخدم `useState` أو Zustand.',
            },
          ],
        },
        {
          id: 'part4_ch1_sec5',
          title: 'الأداء هو ميزة',
          icon: '⚡',
          content: [
            {
              type: ContentType.PARAGRAPH,
              text: 'في SaaS، الواجهة البطيئة هي واجهة معطلة. يتوقع المستخدمون ردود فعل فورية. الأداء ليس شيئًا "تضيفه لاحقًا"؛ يجب أن يكون جزءًا من عملية التصميم منذ اليوم الأول.',
            },
            {
              type: ContentType.HEADING3,
              text: '1. تقسيم الكود والتحميل الكسول (Lazy Loading)',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'لا ترسل حزمة جافا سكريبت ضخمة للمستخدمين عند تحميل الصفحة الأولى. **تقسيم الكود** هو عملية تقسيم الكود الخاص بك إلى أجزاء أصغر يمكن تحميلها عند الطلب. يقوم Next.js بذلك تلقائيًا حسب الصفحة، ولكن يمكنك الذهاب أبعد من ذلك عن طريق التحميل الكسول للمكونات التي ليست مرئية على الفور.',
            },
            {
              type: ContentType.CODE_BLOCK,
              language: 'jsx',
              code: `import React, { Suspense, useState } from 'react';

// استخدام React.lazy لاستيراد المكون ديناميكيًا
const HeavyAnalyticsDashboard = React.lazy(() => import('../components/HeavyAnalyticsDashboard'));

function ReportsPage() {
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <div>
      <h1>تقاريري</h1>
      <button onClick={() => setShowDashboard(true)}>إظهار لوحة التحكم المتقدمة</button>
      
      {/* سيتم تنزيل مكون لوحة التحكم فقط عندما تكون قيمة showDashboard صحيحة */}
      {showDashboard && (
        <Suspense fallback={<div>جاري تحميل لوحة التحكم...</div>}>
          <HeavyAnalyticsDashboard />
        </Suspense>
      )}
    </div>
  );
}`,
            },
            {
              type: ContentType.HEADING3,
              text: '2. المحاكاة الافتراضية (Virtualization) للقوائم الطويلة',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'ماذا يحدث عندما تحتاج إلى عرض جدول به 10000 صف؟ عرضها جميعًا مرة واحدة سيؤدي إلى تعطل المتصفح. **المحاكاة الافتراضية** هي تقنية حيث تعرض فقط العناصر المرئية حاليًا في منفذ العرض (viewport). مكتبات مثل **TanStack Virtual** أو **react-window** ضرورية لهذا الغرض.',
            },
            {
              type: ContentType.HEADING3,
              text: '3. التحديثات المتفائلة (Optimistic Updates)',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'عندما يقوم المستخدم بإجراء (مثل إضافة مهمة أو الإعجاب بتعليق)، لا تجعله ينتظر استجابة الخادم. **التحديثات المتفائلة** تعني أنك تحدث واجهة المستخدم *على الفور*، كما لو أن طلب الخادم قد نجح بالفعل. إذا فشل، يمكنك التراجع عن التغيير وإظهار خطأ. هذا يجعل التطبيق يبدو سريعًا ومتجاوبًا بشكل لا يصدق. لدى TanStack Query دعم مدمج لهذا النمط.',
            },
          ],
        },
        {
          id: 'part4_ch1_sec6',
          title: 'ضمان الجودة وإمكانية الوصول (a11y)',
          icon: '✅',
          content: [
            {
              type: ContentType.HEADING3,
              text: '1. هرم الاختبار',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'استراتيجية اختبار قوية ضرورية للجودة. غالبًا ما يتم تصورها على أنها هرم:',
            },
            {
              type: ContentType.LIST_UNORDERED,
              items: [
                '<b>اختبارات الوحدة (القاعدة):</b> اختبار وظائف أو مكونات صغيرة وفردية في عزلة. الأدوات: **Vitest** أو **Jest**.',
                '<b>اختبارات التكامل (الوسط):</b> اختبار كيفية عمل مكونات متعددة معًا. الأداة: **React Testing Library**.',
                '<b>اختبارات شاملة (القمة):</b> محاكاة رحلة مستخدم حقيقية في متصفح. الأدوات: **Cypress** أو **Playwright**.',
              ],
            },
            {
              type: ContentType.HEADING3,
              text: '2. إمكانية الوصول (a11y) ليست خيارًا',
            },
            {
              type: ContentType.PARAGRAPH,
              text: 'التطبيق الذي يمكن الوصول إليه هو التطبيق الذي يمكن استخدامه من قبل الجميع، بما في ذلك الأشخاص ذوي الإعاقة الذين قد يستخدمون قارئات الشاشة أو التقنيات المساعدة الأخرى. في العديد من البلدان، هذا مطلب قانوني لبرامج B2B. والأهم من ذلك، أنه الشيء الصحيح الذي يجب القيام به وغالبًا ما يؤدي إلى تصميم أفضل للجميع.',
            },
            {
              type: ContentType.CODE_EXPLANATION,
              language: 'jsx',
              codeTitle: 'حقل إدخال يمكن الوصول إليه',
              code: `function AccessibleInput({ label, id, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block mb-1 font-semibold">
        {label}
      </label>
      <input
        id={id}
        name={id}
        className="w-full p-2 border rounded"
        aria-describedby={\`\${id}-help\`}
        {...props}
      />
      <p id={\`\${id}-help\`} className="text-xs text-stone-500 mt-1">
        هذا تلميح مفيد لحقل الإدخال.
      </p>
    </div>
  );
}`,
              explanations: [
                {
                  lines: '3-5',
                  explanation: 'يتم ربط `label` برمجيًا بـ `input` عبر السمة `htmlFor`، وهو أمر بالغ الأهمية لقارئات الشاشة.',
                },
                {
                  lines: '10',
                  explanation: 'تربط `aria-describedby` حقل الإدخال بنص التلميح، لذلك سيعلن قارئ الشاشة عن التلميح بعد قراءة التسمية.',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
