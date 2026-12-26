
const $=s=>document.querySelector(s),esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),md=x=>esc(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
let LG='ar',P=null,tab='home',fg='الكل',q='',hist=[],AT=[],onb=false;
try{LG=localStorage.getItem('forma_lg')||'ar'}catch(e){}
try{P=JSON.parse(localStorage.getItem('forma')||'null')}catch(e){}
let CFG={url:'',key:'',model:''};try{CFG=Object.assign(CFG,JSON.parse(localStorage.getItem('forma_ai')||'{}'))}catch(e){}

/* ===== الترجمة ===== */
const T={
ar:{tag:'فورمة مش كلام... <b>فورمة فعل</b>',n_food:'الغذاء',n_foods:'موسوعة الأكل',n_progress:'تطوري',n_split:'الأنظمة',n_ex:'التمارين',n_coach:'المدرب',
intro:'عرّفنا بنفسك',intro2:'مدرب فورمة هيبني خطتك على بياناتك.',
sx:'النوع',m:'ذكر',f:'أنثى',age:'السن',h:'الطول (سم)',w:'الوزن (كجم)',
goal:'هدفك',g_cut:'تنشيف / نزول وزن',g_bulk:'تضخيم',g_keep:'ثبات ولياقة',
cl:'الطبقة الاقتصادية (للميزانية الغذائية)',cl_low:'محدودة',cl_mid:'متوسطة',cl_hi:'مرتفعة',
act:'نشاطك اليومي',a1:'قليل',a2:'خفيف',a3:'متوسط',a4:'عالي',
days:'أيام التمرين',lv:'مستواك',lv_beg:'مبتدئ',lv_mid:'متوسط',lv_adv:'متقدم',
calc:'احسب خطتي 🔥',save:'حفظ التغييرات',disc:'التطبيق إرشادي ومش بديل عن الطبيب. لو عندك مرض أو إصابة استشر دكتور.',chk:'راجع السن والطول والوزن',
diet:'نظامك الغذائي',kcal:'سعرة',prot:'بروتين',carb:'كارب',fat:'دهون',water:'اشرب {x} لتر مياه يوميا',meals:'وجباتك',aiweek:'🤖 جدول أسبوع كامل',
weekp:'اعمل لي جدول غذائي لأسبوع كامل بالكميات بالجرام حسب سعراتي وماكروز {m} وبأكلات مناسبة لميزانيتي',
rec:'الأنسب ليك',
search:'ابحث عن تمرين...',all:'الكل',exn:'{n} تمرين وجهاز • اضغط على أي تمرين لشرحه',nores:'مفيش نتائج',
cempty:'اسألني عن التمرين أو الأكل أو أي حاجة تخص فورمتك.',c1:'اقترح لي نظام تمرين مناسب',c2:'بدائل بروتين رخيصة',c3:'إزاي أنزل دهون البطن؟',qph:'اكتب سؤالك...',send:'إرسال',think:'بيفكر...',coachth:'المدرب بيفكر...',analyze:'حلل المرفقات',notg:'لازم توافق على استخدام المدرب الذكي.',err:'حصلت مشكلة',err2:'حصلت مشكلة، جرب تاني',na:'المدرب الذكي غير متاح هنا',
close:'إغلاق',b_an:'حلل بالذكاء الاصطناعي',b_nop:'ارفع صورة واحدة على الأقل (الأفضل الأربع صور) قبل التحليل.',b_ld:'الذكاء الاصطناعي بيحلل صورك... ممكن ياخد لحظات',b_nokey:'التحليل بالذكاء الاصطناعي محتاج ربط مفتاح AI بيدعم الصور. افتح ⚙️ الإعدادات واكتب بيانات الـ API.',b_set:'افتح الإعدادات',b_bad:'الذكاء الاصطناعي ماقدرش يحدد النسب من الصور دي، جرب صور أوضح.',b_nt:'ملاحظات الذكاء الاصطناعي',b_pr:'حلل صور الجسم المرفقة (أمام/خلف/جنب) لشخص {sx}، عمره {a} سنة، طوله {h} سم، ووزنه {w} كجم. قدّر نسبة الدهون ونسبة الماء ونسبة العضلات الهيكلية كنسب مئوية من وزن الجسم. رد بـ JSON فقط بدون أي كلام تاني بالشكل: {"fat":رقم,"water":رقم,"muscle":رقم,"notes":"ملاحظة قصيرة بالعربي عن شكل الجسم ونقاط القوة والضعف"}',b_m_:'ذكر',b_f_:'أنثى',
b_n:'تحليل الجسم',b_t:'صور الجسم',b_pn:'ارفع صور واضحة بإضاءة كويسة وبنفس الوقفة (الأفضل الأربع صور). الصور بتتحفظ على جهازك، وبتتبعت للذكاء الاصطناعي وقت التحليل بس.',b_front:'من الأمام',b_back:'من الخلف',b_right:'جنب أيمن',b_left:'جنب أيسر',b_del:'حذف',b_m:'قياسات جسمك',b_fat:'نسبة الدهون %',b_wat:'نسبة الماء %',b_mus:'نسبة العضلات %',b_est:'تقدير تقريبي من بياناتي',b_go:'احسب وحلل',b_err:'اكتب نسبة الدهون والماء والعضلات (أرقام منطقية).',b_r:'نتيجة التحليل',b_kg:'كجم',b_fm:'كتلة الدهون',b_lm:'الكتلة الخالية من الدهون',b_f1:'دهون أساسية (منخفضة جداً)',b_f2:'رياضي',b_f3:'لياقة ممتازة',b_f4:'متوسط',b_f5:'مرتفعة',b_lo:'منخفضة',b_nr:'طبيعية',b_hi:'مرتفعة',b_tip1:'نسبة دهونك قليلة جداً، ركّز على الأكل الكافي والراحة وماتنزلش أكتر.',b_tip2:'جسمك في مستوى رياضي ممتاز، حافظ على البروتين والتمرين المنتظم.',b_tip3:'لياقة ممتازة، كمّل على نفس النظام وزوّد الأحمال تدريجياً.',b_tip4:'مستواك متوسط، عجز بسيط في السعرات + تمارين مقاومة هيحسّنوا الشكل بسرعة.',b_tip5:'نسبة الدهون مرتفعة؛ ابدأ بتخسيس تدريجي (نزول 0.5 كجم/أسبوع تقريباً) مع مشي وتمارين مقاومة.',b_w:'⚠️ ملحوظة مهمة',b_wt:'الأرقام دي تقديرية وغير دقيقة، لأن الذكاء الاصطناعي بيقدّرها من الصور بس، والإضاءة والوقفة والكاميرا بتأثر عليها. للحصول على نتيجة موثوقة الأفضل تروح تعمل تحاليل وقياس تركيب الجسم (زي InBody أو DEXA) أو تستشير دكتور أو أخصائي تغذية.',n_body:'الجسم',
nophoto:'لسه مفيش صورة للجهاز ده.',add:'أضف',chg:'تغيير',phl:'صورة الجهاز',upl:'بيرفع الصورة...',upf:'تعذر رفع الصورة',
exp:'اشرح تمرين "{n}" ({e}) باختصار: العضلات المستهدفة، طريقة الأداء، أخطاء شائعة، وعدد المجموعات والعدات المناسبة لمستواي.',
wk_t:'خطتك الأسبوعية: {k} سعرة | بروتين {p}g | كارب {c}g | دهون {f}g',wk_n:'الأرقام بين القوسين هي الهدف لكل وجبة. اظبط الكميات عشان توصل لها (مثلًا: 100g فراخ مطبوخة ≈ 25g بروتين).',ext_t:'ذكاء اصطناعي خارجي (اختياري)',ext_n:'مدرب فورمة شغال جوه التطبيق من غير إنترنت. لو عايز ردود أذكى، ضيف مفتاح خدمة بتدعم صيغة OpenAI. المفتاح بيتخزن على جهازك بس.',ext_u:'رابط الخدمة',ext_k:'المفتاح',ext_m:'الموديل',exterr:'تعذر الاتصال بالخدمة الخارجية',att_note:'📎 استلمت المرفقات. تحليل الصور والملفات محتاج ذكاء اصطناعي خارجي، تقدر تضيفه من ⚙️ الإعدادات. لحد وقتها مدرب فورمة بيجاوب على سؤالك النصي.',tm:'العضلات المستهدفة',how:'طريقة الأداء',mis:'الأخطاء الشائعة',setsl:'المجموعات والعدات',s_beg:'3 مجموعات × 10–12 عدة',s_mid:'4 مجموعات × 8–12 عدة',s_adv:'4–5 مجموعات × 6–12 عدة',s_card:'20–40 دقيقة',s_abs:'3 مجموعات × 12–20 عدة (أو حتى الإجهاد)',aiexp:'🤖 شرح أكتر من الذكاء الاصطناعي الخارجي',settings:'الإعدادات',lang:'اللغة',prof:'بياناتي',reset:'مسح بياناتي والبدء من جديد',rconf:'اضغط تاني للتأكيد',loading:'جاري التحميل...'},
en:{tag:"Form isn't talk... <b>Form is action</b>",n_food:'Nutrition',n_foods:'Food Library',n_progress:'Progress',n_inbody:'InBody',n_split:'Splits',n_ex:'Exercises',n_coach:'Coach',
intro:'Tell us about yourself',intro2:'The Forma coach builds your plan from your data.',
sx:'Sex',m:'Male',f:'Female',age:'Age',h:'Height (cm)',w:'Weight (kg)',
goal:'Your goal',g_cut:'Cutting / fat loss',g_bulk:'Bulking',g_keep:'Maintain & fitness',
cl:'Budget level (for your meal plan)',cl_low:'Limited',cl_mid:'Medium',cl_hi:'High',
act:'Daily activity',a1:'Low',a2:'Light',a3:'Moderate',a4:'High',
days:'Training days',lv:'Your level',lv_beg:'Beginner',lv_mid:'Intermediate',lv_adv:'Advanced',
calc:'Build my plan 🔥',save:'Save changes',disc:'This app is for guidance only and is not a substitute for a doctor. If you have an illness or injury, consult a doctor.',chk:'Please check age, height and weight',
diet:'Your nutrition plan',kcal:'kcal',prot:'Protein',carb:'Carbs',fat:'Fat',water:'Drink {x} L of water daily',meals:'Your meals',aiweek:'🤖 Full weekly meal plan',
weekp:'Make me a full-week meal plan with amounts in grams based on my calories and macros {m}, using foods that suit my budget',
rec:'Best for you',
search:'Search exercises...',all:'All',exn:'{n} exercises & machines • tap any exercise to learn it',nores:'No results',
cempty:'Ask me about training, food, or anything about your form.',c1:'Suggest a training split for me',c2:'Cheap protein alternatives',c3:'How do I lose belly fat?',qph:'Type your question...',send:'Send',think:'Thinking...',coachth:'Coach is thinking...',analyze:'Analyze the attachments',notg:'You need to allow the smart coach to be used.',err:'Something went wrong',err2:'Something went wrong, try again',na:'The smart coach is not available here',
close:'Close',b_an:'Analyze with AI',b_nop:'Upload at least one photo (all four is best) before analyzing.',b_ld:'AI is analyzing your photos... this may take a moment',b_nokey:'AI analysis needs an AI key that supports images. Open ⚙️ Settings and enter the API details.',b_set:'Open settings',b_bad:'The AI could not determine the percentages from these photos; try clearer ones.',b_nt:'AI notes',b_pr:'Analyze the attached body photos (front/back/sides) of a {sx}, aged {a}, height {h} cm, weight {w} kg. Estimate body fat %, body water % and skeletal muscle % as percentages of body weight. Reply with JSON only, nothing else, in this form: {"fat":number,"water":number,"muscle":number,"notes":"short note in English about physique, strengths and weak points"}',b_m_:'male',b_f_:'female',
b_n:'Body analysis',b_t:'Body photos',b_pn:'Upload clear, well-lit photos in the same pose (all four is best). Photos stay on your device and are sent to the AI only when you analyze.',b_front:'Front',b_back:'Back',b_right:'Right side',b_left:'Left side',b_del:'Delete',b_m:'Your measurements',b_fat:'Body fat %',b_wat:'Body water %',b_mus:'Muscle %',b_est:'Rough estimate from my data',b_go:'Calculate & analyze',b_err:'Enter body fat, water and muscle percentages (realistic numbers).',b_r:'Analysis result',b_kg:'kg',b_fm:'Fat mass',b_lm:'Lean mass',b_f1:'Essential fat (very low)',b_f2:'Athletic',b_f3:'Fit',b_f4:'Average',b_f5:'High',b_lo:'Low',b_nr:'Normal',b_hi:'High',b_tip1:'Your body fat is very low; focus on eating enough and recovery, and don\'t cut further.',b_tip2:'You are at an excellent athletic level; keep protein high and training consistent.',b_tip3:'Great fitness level; keep going and progressively increase loads.',b_tip4:'Average level; a small calorie deficit plus resistance training will improve your look quickly.',b_tip5:'Body fat is high; start a gradual fat loss (about 0.5 kg/week) with walking and resistance training.',b_w:'⚠️ Important note',b_wt:'These numbers are estimates and not accurate, since the AI only estimates them from photos, and lighting, pose and camera affect the result. For a reliable result, it is best to get lab tests and a body composition scan (such as InBody or DEXA) or consult a doctor or dietitian.',n_body:'Body',
nophoto:'No photo for this machine yet.',add:'Add',chg:'Change',phl:'machine photo',upl:'Uploading photo...',upf:'Could not upload the photo',
exp:'Briefly explain the exercise "{n}" ({e}): target muscles, how to perform it, common mistakes, and suitable sets and reps for my level.',
wk_t:'Your weekly plan: {k} kcal | protein {p}g | carbs {c}g | fat {f}g',wk_n:'Numbers in brackets are the target per meal. Adjust portions to hit them (e.g. 100 g cooked chicken ≈ 25 g protein).',ext_t:'External AI (optional)',ext_n:'The Forma coach runs inside the app with no internet. For smarter replies, add a key for any service that supports the OpenAI format. The key is stored on your device only.',ext_u:'Service URL',ext_k:'API key',ext_m:'Model',exterr:'Could not reach the external service',att_note:'📎 I received your attachments. Analyzing images and files needs an external AI, which you can add in ⚙️ Settings. Until then the Forma coach answers your text question.',tm:'Target muscles',how:'How to perform it',mis:'Common mistakes',setsl:'Sets & reps',s_beg:'3 sets × 10–12 reps',s_mid:'4 sets × 8–12 reps',s_adv:'4–5 sets × 6–12 reps',s_card:'20–40 minutes',s_abs:'3 sets × 12–20 reps (or to failure)',aiexp:'🤖 More detail from the external AI',settings:'Settings',lang:'Language',prof:'My info',reset:'Erase my data and start over',rconf:'Tap again to confirm',loading:'Loading...'}};

Object.assign(T.ar,{n_streak:'الالتزام',st_days:'يوم متتالي',st_best:'أفضل ستريك',st_score:'السكور',st_lvl:'المستوى',st_today:'مهام النهاردة',st_water:'المياه',st_cups:'كوب',st_m0:'فطار',st_m1:'غدا',st_m2:'سناك',st_m3:'عشا',st_work:'التمرين',st_wk0:'لسه',st_wk1:'اتمرنت ✅',st_wk2:'يوم راحة 😴',st_sleep:'نمت 7 ساعات أو أكتر',st_done:'كل مهام النهاردة خلصت! الستريك زاد 🔥',st_left:'فاضل {n} مهمة',st_pts:'نقطة',st_month:'تحدي الشهر',st_mfull:'{f} من {d} يوم كامل',st_dd:'يوم',st_l7:'آخر 7 أيام',st_cups_t:'كؤوس الشهور',st_nocups:'لسه مفيش كؤوس. كمّل شهر بالتزام وهتاخد كأس!',st_cup0:'مفيش كأس الشهر ده، جرب الشهر الجاي',st_cup1:'كأس ذهبي',st_cup2:'كأس فضي',st_cup3:'كأس برونزي',st_congrats:'مبروك!',st_rule:'اليوم الكامل = المياه + الوجبات الأربعة + التمرين (أو يوم راحة) + النوم. آخر كل شهر بتاخد كأس حسب عدد الأيام الكاملة (50% برونزي • 70% فضي • 90% ذهبي)، والسكور بيكمّل معاك من غير ما يتصفّر.',lg_t:'تسجيل الدخول',lg_u:'اسم المستخدم',lg_p:'كلمة المرور',lg_go:'دخول',lg_sub:'اشترك الآن 🤖',lg_hint:'بيانات الدخول بتوصلك من بوت تليجرام بعد ما الأدمن يوافق على اشتراكك.',lg_exp:'اشتراكك انتهى. هنحوّلك لبوت تليجرام للتجديد...',lg_bad:'اسم المستخدم أو كلمة المرور غلط',lg_net:'مفيش اتصال بالسيرفر، جرب تاني',lg_out:'سجّل دخولك من جديد',lg_kick:'انتهت الجلسة أو تم الدخول من جهاز تاني',lg_off:'الحساب ده موقوف، تواصل مع المطور',lg_wait:'جاري التحقق...',lg_many:'محاولات كتير، استنى شوية وجرب تاني',logout:'تسجيل الخروج',dev:'تواصل مع المطور',sub_end:'اشتراكك ينتهي في: {d}',sub_on:'الاشتراك مفعّل'});
Object.assign(T.en,{n_streak:'Streak',st_days:'day streak',st_best:'Best streak',st_score:'Score',st_lvl:'Level',st_today:"Today's tasks",st_water:'Water',st_cups:'cups',st_m0:'Breakfast',st_m1:'Lunch',st_m2:'Snack',st_m3:'Dinner',st_work:'Workout',st_wk0:'Not yet',st_wk1:'Trained ✅',st_wk2:'Rest day 😴',st_sleep:'Slept 7+ hours',st_done:"All of today's tasks are done! Streak +1 🔥",st_left:'{n} tasks left',st_pts:'pts',st_month:'Monthly challenge',st_mfull:'{f} of {d} perfect days',st_dd:'days',st_l7:'Last 7 days',st_cups_t:'Monthly cups',st_nocups:'No cups yet. Stay consistent for a whole month to earn one!',st_cup0:'No cup this month, try again next month',st_cup1:'Gold cup',st_cup2:'Silver cup',st_cup3:'Bronze cup',st_congrats:'Congratulations!',st_rule:'A perfect day = water + all 4 meals + workout (or rest day) + sleep. At the end of each month you earn a cup based on perfect days (50% bronze • 70% silver • 90% gold), and your score keeps growing without resetting.',lg_t:'Sign in',lg_u:'Username',lg_p:'Password',lg_go:'Sign in',lg_sub:'Subscribe now 🤖',lg_hint:'Your login details are sent by the Telegram bot after the admin approves your subscription.',lg_exp:'Your subscription has expired. Redirecting you to the Telegram bot to renew...',lg_bad:'Wrong username or password',lg_net:'Cannot reach the server, try again',lg_out:'Please sign in again',lg_kick:'Session ended or signed in on another device',lg_off:'This account is suspended, contact the developer',lg_wait:'Checking...',lg_many:'Too many attempts, wait a bit and try again',logout:'Log out',dev:'Contact the developer',sub_end:'Your subscription ends on: {d}',sub_on:'Subscription active'});
const t=(k,v)=>{let s=(T[LG]&&T[LG][k])||T.ar[k]||k;if(v)for(const x in v)s=s.replace('{'+x+'}',v[x]);return s};

/* ===== البيانات ===== */
const E={b:'بار',d:'دامبل',c:'كابل',m:'ماكينة',w:'وزن الجسم',s:'سميث'};
const EQ={'بار':'Barbell','دامبل':'Dumbbell','كابل':'Cable','ماكينة':'Machine','وزن الجسم':'Bodyweight','سميث':'Smith'};
const GN={'صدر':'Chest','ظهر':'Back','كتف':'Shoulders','بايسبس':'Biceps','ترايسبس':'Triceps','أرجل':'Legs','بطن':'Abs','كارديو':'Cardio','ساعد':'Forearms'};
const RAW={
'صدر':'بنش برس بار:b,بنش برس دامبل:d,بنش مائل بار:b,بنش مائل دامبل:d,بنش منحدر بار:b,بنش منحدر دامبل:d,بنش برس سميث:s,فلاي دامبل:d,فلاي مائل دامبل:d,فلاي كابل:c,كروس أوفر كابل سفلي:c,بك ديك:m,ضغط ماكينة صدر:m,ضغط (Push-up):w,ديبس صدر:w,بولوفر دامبل:d',
'ظهر':'عقلة واسعة:w,عقلة قبضة ضيقة:w,سحب أمامي واسع:c,سحب أمامي ضيق:c,سحب أرضي كابل:c,تجديف بار:b,تجديف دامبل:d,تي بار:b,تجديف ماكينة:m,تجديف سميث:s,ديدلفت:b,باك إكستنشن:w,بولوفر كابل:c,سحب كابل ذراع مستقيم:c,تجديف جالس قبضة واسعة:c,شراجز دامبل:d',
'كتف':'ضغط كتف دامبل:d,ضغط كتف بار:b,ضغط أرنولد:d,ضغط كتف ماكينة:m,ضغط كتف سميث:s,رفرفة جانبي دامبل:d,رفرفة جانبي كابل:c,رفرفة جانبي ماكينة:m,رفرفة أمامي:d,رفرفة خلفي دامبل:d,رفرفة خلفي ماكينة:m,فيس بول:c,أب رايت رو:b',
'بايسبس':'بايسبس بار واقف:b,بايسبس دامبل تبادل:d,هامر كيرل:d,بريتشر كيرل:b,كيرل كابل:c,كونسنتريشن كيرل:d,كابل بينش كيرل:c,سايد كيرل:d,ريفرس كيرل:b',
'ترايسبس':'بوش داون كابل:c,ترايسبس دامبل يد واحدة:d,فرنش برس:b,ديبس بنش:w,ترايسبس بوش اب:w,كيك باك:d,سحب ضيق:c,تمديد ترايسبس فوق الراس دامبل:d,سحب عكسي دامبل:d,سكل كراشر دامبل:d,ضغطة ترايسبس:w',
'أرجل':'سكوات بار:b,فرونت سكوات:b,سكوات سميث:s,ليج برس:m,هاك سكوات:m,ليج اكستنشن:m,ليج كيرل ممدد:m,ليج كيرل جالس:m,رومانيان ديدلفت:b,لانجز:d,بلغاري سبليت سكوات:d,ستيب أب:d,جوبلت سكوات:d,سومو ديدلفت:b,هيب ثراست:b,جلوت كيك باك كابل:c,ابدكتور:m,ادكتور:m,سمانة واقف:m,سمانة جالس:m',
'بطن':'كرانش:w,رفع أرجل:w,رفع أرجل معلق:w,بلانك:w,سايد بلانك:w,كرانش كابل:c,روسيان تويست:w,عجلة البطن:w,ماونتن كلايمر:w,كرانش ماكينة:m',
'كارديو':'مشي على السير:m,جري:m,دراجة:m,إليبتيكال:m,نط الحبل:w,جهاز السلم:m,جهاز التجديف:m,HIIT:w',
'ساعد':'ريست كيرل:c,ريفرس ريست كيرل:c,فارمر ووك:d,قبضة هامر:d'};
const RAWE={
'صدر':'Barbell Bench Press,Dumbbell Bench Press,Incline Barbell Bench,Incline Dumbbell Press,Decline Barbell Bench,Decline Dumbbell Press,Smith Machine Bench Press,Dumbbell Fly,Incline Dumbbell Fly,Cable Fly,Low Cable Crossover,Pec Deck,Machine Chest Press,Push-up,Chest Dips,Dumbbell Pullover',
'ظهر':'Wide-Grip Pull-up,Close-Grip Pull-up,Wide Lat Pulldown,Close-Grip Lat Pulldown,Seated Cable Row,Barbell Row,Dumbbell Row,T-Bar Row,Machine Row,Smith Machine Row,Deadlift,Back Extension,Cable Pullover,Straight-Arm Pulldown,Wide-Grip Seated Row,Dumbbell Shrugs',
'كتف':'Dumbbell Shoulder Press,Barbell Shoulder Press,Arnold Press,Machine Shoulder Press,Smith Shoulder Press,Dumbbell Lateral Raise,Cable Lateral Raise,Machine Lateral Raise,Front Raise,Dumbbell Rear Delt Fly,Machine Rear Delt Fly,Face Pull,Upright Row',
'بايسبس':'Standing Barbell Curl,Alternating Dumbbell Curl,Hammer Curl,Preacher Curl,Cable Curl,Concentration Curl,Cable Bench Curl,Side Curl,Reverse Curl',
'ترايسبس':'Cable Pushdown,One-Arm Dumbbell Triceps Extension,French Press,Bench Dips,Triceps Push-up,Triceps Kickback,Narrow Cable Pull,Overhead Dumbbell Triceps Extension,Reverse Dumbbell Pull,Dumbbell Skull Crusher,Bench Press-Up',
'أرجل':'Barbell Squat,Front Squat,Smith Squat,Leg Press,Hack Squat,Leg Extension,Lying Leg Curl,Seated Leg Curl,Romanian Deadlift,Lunges,Bulgarian Split Squat,Step-up,Goblet Squat,Sumo Deadlift,Hip Thrust,Cable Glute Kickback,Abductor Machine,Adductor Machine,Standing Calf Raise,Seated Calf Raise',
'بطن':'Crunch,Leg Raise,Hanging Leg Raise,Plank,Side Plank,Cable Crunch,Russian Twist,Ab Wheel,Mountain Climber,Machine Crunch',
'كارديو':'Treadmill Walk,Running,Cycling,Elliptical,Jump Rope,Stair Climber,Rowing Machine,HIIT',
'ساعد':'Wrist Curl,Reverse Wrist Curl,Farmer Walk,Hammer Grip'};
const EX=[];for(const g in RAW){const en=RAWE[g].split(',');RAW[g].split(',').forEach((x,i)=>{const[n,e]=x.split(':');EX.push({n,g,e:E[e],en:en[i]})})}
const SP=[
{n:'Push Pull Legs',d:'6 أيام',days:[['Push','صدر,كتف,ترايسبس'],['Pull','ظهر,بايسبس,ساعد'],['Legs','أرجل,بطن'],['Push','صدر,كتف,ترايسبس'],['Pull','ظهر,بايسبس,ساعد'],['Legs','أرجل,بطن']]},
{n:'Upper / Lower',d:'4 أيام',days:[['Upper','صدر,ظهر,كتف,بايسبس,ترايسبس'],['Lower','أرجل,بطن'],['Upper','صدر,ظهر,كتف,بايسبس,ترايسبس'],['Lower','أرجل,بطن']]},
{n:'Anterior / Posterior',d:'4 أيام',days:[['Anterior (أمامي)','صدر,كتف,بايسبس,أرجل,بطن'],['Posterior (خلفي)','ظهر,ترايسبس,أرجل,ساعد'],['Anterior (أمامي)','صدر,كتف,بايسبس,أرجل,بطن'],['Posterior (خلفي)','ظهر,ترايسبس,أرجل,ساعد']]},
{n:'أرنولد سبليت',d:'6 أيام',days:[['صدر + ظهر','صدر,ظهر'],['كتف + دراعات','كتف,بايسبس,ترايسبس'],['أرجل + بطن','أرجل,بطن'],['صدر + ظهر','صدر,ظهر'],['كتف + دراعات','كتف,بايسبس,ترايسبس'],['أرجل + بطن','أرجل,بطن']]}];

/* ===== الأنظمة (تقسيمات التمرين) ===== */
/* ===== أجزاء العضلة (خريطة جسم + تمارين الجزء) ===== */
const SYS_PARTS={
 'صدر':[['علوي',['بنش مائل بار','بنش مائل دامبل','فلاي مائل دامبل'],'f',[[24.5,20,5,3],[35.5,20,5,3]]],
        ['منتصف',['بنش برس بار','بنش برس دامبل','بنش برس سميث','ضغط ماكينة صدر','فلاي دامبل','فلاي كابل','بك ديك','ضغط (Push-up)','بولوفر دامبل'],'f',[[24.5,26,5,3],[35.5,26,5,3]]],
        ['سفلي',['بنش منحدر بار','بنش منحدر دامبل','كروس أوفر كابل سفلي','ديبس صدر'],'f',[[24.5,32,5,3],[35.5,32,5,3]]]],
 'ظهر':[['عريض (لاتس)',['عقلة واسعة','عقلة قبضة ضيقة','سحب أمامي واسع','سحب أمامي ضيق','سحب كابل ذراع مستقيم','بولوفر كابل'],'b',[[24,24,6,5],[36,24,6,5]]],
        ['وسط',['سحب أرضي كابل','تجديف بار','تجديف دامبل','تي بار','تجديف ماكينة','تجديف سميث','تجديف جالس قبضة واسعة','شراجز دامبل'],'b',[[24,31,5,3],[36,31,5,3]]],
        ['أسفل',['ديدلفت','باك إكستنشن'],'b',[[30,36,4.5,3]]]],
 'أرجل':[['كوادز',['سكوات بار','فرونت سكوات','سكوات سميث','ليج برس','هاك سكوات','ليج اكستنشن','لانجز','بلغاري سبليت سكوات','ستيب أب','جوبلت سكوات'],'f',[[25,48,3.4,8],[35,48,3.4,8]]],
        ['هامسترنج',['ليج كيرل ممدد','ليج كيرل جالس','رومانيان ديدلفت','سومو ديدلفت'],'b',[[25,48,3.4,8],[35,48,3.4,8]]],
        ['سمانة',['سمانة واقف','سمانة جالس'],'f',[[25,66,2.6,5],[35,66,2.6,5]]],
        ['جلوت',['هيب ثراست','جلوت كيك باك كابل','ابدكتور','ادكتور'],'b',[[24,42,4,3.5],[36,42,4,3.5]]]],
 'بايسبس':[['رأس طويل',['بايسبس بار واقف','بريتشر كيرل','كيرل كابل','كونسنتريشن كيرل','كابل بينش كيرل'],'f',[[17,26,2.6,5],[43,26,2.6,5]]],
          ['رأس قصير',['بايسبس دامبل تبادل','هامر كيرل','سايد كيرل','ريفرس كيرل'],'f',[[17,31,2.6,4],[43,31,2.6,4]]]],
 'ترايسبس':[['رأس طويل',['تمديد ترايسبس فوق الراس دامبل','فرنش برس','كيك باك','سكل كراشر دامبل'],'b',[[17,24,2.6,4.5],[43,24,2.6,4.5]]],
           ['رأس جانبي',['بوش داون كابل','ترايسبس دامبل يد واحدة','سحب ضيق','ضغطة ترايسبس','ترايسبس بوش اب','ديبس بنش','سحب عكسي دامبل'],'b',[[17,31,2.6,4.5],[43,31,2.6,4.5]]]],
 'كتف':[['أمامي',['ضغط كتف دامبل','ضغط كتف بار','ضغط أرنولد','ضغط كتف ماكينة','ضغط كتف سميث','رفرفة أمامي'],'f',[[21,17,3.4,2.6],[39,17,3.4,2.6]]],
        ['جانبي',['رفرفة جانبي دامبل','رفرفة جانبي كابل','رفرفة جانبي ماكينة','أب رايت رو'],'f',[[15.5,19,2.2,3.4],[44.5,19,2.2,3.4]]],
        ['خلفي',['رفرفة خلفي دامبل','رفرفة خلفي ماكينة','فيس بول'],'b',[[17,18,2.6,3],[43,18,2.6,3]]]]
};
let sysF=null,sysPartName='',sysGroup='';
function sysBodyMap(view,hl,id){
 const h=(hl||[]).map(c=>`<ellipse cx="${c[0]}" cy="${c[1]}" rx="${c[2]}" ry="${c[3]}"/>`).join('');
 return `<svg viewBox="0 0 60 80" class="sys-body"><defs><linearGradient id="sg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff315a"/><stop offset="1" stop-color="#087cff"/></linearGradient></defs>
 <g class="sil"><circle cx="30" cy="7.5" r="4.6"/><rect x="19.5" y="14" width="21" height="26" rx="7"/><rect x="14" y="16" width="6" height="18" rx="3"/><rect x="40" y="16" width="6" height="18" rx="3"/><rect x="12.5" y="33" width="5" height="14" rx="2.5"/><rect x="42.5" y="33" width="5" height="14" rx="2.5"/><rect x="21" y="39" width="8" height="22" rx="4"/><rect x="31" y="39" width="8" height="22" rx="4"/><rect x="21.5" y="60" width="6" height="15" rx="3"/><rect x="32.5" y="60" width="6" height="15" rx="3"/></g>
 <g class="hl" fill="url(#sg${id})">${h}</g></svg>`;
}
function sysPartsHtml(g){
 const parts=SYS_PARTS[g]||[];
 return `<button class="btn s" style="width:auto;padding:8px 12px;font-size:11px" onclick="render()">← ${tr(SPN,SP[sysSel].n)}</button>
 <div class="sys-head" style="margin-top:10px"><span class="hico">${SYS_ICO.tgt}</span><h2>${gn(g)}</h2><span class="hico">${SYS_ICO.tgt}</span></div>
 <div class="sys-parts">${parts.map((p,i)=>`<button class="sys-part" onclick="sysPart('${g}','${p[0]}',${i})">${sysBodyMap(p[2],p[3],g.length+''+i)}<b>${p[0]}</b><small>${p[1].length} ${SYST('تمارين','ex')}</small></button>`).join('')}</div>
 <p class="note" style="text-align:center;margin:12px 0 0">${SYST('دوس على الجزء تشوف تمارينه.','Tap a part to see its exercises.')}</p>`;
}
function sysPart(g,part,i){const p=(SYS_PARTS[g]||[])[i];if(!p)return;sysF=p[1].slice();sysPartName=part;sysGroup=g;fg=g;q='';tab='ex';nav();render();scrollTo(0,0)}
let sysSel=null;
const SYS_EN=['PUSH PULL LEGS','UPPER / LOWER','ANTERIOR / POSTERIOR','ARNOLD SPLIT'];
const SYS_CV=['cv-b','cv-r','cv-b','cv-m'];
const SYS_AR=['بوش بول ليج','أبر / لور','أنتيريور / بوستيريور','أرنولد سبليت'];
const SYS_DAY={Push:'دفع',Pull:'سحب',Legs:'أرجل',Upper:'علوي',Lower:'سفلي'};
const SYS_META=['دفع · سحب · أرجل · ٦ أيام','علوي وسفلي · ٤ أيام في الأسبوع','أمامي وخلفي · ٤ أيام','صدر وظهر · كتف وذراع · أرجل'];
const SYS_TAGS=[['صدر','ظهر','أرجل'],['صدر','ظهر','أرجل'],['كوادز','هامسترنج','ظهر'],['صدر','كتف','ذراع']];
const SYST=(a,e)=>LG=='en'?e:a;
const SYS_ICO={
 tgt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>',
 dum:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6M7 7.5v9M17 7.5v9M20 9v6M7 12h10"/></svg>',
 ch:'<svg class="ic ch" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
 ck:'<svg class="ic" viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5"/></svg>'
};
function sysDays(p){return Math.min(6,Math.max(2,+((p||{}).days)||4))}
function sysGoalLbl(p){return {cut:'تنشيف',bulk:'تضخيم',keep:'ثبات'}[(p||{}).goal]||'ثبات'}
function sysRec(p){p=p||{};const d=sysDays(p),g=p.goal,lv=p.lv;
 if(d>=6)return (g=='bulk'&&lv!='beg')?3:0;
 if(d==5)return 2;
 return 1}
function sysReason(p){p=p||{};return SYST(sysDays(p)+' أيام + '+sysGoalLbl(p),sysDays(p)+' days + '+({cut:'cut',bulk:'bulk',keep:'maintain'}[p.goal]||'maintain'))}
let sysDaysOpen=false;
function sysDaysPick(){sysDaysOpen=!sysDaysOpen;render()}
function sysSetDays(n){n=+n;if(!(n>=2&&n<=6))return;if(!P)P={};P.days=n;try{localStorage.setItem('forma',JSON.stringify(P))}catch(e){}sysDaysOpen=false;render()}
function sysWhy(p,i){p=p||{};const g={cut:'تنشيف',bulk:'تضخيم',keep:'ثبات'}[p.goal]||'ثبات';
 if(i==0)return SYST('٦ أيام تمرين وهدفك '+g+' — بوش بول ليج بيقسّم الجسم على دفع وسحب وأرجل، وكل عضلة بتتقفل مرتين في الأسبوع.','6 days — Push Pull Legs hits every muscle twice a week.');
 if(i==1)return SYST('٤ أيام وهدفك '+g+' — أبر/لور بيغطي الجسم كله في ٤ أيام، وكل عضلة بتتقفل مرتين في الأسبوع.','4 days — Upper/Lower covers the whole body.');
 if(i==2)return SYST('٤ أيام وهدفك '+g+' — أنتيريور/بوستيريور بيقسّم الجسم أمامي وخلفي، وكل عضلة بتتقفل مرتين في الأسبوع.','4 days — Anterior/Posterior splits front and back.');
 return SYST('٦ أيام تمرين وهدفك '+g+' — أرنولد سبليت بيقسّم الجسم على ٣ أيام بحجم تدريب أعلى، مناسب لو مستواك متوسط أو متقدم.','6 days — Arnold Split gives you higher volume.');
}
function sysMuscles(s){return [...new Set(s.days.flatMap(d=>d[1].split(',')))]}
function sysExCount(g){try{return EX.filter(e=>e.g==g).length}catch(e){return 0}}
function sysCard(s,i,r,p){
 const rec=i==r,ms=sysMuscles(s);
 return `<article class="sys-card${rec?' rec':''}">
  <div class="sys-cover ${SYS_CV[i]}"><span class="sys-wm"></span>${rec?`<span class="sys-badge">${SYS_ICO.ck} ${SYST('مناسب لك','Best for you')}</span>`:''}<span class="sys-cv-txt"><span class="sys-ar">${LG=='en'?tr(SPN,s.n):SYS_AR[i]}</span><span class="sys-en">${SYS_EN[i]}</span></span></div>
  <div class="sys-body">${rec?`<p class="sys-why">${SYS_ICO.ck} ${SYST('مناسب لك','Best for you')} · ${sysReason(p)}</p>`:''}<p class="sys-meta">${SYS_META[i]}</p>
   <div class="sys-tags">${SYS_TAGS[i].map(m=>`<i>${m}</i>`).join('')}</div>
   <button class="btn s sys-open" onclick="sysOpen(${i})">${SYST('افتح التقسيم','Open split')} ${SYS_ICO.ch}</button></div></article>`;
}
function systemsHtml(){
 const p=P||{},r=sysRec(p);
 const chips=`<span class="sys-chip">${p.a||'—'} ${SYST('سنة','y')}</span><span class="sys-chip">${p.h||'—'} ${SYST('سم','cm')}</span><span class="sys-chip">${p.w||'—'} ${SYST('كجم','kg')}</span><span class="sys-chip hot">${SYST('الهدف: ','Goal: ')}${sysGoalLbl(p)}</span><span class="sys-chip hot" onclick="sysDaysPick()">${SYST('أيام الجيم: ','Gym days: ')}${sysDays(p)} ✎</span>`;
 return `<button class="btn s" style="width:auto;padding:8px 12px;font-size:11px" onclick="go('home')">← ${SYST('رجوع للرئيسية','Back home')}</button>
 <div class="sys-head" style="margin-top:10px"><span class="hico">${SYS_ICO.tgt}</span><h2>${SYST('الأنظمة','Splits')}</h2><span class="hico">${SYS_ICO.tgt}</span></div>
 <section class="card sys-me">
  <div class="sys-me-top"><b>${SYST('بياناتك','Your data')}</b><span class="sys-edit" onclick="settings()">${SYST('تعديل','Edit')}</span></div>
  <div class="sys-chips-row">${chips}</div>
  ${sysDaysOpen?`<div class="sys-chips-row" style="margin-top:6px">${[3,4,5,6].map(n=>`<span class="sys-chip" style="cursor:pointer" onclick="sysSetDays(${n})">${n} ${SYST('أيام','days')}</span>`).join('')}</div>`:''}
  <p class="note">${SYST('بنحلل بياناتك ونعلّم على النظام اللي يناسبك. باقي الأنظمة مفتوحة تتصفحها براحتك.','We match the system to your data. The rest are open to browse.')}</p>
 </section>
 <div class="sys-grid">${SP.map((s,i)=>sysCard(s,i,r,p)).join('')}</div>
 <section class="card sys-foot"><h2>${SYST('محتار تختار إيه؟','Not sure?')}</h2><p class="note">${SYST('افتح أي نظام وشوف تقسيمه وتمارينه قبل ما تقرر. تقدر تغيّر النظام في أي وقت.','Open any system, see its split and exercises, then decide.')}</p></section>`;
}
function sysOpen(i){sysSel=i;sysMusSel=null;sysGroup=null;sysF=null;sysPartName='';render();scrollTo(0,0)}
function sysBack(){sysSel=null;sysMusSel=null;render();scrollTo(0,0)}
let sysMusSel=null;
function sysMus(g){sysMusSel=g;render();scrollTo(0,0)}
function sysMusBack(){sysMusSel=null;render();scrollTo(0,0)}
function sysEx(n){const x=EX.find(z=>z.n==n);if(x)info(x.n,x.e);else{const sh=$('#sh');sh.className='sheet show';sh.innerHTML=`<h2>${esc(n)}</h2><p class=note>${SYST('شرح التمرين مش متاح حاليًا.','Details not available.')}</p><button class="btn s" onclick="$('#sh').className='sheet'">${SYST('إغلاق','Close')}</button>`}}
function sysPartsOpen(g){sysGroup=g;sysF=null;sysPartName='';tab='ex';nav();render();scrollTo(0,0)}
function sysPartsView(){return sysGroup&&SYS_PARTS[sysGroup]&&!sysF}
function sysMuscleHtml(){
 const g=sysMusSel,s=SP[sysSel],list=EX.filter(e=>e.g==g);
 const days=s.days.map((d,j)=>({j,d})).filter(o=>o.d[1].split(',').indexOf(g)>=0).map(o=>o.j+1);
 return `<button class="btn s" style="width:auto;padding:8px 12px;font-size:11px" onclick="sysMusBack()">← ${tr(SPN,s.n)}</button>
 <div class="sys-head" style="margin-top:10px"><span class="hico">${SYS_ICO.dum}</span><h2>${gn(g)}</h2><span class="hico">${SYS_ICO.dum}</span></div>
 <section class="card">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><b style="font-size:13px">${list.length} ${SYST('تمارين','exercises')}</b><span class="tag" style="margin:0">${SYST('اليوم','Day')} ${days.join(' · ')}</span></div>
  <p class="note" style="margin:7px 0 0">${SYST('اضغط على التمرين تشوف شرحه وصورته وخطوات الأداء.','Tap an exercise for its guide and images.')}</p>
  ${(EX_PARTS[g]?EX_PARTS[g].map(([pn,names])=>{const items=list.filter(e=>names.indexOf(e.n)>=0);return items.length?`<div class="ex-ph"><span class="ex-ph-t"><i>${EXPH_ICO}</i><b>${pn}</b></span><span class="note">${items.length} ${SYST('تمارين','ex')}</span></div>`+items.map(e=>`<button class="sys-ex" onclick="sysEx('${esc(e.n).replace(/'/g,'&#39;')}')"><span class="nm">${nm(e)}</span><span class="st">${eq(e.e)}</span>${SYS_ICO.ch}</button>`).join(''):''}).join(''):list.map(e=>`<button class="sys-ex" onclick="sysEx('${esc(e.n).replace(/'/g,'&#39;')}')"><span class="nm">${nm(e)}</span><span class="st">${eq(e.e)}</span>${SYS_ICO.ch}</button>`).join(''))}
 </section>`;
}
function sysDetailHtml(){
 if(sysMusSel)return sysMuscleHtml();
 const i=sysSel,s=SP[i],rec=i==sysRec(P);
 return `<button class="btn s" style="width:auto;padding:8px 12px;font-size:11px" onclick="sysBack()">← ${SYST('الأنظمة','Splits')}</button>
 <div class="sys-head" style="margin-top:10px"><span class="hico">${SYS_ICO.cal}</span><h2>${LG=='en'?tr(SPN,s.n):SYS_AR[i]}</h2><span class="hico">${SYS_ICO.cal}</span></div>
 <section class="card sys-hero">
  <div class="sys-hero-top"><h2>${s.d} ${SYST('في الأسبوع','/ week')}</h2>${rec?`<span class="sys-tag">${SYS_ICO.ck} ${SYST('مناسب لك','Best for you')} · ${sysReason(P)}</span>`:''}</div>
  <p class="note" style="margin:6px 0 0">${sysWhy(P,i)}</p>
 </section>
 <div class="card"><h2>${SYST('تقسيم الأسبوع','Weekly split')}</h2>
  ${s.days.map((d,j)=>{const ms=d[1].split(',');return `<section class="sys-day"><h3><span class="dnum">${j+1}</span>${LG=='en'?tr(DN,d[0]):(SYS_DAY[d[0]]||tr(DN,d[0]))}<small>${ms.length} ${SYST('عضلات','muscles')}</small></h3>${ms.map(g=>`<button class="sys-mus" onclick="sysMus('${g}')"><span class="nm">${gn(g)}</span><small>${sysExCount(g)} ${SYST('تمارين','ex')}</small>${SYS_ICO.ch}</button>`).join('')}</section>`}).join('')}
 </div>`;
}
function hmSysSafe(){try{return hmSystems()}catch(e){try{console.error("hmSystems",e)}catch(_){}return ""}}
function hmSystems(){
 const r=sysRec(P),s=SP[r];
 return `<section class="card hm-sys"><div class="hm-sys-art">${SP.map((x,i)=>`<i class="${SYS_CV[i]}"><b>${SYS_EN[i].split(' ')[0]}</b></i>`).join('')}</div>
 <h2>${SYST('الأنظمة','Splits')}</h2><p class="note" style="margin:0 0 8px">${SYST('٤ تقسيمات تمرين، والموقع بيعلّم على الأنسب لبياناتك.','4 training splits, with the best one marked for you.')}</p>
 <div class="hm-sys-rec">${SYS_ICO.ck} ${SYST('مناسب لك:','Best for you:')} <b>${LG=='en'?tr(SPN,s.n):SYS_AR[r]}</b> <span style="font-weight:700;font-size:10.5px;color:#a9b8cd">· ${sysReason(P)}</span></div>
 <button class="btn" onclick="sysSel=null;go('split')">← ${SYST('استعرض الأنظمة','Browse splits')}</button></section>`;
}

const SPN={'أرنولد سبليت':'Arnold Split'};
const DN={'صدر + ظهر':'Chest + Back','كتف + دراعات':'Shoulders + Arms','أرجل + بطن':'Legs + Abs','Anterior (أمامي)':'Anterior','Posterior (خلفي)':'Posterior'};
const FD={low:['فطار: فول بزيت قليل + بيضتين + عيش بلدي','غدا: رز + عدس أو فراخ (وراك/أجنحة) + سلطة','سناك: زبادي أو لبن + موزة + سوداني','عشا: بيض أو جبنة قريش + خضار + عيش'],
mid:['فطار: شوفان بلبن + بيض + موز','غدا: صدور فراخ أو سمك بلطي + رز/بطاطا + سلطة','سناك: زبادي يوناني + فاكهة + مكسرات','عشا: تونة أو لحمة مفرومة + خضار سوتيه'],
hi:['فطار: أومليت بيض + أفوكادو + توست حبوب كاملة','غدا: ستيك أو سلمون + بطاطا حلوة + سلطة','سناك: شيك بروتين واي + مكسرات','عشا: صدور دجاج مشوية + كينوا/رز بني + خضار']};
const FDE={low:['Breakfast: fava beans with a little oil + 2 eggs + baladi bread','Lunch: rice + lentils or chicken (thighs/wings) + salad','Snack: yogurt or milk + banana + peanuts','Dinner: eggs or cottage cheese + vegetables + bread'],
mid:['Breakfast: oats with milk + egg + banana','Lunch: chicken breast or tilapia + rice/potato + salad','Snack: Greek yogurt + fruit + nuts','Dinner: tuna or ground beef + sauteed vegetables'],
hi:['Breakfast: egg omelet + avocado + whole-grain toast','Lunch: steak or salmon + sweet potato + salad','Snack: whey protein shake + nuts','Dinner: grilled chicken breast + quinoa/brown rice + vegetables']};

/* ===== NF: مكتبة 300 وصفة مصرية (100 لكل طبقة) + محرك الأمراض والسكر والملح ===== */
const NF_ING_RAW=`rice|أرز أبيض|🍚|130|2.7|28|0.3|0.4|0|1|
brice|أرز بني|🍚|123|2.7|26|1|1.6|0|4|
vermi|أرز بالشعرية|🍚|150|3|27|3|0.6|0|150|gl
baladi|عيش بلدي|🫓|265|9.5|52|1.8|6|0|450|gl
shami|عيش شامي|🫓|270|9|54|1.5|2.5|1|520|gl
fino|عيش فينو|🥖|280|8.5|56|2|2|2|500|gl
toast|توست حبوب كاملة|🍞|250|11|43|3.5|6|3|430|gl
pasta|مكرونة مسلوقة|🍝|158|5.8|31|0.9|1.8|0|6|gl
oats|شوفان|🥣|379|13|67|6.5|10|0|6|gl
freekeh|فريك مطبوخ|🌾|120|4.5|23|1|4.5|0|5|gl
bulgur|برغل مطبوخ|🌾|83|3|18|0.2|4.5|0|5|gl
quinoa|كينوا مطبوخة|🌾|120|4.4|21|1.9|2.8|0|7|
blila|بليلة (قمح مسلوق)|🌾|130|5|26|1|4|0|5|gl
potato|بطاطس مسلوقة/مشوية|🥔|87|1.9|20|0.1|1.8|0|6|kh
fries|بطاطس محمرة|🍟|312|3.4|41|15|3.8|0|210|fr kh
swpot|بطاطا مشوية|🍠|90|2|21|0.2|3.3|0|36|kh
corn|ذرة مشوية|🌽|96|3.4|21|1.5|2.4|0|15|
fatir|فطير مشلتت|🥞|400|8|45|21|2|0|350|gl gh hf
starch|نشا|🌽|381|0.3|91|0.1|0.9|0|9|
ful|فول مدمس|🫘|110|7.6|19|0.5|5.4|0|160|fv gs
lentil|عدس مطبوخ|🫘|116|9|20|0.4|7.9|0|5|gs ir
chick|حمص مطبوخ|🫘|164|8.9|27|2.6|7.6|0|24|gs
tameya|طعمية مقلية|🧆|333|13|32|18|5|0|350|fr fv gs
tameyab|طعمية مشوية بالفرن|🧆|205|11|27|6|6|0|300|fv gs
bessara|بيصارة|🥣|105|7|15|2|5|0|200|fv gs
hummus|حمص بالطحينة|🥣|166|8|14|10|6|0|380|ss gs
babag|بابا غنوج|🍆|110|2.5|8|8|3|0|300|ss
bean|فاصوليا بيضاء|🫘|139|9.7|25|0.5|6|0|6|gs
peas|بسلة|🟢|81|5.4|14|0.4|5.7|0|5|
peanut|فول سوداني|🥜|585|26|16|49|8.5|0|18|nt
almond|لوز|🌰|579|21|22|50|12.5|0|1|nt
walnut|عين جمل|🌰|654|15|14|65|6.7|0|2|nt
cashew|كاجو|🌰|553|18|30|44|3.3|0|12|nt
pistach|فستق|🌰|560|20|28|45|10|0|1|nt
lib|لب|🌻|584|21|20|51|8.6|0|9|
tahini|طحينة|🥣|595|17|21|54|9|0|115|ss
egg|بيض|🥚|143|12.6|0.7|9.5|0|0|142|eg
eggw|بياض بيض|🥚|52|10.9|0.7|0.2|0|0|166|eg
milk|لبن كامل الدسم|🥛|61|3.2|4.8|3.3|0|0|43|dy
yog|زبادي طبيعي|🥣|61|3.5|4.7|3.3|0|0|46|dy
yogl|زبادي قليل الدسم|🥣|63|5.3|7|1.6|0|0|70|dy
greek|زبادي يوناني|🥣|97|9|3.9|5|0|0|35|dy
qar|جبنة قريش|🧀|72|12|3.5|1|0|0|360|dy
white|جبنة بيضاء|🧀|264|14|3|21|0|0|1000|dy sl hf
whitel|جبنة بيضاء قليلة الملح|🧀|180|16|3|11|0|0|450|dy
rumi|جبنة رومي|🧀|380|26|2|30|0|0|1600|dy sl hf
mozz|جبنة موزاريلا|🧀|280|18|2|22|0|0|600|dy hf
cch|جبنة كريمي|🧀|250|6|4|23|0|0|400|dy hf
qeshta|قشطة|🥛|345|2.5|3|35|0|0|35|dy hf
butter|زبدة|🧈|717|0.9|0.1|81|0|0|11|dy gh hf
ghee|سمنة|🧈|900|0|0|100|0|0|0|gh hf
oil|زيت|🫒|884|0|0|100|0|0|0|
oilfry|زيت للتحمير|🍳|884|0|0|100|0|0|0|fr
olive|زيت زيتون|🫒|884|0|0|100|0|0|2|
whey|بروتين واي|🥤|400|80|8|6|0|0|300|dy
tom|طماطم|🍅|18|0.9|3.9|0.2|1.2|0|5|ac
cuc|خيار|🥒|15|0.7|3.6|0.1|0.5|0|2|
lett|خس|🥬|15|1.4|2.9|0.2|1.3|0|28|
leaf|جرجير|🥬|25|2.6|3.7|0.7|1.6|0|27|
salad|سلطة خضراء|🥗|25|1.2|4.5|0.3|1.8|0|12|
carrot|جزر|🥕|41|0.9|9.6|0.2|2.8|0|69|
zuc|كوسة|🥒|17|1.2|3.1|0.3|1|0|8|
eggp|باذنجان|🍆|25|1|6|0.2|3|0|2|
okra|بامية|🌿|33|1.9|7.5|0.2|3.2|0|7|
molo|ملوخية|🥬|45|4|6|1|3.5|0|15|ir
spin|سبانخ|🥬|23|2.9|3.6|0.4|2.2|0|79|kh ir
brocc|بروكلي|🥦|34|2.8|6.6|0.4|2.6|0|33|gs
caul|قرنبيط|🥦|25|1.9|5|0.3|2|0|30|gs
cab|كرنب|🥬|25|1.3|5.8|0.1|2.5|0|18|gs
vine|ورق عنب|🍃|70|3|10|2|4|0|100|
gbean|فاصوليا خضراء|🫛|31|1.8|7|0.2|3.4|0|6|
pepper|فلفل رومي|🫑|31|1|6|0.3|2.1|0|4|
onion|بصل|🧅|40|1.1|9.3|0.1|1.7|0|4|gs ac
fonion|بصل محمر|🧅|480|5|40|32|3|0|150|fr gs
garlic|ثوم|🧄|149|6.4|33|0.5|2.1|0|17|
mush|مشروم|🍄|22|3.1|3.3|0.3|1|0|5|
tomsauce|صلصة طماطم (بيتي)|🍅|45|1.8|9|0.3|1.8|0|120|ac kh
mixveg|خضار سوتيه|🥕|45|2|8|1|3|0|40|
olives|زيتون|🫒|145|1|3.8|15|3.3|0|1500|sl
pick|مخلل|🥒|11|0.3|2.3|0.2|1|0|1200|sl
lemon|ليمون|🍋|29|1.1|9|0.3|2.8|0|2|
chili|شطة/فلفل حار|🌶️|40|2|9|0.4|1.5|0|9|sp
broth|مرق|🍲|10|1|0.5|0.4|0|0|120|
banana|موز|🍌|89|1.1|23|0.3|2.6|0|1|kh
apple|تفاح|🍎|52|0.3|14|0.2|2.4|0|1|
orange|برتقال|🍊|47|0.9|12|0.1|2.4|0|0|ac
guava|جوافة|🍈|68|2.6|14|1|5.4|0|2|
straw|فراولة|🍓|32|0.7|7.7|0.3|2|0|1|
grape|عنب|🍇|69|0.7|18|0.2|0.9|0|2|
wmelon|بطيخ|🍉|30|0.6|7.6|0.2|0.4|0|1|
mango|مانجو|🥭|60|0.8|15|0.4|1.6|0|1|
pomeg|رمان|🔴|83|1.7|19|1.2|4|0|3|
fig|تين|🟣|74|0.8|19|0.3|2.9|0|1|
blueb|توت أزرق|🫐|57|0.7|14|0.3|2.4|0|1|
avoc|أفوكادو|🥑|160|2|9|15|6.7|0|7|kh
dates|تمر|🌴|282|2.5|75|0.4|8|0|2|sw kh
raisin|زبيب|🍇|299|3|79|0.5|3.7|0|11|sw kh
sugar|سكر|🍬|387|0|100|0|0|100|1|sw
honey|عسل نحل|🍯|304|0.3|82|0|0.2|82|4|sw
molas|عسل أسود|🍯|290|0|75|0|0|75|37|sw
jam|مربى|🍓|250|0.4|65|0.1|1|60|30|sw
chbr|صدر فراخ|🍗|165|31|0|3.6|0|0|74|
chth|وراك فراخ بدون جلد|🍗|209|26|0|10.9|0|0|93|
chwing|أجنحة فراخ|🍗|290|27|0|19|0|0|100|hf
chskin|فراخ مشوية بالجلد|🍗|239|27|0|14|0|0|82|
chliv|كبدة فراخ|🍗|167|24|0.9|6.5|0|0|71|og pu ir
beefl|لحم بقري قليل الدسم|🥩|217|26|0|12|0|0|60|ir
beefg|لحمة مفرومة|🥩|250|26|0|15|0|0|75|ir
kofta|كفتة مشوية|🍢|240|21|3|16|0.5|0|380|
steak|ستيك فيليه|🥩|250|28|0|15|0|0|60|ir
lamb|ضاني مشوي|🍖|294|25|0|21|0|0|72|hf
lambs|لحم ضاني|🍖|250|26|0|16|0|0|70|
liver|كبدة بقري|🥩|175|27|5|4.7|0|0|79|og pu ir
sausage|سجق|🌭|301|13|2|27|0|0|800|pr fr hf sl
basto|بسطرمة|🥓|190|25|2|9|0|0|1500|pr sl
pigeon|حمام|🕊️|230|22|0|16|0|0|60|
duck|بط|🦆|337|19|0|28|0|0|63|hf
rabbit|أرنب|🐇|173|33|0|3.5|0|0|47|
turkey|ديك رومي|🦃|135|30|0|1|0|0|60|
tilap|بلطي|🐟|128|26|0|2.7|0|0|56|fs
bouri|بوري|🐟|150|23|0|6|0|0|70|fs
sbass|قاروص|🐟|124|24|0|2.6|0|0|68|fs
sbream|دنيس|🐟|135|24|0|3.5|0|0|60|fs
salmon|سلمون|🐟|206|22|0|12|0|0|59|fs
macker|ماكريل|🐟|205|19|0|14|0|0|90|fs pu
sardine|سردين معلب|🐟|208|25|0|11|0|0|505|fs pu
tuna|تونة معلبة|🐟|116|26|0|1|0|0|300|fs
shrimp|جمبري|🦐|99|24|0.2|0.3|0|0|111|sh pu
calam|كاليماري|🦑|92|16|3|1.4|0|0|44|sh pu
bech|صلصة بشاميل|🥣|130|4|9|9|0.2|0|200|gl dy hf
salt|ملح|🧂|0|0|0|0|0|0|38758|`;
const NF_REC_RAW=`0|فول مدمس بزيت وليمون مع عيش بلدي|B|ful:200,oil:8,lemon:10,baladi:70,tom:50,salt:0.5
0|فول بالطحينة وعيش بلدي|B|ful:200,tahini:20,lemon:10,baladi:70,cuc:50,salt:0.5
0|فول بالبيض|B|ful:180,egg:100,oil:8,baladi:60,salt:0.5
0|طعمية بلدي مع سلطة وعيش|B|tameya:100,salad:120,baladi:70,tahini:15,salt:0.3
0|فلافل مشوية بالفرن مع سلطة وطحينة|B|tameyab:100,salad:120,tahini:20,baladi:60
0|بيض مسلوق مع جبنة قريش وعيش بلدي|B|egg:100,qar:80,baladi:70,cuc:80,tom:60
0|أومليت بالخضار وعيش بلدي|B|egg:150,pepper:40,tom:50,onion:20,oil:8,baladi:60,salt:0.8
0|شكشوكة بلدي (بيض بالطماطم)|B|egg:150,tom:150,onion:30,oil:8,baladi:60,salt:0.8
0|جبنة بيضاء بالطماطم والخيار وعيش بلدي|B|white:60,tom:100,cuc:100,oil:5,baladi:80
0|بيصارة بالبصل المحمر وعيش بلدي|B|bessara:200,fonion:15,oil:5,baladi:60,salt:0.5
0|شوربة عدس بالليمون وعيش بلدي|B|lentil:150,broth:150,oil:5,lemon:10,baladi:70,salt:0.8
0|شوفان باللبن والموز|B|oats:50,milk:200,banana:100
0|شوفان بالزبادي والتمر|B|oats:40,yog:150,dates:30,peanut:10
0|زبادي مع عيش بلدي محمص وعسل أسود|B|yog:200,baladi:60,molas:15
0|بيض مسلوق وبطاطس وسلطة|B|egg:100,potato:200,salad:150,oil:5,salt:0.8
0|بطاطا مشوية ولبن|B|swpot:250,milk:250
0|عجة كوسة بالبيض|B|zuc:150,egg:150,onion:20,oil:8,salt:0.8,baladi:50
0|عجة سبانخ بالبيض|B|spin:150,egg:150,oil:8,salt:0.8,baladi:60
0|فول بالسمنة البلدي والبصل|B|ful:200,ghee:10,onion:30,baladi:70,chili:3,salt:0.5
0|كشري بحجم معقول|L|rice:150,pasta:100,lentil:100,chick:50,tomsauce:80,fonion:15,salt:1,chili:3
0|مجدرة (أرز بالعدس) مع سلطة|L|rice:150,lentil:120,fonion:20,oil:8,salad:100,salt:1
0|أرز بالشعرية وفراخ وراك مشوية وسلطة|L|vermi:180,chth:150,salad:150,salt:1
0|كبدة اسكندراني مع أرز وسلطة|L|rice:180,liver:120,oil:10,pepper:40,garlic:5,chili:3,salad:100,salt:1
0|ملوخية بالفراخ والأرز|L|rice:150,molo:200,chth:130,garlic:5,oil:5,salt:1
0|بامية باللحمة والأرز|L|rice:150,okra:200,beefl:80,tomsauce:50,oil:8,salt:1
0|مكرونة بالصلصة وبيض مسلوق|L|pasta:250,tomsauce:100,egg:100,oil:8,salt:1
0|فاصوليا بيضاء باللحمة والأرز|L|bean:200,beefl:70,tomsauce:80,rice:130,oil:5,salt:1
0|فاصوليا خضراء بالفراخ والأرز|L|gbean:200,chth:120,tomsauce:60,rice:150,oil:5,salt:1
0|بسلة وجزر باللحمة والأرز|L|peas:150,carrot:50,beefl:70,tomsauce:50,rice:150,oil:5,salt:1
0|ورق عنب محشي|L|vine:200,rice:170,tomsauce:50,oil:12,salt:1
0|كرنب محشي|L|cab:200,rice:170,beefg:50,tomsauce:60,oil:8,salt:1
0|فلفل محشي أرز|L|pepper:200,rice:170,beefg:40,tomsauce:50,oil:10,salt:1
0|طاجن بطاطس باللحمة المفرومة|L|potato:250,beefg:80,tomsauce:80,oil:5,onion:30,salt:1
0|طاجن بامية بالفراخ|L|okra:250,chth:130,tomsauce:80,rice:120,oil:5,salt:1
0|أجنحة فراخ بالفرن مع أرز وسلطة|L|chwing:150,rice:180,salad:150,salt:1
0|ربع فرخة مشوية مع بطاطس وسلطة|L|chskin:180,potato:200,salad:120,salt:1
0|بلطي مقلي مع أرز وسلطة|L|tilap:200,oilfry:15,rice:180,salad:120,lemon:10,salt:1
0|بلطي مشوي مع أرز صيادية|L|tilap:200,rice:180,fonion:20,salad:100,oil:5,salt:1
0|مكرونة بالتونة والخضار|L|pasta:220,tuna:100,mixveg:100,oil:5,salt:0.8
0|عدس بجبة مع الأرز|L|lentil:200,rice:130,oil:5,fonion:15,salt:1,lemon:10
0|ملوخية بالأرز والبيض|L|molo:250,rice:180,egg:100,salt:1
0|كفتة بلدي مشوية مع أرز وسلطة|L|kofta:130,rice:180,salad:150,tahini:15
0|حواوشي لحمة في عيش بلدي|L|baladi:120,beefg:100,onion:40,ghee:5,pepper:30,salt:1
0|كبدة فراخ بالثوم مع عيش وسلطة|L|chliv:150,garlic:5,oil:8,baladi:80,salad:100,chili:3,salt:1
0|بطاطس بالفراخ في الفرن|L|potato:250,chth:130,carrot:50,tomsauce:50,oil:5,salt:1
0|أرز بالخضار وبيض مسلوق وسلطة|L|rice:180,mixveg:150,egg:100,oil:8,salad:100,salt:1
0|زبادي بالموز|S|yog:200,banana:100
0|لبن بالتمر|S|milk:250,dates:30
0|فول سوداني ولبن|S|peanut:30,milk:200
0|ذرة مشوية|S|corn:180
0|بطاطا مشوية|S|swpot:200
0|حمص الشام|S|chick:150,salt:0.5,lemon:5
0|لب وسوداني|S|lib:20,peanut:20
0|موزة وفول سوداني|S|banana:120,peanut:20
0|تفاحة وجبنة قريش|S|apple:150,qar:80
0|جوافة وزبادي|S|guava:200,yog:100
0|عيش بلدي بجبنة قريش|S|baladi:50,qar:80,cuc:50
0|بيضتان مسلوقتان وطماطم|S|egg:100,tom:80,salt:0.3
0|خيار وجبنة بيضاء|S|cuc:150,white:40
0|برتقالة ولب|S|orange:200,lib:15
0|أرز بلبن خفيف السكر|S|rice:120,milk:200,sugar:10
0|مهلبية باللبن|S|milk:250,starch:20,sugar:15
0|سحلب باللبن والفول السوداني|S|milk:250,starch:15,sugar:12,peanut:10
0|بطيخ وجبنة بيضاء|S|wmelon:250,white:40
0|تين وزبادي|S|fig:150,yog:100
0|رمان ولب|S|pomeg:150,lib:15
0|تونة بالخيار والطماطم وعيش|D|tuna:100,cuc:100,tom:100,oil:5,baladi:70,lemon:10,salt:0.3
0|بيض مسلوق وجبنة قريش وعيش|D|egg:100,qar:100,baladi:60,cuc:80
0|أومليت بالجبنة البيضاء|D|egg:150,white:30,oil:6,baladi:60,tom:80
0|زبادي بالخيار وعيش بلدي|D|yog:250,cuc:100,baladi:70,egg:50
0|شوربة عدس وسلطة|D|lentil:180,broth:150,oil:5,lemon:10,salad:120,baladi:50
0|شوربة خضار بالفراخ|D|chth:120,mixveg:150,broth:200,oil:3,baladi:50,salt:1
0|فراخ مسلوقة مع خضار سوتيه|D|chth:150,mixveg:200,oil:8,rice:80,salt:1
0|بيض بالطماطم وعيش|D|egg:150,tom:150,oil:6,baladi:60
0|كبدة فراخ سوتيه وعيش|D|chliv:130,pepper:60,oil:8,baladi:60,salad:80,salt:0.8
0|طعمية مشوية وسلطة وطحينة|D|tameyab:120,salad:150,tahini:20,baladi:50
0|فول بالطحينة (عشاء خفيف)|D|ful:200,tahini:20,lemon:10,baladi:50
0|فاصوليا بيضاء بالطماطم وعيش|D|bean:200,tomsauce:80,oil:6,baladi:60,salt:0.8
0|كوسة بالبيض|D|zuc:200,egg:100,oil:6,baladi:50,salt:0.8
0|ملوخية بالجبنة القريش والبيض|D|molo:250,qar:50,egg:50,baladi:60
0|بابا غنوج وعيش بلدي|D|babag:120,baladi:70,tom:80,cuc:80
0|حمص بالطحينة وعيش وخيار|D|hummus:120,baladi:70,cuc:100,tom:60
0|بطاطس بالزبادي والخيار|D|potato:250,yog:150,egg:50,cuc:50,salt:0.5
0|سلطة فراخ بالزبادي|D|chth:130,salad:150,yog:100,oil:5,baladi:50
0|بيض مسلوق وسلطة جرجير|D|egg:100,tom:100,leaf:60,oil:8,baladi:70
0|كشري خفيف بدون مقليات|D|rice:80,pasta:50,lentil:60,chick:30,tomsauce:60,salt:0.8
0|سردين معلب بالطماطم وعيش|D|sardine:100,tom:100,baladi:70,lemon:10,onion:20
0|أرز بالعدس والبصل المحمر|B|rice:120,lentil:100,fonion:10,oil:5,salt:0.8
0|بطاطا مشوية بالبيض|B|swpot:200,egg:100,salt:0.4
0|بطاطس بالتونة والخيار|B|potato:200,tuna:80,cuc:100,oil:5,lemon:10
0|ذرة مشوية وجبنة قريش|B|corn:200,qar:80,tom:50
0|سلطة فواكه ومعها حمص مسلوق|B|banana:120,apple:100,orange:100,chick:100,lib:15
0|أرز باللبن والموز بدون سكر|B|rice:120,milk:250,banana:100
0|فراخ مشوية مع بطاطس وسلطة|D|chth:150,potato:180,salad:150,salt:0.8
0|أرز بالعدس وسلطة|D|rice:120,lentil:100,salad:150,oil:5,salt:0.8
0|بلطي مشوي مع أرز وسلطة|D|tilap:170,rice:130,salad:150,oil:5,salt:0.8
0|لحمة مفرومة بالخضار وبطاطس|D|beefg:100,mixveg:150,potato:150,oil:5,salt:0.8
0|بطاطس مسلوقة بالليمون|S|potato:250,lemon:10,salt:0.4
0|جزر وخيار وحمص مسلوق|S|carrot:100,cuc:100,chick:120,salt:0.3,lemon:5
0|محشي كوسة بالأرز|L|zuc:200,rice:150,beefg:40,tomsauce:60,oil:10,salt:1
1|أومليت ببياض البيض والسبانخ وتوست|B|eggw:150,egg:50,spin:100,oil:5,toast:70
1|شوفان بالزبادي اليوناني والفراولة|B|oats:50,greek:150,straw:100,honey:8
1|فول مدمس بزيت الزيتون وبيضة وعيش بلدي|B|ful:200,olive:8,egg:50,baladi:70,tom:80
1|بيض مسلوق مع جبنة قريش وتوست حبوب|B|egg:100,qar:100,toast:60,cuc:100
1|توست بالتونة والخس|B|toast:90,tuna:80,lett:50,tom:50,yogl:30
1|فول بالخضار الطازجة وعيش بلدي|B|ful:200,leaf:60,tom:60,lemon:10,oil:6,baladi:60
1|شكشوكة بالفلفل الرومي وعيش|B|egg:150,pepper:80,tom:120,olive:6,baladi:60,onion:20
1|ساندويتش صدر فراخ بعيش بلدي|B|chbr:100,baladi:80,lett:40,tom:50,tahini:15
1|زبادي يوناني بالشوفان والمكسرات|B|greek:200,oats:30,walnut:10,peanut:10,banana:80,honey:5
1|عجة بالخضار والجبنة|B|egg:150,zuc:80,qar:50,oil:6,baladi:50
1|حمص بالطحينة مع بيضتين وعيش|B|hummus:100,egg:100,baladi:60,cuc:80
1|أومليت بصدر الفراخ والمشروم|B|egg:150,chbr:60,mush:60,oil:6,toast:60
1|سموذي الشوفان باللبن والموز|B|milk:250,banana:100,oats:40,peanut:15
1|طعمية مشوية مع سلطة وعيش أسمر|B|tameyab:120,salad:150,tahini:15,baladi:60
1|بيض بالبسطرمة وعيش|B|basto:40,egg:100,oil:5,baladi:70,tom:60
1|ساندويتش كبدة اسكندراني|B|liver:100,pepper:30,oil:8,baladi:80,salad:50,chili:2
1|شوفان بالتفاح والجوز|B|oats:50,milk:200,apple:120,walnut:10
1|بطاطا مشوية بالزبادي اليوناني وبيض|B|swpot:200,greek:100,egg:100
1|فول بالكمون وسلطة جرجير|B|ful:200,leaf:60,tom:60,lemon:10,olive:6,baladi:50
1|زبادي يوناني بالفراولة|S|greek:200,straw:100
1|تفاحة وزبدة فول سوداني|S|apple:150,peanut:20
1|مكسرات مشكلة|S|walnut:15,almond:15,peanut:10
1|شيك لبن بالموز والشوفان|S|milk:250,banana:100,oats:30,peanut:10
1|بيضتان مسلوقتان وخيار|S|egg:100,cuc:100,salt:0.3
1|جبنة قريش بالمانجو|S|qar:150,mango:80
1|توست صغير بالتونة|S|toast:50,tuna:70,lett:20
1|زبادي بالتمر والجوز|S|yog:200,dates:25,walnut:10
1|حمص بالطحينة مع جزر وخيار|S|hummus:80,carrot:100,cuc:100
1|ذرة مشوية بالليمون|S|corn:200,lemon:5
1|موز بالزبادي واللوز|S|banana:100,yog:150,almond:10
1|جوافة وجبنة بيضاء قليلة الملح|S|guava:200,whitel:40
1|سموذي مانجو بالزبادي|S|mango:150,yogl:150
1|عيش بلدي مصغر بالجبنة القريش|S|baladi:50,qar:100,cuc:60
1|كوب شوفان باللبن والزبيب|S|oats:40,milk:150,raisin:10
1|برتقالة وحفنة لوز|S|orange:200,almond:15
1|بار منزلي (تمر وشوفان وسوداني)|S|oats:30,dates:20,peanut:15
1|زبادي بالخيار (رايتة)|S|yog:200,cuc:100,salt:0.3
1|تين وجبنة قريش|S|fig:150,qar:80
1|عنب وجبنة بيضاء قليلة الملح|S|grape:150,whitel:40
1|صدور فراخ مشوية مع أرز بني وسلطة|L|chbr:170,brice:180,salad:150,olive:8,lemon:10,salt:1
1|صدور فراخ بالفرن مع بطاطس وخضار|L|chbr:170,potato:200,mixveg:100,oil:8,salt:1
1|بلطي مشوي بالليمون مع أرز وسلطة|L|tilap:200,rice:170,salad:150,olive:8,salt:1
1|بوري مشوي مع سلطة طحينة وأرز|L|bouri:190,rice:170,salad:150,tahini:15,salt:1
1|كفتة مشوية مع أرز بني وسلطة|L|kofta:150,brice:170,salad:150,tahini:12
1|طاجن لحمة بالبامية|L|beefl:130,okra:250,tomsauce:80,rice:150,oil:8,salt:1
1|فراخ بالكوسة والأرز|L|chbr:150,zuc:200,rice:150,tomsauce:50,oil:6,salt:1
1|شاورما فراخ بيتي برغيف شامي|L|chbr:140,shami:80,lett:40,tom:60,yog:40,salt:0.8
1|مكرونة بصدور الفراخ والمشروم|L|pasta:220,chbr:130,tomsauce:100,oil:8,mush:50,salt:1
1|مكرونة بالتونة والسبانخ|L|pasta:200,tuna:100,spin:100,oil:8,salt:0.8
1|كبدة اسكندراني بالفلفل مع أرز|L|liver:130,pepper:60,oil:10,rice:170,salad:100,chili:3,salt:1
1|ملوخية بالفراخ والأرز البني|L|molo:220,chbr:130,brice:170,garlic:5,oil:5,salt:1
1|ملفوف محشي باللحمة المفرومة|L|cab:200,beefg:80,rice:100,tomsauce:60,oil:6,salt:1
1|فاصوليا خضراء بصدر الفراخ|L|gbean:200,chbr:130,rice:150,tomsauce:50,oil:6,salt:1
1|كشري بدون مقليات مع صدر فراخ|L|rice:100,pasta:60,lentil:80,chick:50,tomsauce:60,chbr:100,salt:1
1|ماكريل مشوي مع بطاطا وسلطة|L|macker:170,swpot:180,salad:150,lemon:10,salt:1
1|طاجن لحمة بالبطاطس والجزر|L|beefl:130,potato:200,carrot:80,tomsauce:60,oil:6,salt:1
1|سلطة تونة بالفاصوليا وعيش|L|tuna:100,bean:100,salad:150,oil:8,baladi:70,lemon:10
1|شيش طاووق مع أرز بالشعرية|L|chbr:170,vermi:170,salad:120,yog:30,salt:1
1|بسلة باللحمة مع أرز بني|L|peas:150,carrot:50,beefl:110,brice:170,tomsauce:50,oil:5,salt:1
1|دجاج مشوي بالأعشاب مع خضار مشوي|L|chbr:170,mixveg:200,potato:120,oil:8,salt:1
1|صينية بطاطس بالدجاج|L|chth:150,potato:220,pepper:50,tomsauce:50,oil:8,salt:1
1|مجدرة بالأرز البني وسلطة|L|brice:130,lentil:130,fonion:15,salad:150,oil:6,salt:1
1|برغل بالخضار والدجاج|L|bulgur:200,chbr:130,mixveg:120,oil:6,salt:1
1|كفتة داود باشا|L|kofta:140,tomsauce:120,rice:150,oil:5,salt:0.8
1|فيليه سمك بالفرن مع كوسة وبطاطس|L|tilap:200,zuc:100,potato:150,oil:8,lemon:10,salt:1
1|بامية بالدجاج والأرز|L|okra:220,chbr:130,rice:150,tomsauce:80,oil:6,salt:1
1|أرز بالخضار مع لحم ضاني قليل الدهن|L|rice:150,mixveg:100,lambs:100,oil:5,salt:1
1|تونة بالسلطة مع توست حبوب|D|tuna:100,salad:200,toast:70,oil:8,lemon:10
1|صدر فراخ بالسلطة والبطاطا|D|chbr:150,swpot:150,salad:150,oil:6,salt:0.8
1|بلطي مشوي مع خضار سوتيه|D|tilap:170,mixveg:200,oil:8,baladi:50,salt:0.8
1|لحمة مفرومة بالخضار سوتيه|D|beefg:100,mixveg:200,oil:6,rice:80,salt:0.8
1|شوربة دجاج بالشوفان والخضار|D|chbr:100,oats:30,mixveg:100,broth:250,salt:0.8
1|زبادي يوناني بالشوفان والفاكهة|D|greek:200,oats:40,apple:100,walnut:8
1|جبنة قريش بالخضار وعيش|D|qar:150,salad:150,baladi:60
1|بيض مسلوق بالسلطة والحمص|D|egg:100,chick:80,salad:150,oil:6,lemon:10
1|كبدة فراخ سوتيه بالفلفل|D|chliv:130,pepper:80,oil:8,baladi:60,salad:80
1|فراخ مشوية مع بروكلي|D|chbr:150,brocc:200,rice:100,oil:6,salt:0.8
1|كفتة مشوية وسلطة وطحينة|D|kofta:130,salad:200,tahini:15,baladi:50
1|سلطة جرجير بالجبنة والتونة|D|leaf:100,tuna:80,qar:60,tom:80,oil:8,baladi:50
1|فاصوليا بيضاء بالتونة والسلطة|D|bean:150,tuna:60,salad:120,oil:6
1|سمك بوري مع كوسة مسلوقة|D|bouri:170,zuc:200,oil:6,baladi:50,lemon:10
1|فول بالطماطم والجرجير|D|ful:180,leaf:50,tom:80,olive:6,baladi:50
1|شكشوكة بالسبانخ والجبنة|D|egg:150,spin:100,qar:50,oil:6,baladi:50
1|فراخ بالخضار في الفرن|D|chbr:140,mixveg:200,potato:100,oil:6,salt:0.8
1|ملوخية خفيفة بالدجاج|D|molo:250,chbr:100,baladi:50,garlic:3
1|سلطة بيض وخضار|D|egg:150,salad:250,oil:8,baladi:50,lemon:10
1|أرز بالعدس وصدر فراخ|D|lentil:100,rice:80,chbr:100,salad:100,oil:5,salt:0.8
1|لحمة مفرومة بالبامية|D|okra:200,beefg:80,tomsauce:60,oil:5,baladi:50,salt:0.8
1|أرز بني بالعدس والخضار|B|brice:150,lentil:100,mixveg:100,oil:6,salt:0.8
1|بطاطا مشوية بالتونة والخيار|B|swpot:200,tuna:80,cuc:100,lemon:8
1|أومليت السبانخ مع بطاطس مسلوقة|B|egg:150,spin:100,potato:150,oil:6
1|كينوا باللبن والفراولة|B|quinoa:200,milk:200,straw:80,honey:6
1|بيض مسلوق وبطاطا مشوية وسلطة|B|egg:100,swpot:150,salad:150,olive:6
1|سلطة فواكه بالحمص واللب|B|banana:100,apple:100,orange:100,chick:100,lib:15
1|سمك مشوي مع كينوا وسلطة|D|tilap:170,quinoa:130,salad:150,olive:6,salt:0.8
1|فراخ مشوية مع أرز بني وبروكلي|D|chbr:150,brice:130,brocc:150,olive:6,salt:0.8
1|كفتة مع بطاطا وسلطة|D|kofta:130,swpot:150,salad:150
1|أومليت بالخضار مع بطاطس|D|egg:150,mixveg:100,potato:150,oil:6,salt:0.5
1|حمص مسلوق بالكمون وخيار|S|chick:150,cuc:100,lemon:5,salt:0.3
1|بطاطا مشوية بالقرفة|S|swpot:200
2|أومليت بالسلمون والأفوكادو وتوست|B|egg:150,salmon:60,avoc:70,oil:6,toast:60
2|فول بزيت الزيتون مع بيض مخفوق|B|ful:180,olive:10,egg:100,baladi:60,tom:80
2|شكشوكة بالمشروم والموزاريلا|B|egg:150,mush:80,mozz:40,tom:100,olive:8,toast:50
2|بان كيك الشوفان بالتوت واللوز|B|oats:50,egg:100,milk:100,blueb:80,honey:10,almond:15,oil:4
2|زبادي يوناني بالتوت واللوز|B|greek:250,blueb:80,almond:20,honey:8
2|فطير مشلتت بالجبنة الرومي والبيض|B|fatir:120,egg:50,rumi:30
2|فطير مشلتت بالعسل والقشطة|B|fatir:100,honey:15,qeshta:30
2|بيض بالبسطرمة والرومي وعيش فينو|B|egg:150,basto:40,rumi:20,fino:70,oil:5
2|ساندويتش ستيك وبيض|B|steak:100,egg:50,baladi:70,lett:30,tom:50,oil:5
2|توست أفوكادو بالبيض المسلوق|B|toast:90,avoc:100,egg:100,lemon:5,salt:0.4
2|أومليت بالجمبري والفلفل|B|egg:150,shrimp:80,pepper:50,oil:6,toast:50
2|شوفان بالكاجو والتوت|B|oats:50,milk:200,cashew:20,blueb:60,honey:8
2|حمص وبابا غنوج مع بيض وعيش بلدي|B|hummus:80,babag:60,egg:100,baladi:60,olive:6
2|سموذي بروتين بالتمر واللوز|B|milk:250,banana:100,dates:25,almond:20,greek:80
2|سلمون مشوي مع بيض وتوست|B|salmon:100,egg:100,toast:60,avoc:50
2|عجة بالسبانخ والجبنة البيضاء|B|egg:150,spin:100,white:30,oil:6,toast:50
2|بطاطا مشوية بالبيض والجبنة|B|swpot:200,egg:100,mozz:30,butter:5
2|أرز بلبن بالفستق والعسل|B|rice:150,milk:250,pistach:15,honey:15
2|فول مدمس مع سجق مشوي|B|ful:150,sausage:60,baladi:60,tom:80
2|زبادي يوناني بالتوت والعسل|S|greek:200,blueb:80,honey:8
2|حفنة لوز وجوز وفستق|S|almond:15,walnut:15,pistach:15
2|شيك واي بالموز والفول السوداني|S|whey:30,milk:250,banana:100,peanut:10
2|سموذي أفوكادو بالموز|S|avoc:100,banana:100,milk:200
2|تونة بالأفوكادو على توست|S|toast:50,tuna:80,avoc:70
2|موزاريلا مع طماطم كرزية|S|mozz:60,tom:150,olive:5
2|جمبري مسلوق بالليمون|S|shrimp:120,lemon:10,salt:0.4
2|لوز وتمر مع لبن|S|almond:20,dates:30,milk:200
2|بيضتان وأفوكادو|S|egg:100,avoc:80
2|توت وجبنة كريمي|S|blueb:100,cch:40
2|ستيك بارد مع خيار|S|steak:80,cuc:100,salt:0.4
2|حمص بالطحينة مع لوز وجزر|S|hummus:100,almond:15,carrot:80
2|سلمون على توست حبوب|S|salmon:60,toast:50,cch:25
2|فراولة بالقشطة والعسل|S|straw:150,qeshta:30,honey:8
2|مانجو وزبادي يوناني|S|mango:150,greek:100
2|رمان وجوز|S|pomeg:150,walnut:20
2|فستق وتين|S|pistach:20,fig:150
2|كاجو وتفاح|S|cashew:25,apple:150
2|زبادي بالجرانولا والمكسرات|S|yog:200,oats:25,walnut:12,almond:10,honey:5
2|بار تمر ولوز بالبروتين|S|dates:30,almond:20,whey:15,oats:20
2|ستيك فيليه مشوي مع بطاطا وسلطة|L|steak:170,swpot:200,salad:150,olive:10,salt:1
2|ريش ضاني مشوية مع أرز بالشعرية|L|lamb:170,vermi:170,salad:120,salt:1
2|كباب حلة بالأرز|L|lambs:150,rice:150,tomsauce:50,onion:40,oil:8,salt:1
2|قاروص مشوي بالفرن مع أرز وخضار|L|sbass:200,rice:150,mixveg:150,olive:10,lemon:10,salt:1
2|دنيس مشوي مع أرز صيادية|L|sbream:200,rice:170,fonion:15,salad:100,olive:8,salt:1
2|جمبري جاري بالأرز|L|shrimp:180,tomsauce:100,rice:150,garlic:5,butter:10,salt:1
2|صينية سمك وجمبري بالفرن|L|sbass:150,shrimp:100,potato:150,tom:100,pepper:50,olive:10,salt:1
2|سلمون مشوي مع أرز بني وبروكلي|L|salmon:170,brice:170,brocc:150,olive:8,salt:1
2|حمام محشي فريك|L|pigeon:180,freekeh:160,salad:100,butter:8,salt:1
2|كفتة ضاني مشوية مع أرز|L|kofta:150,rice:170,salad:150,tahini:15
2|صينية دجاج بالفرن مع بطاطس وخضار|L|chth:100,chbr:100,potato:150,mixveg:150,olive:10,salt:1
2|أرز معمر باللحم الضاني|L|rice:150,milk:80,butter:10,lambs:100,salad:100,salt:1
2|ملوخية بالأرنب والأرز|L|molo:220,rabbit:150,rice:170,garlic:6,ghee:6,salt:1
2|طاجن ضاني بالخضار|L|lambs:150,mixveg:200,potato:100,tomsauce:50,oil:8,salt:1
2|دجاج مشوي مع كينوا وخضار|L|chbr:170,quinoa:170,mixveg:150,olive:10,salt:1
2|مكرونة بشاميل باللحمة|L|pasta:200,bech:150,beefg:100,mozz:30,tomsauce:30,salt:1
2|شاورما لحمة بيتي برغيف|L|steak:130,shami:80,lett:40,tom:60,tahini:20,salt:0.8
2|جمبري مشوي بالثوم والليمون|L|shrimp:200,salad:200,olive:10,garlic:6,baladi:60,salt:0.8
2|سلمون بالأعشاب مع بطاطس مشوية|L|salmon:170,potato:200,salad:100,olive:8,salt:1
2|بط بالفرن مع فريك|L|duck:140,freekeh:150,salad:100,salt:1
2|فراخ بالزعفران مع أرز بسمتي|L|chbr:170,rice:180,mixveg:100,butter:8,salt:1
2|طاجن بامية بالضاني|L|okra:220,lambs:130,tomsauce:80,rice:150,oil:6,salt:1
2|ستيك تي بون مع بطاطس مشوية|L|steak:200,potato:150,mixveg:100,butter:8,salt:1
2|ديك رومي مشوي مع أرز بني وخضار|L|turkey:170,brice:160,mixveg:150,olive:8,salt:1
2|فراخ محشية بالفريك واللوز|L|chbr:160,freekeh:150,almond:10,salad:100,butter:5,salt:1
2|قاروص مشوي مع بطاطا وخضار|L|sbass:200,swpot:150,mixveg:150,olive:10,lemon:10,salt:1
2|مشاوي مشكلة مع أرز|L|kofta:80,chbr:80,lamb:80,rice:150,salad:100,tahini:10
2|كاليماري مشوي مع أرز وسلطة|L|calam:180,rice:160,salad:120,olive:10,garlic:5,salt:1
2|سلمون مشوي مع سلطة وأفوكادو|D|salmon:150,avoc:80,salad:150,olive:8,lemon:10
2|ستيك مع خضار مشوي|D|steak:150,mixveg:200,olive:10,salt:0.8
2|صدور دجاج بالفرن مع كينوا|D|chbr:160,quinoa:150,mixveg:100,olive:8
2|جمبري سوتيه بالخضار|D|shrimp:150,mixveg:200,olive:8,garlic:4,salt:0.8
2|قاروص مشوي مع خضار وبطاطس|D|sbass:180,mixveg:200,olive:8,potato:100,salt:0.8
2|فراخ بالأعشاب مع بروكلي وبطاطا|D|chbr:160,brocc:200,olive:8,swpot:100,salt:0.8
2|زبادي يوناني بالمكسرات والتوت|D|greek:250,walnut:15,almond:10,honey:8,blueb:60
2|رول دجاج بالسبانخ والجبنة|D|chbr:150,mozz:30,spin:100,olive:6,salt:0.8
2|سلطة جمبري بالأفوكادو|D|shrimp:130,avoc:70,salad:150,olive:8,lemon:10
2|ديك رومي مشوي بالخضار|D|turkey:150,mixveg:200,olive:8,potato:100
2|شوربة لسان عصفور بالدجاج|D|chbr:100,pasta:60,mixveg:100,broth:250,salt:0.8
2|حمام مشوي مع سلطة|D|pigeon:170,salad:200,baladi:50,salt:0.8
2|ضاني مشوي مع خضار|D|lamb:130,mixveg:200,olive:6,salt:0.8
2|سلمون سكرامبل على توست|D|salmon:80,egg:100,toast:60,avoc:40
2|شيش طاووق مع حمص وسلطة|D|chbr:160,hummus:70,salad:150,shami:50
2|أرنب مشوي مع بطاطس وسلطة|D|rabbit:150,potato:150,salad:150,olive:8,salt:0.8
2|ستيك سلمون مع كينوا|D|salmon:140,quinoa:150,mixveg:100,olive:6,salt:0.8
2|كاليماري سوتيه بالخضار|D|calam:170,mixveg:200,olive:8,garlic:4,salt:0.8
2|عجة بالجمبري والموزاريلا|D|egg:150,shrimp:80,mozz:25,olive:6
2|بول بيض وأفوكادو وتونة|D|egg:100,avoc:80,tuna:70,salad:100,lemon:8
2|بول شاورما فراخ بالكينوا|D|chbr:150,salad:200,yog:50,tahini:15,quinoa:80,salt:0.8
2|سلمون مشوي مع بطاطا وأفوكادو|B|salmon:100,swpot:150,avoc:60,lemon:5
2|جمبري سوتيه مع كينوا|B|shrimp:100,quinoa:150,pepper:60,olive:8
2|كينوا بالمكسرات والتوت واللبن|B|quinoa:150,milk:200,almond:15,blueb:60,honey:8
2|أومليت بالأفوكادو والبطاطا|B|egg:150,avoc:70,swpot:120,oil:5
2|ستيك مع بيض وبطاطس|B|steak:100,egg:100,potato:150,oil:5
2|زبادي يوناني بالتين والفستق|B|greek:250,fig:100,pistach:15,honey:8
2|دنيس مشوي مع أرز وسلطة|D|sbream:180,rice:130,salad:150,olive:8,salt:0.8
2|ستيك مع بطاطا وبروكلي|D|steak:150,swpot:130,brocc:150,olive:8,salt:0.8
2|جمبري مشوي مع كينوا|D|shrimp:150,quinoa:130,salad:100,olive:8,garlic:4,salt:0.8
2|ضاني مشوي مع أرز بني|D|lamb:120,brice:130,salad:150,salt:0.8
2|جمبري وأفوكادو بالليمون|S|shrimp:100,avoc:80,lemon:5
2|فراخ مشوية باردة وخيار|S|chbr:100,cuc:100,olive:5,salt:0.3`;
const NF_ING={};
NF_ING_RAW.trim().split('\n').forEach(l=>{const a=l.split('|');NF_ING[a[0]]={n:a[1],e:a[2],k:+a[3],p:+a[4],c:+a[5],f:+a[6],fb:+a[7],as:+a[8],na:+a[9],t:(a[10]||'').trim().split(' ').filter(Boolean)}});
const NF_TAGMIN={gs:30,ac:30,kh:60};
const NF_NOEMO=new Set(['salt','oil','oilfry','olive','lemon','chili','garlic','broth']);
const NF_SLOT={B:0,L:1,S:2,D:3};
const NF_SHARE=[.25,.35,.15,.25];
const NF_TIERS=['low','mid','hi'];
const nfMk=(l,idx)=>{
 const [ti,name,sl,ing]=l.split('|');
 const items=ing.split(',').map(x=>{const [k,g]=x.split(':');return {k,g:+g}});
 const r={id:idx,name,tier:+ti,slot:NF_SLOT[sl],items,kcal:0,p:0,c:0,f:0,fb:0,as:0,na:0,nas:0,sg:0,tags:new Set(),em:[]};
 items.forEach(({k,g})=>{const d=NF_ING[k];if(!d)throw new Error('ing '+k);const q=g/100;
  r.kcal+=d.k*q;r.p+=d.p*q;r.c+=d.c*q;r.f+=d.f*q;r.fb+=d.fb*q;r.as+=d.as*q;r.na+=d.na*q;
  if(k=='salt'){r.nas+=d.na*q;r.sg+=g}
  d.t.forEach(tg=>{if(NF_TAGMIN[tg]&&g<NF_TAGMIN[tg])return;r.tags.add(tg)});
  if(!NF_NOEMO.has(k)&&!r.em.includes(d.e)&&r.em.length<3)r.em.push(d.e)});
 return r};
const NF_RECS=NF_REC_RAW.trim().split('\n').map(nfMk);
const NF_REC_EN=["Stewed fava beans with oil and lemon, with {bread}", "Fava beans with tahini and {bread}", "Fava beans with eggs", "Baladi falafel (ta'amiya) with salad and bread", "Oven-baked falafel with salad and tahini", "Boiled eggs with cottage cheese and {bread}", "Vegetable omelet with {bread}", "Shakshouka (eggs in tomato sauce)", "White cheese with tomato and cucumber, and {bread}", "Bessara (fava dip) with fried onions and {bread}", "Lentil soup with lemon and {bread}", "Oats with milk and banana", "Oats with yogurt and dates", "Yogurt with toasted {bread} and black honey", "Boiled eggs, potatoes and salad", "Baked sweet potato with milk", "Zucchini egg omelet", "Spinach egg omelet", "Fava beans with ghee and onion", "Koshari, regular portion", "Mujaddara (rice with lentils) with salad", "Vermicelli rice with grilled chicken thighs and salad", "Alexandrian-style liver with rice and salad", "Molokhia with chicken and rice", "Okra with meat and rice", "Pasta with tomato sauce and a boiled egg", "White beans with meat and rice", "Green beans with chicken and rice", "Peas and carrots with meat and rice", "Stuffed grape leaves", "Stuffed cabbage rolls", "Rice-stuffed peppers", "Potato tagine with minced meat", "Okra tagine with chicken", "Oven-baked chicken wings with rice and salad", "Roasted quarter chicken with potatoes and salad", "Fried tilapia with rice and salad", "Grilled tilapia with sayadiyah rice", "Pasta with tuna and vegetables", "Lentils with rice", "Molokhia with rice and egg", "Grilled kofta with rice and salad", "Hawawshi (spiced meat-stuffed bread)", "Garlic chicken liver with bread and salad", "Chicken and potatoes baked in the oven", "Vegetable rice with a boiled egg and salad", "Yogurt with banana", "Milk with dates", "Peanuts and milk", "Grilled corn", "Roasted sweet potato", "Chickpeas (hummus al-sham)", "Seeds and peanuts", "Banana and peanuts", "Apple and cottage cheese", "Guava and yogurt", "{bread} with cottage cheese", "Two boiled eggs and tomato", "Cucumber and white cheese", "Orange and seeds", "Light-sugar rice pudding", "Milk pudding (muhallabiya)", "Sahlab with milk and peanuts", "Watermelon and white cheese", "Figs and yogurt", "Pomegranate and seeds", "Tuna with cucumber and tomato, with bread", "Boiled eggs, cottage cheese and bread", "Omelet with white cheese", "Yogurt with cucumber and {bread}", "Lentil soup and salad", "Vegetable and chicken soup", "Boiled chicken with sauteed vegetables", "Eggs with tomato and bread", "Sauteed chicken liver and bread", "Grilled falafel with salad and tahini", "Fava beans with tahini (light dinner)", "White beans in tomato sauce with bread", "Zucchini with eggs", "Molokhia with cottage cheese and eggs", "Baba ghanoush and {bread}", "Hummus with bread and cucumber", "Potatoes with yogurt and cucumber", "Chicken salad with yogurt", "Boiled eggs and arugula salad", "Light koshari without fried toppings", "Canned sardines with tomato and bread", "Rice with lentils and fried onions", "Baked sweet potato with eggs", "Potatoes with tuna and cucumber", "Grilled corn and cottage cheese", "Fruit salad with boiled chickpeas", "Rice pudding with banana, no sugar", "Grilled chicken with potatoes and salad", "Rice with lentils and salad", "Grilled tilapia with rice and salad", "Minced meat with vegetables and potatoes", "Boiled potatoes with lemon", "Carrot, cucumber and boiled chickpeas", "Rice-stuffed zucchini", "Egg-white and spinach omelet with toast", "Oats with Greek yogurt and strawberries", "Stewed fava beans with olive oil, an egg and {bread}", "Boiled eggs with cottage cheese and whole-grain toast", "Tuna and lettuce toast", "Fava beans with fresh vegetables and {bread}", "Shakshouka with bell pepper and bread", "Chicken breast sandwich on {bread}", "Greek yogurt with oats and nuts", "Vegetable and cheese omelet", "Hummus with two eggs and bread", "Chicken breast and mushroom omelet", "Oat and banana milk smoothie", "Grilled falafel with salad and brown bread", "Eggs with pastrami and bread", "Alexandrian-style liver sandwich", "Oats with apple and walnuts", "Baked sweet potato with Greek yogurt and egg", "Fava beans with cumin and arugula salad", "Greek yogurt with strawberries", "Apple with peanut butter", "Mixed nuts", "Milk shake with banana and oats", "Two boiled eggs and cucumber", "Cottage cheese with mango", "Small tuna toast", "Yogurt with dates and walnuts", "Hummus with carrot and cucumber", "Grilled corn with lemon", "Banana with yogurt and almonds", "Guava and low-salt white cheese", "Mango yogurt smoothie", "Mini {bread} with cottage cheese", "Cup of oats with milk and raisins", "Orange and a handful of almonds", "Homemade bar (dates, oats and peanuts)", "Yogurt with cucumber (raita)", "Figs and cottage cheese", "Grapes and low-salt white cheese", "Grilled chicken breast with brown rice and salad", "Oven-baked chicken breast with potatoes and vegetables", "Lemon-grilled tilapia with rice and salad", "Grilled mullet with tahini salad and rice", "Grilled kofta with brown rice and salad", "Meat tagine with okra", "Chicken with zucchini and rice", "Homemade chicken shawarma in shami bread", "Pasta with chicken breast and mushrooms", "Pasta with tuna and spinach", "Alexandrian-style liver with peppers and rice", "Molokhia with chicken and brown rice", "Cabbage rolls stuffed with minced meat", "Green beans with chicken breast", "Koshari without fried toppings, with chicken breast", "Grilled mackerel with sweet potato and salad", "Meat tagine with potatoes and carrots", "Tuna and bean salad with bread", "Shish tawook with vermicelli rice", "Peas with meat and brown rice", "Herb-roasted chicken with roasted vegetables", "Chicken and potato tray bake", "Mujaddara with brown rice and salad", "Bulgur with vegetables and chicken", "Daoud Basha kofta meatballs", "Oven-baked fish fillet with zucchini and potatoes", "Okra with chicken and rice", "Rice with vegetables and lean lamb", "Tuna salad with whole-grain toast", "Chicken breast with salad and sweet potato", "Grilled tilapia with sauteed vegetables", "Minced meat with sauteed vegetables", "Chicken and oat soup with vegetables", "Greek yogurt with oats and fruit", "Cottage cheese with vegetables and bread", "Boiled eggs with salad and chickpeas", "Sauteed chicken liver with peppers", "Grilled chicken with broccoli", "Grilled kofta with salad and tahini", "Arugula salad with cheese and tuna", "White beans with tuna and salad", "Mullet fish with boiled zucchini", "Fava beans with tomato and arugula", "Spinach and cheese shakshouka", "Oven-baked chicken with vegetables", "Light molokhia with chicken", "Egg and vegetable salad", "Rice with lentils and chicken breast", "Minced meat with okra", "Brown rice with lentils and vegetables", "Baked sweet potato with tuna and cucumber", "Spinach omelet with boiled potatoes", "Quinoa with milk and strawberries", "Boiled eggs, roasted sweet potato and salad", "Fruit salad with chickpeas and seeds", "Grilled fish with quinoa and salad", "Grilled chicken with brown rice and broccoli", "Kofta with sweet potato and salad", "Vegetable omelet with potatoes", "Boiled chickpeas with cumin and cucumber", "Baked sweet potato with cinnamon", "Salmon and avocado omelet with toast", "Fava beans with olive oil and scrambled eggs", "Mushroom and mozzarella shakshouka", "Oat pancakes with berries and almonds", "Greek yogurt with berries and almonds", "Mesheltet flaky pastry with Romi cheese and eggs", "Mesheltet flaky pastry with honey and cream", "Eggs with pastrami, Romi cheese and fino bread", "Steak and egg sandwich", "Avocado toast with boiled egg", "Shrimp and pepper omelet", "Oats with cashews and berries", "Hummus and baba ghanoush with eggs and {bread}", "Protein smoothie with dates and almonds", "Grilled salmon with eggs and toast", "Spinach and white cheese omelet", "Baked sweet potato with egg and cheese", "Rice pudding with pistachios and honey", "Stewed fava beans with grilled sausage", "Greek yogurt with berries and honey", "A handful of almonds, walnuts and pistachios", "Whey shake with banana and peanuts", "Avocado banana smoothie", "Tuna and avocado on toast", "Mozzarella with cherry tomatoes", "Boiled shrimp with lemon", "Almonds and dates with milk", "Two eggs and avocado", "Berries and cream cheese", "Cold steak with cucumber", "Hummus with almonds and carrot", "Salmon on whole-grain toast", "Strawberries with cream and honey", "Mango and Greek yogurt", "Pomegranate and walnuts", "Pistachios and figs", "Cashews and apple", "Yogurt with granola and nuts", "Date and almond protein bar", "Grilled filet steak with sweet potato and salad", "Grilled lamb ribs with vermicelli rice", "Kebab hala (meat stew) with rice", "Oven-baked sea bass with rice and vegetables", "Grilled sea bream with sayadiyah rice", "Shrimp gari with rice", "Oven tray of fish and shrimp", "Grilled salmon with brown rice and broccoli", "Pigeon stuffed with freekeh", "Grilled lamb kofta with rice", "Oven-baked chicken tray with potatoes and vegetables", "Lamb moammar rice", "Molokhia with rabbit and rice", "Lamb tagine with vegetables", "Grilled chicken with quinoa and vegetables", "Béchamel pasta with minced meat", "Homemade beef shawarma in bread", "Garlic-lemon grilled shrimp", "Herbed salmon with roasted potatoes", "Oven-roasted duck with freekeh", "Saffron chicken with basmati rice", "Lamb okra tagine", "T-bone steak with roasted potatoes", "Roast turkey with brown rice and vegetables", "Chicken stuffed with freekeh and almonds", "Grilled sea bass with sweet potato and vegetables", "Mixed grill with rice", "Grilled calamari with rice and salad", "Grilled salmon with salad and avocado", "Steak with roasted vegetables", "Baked chicken breast with quinoa", "Sauteed shrimp with vegetables", "Grilled sea bass with vegetables and potatoes", "Herbed chicken with broccoli and sweet potato", "Greek yogurt with nuts and berries", "Chicken roll with spinach and cheese", "Shrimp and avocado salad", "Roast turkey with vegetables", "Chicken lisan asfour (orzo) soup", "Grilled pigeon with salad", "Grilled lamb with vegetables", "Salmon scramble on toast", "Shish tawook with hummus and salad", "Grilled rabbit with potatoes and salad", "Salmon steak with quinoa", "Sauteed calamari with vegetables", "Shrimp and mozzarella omelet", "Egg, avocado and tuna bowl", "Chicken shawarma bowl with quinoa", "Grilled salmon with sweet potato and avocado", "Sauteed shrimp with quinoa", "Quinoa with nuts, berries and yogurt", "Avocado and sweet potato omelet", "Steak with eggs and potatoes", "Greek yogurt with figs and pistachios", "Grilled sea bream with rice and salad", "Steak with sweet potato and broccoli", "Grilled shrimp with quinoa", "Grilled lamb with brown rice", "Shrimp and avocado with lemon", "Cold grilled chicken with cucumber"];
const NF_ING_EN={"rice": "White rice", "brice": "Brown rice", "vermi": "Vermicelli rice", "baladi": "{bread}", "shami": "Shami bread", "fino": "Fino bread", "toast": "Whole-grain toast", "pasta": "Cooked pasta", "oats": "Oats", "freekeh": "Cooked freekeh", "bulgur": "Cooked bulgur", "quinoa": "Cooked quinoa", "blila": "Boiled wheat (blila)", "potato": "Boiled/roasted potato", "fries": "Fried potato", "swpot": "Roasted sweet potato", "corn": "Grilled corn", "fatir": "Mesheltet pastry", "starch": "Starch", "ful": "Stewed fava beans", "lentil": "Cooked lentils", "chick": "Cooked chickpeas", "tameya": "Fried falafel", "tameyab": "Baked falafel", "bessara": "Bessara", "hummus": "Hummus with tahini", "babag": "Baba ghanoush", "bean": "White beans", "peas": "Peas", "peanut": "Peanuts", "almond": "Almonds", "walnut": "Walnuts", "cashew": "Cashews", "pistach": "Pistachios", "lib": "Roasted seeds", "tahini": "Tahini", "egg": "Eggs", "eggw": "Egg whites", "milk": "Whole milk", "yog": "Plain yogurt", "yogl": "Low-fat yogurt", "greek": "Greek yogurt", "qar": "Cottage cheese", "white": "White cheese", "whitel": "Low-salt white cheese", "rumi": "Romi cheese", "mozz": "Mozzarella", "cch": "Cream cheese", "qeshta": "Cream (qeshta)", "butter": "Butter", "ghee": "Ghee", "oil": "Oil", "oilfry": "Frying oil", "olive": "Olive oil", "whey": "Whey protein", "tom": "Tomato", "cuc": "Cucumber", "lett": "Lettuce", "leaf": "Arugula", "salad": "Green salad", "carrot": "Carrot", "zuc": "Zucchini", "eggp": "Eggplant", "okra": "Okra", "molo": "Molokhia", "spin": "Spinach", "brocc": "Broccoli", "caul": "Cauliflower", "cab": "Cabbage", "vine": "Grape leaves", "gbean": "Green beans", "pepper": "Bell pepper", "onion": "Onion", "fonion": "Fried onion", "garlic": "Garlic", "mush": "Mushrooms", "tomsauce": "Tomato sauce (homemade)", "mixveg": "Sauteed vegetables", "olives": "Olives", "pick": "Pickles", "lemon": "Lemon", "chili": "Chili", "broth": "Broth", "banana": "Banana", "apple": "Apple", "orange": "Orange", "guava": "Guava", "straw": "Strawberries", "grape": "Grapes", "wmelon": "Watermelon", "mango": "Mango", "pomeg": "Pomegranate", "fig": "Figs", "blueb": "Blueberries", "avoc": "Avocado", "dates": "Dates", "raisin": "Raisins", "sugar": "Sugar", "honey": "Honey", "molas": "Black molasses", "jam": "Jam", "chbr": "Chicken breast", "chth": "Skinless chicken thighs", "chwing": "Chicken wings", "chskin": "Roast chicken with skin", "chliv": "Chicken liver", "beefl": "Lean beef", "beefg": "Ground beef", "kofta": "Grilled kofta", "steak": "Filet steak", "lamb": "Grilled lamb", "lambs": "Lamb", "liver": "Beef liver", "sausage": "Sausage", "basto": "Pastrami", "pigeon": "Pigeon", "duck": "Duck", "rabbit": "Rabbit", "turkey": "Turkey", "tilap": "Tilapia", "bouri": "Mullet", "sbass": "Sea bass", "sbream": "Sea bream", "salmon": "Salmon", "macker": "Mackerel", "sardine": "Canned sardines", "tuna": "Canned tuna", "shrimp": "Shrimp", "calam": "Calamari", "bech": "Bechamel sauce", "salt": "Salt"};
const NF_ING_NEW_RAW=`jareesh|جريش مطبوخ|🌾|125|4.5|25|0.9|3|0|3|gl|Cooked jareesh (crushed wheat)
hares|هريس (قمح ولحم)|🥣|150|8|18|4.5|2.5|0|180|gl|Harees (wheat and meat)
couscous|كسكسي مطبوخ|🍚|112|3.8|23|0.2|1.4|0|5|gl|Cooked couscous
maftoul|مفتول فلسطيني|🍚|125|4.2|25|0.9|2|0|6|gl|Palestinian maftoul
labneh|لبنة|🥛|160|7|4.5|13|0|0|350|dy hf|Labneh
zaatar|زعتر بزيت الزيتون|🌿|330|9|35|17|20|0|300|sl|Za'atar with olive oil
parsley|بقدونس|🌿|36|3|6|0.8|3.3|0|56||Parsley
jameed|جميد (لبن مجفف)|🥛|290|20|35|8|0|0|1600|dy sl hf|Jameed (dried yogurt)
pine|صنوبر|🌰|673|14|13|68|3.7|0|2|nt|Pine nuts
helba|حلبة (للسلتة)|🌿|320|23|58|6|25|0|67|gs|Fenugreek (for saltah)
dura|عصيدة ذرة رفيعة|🍲|110|3|23|0.8|2|0|5||Sorghum porridge (asida)
kisra|كسرة (خبز الذرة)|🫓|250|7|52|1|3|0|300||Kisra (sorghum bread)
cassava|كسافا مسلوقة|🍠|160|1.4|38|0.3|1.8|0|14|kh|Boiled cassava
coconut|حليب جوز الهند|🥥|230|2.3|6|24|2.2|0|15|hf gh|Coconut milk
anjero|أنجيرو (فطيرة رقيقة)|🥞|190|5|36|2|1.5|0|250|gl|Anjero (thin pancake)
msemen|مسمن|🥞|300|7|44|11|2|0|400|gl hf|Msemen
warqa|ورق بريك|🥟|300|8|58|3|2|0|450|gl|Brik pastry sheet
camel|لحم إبل|🐪|107|20|0|2.5|0|0|60|ir|Camel meat
dibs|دبس تمر|🍯|290|1|72|0|0|0|10|sw|Date molasses
kibbeh|كبة مقلية|🧆|260|10|22|15|3|0|420|fr hf gl|Fried kibbeh
kibbehb|كبة مشوية بالفرن|🧆|200|11|20|9|3|0|380|gl|Baked kibbeh
dumpl|شيش برك (معجنات باللحمة)|🥟|220|9|28|8|1.5|0|350|gl|Shish barak dumplings
mutab|مطبق (عجينة محشية)|🥟|270|10|30|12|2|0|450|gl hf|Mutabbaq (stuffed pastry)
pumpkin|قرع (يقطين)|🎃|26|1|6.5|0.1|0.5|0|1||Pumpkin
hamour|هامور|🐟|118|24|0|1.5|0|0|60|fs|Hamour (grouper)
`;
const NF_REC_NEW_RAW=`0|فول بالطماطم والبصل مع {خبز}|B|ful:200,tom:50,onion:20,oil:6,baladi:70|sa ye om ae kw qa bh sd|Stewed fava beans with tomato and onion, with {bread}
0|بيض بالطماطم والبصل مع {خبز}|B|egg:110,tom:80,onion:25,oil:6,baladi:70|GULF ye iq|Eggs with tomato and onion, with {bread}
0|شوفان باللبن والتمر|B|oats:50,milk:200,dates:30|GULF ye iq|Oats with milk and dates
0|{خبز} باللبنة والخيار والطماطم|B|baladi:70,labneh:60,cuc:80,tom:60,olive:5|GULF LEV iq ye|{bread} with labneh, cucumber and tomato
0|{خبز} بالجبنة البيضاء والزعتر|B|baladi:70,whitel:40,zaatar:8,tom:60|sa ae om kw qa bh LEV|{bread} with white cheese and za'atar
1|شكشوكة خليجية بالفلفل والبصل مع {خبز}|B|egg:120,pepper:60,tom:80,onion:20,oil:6,baladi:60|GULF|Gulf-style shakshouka with peppers and {bread}
1|بلاليط (شعرية بالبيض) خفيفة السكر|B|vermi:130,egg:100,sugar:5,oil:5|ae qa kw bh om|Balaleet (vermicelli with egg), light sugar
1|شوفان بالزبادي اليوناني والتمر واللوز|B|oats:50,greek:150,dates:20,almond:15|GULF|Oats with Greek yogurt, dates and almonds
1|مطبق بالبيض والخضار|B|mutab:100,egg:50,cuc:60,tom:50|sa kw bh|Mutabbaq with egg and vegetables
1|بيض مسلوق مع لبنة وخيار و{خبز}|B|egg:100,labneh:50,cuc:80,baladi:60|GULF ye|Boiled eggs with labneh, cucumber and {bread}
2|أومليت بالجبنة والمشروم مع توست حبوب|B|egg:150,mush:60,mozz:25,toast:60,olive:5|GULF|Cheese and mushroom omelet with whole-grain toast
0|كبسة دجاج (أوراك) مع سلطة|L|rice:200,chth:130,tomsauce:30,onion:30,salad:100,oil:7|sa|Chicken (thigh) kabsa with salad
1|كبسة دجاج بالصدور مع سلطة|L|rice:180,chbr:150,tomsauce:30,onion:30,salad:100,oil:6|sa|Chicken breast kabsa with salad
2|كبسة لحم ضاني مع سلطة|L|rice:180,lambs:150,tomsauce:30,onion:30,salad:100,oil:8|sa|Lamb kabsa with salad
0|مجبوس دجاج مع سلطة|L|rice:200,chth:130,onion:40,tomsauce:30,salad:100,oil:7|ae kw qa bh|Chicken machboos with salad
1|مجبوس لحم مع سلطة|L|rice:180,beefl:140,onion:40,tomsauce:30,salad:100,oil:7|ae kw qa bh|Beef machboos with salad
2|مجبوس ربيان (جمبري) مع سلطة|L|rice:180,shrimp:150,onion:40,tomsauce:30,salad:100,oil:7|kw bh qa ae|Shrimp machboos with salad
0|برياني دجاج باللبن|L|rice:200,chth:120,yog:80,onion:30,oil:8|ae kw qa bh om|Chicken biryani with yogurt
1|جريش بالدجاج واللبن|L|jareesh:220,chbr:130,yogl:100,onion:30,oil:6|sa kw qa|Jareesh with chicken and yogurt
2|جريش بلحم ضاني|L|jareesh:220,lambs:130,yogl:100,onion:30,oil:6|sa kw qa|Jareesh with lamb
0|هريس بالدجاج|L|hares:260,chth:80,ghee:8|GULF|Harees with chicken
1|هريس باللحم|L|hares:260,beefl:90,ghee:8,cuc:60|GULF|Harees with beef
0|مرقوق بالخضار والدجاج|L|baladi:80,chth:110,zuc:80,pumpkin:80,carrot:50,tom:60,onion:30,oil:6|kw qa ae|Margoog with vegetables and chicken
1|مرقوق باللحم والخضار|L|baladi:80,beefl:110,zuc:80,pumpkin:80,carrot:50,tom:60,onion:30,oil:6|kw qa ae|Margoog with meat and vegetables
0|ثريد دجاج بالخضار|L|baladi:90,chth:110,zuc:80,carrot:50,tom:50,broth:100|sa ae|Chicken thareed with vegetables
2|ثريد لحم ضاني|L|baladi:90,lambs:120,zuc:80,carrot:50,tom:50,broth:100|sa ae qa|Lamb thareed
1|مندي دجاج بالفرن مع سلطة|L|rice:180,chbr:150,oil:7,salad:100|sa ye om|Oven chicken mandi with salad
2|مندي لحم ضاني|L|rice:180,lambs:150,oil:7,salad:100|sa ye|Lamb mandi with salad
2|شوا عماني (لحم ضاني) مع أرز|L|rice:170,lamb:140,salad:100|om|Omani shuwa (slow-roasted lamb) with rice
2|مشاكيك لحم عمانية مع {خبز} وسلطة|L|lamb:130,baladi:70,salad:100,tahini:10|om kw|Omani lamb mishkak with {bread} and salad
1|سمك مشوي (هامور) مع أرز وسلطة|L|hamour:180,rice:150,salad:100,lemon:10|GULF|Grilled hamour with rice and salad
2|هامور مشوي مع خضار وأرز بني|L|hamour:200,brice:120,mixveg:150,olive:6|GULF|Grilled hamour with vegetables and brown rice
1|سمك عماني مشوي مع أرز|L|sbass:180,rice:150,onion:30,lemon:10,salad:80|om bh|Omani grilled fish with rice
0|عدس بالأرز واللبن|L|lentil:120,rice:120,fonion:20,yog:100,salad:80|GULF ye|Lentils with rice and yogurt
0|صالونة دجاج بالخضار مع أرز|L|chth:140,potato:150,tom:80,carrot:60,onion:30,rice:150,oil:6|GULF|Chicken saloona with vegetables and rice
0|فاصوليا بالصلصة مع الأرز|L|bean:120,tomsauce:50,rice:150,onion:30|GULF|Beans in tomato sauce with rice
0|مدروبة دجاج (أرز مهروس)|L|rice:220,chth:100,ghee:6,onion:20|qa ae kw bh|Chicken madrouba (mashed rice porridge)
1|سليق (أرز باللبن والدجاج)|L|rice:170,milk:150,chbr:130,ghee:6|sa|Saleeg (rice cooked in milk with chicken)
0|دجاج بالفرن مع أرز بالشعرية وسلطة|L|chth:150,vermi:150,salad:100|GULF|Oven chicken with vermicelli rice and salad
0|تمر ولبن|S|dates:40,yog:200|GULF ye|Dates and yogurt
1|تمر ولوز|S|dates:40,almond:20|GULF|Dates and almonds
0|خيار وجبنة بيضاء قليلة الملح|S|cuc:150,whitel:70,almond:10|GULF|Cucumber and low-salt white cheese
0|قرع مشوي مع لبن|S|pumpkin:200,yog:150|GULF|Roasted pumpkin with yogurt
1|لبنة بالتمر والجوز|S|labneh:60,dates:25,walnut:15|GULF LEV|Labneh with dates and walnuts
2|تمر بالفستق والكاجو|S|dates:40,pistach:15,cashew:15|GULF|Dates with pistachios and cashews
1|زبادي بالتمر والفستق|S|yog:200,dates:25,pistach:15|GULF|Yogurt with dates and pistachios
0|شوربة عدس خليجية مع {خبز}|D|lentil:200,carrot:30,onion:20,baladi:50,lemon:10|GULF ye iq|Gulf lentil soup with {bread}
1|شوربة شوفان بالدجاج|D|oats:30,chbr:80,carrot:50,milk:150,onion:20|GULF|Oat soup with chicken
1|سمك مشوي مع سلطة وخضار|D|hamour:170,salad:100,mixveg:100,olive:6|GULF|Grilled fish with salad and vegetables
1|دجاج مشوي مع خضار|D|chbr:150,mixveg:150,olive:6|GULF|Grilled chicken with vegetables
0|بيض مسلوق وسلطة و{خبز}|D|egg:100,salad:120,baladi:50,olive:5|GULF|Boiled eggs, salad and {bread}
2|ربيان (جمبري) مشوي مع سلطة وبطاطس|D|shrimp:180,salad:120,potato:100,lemon:10,olive:6|GULF|Grilled shrimp with salad
0|كبدة دجاج بالثوم مع {خبز}|D|chliv:130,garlic:8,baladi:60,salad:80,oil:6|GULF LEV iq|Garlic chicken liver with {bread}
0|فول بالليمون والكمون مع {خبز}|D|ful:180,lemon:10,baladi:60,tom:50,olive:6|sa ye om bh|Fava beans with lemon and cumin, with {bread}
0|فلافل مشوية بالفرن وسلطة وطحينة|D|tameyab:100,salad:120,tahini:20,baladi:50|sa ye kw qa bh|Baked falafel with salad and tahini
0|مجدرة بالأرز والعدس مع لبن|L|rice:90,lentil:110,fonion:20,yog:100,cuc:60|LEV iq|Mujaddara with yogurt
1|مجدرة بالبرغل مع سلطة|L|bulgur:120,lentil:100,fonion:20,salad:100,yogl:80|LEV|Burghul mujaddara with salad
1|مقلوبة دجاج بالباذنجان والقرنبيط|L|rice:180,chbr:120,eggp:80,caul:70,oil:8,salad:80|ps jo sy lb|Chicken maqluba with eggplant and cauliflower
2|مقلوبة لحم ضاني|L|rice:170,lambs:120,eggp:80,caul:70,oil:8,salad:80|ps jo sy|Lamb maqluba
2|منسف أردني باللحم والجميد|L|rice:180,lambs:130,jameed:25,pine:10,yog:50|jo ps|Jordanian mansaf with lamb and jameed
1|منسف دجاج باللبن|L|rice:180,chbr:130,yog:100,pine:10|jo ps|Chicken mansaf with yogurt
1|مسخن فلسطيني (دجاج بالبصل والسماق)|L|baladi:100,chth:150,onion:100,olive:15,pine:8|ps jo|Palestinian musakhan (chicken with onion and sumac)
1|مفتول بالدجاج والحمص|L|maftoul:180,chbr:110,chick:50,onion:30,olive:6|ps|Maftoul with chicken and chickpeas
1|كبة مشوية بالفرن مع سلطة وزبادي|L|kibbehb:200,salad:120,yogl:100|sy lb ps jo iq|Baked kibbeh with salad and yogurt
2|كبة مقلية مع تبولة|L|kibbeh:140,bulgur:80,parsley:60,tom:60,lemon:10,olive:8|lb sy ps jo|Fried kibbeh with tabbouleh
1|تبولة بالبرغل والبقدونس مع دجاج مشوي|L|bulgur:100,parsley:80,tom:80,lemon:15,olive:10,chbr:120|lb sy ps jo|Tabbouleh with grilled chicken
1|فتوش مع شيش طاووق|L|salad:150,shami:50,olive:10,chbr:150,lemon:10|lb sy ps jo|Fattoush with shish tawook
1|فتة حمص باللبن والخبز|L|chick:150,yogl:150,shami:60,pine:8,olive:6|sy lb ps jo|Chickpea fatteh with yogurt
1|شيش برك باللبن|L|dumpl:150,yogl:200,rice:80|sy lb|Shish barak in yogurt sauce
0|يالنجي (ورق عنب بالزيت)|L|vine:150,rice:140,tom:60,olive:10,lemon:10|sy lb|Yalanji (olive-oil stuffed grape leaves)
1|فاصوليا باللحمة مع أرز|L|bean:150,beefl:100,tomsauce:60,rice:150,onion:30|sy lb jo ps iq|Green/white beans with meat and rice
1|بامية باللحم مع أرز|L|okra:180,beefl:100,tomsauce:60,rice:150,garlic:8|sy lb jo ps iq ye|Okra with meat and rice
0|ملوخية بالدجاج والأرز|L|molo:200,chth:130,rice:150,lemon:10|sy lb jo ps|Molokhia with chicken and rice
0|عدس بحامض مع {خبز}|L|lentil:200,spin:80,lemon:15,olive:8,baladi:60|sy lb|Lentil and chard soup with lemon, with {bread}
0|فاصوليا يابسة بزيت|L|bean:200,tom:80,onion:40,olive:10,baladi:50|sy lb jo ps|Loubieh bi zeit (beans in olive oil), with {bread}
0|زعتر ولبنة مع {خبز} وخضار|B|baladi:70,zaatar:12,labneh:40,cuc:80,tom:60,olive:6|LEV|Za'atar and labneh with {bread} and vegetables
0|حمص بالطحينة مع {خبز}|B|hummus:150,baladi:70,cuc:60,lemon:5|LEV|Hummus with {bread}
1|فول بالحمص والطحينة|B|ful:100,chick:80,tahini:15,lemon:10,baladi:60|LEV iq|Ful with chickpeas and tahini
0|بيض بالسماق والبصل|B|egg:120,onion:40,olive:8,baladi:60|ps jo|Eggs with sumac and onion
0|لبنة بالزعتر مع خيار|S|labneh:60,zaatar:6,cuc:120|LEV|Labneh with za'atar and cucumber
0|حمص حب بالليمون|S|chick:150,lemon:10,olive:5|LEV|Chickpeas with lemon
1|لبن بالتمر والجوز|S|yog:200,dates:25,walnut:15|LEV iq|Yogurt with dates and walnuts
1|حمص مسلوق وجزر وخيار|S|chick:100,carrot:80,cuc:80,lemon:8|LEV|Chickpeas, carrot and cucumber
2|مكسرات مشكلة مع تين|S|almond:15,walnut:15,pine:8,fig:100|LEV|Mixed nuts with figs
0|شوربة عدس شامية|D|lentil:220,carrot:30,onion:20,lemon:10,baladi:50|LEV iq|Levantine lentil soup
1|سلطة فتوش بالجبنة|D|salad:200,shami:40,whitel:50,olive:10|LEV|Fattoush with cheese
1|لبنة مع خضار طازجة|D|labneh:80,salad:150,baladi:50,olive:6|LEV|Labneh with fresh vegetables
1|دجاج مشوي بالليمون مع سلطة|D|chbr:150,salad:150,lemon:10,olive:6|LEV iq|Lemon grilled chicken with salad
1|سمك مشوي مع سلطة|D|sbass:170,salad:150,lemon:10,olive:6|LEV iq|Grilled fish with salad
1|دولمة عراقية (ورق عنب وباذنجان محشي)|L|vine:100,eggp:100,beefg:80,rice:100,tomsauce:40|iq|Iraqi dolma (stuffed grape leaves and eggplant)
2|مسكوف سمك عراقي مع أرز وسلطة|L|bouri:200,rice:150,tom:80,onion:30,salad:100|iq|Iraqi masgouf-style grilled fish with rice
0|تمن وقيمة (أرز مع مرق حمص ولحم)|L|rice:200,beefl:80,chick:60,tomsauce:40,onion:20|iq|Timman wa gimma (rice with meat and chickpea stew)
1|برياني عراقي بالدجاج|L|rice:190,chbr:130,yog:60,onion:30,oil:6|iq|Iraqi chicken biryani
0|تشريب باميا عراقي|L|baladi:90,okra:150,beefl:80,tomsauce:50,onion:20|iq|Iraqi okra tashreeb
1|كبة عراقية بالفرن مع سلطة|L|kibbehb:200,salad:120,yogl:100|iq|Iraqi baked kubba with salad
0|باقلاء بالدهن مع أرز|L|bean:120,rice:150,egg:50,olive:6,garlic:5|iq|Bagilla wa dihin (beans with dill rice)
1|طبسي باذنجان بالبطاطس واللحمة|L|eggp:150,potato:120,beefg:90,tomsauce:50,onion:20|iq|Tepsi baytinijan (baked eggplant and meat)
0|لبن وتمر مع صمون عراقي|B|yog:150,dates:25,baladi:70|iq|Yogurt and dates with {bread}
0|بيض مقلي مع طماطم وصمون|B|egg:110,tom:80,onion:20,oil:6,baladi:70|iq|Eggs with tomato and {bread}
0|{خبز} بالجبنة والخيار مع لبن|B|baladi:70,white:40,cuc:80,milk:100|iq|{bread} with cheese, cucumber and milk
0|سلتة يمنية باللحم|L|helba:30,lambs:100,tom:60,onion:30,baladi:60,rice:100|ye|Yemeni saltah with lamb
1|فحسة لحم|L|lambs:120,tom:60,onion:30,garlic:6,baladi:70|ye|Yemeni fahsa (meat stew)
0|زربيان دجاج باللبن|L|rice:190,chth:130,yog:80,onion:30,oil:6|ye|Zurbian chicken rice with yogurt
1|مندي دجاج يمني مع سلطة|L|rice:180,chbr:150,tom:50,salad:100|ye|Yemeni chicken mandi with salad
0|عصيد بالمرق|L|dura:250,lambs:60,tom:50,onion:20|ye sd|Aseed (porridge) with meat broth
0|شفوت باللبن والخبز|B|baladi:70,yog:200,parsley:15,tom:60|ye|Shafoot (bread in yogurt with herbs)
0|ملوج يمني بالبيض والجبنة|B|baladi:80,egg:100,white:30|ye|Malooj bread with eggs and cheese
0|فول بالطماطم مع ملوج|B|ful:180,tom:50,baladi:70,olive:6|ye|Fava beans with tomato and {bread}
1|حنيذ دجاج بالفرن مع أرز|L|rice:170,chbr:140,onion:30,tom:50|ye sa|Hanidh-style roast chicken with rice
0|رز بالعدس والبصل (مجدرة يمنية)|L|rice:110,lentil:100,fonion:20,yog:80|ye|Yemeni mujaddara
0|كسكسي بالخضار والدجاج|L|couscous:200,chth:110,carrot:60,zuc:70,chick:40,pumpkin:60,onion:20,olive:8|MAG|Couscous with vegetables and chicken
1|كسكسي بالخضار واللحم|L|couscous:200,lambs:100,carrot:60,zuc:70,chick:40,pumpkin:60,onion:20,olive:8|MAG|Couscous with vegetables and lamb
2|كسكسي بالضأن والخضار|L|couscous:190,lambs:140,carrot:60,zuc:70,chick:50,cab:50,olive:8|MAG|Couscous with lamb and vegetables
1|طاجين دجاج بالزيتون والليمون المخلل|L|chth:150,olives:30,lemon:15,onion:50,olive:10,baladi:70|ma dz tn ly|Chicken tagine with olives and preserved lemon
0|طاجين خضار بالحمص|L|zuc:100,carrot:80,potato:100,chick:80,tomsauce:50,olive:8,baladi:70|MAG|Vegetable and chickpea tagine
1|طاجين لحم بالتمر واللوز|L|lambs:130,onion:60,dates:30,almond:10,baladi:60|ma dz|Lamb tagine with dates and almonds
1|طاجين كفتة بالبيض|L|kofta:130,egg:100,tomsauce:80,baladi:70|ma|Kefta tagine with eggs
1|حريرة مغربية بالعدس والحمص|L|lentil:100,chick:60,tom:80,onion:20,vermi:40,baladi:60|ma dz|Harira soup with lentils and chickpeas
0|حريرة خفيفة مع تمر|D|lentil:150,chick:40,tom:80,onion:20,dates:20|ma dz|Light harira with dates
0|بيصارة مغربية بزيت الزيتون|B|bessara:250,olive:10,baladi:60|ma|Moroccan bissara with olive oil
0|مسمن بالجبنة والعسل|B|msemen:90,whitel:40,honey:10|ma dz tn ly|Msemen with cheese and honey
1|شكشوكة تونسية بالفلفل والبيض|B|egg:120,pepper:80,tom:80,onion:20,olive:8,baladi:60|tn ly dz ma|Tunisian chakchouka with peppers and eggs
0|لبلابي تونسي (شوربة حمص)|B|chick:200,egg:50,olive:8,baladi:60,lemon:10|tn|Lablabi (Tunisian chickpea soup)
1|بريك بالتونة والبيض|L|warqa:60,tuna:60,egg:60,parsley:10,salad:80,olive:5|tn dz|Brik with tuna and egg
1|عجة تونسية بالخضار مع سلطة|L|egg:130,pepper:50,potato:100,salad:100,olive:8|tn|Tunisian ojja with vegetables and salad
2|سمك مشوي مع سلطة مشوية|L|sbream:200,pepper:80,tom:80,onion:30,olive:10,brice:100|MAG|Grilled fish with grilled-vegetable salad
1|شوربة فريك جزائرية|L|freekeh:180,lambs:80,chick:40,tom:60,onion:20|dz|Algerian chorba frik
1|شخشوخة بالدجاج (جزائرية)|L|baladi:100,chth:110,tomsauce:60,chick:40,onion:30,olive:8|dz|Chakhchoukha with chicken
0|بركوكس بالخضار|L|couscous:180,zuc:80,carrot:60,chick:50,tomsauce:50,olive:8|dz tn|Berkoukes with vegetables
0|مسمن بالشاي والجبن|B|msemen:90,white:30|dz tn|Msemen with cheese
0|رشتة ليبية بالدجاج|L|pasta:180,chth:110,chick:50,tomsauce:60,onion:30|ly|Libyan rishta with chicken
1|كسكسي ليبي باللحم|L|couscous:200,lambs:100,chick:40,carrot:60,tomsauce:50,olive:8|ly|Libyan couscous with lamb
0|شوربة ليبية بالشعرية|D|vermi:100,lambs:50,tomsauce:50,onion:20,baladi:60|ly|Libyan soup with vermicelli
0|بازين بالصلصة (ليبي)|L|bulgur:180,tomsauce:80,egg:50,potato:100,lambs:60|ly|Bazin with tomato sauce
0|عصيدة تمر بالسمن|B|dura:200,dates:30,ghee:6|ly sd mr|Asida with dates
1|لحم إبل مشوي مع أرز|L|camel:150,rice:150,salad:100|mr ae sa qa|Grilled camel meat with rice
1|كسكسي موريتاني بالجمل|L|couscous:200,camel:120,carrot:60,cab:60,olive:8|mr|Mauritanian couscous with camel meat
0|أرز بالسمك الموريتاني (تيبو)|L|rice:200,bouri:130,tomsauce:50,carrot:50,cab:50,oil:8|mr|Mauritanian fish rice
0|عصيدة سودانية بالملاح|L|dura:250,lambs:70,okra:60,tom:60,onion:20|sd|Sudanese asida with mullah stew
0|كسرة بملاح ويكة (بامية)|L|kisra:100,okra:120,beefl:70,tomsauce:40,onion:20|sd|Kisra with okra stew (mullah weika)
0|فول مدمس بالجبنة مع كسرة|B|ful:200,white:40,oil:8,kisra:50|sd|Sudanese ful with cheese
0|تسالي ولبن|S|peanut:50,milk:200|sd|Peanuts and milk
0|ملاح روب (لبن) مع عصيدة|L|dura:220,yog:150,beefl:60,tom:50|sd|Asida with yogurt stew
1|قراصة باللحم والطماطم|L|kisra:100,beefl:120,tomsauce:80,onion:30,oil:6|sd|Gurassa with meat and tomato
1|شية سودانية مع سلطة|L|lamb:130,salad:120,peanut:15,kisra:60|sd|Sudanese shaiyah (grilled meat) with salad
0|أرز بالموز والعدس (بارييس إيو موس)|L|rice:200,banana:100,beefl:60,onion:20|so|Rice with banana and meat (Somali bariis)
1|سقار صومالي باللحم مع أرز|L|beefl:130,rice:180,onion:30,pepper:50,oil:6|so dj|Somali suqaar (sauteed meat) with rice
0|أنجيرو بالعسل|B|anjero:120,honey:10,milk:150|so dj|Anjero with honey and milk
0|أنجيرو بالبيض والطماطم|B|anjero:100,egg:100,tom:60|so dj|Anjero with eggs and tomato
0|سقار دجاج مع سلطة|L|chth:150,rice:160,pepper:50,onion:20,salad:80|so|Chicken suqaar with salad
1|سمك مقلي بالأرز الجيبوتي|L|sbass:170,rice:170,tom:80,onion:30,lemon:10|dj|Djiboutian fish with rice
1|سكودهكاريس (أرز باللحم الجيبوتي)|L|rice:180,lambs:120,onion:30,tom:50,oil:6|dj|Skoudehkaris (Djiboutian spiced rice with lamb)
0|عصيدة الذرة بالسمك|L|dura:230,sbass:100,tom:50,onion:20|so dj|Sorghum porridge with fish
0|لحوح بالعسل واللبن|B|anjero:110,honey:10,yog:150|dj|Lahoh with honey and yogurt
0|كسافا بحليب جوز الهند|L|cassava:250,coconut:60,sbass:100|km|Cassava in coconut milk with fish
1|دجاج بحليب جوز الهند مع أرز|L|rice:170,chth:140,coconut:70,onion:30,tom:40|km|Comorian chicken in coconut milk with rice
1|سمك مشوي بالليمون مع أرز|L|sbass:180,rice:150,lemon:15,tom:60|km|Grilled fish with lemon and rice
0|موز مسلوق ولبن|S|banana:150,yog:150|km so|Boiled banana with yogurt
0|مكاترا (خبز الأرز) بالبيض|B|anjero:100,egg:100,coconut:20|km|Mkatra (rice bread) with eggs
`;
/* ===== الدول العربية + نظام الأكل حسب الدولة ===== */
const CN_LIST=[
{k:'eg',ar:'مصر',en:'Egypt',f:'🇪🇬',adj:'مصرية',adjE:'Egyptian',br:'عيش بلدي',bre:'Baladi bread'},
{k:'sa',ar:'السعودية',en:'Saudi Arabia',f:'🇸🇦',adj:'سعودية',adjE:'Saudi',br:'خبز التميس',bre:'Tamees bread'},
{k:'ae',ar:'الإمارات',en:'United Arab Emirates',f:'🇦🇪',adj:'إماراتية',adjE:'Emirati',br:'خبز الخمير',bre:'Khameer bread'},
{k:'kw',ar:'الكويت',en:'Kuwait',f:'🇰🇼',adj:'كويتية',adjE:'Kuwaiti',br:'خبز التنور',bre:'Tannour bread'},
{k:'qa',ar:'قطر',en:'Qatar',f:'🇶🇦',adj:'قطرية',adjE:'Qatari',br:'خبز الرقاق',bre:'Raqaq bread'},
{k:'bh',ar:'البحرين',en:'Bahrain',f:'🇧🇭',adj:'بحرينية',adjE:'Bahraini',br:'خبز التنور',bre:'Tannour bread'},
{k:'om',ar:'عُمان',en:'Oman',f:'🇴🇲',adj:'عُمانية',adjE:'Omani',br:'خبز الرخال',bre:'Rakhal bread'},
{k:'ye',ar:'اليمن',en:'Yemen',f:'🇾🇪',adj:'يمنية',adjE:'Yemeni',br:'خبز الملوج',bre:'Malooj bread'},
{k:'iq',ar:'العراق',en:'Iraq',f:'🇮🇶',adj:'عراقية',adjE:'Iraqi',br:'الصمون العراقي',bre:'Iraqi samoon bread'},
{k:'sy',ar:'سوريا',en:'Syria',f:'🇸🇾',adj:'سورية',adjE:'Syrian',br:'الخبز العربي',bre:'Arabic pita bread'},
{k:'lb',ar:'لبنان',en:'Lebanon',f:'🇱🇧',adj:'لبنانية',adjE:'Lebanese',br:'الخبز العربي',bre:'Arabic pita bread'},
{k:'jo',ar:'الأردن',en:'Jordan',f:'🇯🇴',adj:'أردنية',adjE:'Jordanian',br:'الخبز العربي',bre:'Arabic pita bread'},
{k:'ps',ar:'فلسطين',en:'Palestine',f:'🇵🇸',adj:'فلسطينية',adjE:'Palestinian',br:'خبز الطابون',bre:'Taboon bread'},
{k:'ly',ar:'ليبيا',en:'Libya',f:'🇱🇾',adj:'ليبية',adjE:'Libyan',br:'الخبز الليبي',bre:'Libyan bread'},
{k:'tn',ar:'تونس',en:'Tunisia',f:'🇹🇳',adj:'تونسية',adjE:'Tunisian',br:'الخبز التونسي',bre:'Tunisian bread'},
{k:'dz',ar:'الجزائر',en:'Algeria',f:'🇩🇿',adj:'جزائرية',adjE:'Algerian',br:'خبز الدار',bre:'Khobz ed-dar bread'},
{k:'ma',ar:'المغرب',en:'Morocco',f:'🇲🇦',adj:'مغربية',adjE:'Moroccan',br:'الخبز المغربي',bre:'Moroccan khobz'},
{k:'mr',ar:'موريتانيا',en:'Mauritania',f:'🇲🇷',adj:'موريتانية',adjE:'Mauritanian',br:'الخبز الموريتاني',bre:'Mauritanian bread'},
{k:'sd',ar:'السودان',en:'Sudan',f:'🇸🇩',adj:'سودانية',adjE:'Sudanese',br:'الكسرة',bre:'Kisra bread'},
{k:'so',ar:'الصومال',en:'Somalia',f:'🇸🇴',adj:'صومالية',adjE:'Somali',br:'خبز اللحوح',bre:'Lahoh bread'},
{k:'dj',ar:'جيبوتي',en:'Djibouti',f:'🇩🇯',adj:'جيبوتية',adjE:'Djiboutian',br:'خبز اللحوح',bre:'Lahoh bread'},
{k:'km',ar:'جزر القمر',en:'Comoros',f:'🇰🇲',adj:'قمرية',adjE:'Comorian',br:'الخبز القمري',bre:'Comorian bread'}];
const CN_GRP={GULF:['sa','ae','kw','qa','bh','om'],LEV:['sy','lb','jo','ps'],MAG:['ly','tn','dz','ma','mr']};
const cnCode=()=>(P&&P.cn&&CN_LIST.some(c=>c.k==P.cn))?P.cn:'eg';
const cnO=()=>CN_LIST.find(c=>c.k==cnCode());
const cnName=()=>LG=='en'?cnO().en:cnO().ar;
const cnTok=s=>{const o=new Set();s.trim().split(/\s+/).forEach(x=>{if(CN_GRP[x])CN_GRP[x].forEach(c=>o.add(c));else o.add(x)});return o};
const CN_WIDE='sa ae kw qa bh om ye sd sy lb ps jo iq ly';
const CN_RULES=[
[/كشري|حواوشي|بلطي|بوري|داود باشا|مشلتت|عسل أسود|بسطرمة|بليلة|اسكندراني|صيادية|عدس بجبة|مهلبية|جمبري جاري|كباب حلة|معمر|لسان عصفور|حمام محشي|فينو/,'eg'],
[/فول(?! سوداني)/,'eg '+CN_WIDE],
[/طعمية|فلافل/,'eg sd ye ps lb sy jo'],
[/ملوخية/,'eg sd ly tn sy lb ps jo'],
[/بيصارة/,'eg ma ly'],
[/محشي|ورق عنب/,'eg LEV iq'],
[/مجدرة/,'eg LEV iq ye'],
[/طاجن/,'eg ma dz tn ly mr']];
NF_RECS.forEach((r,i)=>{r.en=NF_REC_EN[i]||r.name;r.cn=null;for(const [rx,tk] of CN_RULES){if(rx.test(r.name)){r.cn=cnTok(tk);r.old=1;break}}});
Object.keys(NF_ING).forEach(k=>{NF_ING[k].en=NF_ING_EN[k]||NF_ING[k].n});
NF_ING_NEW_RAW.trim().split('\n').forEach(l=>{const a=l.split('|');NF_ING[a[0]]={n:a[1],e:a[2],k:+a[3],p:+a[4],c:+a[5],f:+a[6],fb:+a[7],as:+a[8],na:+a[9],t:(a[10]||'').trim().split(' ').filter(Boolean),en:a[11]}});
NF_REC_NEW_RAW.trim().split('\n').forEach(l=>{const a=l.split('|');const r=nfMk(a.slice(0,4).join('|'),NF_RECS.length);r.en=a[5];r.cn=cnTok(a[4]);r.nw=1;NF_RECS.push(r)});
function cnAr(s){if(cnCode()=='eg')return s;return s.replace(/فراخ/g,'دجاج').replace(/لحمة/g,'لحم').replace(/عيش بلدي/g,cnO().br).replace(/عيش (شامي|فينو|أسمر)/g,'خبز $1').replace(/عيش/g,'خبز')}
function nfName(r){let s=LG=='en'?(r.en||r.name):r.name;s=s.replace(/\{خبز\}/g,cnO().br).replace(/\{bread\}/g,cnO().bre);return LG=='en'?s:cnAr(s)}
function nfIng(k){const d=NF_ING[k];if(k=='baladi')return LG=='en'?cnO().bre:cnO().br;return LG=='en'?(d.en||d.n):cnAr(d.n)}
const nfCnOK=r=>!r.cn||r.cn.has(cnCode());
Object.assign(T.ar,{cn:'بلدك (الدولة العربية)',cn_n:'نظام أكلك كله بيتغير حسب الدولة اللي بتختارها.'});
Object.assign(T.en,{cn:'Your country (Arab countries)',cn_n:'Your whole food system changes to match the country you pick.'});
let FB0=null,LAB0=null,LABT0=null;
function cnApply(){
 if(typeof FOOD_BASE==='undefined')return;
 if(FB0===null){FB0=FOOD_BASE.length;FOOD_BASE.forEach(f=>{f[8]=f[6];TRX[f[0]]=f[1]})}
 FOOD_BASE.length=FB0;const c=cnCode(),o=cnO();
 if(LAB0===null){LAB0=LAB_MEALS.map(x=>x.slice());LABT0=LAB_TWIN.map(x=>x.slice())}
 LAB_MEALS.length=0;LAB0.forEach(x=>LAB_MEALS.push(x.slice()));LAB_TWIN.length=0;LABT0.forEach(x=>LAB_TWIN.push(x.slice()));L.d=0;
 FOOD_BASE.forEach(f=>{f[6]=(f[8]=='أكلات مصرية'&&c!='eg')?'أكلات عربية':f[8]});
 TRX['أكلات عربية']='Popular Arab dishes';
 if(c!='eg'){const cat='أكلات '+o.adj;TRX[cat]=o.adjE+' dishes';FOOD_HUE[cat]=12;
  const dl=[];
  NF_RECS.filter(r=>r.nw&&r.cn&&r.cn.has(c)).forEach(r=>{let g=0,k=0,p=0,cb=0,f=0;r.items.forEach(i=>{if(i.k=='salt')return;const d=NF_ING[i.k],q=i.g/100;g+=i.g;k+=d.k*q;p+=d.p*q;cb+=d.c*q;f+=d.f*q});
   const en=(()=>{const L=LG;LG='en';const x=nfName(r);LG=L;return x})(),arN=(()=>{const L=LG;LG='ar';const x=nfName(r);LG=L;return x})();
   if(FOOD_BASE.some(x=>x[0]==arN))return;
   FOOD_BASE.push([arN,en,Math.round(k/g*100),+(p/g*100).toFixed(1),+(cb/g*100).toFixed(1),+(f/g*100).toFixed(1),cat,0,cat]);
   TRX[arN]=en;FOOD_EMO[arN]=r.em[0]||'🍽️';FOOD_NOPHOTO.add(arN);
   FOOD_SERVINGS[arN]=[['نصف حصة',Math.round(g/2)],['حصة كاملة',Math.round(g)]];
   dl.push({r,arN,en,g,k:k/g*100,p:p/g*100,c:cb/g*100,f:f/g*100})});
  /* تحليل الأكل: أكلات الدولة بدل المصرية */
  dl.sort((a,b)=>(a.r.slot==1?0:a.r.slot==3?1:a.r.slot==0?2:3)-(b.r.slot==1?0:b.r.slot==3?1:b.r.slot==0?2:3));
  dl.slice(0,12).forEach((d,j)=>{const idx=j<4?15+j:LAB_MEALS.length;const tn=d.arN+' بنسخة أخف';
   LAB_MEALS[idx]=[d.r.em[0]||'🍽️',d.arN,Math.round(d.k),+d.p.toFixed(1),+d.c.toFixed(1),+d.f.toFixed(1),'طبق',Math.round(Math.min(450,Math.max(200,d.g)))];
   LAB_TWIN[idx]=[tn,Math.round(d.k*.8),+(d.p*1.05).toFixed(1),+(d.c*.9).toFixed(1),+(d.f*.6).toFixed(1)];
   TRX[tn]=d.en+' (lighter version)'})
  }
 if(c!='eg'){LAB_MEALS.forEach(x=>{const n=cnAr(x[1]);if(n!=x[1]){if(TRX[x[1]])TRX[n]=TRX[x[1]];x[1]=n}});LAB_TWIN.forEach(x=>{const n=cnAr(x[0]);if(n!=x[0]){if(TRX[x[0]])TRX[n]=TRX[x[0]];x[0]=n}})}
 if(foodCat!='الكل'&&!FOOD_BASE.some(f=>f[6]==foodCat))foodCat='الكل';
 if(foodSelected>=FOOD_BASE.length)foodSelected=0;
 trAuto();trBuild()}

const NF_DIS={
 dm:{ar:'سكر (السكري)',en:'Diabetes',e:'🩸',ban:['sw'],av:'السكر الأبيض والعسل والتمر والزبيب والحلويات والعصائر، والنشويات الكتير في الوجبة الواحدة'},
 htn:{ar:'ضغط مرتفع',en:'High blood pressure',e:'🫀',ban:['sl','pr'],av:'المخللات والجبنة المملحة والزيتون والبسطرمة والسجق والمعلبات المالحة (والملح متخفض للنص في كل وصفاتك)'},
 heart:{ar:'القلب والكوليسترول',en:'Heart / cholesterol',e:'❤️',ban:['fr','gh','og','pr','hf','sl'],av:'المقليات والسمنة والكبدة والأحشاء واللحوم المصنعة والجبن الدسمة والقشطة'},
 kid:{ar:'الكلى',en:'Kidney disease',e:'🫘',ban:['sl','pr','og','kh'],av:'الأكل المالح والمصنع والكبدة والأكلات الغنية بالبوتاسيوم (موز، بطاطس، صلصة طماطم كتير، أفوكادو، تمر، سبانخ) — اتبع تعليمات دكتور الكلى'},
 gout:{ar:'النقرس (حمض يوريك)',en:'Gout',e:'🦶',ban:['pu','og','sh'],av:'الكبدة والأحشاء والسردين والماكريل والجمبري والمأكولات البحرية'},
 liver:{ar:'كبد دهني',en:'Fatty liver',e:'🫁',ban:['fr','sw','gh','hf','pr'],av:'المقليات والسكريات والسمنة والدهون المشبعة واللحوم المصنعة'},
 ibs:{ar:'قولون عصبي',en:'IBS',e:'🌀',ban:['gs','fr','sp'],av:'البقوليات (فول/عدس/حمص) والكرنب والقرنبيط والبصل بكمية كبيرة والمقليات والحار'},
 gerd:{ar:'حموضة / ارتجاع',en:'Acid reflux',e:'🔥',ban:['fr','sp','ac','hf'],av:'المقليات والحار والطماطم والبصل بكمية والحمضيات والدهون العالية'},
 lac:{ar:'حساسية اللاكتوز',en:'Lactose intolerance',e:'🥛',ban:['dy'],av:'اللبن والزبادي والجبن والقشطة والزبدة'},
 cel:{ar:'حساسية الجلوتين (سيلياك)',en:'Celiac / gluten',e:'🌾',ban:['gl'],av:'القمح والعيش والمكرونة والشوفان والفريك والبرغل والشعرية'},
 fav:{ar:'أنيميا الفول (G6PD)',en:'Favism (G6PD)',e:'🫘',ban:['fv'],av:'الفول والطعمية والبيصارة وأي أكل فيه فول'},
 anm:{ar:'أنيميا نقص حديد',en:'Iron-deficiency anemia',e:'🩸',ban:[],av:'(مفيش ممنوعات — بنقدملك وجبات أغنى بالحديد: كبدة، لحمة، عدس، ملوخية، سبانخ)'},
 alnut:{ar:'حساسية مكسرات وفول سوداني',en:'Nut allergy',e:'🥜',ban:['nt'],av:'الفول السوداني واللوز والجوز والكاجو والفستق'},
 alegg:{ar:'حساسية البيض',en:'Egg allergy',e:'🥚',ban:['eg'],av:'البيض بكل أشكاله'},
 alfish:{ar:'حساسية سمك وبحريات',en:'Fish / seafood allergy',e:'🐟',ban:['fs','sh'],av:'الأسماك والجمبري والكاليماري'},
 alses:{ar:'حساسية سمسم وطحينة',en:'Sesame allergy',e:'🥣',ban:['ss'],av:'الطحينة والحمص بالطحينة وبابا غنوج'}
};
const NF_SLOTN=['فطار','غداء','سناك','عشاء'];
const NF_SLOTE=['🌅','🍛','🍌','🌙'];
function nfDis(p){return (p&&Array.isArray(p.dis)?p.dis:[]).filter(k=>NF_DIS[k])}
function nfLim(p,c){
 const d=nfDis(p);let sug=Math.round(c.k*.05/4);sug=Math.min(sug,40);
 if(d.includes('dm'))sug=Math.min(sug,10);else if(d.includes('liver')||d.includes('heart'))sug=Math.min(sug,20);
 sug=Math.max(sug,8);
 let na=(+p.act>=1.725)?2300:2000;const red=d.includes('htn')||d.includes('heart')||d.includes('kid');
 if(red)na=1500;
 return {sug,na,salt:+(na*2.54/1000).toFixed(1),fb:Math.round(c.k/1000*14),red,sf:red?.5:.65,dis:d}}
function nfHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function nfRng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function nfDayInfo(dt){dt=dt||new Date();const days=Math.floor(Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate())/86400000);return {w:Math.floor((days-2)/7),d:((days-2)%7+7)%7}}
function nfEvalRec(r,slot,p,c,L,strict){
 const dis=L.dis;
 for(const k of dis)for(const tg of NF_DIS[k].ban)if(r.tags.has(tg))return null;
 const target=c.k*NF_SHARE[slot],f=target/r.kcal;
 const na=(r.na-r.nas*(1-L.sf))*f,as=r.as*f;
 if(strict){
  if(f<.55||f>(slot==2?2.6:2.2))return null;
  if(na>L.na*NF_SHARE[slot]*1.4)return null;
  if(as>Math.max(4,L.sug*NF_SHARE[slot]*1.6))return null;
  if(dis.includes('dm')&&r.c*4/r.kcal>.56)return null}
 const P=r.p*f,need=c.pr*NF_SHARE[slot];
 let sc=Math.abs(Math.log(f))*.7+Math.max(0,(need-P)/need)*.9;
 if(dis.includes('anm')&&r.tags.has('ir'))sc-=.4;
 return {r,f,sc,k:target,p:P,c:r.c*f,fat:r.f*f,fb:r.fb*f,na,as}}
const NF_CACHE={};
function nfPools(p,c){
 const L=nfLim(p,c),tier=Math.max(0,NF_TIERS.indexOf(p.cl));const wk=nfDayInfo().w;
 const key=[p.sx,p.a,p.h,p.w,p.goal,p.cl,p.act,L.dis.join(','),c.k,wk,cnCode()].join('|');
 if(NF_CACHE.key===key)return NF_CACHE.v;
 const pools=[0,1,2,3].map(s=>{
  const all=NF_RECS.filter(r=>(r.tier==tier||(r.nw&&Math.abs(r.tier-tier)<=1))&&r.slot==s&&nfCnOK(r));
  let ev=all.map(r=>nfEvalRec(r,s,p,c,L,true)).filter(Boolean),relaxed=false;
  if(ev.length<5){ev=all.map(r=>nfEvalRec(r,s,p,c,L,false)).filter(Boolean);relaxed=true}
  const rng=nfRng(nfHash(key+'|'+s));ev.forEach(e=>e.j=e.sc+rng()*.6-(e.r.cn&&e.r.nw?100:0));
  ev.sort((a,b)=>a.j-b.j);return {ev,total:all.length,relaxed}});
 const v={L,tier,pools};NF_CACHE.key=key;NF_CACHE.v=v;return v}
let NF_SW={w:-1,s:{}};try{const x=JSON.parse(localStorage.getItem('forma_nf_sw')||'null');if(x&&x.s)NF_SW=x}catch(e){}
function nfSwKey(d,s){const w=nfDayInfo().w;if(NF_SW.w!==w)NF_SW={w,s:{}};return d+'_'+s}
function nfPick(pl,d,s){const pool=pl.pools[s].ev;if(!pool.length)return null;const k=nfSwKey(d,s);return pool[(d+(NF_SW.s[k]||0))%pool.length]}
function nfSwap(d,s){try{const t0=formaTicks[labToday()];if(t0&&t0[s]){delete t0[s];tkSave()}}catch(e){}const k=nfSwKey(d,s);NF_SW.s[k]=(NF_SW.s[k]||0)+1;try{localStorage.setItem('forma_nf_sw',JSON.stringify(NF_SW))}catch(e){}render()}
function nfDayMeals(p,c,d){const pl=nfPools(p,c),L=pl.L;
 const idx=[0,1,2,3].map(s=>{const k=nfSwKey(d,s);return d+(NF_SW.s[k]||0)});
 const get=s=>{const pool=pl.pools[s].ev;return pool.length?pool[idx[s]%pool.length]:null};
 for(let it=0;it<8;it++){const ms=[0,1,2,3].map(get),tot=nfDayTotals(ms);
  const overNa=tot.na>L.na*1.08,overSu=tot.as>L.sug*1.1;if(!overNa&&!overSu)break;
  const key=overNa?'na':'as';let best=-1,bv=-1;ms.forEach((e,s)=>{if(e&&e[key]>bv){bv=e[key];best=s}});
  if(best<0)break;const pool=pl.pools[best].ev,cur=ms[best];let moved=false;
  for(let j=1;j<pool.length;j++){const cand=pool[(idx[best]+j)%pool.length];if(cand[key]<cur[key]*.8){idx[best]+=j;moved=true;break}}
  if(!moved)break}
 return [0,1,2,3].map(get)}
function nfDayTotals(ms){return ms.reduce((a,e)=>e?{k:a.k+e.k,p:a.p+e.p,c:a.c+e.c,f:a.f+e.fat,fb:a.fb+e.fb,as:a.as+e.as,na:a.na+e.na}:a,{k:0,p:0,c:0,f:0,fb:0,as:0,na:0})}
function nfGram(g){return g>=50?Math.round(g/5)*5:Math.round(g)}
function nfIngChips(e,L){return e.r.items.filter(i=>i.k!='salt').map(i=>({t:nfIng(i.k)+' '+nfGram(i.g*e.f)+nfT('جم','g')})).concat(e.r.sg>0?[{t:'🧂 '+nfT('ملح','Salt')+' '+(e.r.sg*e.f*L.sf).toFixed(1)+nfT(' جم',' g')}]:[])}
function nfTodayLines(){const c=calc(P),ms=nfDayMeals(P,c,nfDayInfo().d);return ms.map((e,i)=>NF_SLOTN[i]+': '+(e?nfName(e.r):'—'))}
function nfProfExtra(){const d=nfDis(P);return ` البلد: ${cnO().ar} — اقترح أكلات وأطعمة معروفة ومتاحة في ${cnO().ar} واحترم أكل أهلها.`+(d.length?` الحالات الصحية: ${d.map(k=>NF_DIS[k].ar).join('، ')} — راعِها بدقة وما تقترحش أكل ممنوع عليها.`:'')}

/* ===== NF: واجهة الأمراض / السكر والملح / مكتبة الوصفات ===== */
Object.assign(T.ar,{dis_t:'حالة صحية أو حساسية؟',dis_opt:'(اختياري)',dis_n:'اختار اللي ينطبق عليك (ممكن أكتر من واحدة). هنشيل من خطتك أي أكل ممنوع عليك وهنظبط السكر والملح.'});
Object.assign(T.en,{dis_t:'Health condition or allergy?',dis_opt:'(optional)',dis_n:'Pick whatever applies. Restricted foods are removed from your plan and sugar/salt are tuned.'});
const nfEsc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nfT=(a,b)=>LG=='en'?b:a;
function nfDisForm(p){const sel=new Set((p&&p.dis)||[]);
 return `<details class=dis-box ${sel.size?'open':''}><summary>🩺 ${t('dis_t')} <small>${t('dis_opt')}</small>${sel.size?`<em class=dis-n>${sel.size}</em>`:''}</summary><p class=note>${t('dis_n')}</p><div class=dis-grid>${Object.keys(NF_DIS).map(k=>`<label class=dis-chip><input type=checkbox class=dis-cb value=${k} ${sel.has(k)?'checked':''}><span>${NF_DIS[k].e} ${LG=='en'?NF_DIS[k].en:NF_DIS[k].ar}</span></label>`).join('')}</div></details>`}
function nfBar(label,val,max,unit,isMin){const pc=Math.min(100,Math.round(val/max*100)),over=!isMin&&val>max*1.08,low=isMin&&val<max*.7;
 return `<div class="nf-bar${over?' over':''}${low?' low':''}"><div class=nf-bt><b>${label}</b><span>${val<10?val.toFixed(1):Math.round(val)} / ${isMin?'≥ ':'≤ '}${max} ${unit}</span></div><div class=nf-bg><i style="width:${pc}%"></i></div></div>`}
function nfLimHtml(c,L,tot){
 return `<div class=nf-lim><div class=nf-lim-h>🎯 ${nfT('حدودك اليومية للصحة الكاملة','Your daily health limits')}</div>`
 +nfBar('🍬 '+nfT('سكر مضاف','Added sugar'),tot.as,L.sug,nfT('جم','g'))
 +nfBar('🧂 '+nfT('ملح','Salt'),tot.na*2.54/1000,L.salt,nfT('جم','g'))
 +nfBar('🌾 '+nfT('ألياف','Fiber'),tot.fb,L.fb,nfT('جم','g'),true)
 +`<p class=nf-note>${nfT(`الملح ${L.salt} جم = صوديوم ${L.na} مجم.`,`${L.salt} g salt = ${L.na} mg sodium.`)} ${L.red?nfT('الملح في كل وصفاتك متخفض للنص.','Salt is halved in all your recipes.'):nfT('وصفاتك بملح خفيف.','Recipes use light salt.')}</p></div>`}
let formaTicks={};try{formaTicks=JSON.parse(localStorage.getItem('forma_meal_ticks')||'{}')}catch(e){formaTicks={}}
function tkSave(){try{localStorage.setItem('forma_meal_ticks',JSON.stringify(formaTicks))}catch(e){}}
function tkMeals(key){return Object.values(formaTicks[key||labToday()]||{})}
function dayIntake(key){const a=formaMeals.filter(x=>x.day===key).concat(tkMeals(key));return a.reduce((t,x)=>({k:t.k+(+x.k||0),p:t.p+(+x.p||0),c:t.c+(+x.c||0),f:t.f+(+x.f||0)}),{k:0,p:0,c:0,f:0})}
function nfTick(s){try{const key=labToday(),c=calc(P),di=nfDayInfo(),e=nfDayMeals(P,c,di.d)[s];if(!e)return;const d=formaTicks[key]=formaTicks[key]||{};if(d[s])delete d[s];else d[s]={k:+e.k,p:+e.p,c:+e.c,f:+e.fat,n:nfName(e.r)};tkSave();render()}catch(err){console.warn(err)}}
/* ===== مواعيد الأكل + تذكيرات التقويم ===== */
const MT_DEF=['08:00','14:00','17:00','20:30','23:00'];
let formaMT=MT_DEF.slice();try{const x=JSON.parse(localStorage.getItem('forma_meal_times')||'null');if(Array.isArray(x)&&x.length==5)formaMT=x}catch(e){}
function mtSet(i,v){if(!/^\d\d:\d\d$/.test(v))return;formaMT[i]=v;try{localStorage.setItem('forma_meal_times',JSON.stringify(formaMT))}catch(e){}}
function nfTimesHtml(){const rows=[...NF_SLOTN.map((n,i)=>[NF_SLOTE[i],n]),['😴','النوم']];
 return `<section class="card mt-times"><h2>⏰ مواعيد أكلك</h2><p class="note" style="margin-top:0">اضبط ميعاد كل وجبة، وبعدين ضيفها لتقويم موبايلك فيفكّرك بصوت وإشعار كل يوم حتى لو الموقع مقفول.</p>${rows.map((r,i)=>`<label class="mt-row"><span>${r[0]} ${r[1]}</span><input type="time" value="${formaMT[i]}" onchange="mtSet(${i},this.value)"></label>`).join('')}<button class="btn" style="width:100%;margin-top:12px" onclick="mtExport()">📅 ضيف التذكيرات لتقويم الموبايل</button><p class="note" id="mt-msg" style="text-align:center;margin:8px 0 0">هيتسجّلوا كتذكيرات يومية متكررة. لو غيّرت المواعيد ابعتهم تاني وهيتحدّثوا.</p></section>`}
function mtExport(){
 const pad=n=>String(n).padStart(2,'0'),now=new Date(),d0=now.getFullYear()+pad(now.getMonth()+1)+pad(now.getDate()),stamp=d0+'T'+pad(now.getHours())+pad(now.getMinutes())+'00';
 const names=NF_SLOTN.concat(['النوم']),emo=NF_SLOTE.concat(['😴']),L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Forma//Meals//AR','CALSCALE:GREGORIAN','X-WR-CALNAME:مواعيد فورمة'];
 names.forEach((n,i)=>{const [h,m]=formaMT[i].split(':'),end=pad((+h+(i==4?0:0))%24)+m,t=h+m+'00',dur=i==4?'PT30M':'PT30M';
  L.push('BEGIN:VEVENT','UID:forma-reminder-'+i+'@forma.app','DTSTAMP:'+stamp,'DTSTART:'+d0+'T'+t,'DURATION:'+dur,'RRULE:FREQ=DAILY','SUMMARY:'+emo[i]+' '+(i==4?'ميعاد النوم':'ميعاد '+n)+' - فورمة',
   'DESCRIPTION:'+(i==4?'وقت النوم، العضلة بتتبني وإنت نايم 💪':'علّم وجبتك في فورمة وخلّي سعراتك على المسار 💪'),
   'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+emo[i]+' '+(i==4?'ميعاد النوم':'ميعاد '+n),'TRIGGER:PT0M','END:VALARM','END:VEVENT')});
 L.push('END:VCALENDAR');const txt=L.join('\r\n')+'\r\n',msg=$('#mt-msg');
 const ok=m=>{if(msg)msg.textContent=m};
 try{const f=new File([txt],'forma-meals.ics',{type:'text/calendar'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'مواعيد فورمة'}).then(()=>ok('✅ اختار «تقويم» أو «Calendar» عشان تضيفهم.')).catch(()=>dl())}else dl()}catch(e){dl()}
 function dl(){try{const u=URL.createObjectURL(new Blob([txt],{type:'text/calendar;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download='forma-meals.ics';document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},4000);ok('✅ اتحمّل الملف. افتحه واختار «إضافة الكل» للتقويم.')}catch(e){ok('⚠️ مقدرتش أجهّز الملف على المتصفح ده، جرّب تفتح الموقع من Safari أو Chrome.')}}
}
function nfMealCard(e,s,d,tk,L){
 const k=MEAL_TIER[tk]?tk:'mid';
 if(!e)return `<article class="nutrition-meal tier-${k}"><div class=nutrition-meal-info><b>${NF_SLOTE[s]} ${NF_SLOTN[s]}</b><div class=mt-chips><span>${nfT('مفيش وصفة مناسبة لحالتك في الخانة دي — استشر أخصائي تغذية','No suitable recipe for your condition here — consult a dietitian')}</span></div></div></article>`;
 const emo=e.r.em.map(x=>`<i>${x}</i>`).join('');
 const chips=nfIngChips(e,L).map(x=>`<span>${nfEsc(x.t)}</span>`).join('');
 return `<article class="nutrition-meal tier-${k}"><span class=nutrition-meal-icon><span class=mt-emo>${emo}</span></span><div class=nutrition-meal-info><b>${NF_SLOTE[s]} ${NF_SLOTN[s]} — ${nfEsc(nfName(e.r))}</b><em class=nf-m>${Math.round(e.k)} ${t('kcal')} • ${Math.round(e.p)}g ${t('prot')} • ${Math.round(e.c)}g ${t('carb')} • ${Math.round(e.fat)}g ${t('fat')}</em><div class=nf-q><span>🍬 ${e.as.toFixed(1)}${nfT('جم سكر','g sugar')}</span><span>🧂 ${(e.na*2.54/1000).toFixed(1)}${nfT('جم ملح','g salt')}</span><span>🌾 ${Math.round(e.fb)}${nfT('جم ألياف','g fiber')}</span></div><div class=mt-chips>${chips}</div></div><button class="nf-ck ${((formaTicks[labToday()]||{})[s])?'on':''}" onclick="nfTick(${s})" aria-label="تم">${((formaTicks[labToday()]||{})[s])?'✓':''}</button><button class=nf-sw onclick="nfSwap(${d},${s})" aria-label="swap">🔄</button></article>`}
function nfAvoidHtml(L){if(!L.dis.length)return '';
 return `<section class="card nf-avoid"><h2>🚫 ${nfT('اتشال من خطتك','Removed from your plan')}</h2>${L.dis.map(k=>`<p><b>${NF_DIS[k].e} ${LG=='en'?NF_DIS[k].en:NF_DIS[k].ar}:</b> ${NF_DIS[k].av}</p>`).join('')}<p class=note>${nfT('التطبيق إرشادي ومش بديل عن الطبيب أو أخصائي التغذية.','This app is guidance only, not a substitute for your doctor or dietitian.')}</p></section>`}
function nfFoodTab(){
 const c=calc(P),pl=nfPools(P,c),L=pl.L,di=nfDayInfo(),tk=P.cl,D=DAYS[LG]||DAYS.ar;
 const ms=nfDayMeals(P,c,di.d),tot=nfDayTotals(ms),mt=MEAL_TIER[tk]||MEAL_TIER.mid;
 const okN=pl.pools.reduce((a,x)=>a+x.ev.length,0),allN=pl.pools.reduce((a,x)=>a+x.total,0);
 return `<section class=nutrition-hero><div class=nutrition-title><span>🥗</span><div><h2>${nfT('تفاصيل التغذية','Nutrition details')}</h2><p>${nfT('خطتك اليومية وأرقامك الغذائية','Your daily plan and numbers')} • ${cnO().f} ${cnName()}</p></div></div><div class=nutrition-macros><div><b>${c.k}</b><span><img loading="lazy" decoding="async" class=mi src="${ICO.fire}" alt=""> ${nfT('سعرات','kcal')}</span></div><div><b>${c.pr}g</b><span><img loading="lazy" decoding="async" class=mi src="${ICO.arm}" alt=""> ${t('prot')}</span></div><div><b>${c.c}g</b><span><img loading="lazy" decoding="async" class=mi src="${ICO.wheat}" alt=""> ${t('carb')}</span></div><div><b>${c.f}g</b><span><img loading="lazy" decoding="async" class=mi src="${ICO.drop}" alt=""> ${t('fat')}</span></div></div><p class=nutrition-note>💧 BMI: ${c.bmi} <i>•</i> ${nfT('احتياج المياه التقديري','Estimated water')}: ${c.wt} ${nfT('لتر يوميًا','L/day')}</p>${nfLimHtml(c,L,tot)}${L.dis.length?`<div class=nf-dis-row>${L.dis.map(k=>`<span>${NF_DIS[k].e} ${LG=='en'?NF_DIS[k].en:NF_DIS[k].ar}</span>`).join('')}</div>`:''}</section>`
 +nfTimesHtml()
 +`<section class="nutrition-meals mt-${MEAL_TIER[tk]?tk:'mid'}"><div class=nutrition-section-head><h2>📋 ${nfT('وجباتك','Your meals')} <small class=nf-day>${D[di.d]}</small></h2><span class=mt-pill>${mt.ic} ${mt.pill}</span></div>${ms.map((e,s)=>nfMealCard(e,s,di.d,tk,L)).join('')}<p class=nf-foot>${nfT(`إجمالي اليوم: ${Math.round(tot.k)} سعرة • ${Math.round(tot.p)}g بروتين • ${Math.round(tot.c)}g كارب • ${Math.round(tot.f)}g دهون. الوجبات بتتغير كل يوم وكل أسبوع، وبتتظبط على سعراتك وحالتك. 🔄 غيّر أي وجبة.`,`Day total: ${Math.round(tot.k)} kcal • ${Math.round(tot.p)}g protein. Meals rotate daily and are tuned to you. Tap 🔄 to swap.`)}</p></section>`
 +nfAvoidHtml(L)
 +`<button class=nutrition-week-btn onclick=weekPlan()>📅 ${nfT('جدول أسبوع كامل','Full weekly plan')} <span>‹</span></button><button class="btn s" onclick="go('recipes')">📖 ${nfT(`مكتبة الوصفات (${okN} من ${allN} مناسبين لك)`,`Recipe library (${okN} of ${allN} fit you)`)}</button><button class="btn s" onclick="go('foods')">📚 ${nfT('افتح موسوعة فورمة الغذائية','Open the Forma food library')}</button>`}
let nfLibSlot=0;
function nfLibHtml(){
 const c=calc(P),pl=nfPools(P,c),L=pl.L,tk=P.cl,s=nfLibSlot,pool=pl.pools[s];
 const tabs=NF_SLOTN.map((n,i)=>`<button class="food-cat ${i==s?'on':''}" onclick="nfLibSlot=${i};render()">${NF_SLOTE[i]} ${n} <small>${pl.pools[i].ev.length}</small></button>`).join('');
 const list=pool.ev.slice().sort((a,b)=>a.sc-b.sc).map(e=>{const k=MEAL_TIER[tk]?tk:'mid';return `<article class="nutrition-meal tier-${k}"><span class=nutrition-meal-icon><span class=mt-emo>${e.r.em.map(x=>`<i>${x}</i>`).join('')}</span></span><div class=nutrition-meal-info><b>${nfEsc(nfName(e.r))}</b><em class=nf-m>${Math.round(e.k)} ${t('kcal')} • ${Math.round(e.p)}g ${t('prot')} • ${Math.round(e.c)}g ${t('carb')} • ${Math.round(e.fat)}g ${t('fat')}</em><div class=nf-q><span>🍬 ${e.as.toFixed(1)}</span><span>🧂 ${(e.na*2.54/1000).toFixed(1)}</span><span>🌾 ${Math.round(e.fb)}</span></div><div class=mt-chips>${nfIngChips(e,L).map(x=>`<span>${nfEsc(x.t)}</span>`).join('')}</div></div></article>`}).join('');
 return `<section class=nutrition-hero><div class=nutrition-title><span>📖</span><div><h2>${nfT('مكتبة الوصفات ال'+cnO().adj,cnO().adjE+' recipe library')}</h2><p>${nfT(`وصفات طبقتك (${(MEAL_TIER[tk]||MEAL_TIER.mid).pill}) — مقاسة على سعراتك وحالتك`,'Your tier recipes, sized to your calories and condition')}</p></div></div><div class=food-categories>${tabs}</div></section><section class="nutrition-meals mt-${MEAL_TIER[tk]?tk:'mid'}">${list||`<p class=note>${nfT('مفيش وصفات مناسبة لحالتك هنا.','No fitting recipes here.')}</p>`}</section><button class="btn s" onclick="go('food')">‹ ${nfT('رجوع للتغذية','Back to nutrition')}</button>`}
function weekLocal(){const c=calc(P),pl=nfPools(P,c),L=pl.L,D=DAYS[LG]||DAYS.ar;let o=`**${t('wk_t',{k:c.k,p:c.pr,c:c.c,f:c.f})}**\n`;
 for(let d=0;d<7;d++){const ms=nfDayMeals(P,c,d),tot=nfDayTotals(ms);o+=`\n**${D[d]}** — ${Math.round(tot.k)} ${t('kcal')} | 🍬 ${tot.as.toFixed(0)}${nfT('جم','g')} | 🧂 ${(tot.na*2.54/1000).toFixed(1)}${nfT('جم','g')}\n`;
  ms.forEach((e,s)=>{o+=`• ${NF_SLOTN[s]}: ${e?nfName(e.r)+' ('+Math.round(e.k)+' '+t('kcal')+' / '+Math.round(e.p)+'g '+t('prot')+')':'—'}\n`})}
 return o+`\n${nfT(`حد السكر المضاف ${L.sug} جم والملح ${L.salt} جم يوميًا.`,`Daily limits: ${L.sug} g added sugar, ${L.salt} g salt.`)}\n${t('wk_n')}`}

const MEAL_TIER={
 low:{ic:'🥉',pill:'خطة اقتصادية',tag:'ميزانية ذكية'},
 mid:{ic:'🥈',pill:'خطة متوازنة',tag:'توازن وجودة'},
 hi:{ic:'🥇',pill:'خطة بريميوم',tag:'أعلى جودة'}};
const MEAL_EMO={
 low:[['🫘','🥚','🫓'],['🍚','🍗','🥗'],['🥛','🍌','🥜'],['🥚','🧀','🥬']],
 mid:[['🥣','🥚','🍌'],['🍗','🍚','🥗'],['🥛','🍓','🥜'],['🐟','🥩','🥦']],
 hi:[['🍳','🥑','🍞'],['🥩','🍠','🥗'],['🥤','💪','🌰'],['🍗','🌾','🥦']]};
function mealCardHtml(m,i,tk,c,sp,names){
 const T=MEAL_TIER[tk]||MEAL_TIER.mid,k=MEAL_TIER[tk]?tk:'mid';
 const parts=String(m).replace(/^[^:：]*[:：]\s*/,'').split(/\s*\+\s*/).filter(Boolean);
 const vis=(k==='low'&&typeof MEALIMG!=='undefined'&&MEALIMG[i])?`<img loading="lazy" decoding="async" src="${MEALIMG[i]}" alt="">`
  :`<span class=mt-emo>${(MEAL_EMO[k][i]||['🍽️']).map(e=>`<i>${e}</i>`).join('')}</span>`;
 return `<article class="nutrition-meal tier-${k}"><span class=nutrition-meal-icon>${vis}</span><div class=nutrition-meal-info><b>${names[i]||'وجبة'} <em>${Math.round(c.k*sp[i])} سعرة • ${Math.round(c.pr*sp[i])}g بروتين</em></b><div class=mt-chips>${parts.map(p=>`<span>${p}</span>`).join('')}</div></div><span class=mt-badge>${T.ic}</span></article>`}
const nm=e=>LG=='en'?e.en:e.n,gn=g=>LG=='en'&&GN[g]?GN[g]:g,eq=e=>LG=='en'&&EQ[e]?EQ[e]:e,tr=(m,k)=>LG=='en'&&m[k]?m[k]:k;

/* ===== شرح التمارين: العضلات ~ طريقة الأداء ~ الأخطاء الشائعة ===== */
const TP={
bp:[`الصدر، الكتف الأمامي، الترايسبس~نام على البنش وشد كتفك للخلف ولتحت وثبّت قدميك على الأرض. انزل بالوزن ببطء لحد الصدر، وبعدين ادفعه لفوق لحد فرد الدراع من غير قفل عنيف للكوع.~رفع الحوض عن البنش|ارتداد الوزن على الصدر|فتح الكوع 90° بعيد عن الجسم (بيجهد الكتف)|مدى حركة ناقص|وزن تقيل من غير حد يساعدك`,
`Chest, front delts, triceps~Lie on the bench, pull your shoulder blades back and down, and plant your feet. Lower the weight slowly to your chest, then press up until your arms are straight without harshly locking the elbows.~Lifting the hips off the bench|Bouncing the weight off the chest|Flaring elbows out to 90° (stresses the shoulder)|Partial range of motion|Going heavy without a spotter`],
ip:[`الصدر العلوي، الكتف الأمامي، الترايسبس~اظبط البنش على 30–45 درجة وثبّت كتفك للخلف. انزل لأعلى الصدر وادفع لفوق بتحكم، والدمبل أو البار يتحرك في خط ثابت.~زاوية البنش أعلى من 45° (بيتحول لتمرين كتف)|رفع الحوض|ارتداد الوزن|فتح الكوع زيادة`,
`Upper chest, front delts, triceps~Set the bench to 30–45°, pin your shoulder blades back, lower to the upper chest and press up under control.~Bench angle above 45° (turns it into a shoulder exercise)|Lifting the hips|Bouncing the weight|Flaring the elbows too much`],
dp:[`الصدر السفلي، الترايسبس~ثبّت رجلك كويس تحت المسند، انزل لأسفل الصدر وادفع لفوق بتحكم.~وزن تقيل من غير سبوتر (خطر)|ارتداد الوزن|مدى حركة ناقص|نزول الوزن ناحية الرقبة`,
`Lower chest, triceps~Hook your legs securely, lower to the lower chest and press up under control.~Heavy weight without a spotter (dangerous)|Bouncing the weight|Partial range of motion|Lowering the weight toward the neck`],
fly:[`الصدر (عزل)~ثني بسيط في الكوع وثابت طول الحركة. افتح الدراعين على الجانبين لحد ما تحس بتمدد في الصدر، وارجع كأنك بتحضن شجرة وانت بتعصر الصدر.~فرد الكوع بالكامل (إجهاد للكوع والكتف)|ثني الكوع زيادة فيتحول لبرس|نزول عميق زيادة|وزن تقيل بيضيّع الأداء|رجوع سريع بدون تحكم`,
`Chest (isolation)~Keep a slight, fixed bend in the elbows. Open your arms out to the sides until you feel a stretch in the chest, then bring them back like hugging a tree while squeezing the chest.~Fully straightening the elbows (stresses elbow and shoulder)|Bending the elbows too much so it becomes a press|Lowering too deep|Weight too heavy, ruining form|Returning fast without control`],
cfly:[`الصدر (عزل)~اظبط الارتفاع بحيث تكون إيدك على مستوى الصدر، ظهرك ثابت وكتفك للخلف. قرّب الإيدين قدام الصدر وعصر ثانية وارجع ببطء.~رفع الكتف لقدام|ميل الجسم وهزه|ارتداد كتلة الأوزان|وزن تقيل`,
`Chest (isolation)~Set the height so your hands are at chest level, back steady and shoulders back. Bring your hands together in front of the chest, squeeze for a second and return slowly.~Rolling the shoulders forward|Swaying the body|Letting the weight stack bounce|Going too heavy`],
pu:[`الصدر، الكتف، الترايسبس، الكور~الجسم خط مستقيم من الراس للكعب والبطن مشدودة. انزل لحد ما صدرك يقرب من الأرض والكوع بزاوية 45° تقريبًا وارجع.~نزول الحوض أو رفعه|فتح الكوع 90° على الجانبين|نزول نص حركة|رفع الراس لقدام`,
`Chest, shoulders, triceps, core~Keep a straight line from head to heels with the abs tight. Lower until your chest nearly touches the floor with elbows at about 45°, then push back up.~Sagging or piking the hips|Flaring elbows out to 90°|Half reps|Craning the head forward`],
dips:[`الصدر السفلي، الترايسبس، الكتف الأمامي~انزل ببطء لحد ما الكوع يوصل لحوالي 90° وارجع لفوق. للصدر ميّل جسمك لقدام، وللترايسبس خلي الجسم عمودي وقرّب الكوع.~نزول زيادة عن اللازم (إجهاد للكتف)|هز الجسم أو الأرجل|عدم فرد الكوع في الأعلى|رفع الكتف ناحية الودن`,
`Lower chest, triceps, front delts~Lower slowly until the elbows reach about 90°, then press back up. Lean forward to hit the chest, stay upright and keep elbows close for triceps.~Going too deep (stresses the shoulder)|Swinging the body or legs|Not straightening the elbows at the top|Shrugging the shoulders toward the ears`],
pulldb:[`الصدر، الجناح~اسند ظهرك العلوي على البنش وامسك الدمبل بإيديك الاتنين فوق صدرك. انزل بيه خلف راسك بكوع مثني بسيط وارجع لفوق صدرك.~فرد الكوع بالكامل|نزول زيادة بيجهد الكتف|رفع الحوض|وزن تقيل`,
`Chest, lats~Support your upper back on the bench and hold one dumbbell over your chest with both hands. Lower it behind your head with a slight elbow bend, then pull it back over your chest.~Fully straightening the elbows|Lowering too far (stresses the shoulder)|Lifting the hips|Going too heavy`],
pullup:[`الظهر (الجناح)، البايسبس~امسك البار، اسحب كتفك لتحت وللخلف الأول، وبعدين اسحب صدرك ناحية البار وانزل ببطء لحد ما تفرد دراعك.~التأرجح بالجسم|سحب الراس لقدام|نزول نص حركة|السحب بالدراع بدل الظهر`,
`Back (lats), biceps~Grip the bar, pull your shoulders down and back first, then drive your chest toward the bar and lower slowly until your arms are straight.~Swinging the body|Jutting the head forward|Half reps|Pulling with the arms instead of the back`],
pulldown:[`الظهر (الجناح)، البايسبس~اجلس وثبّت فخدك تحت المسند وميّل للخلف شوية. اسحب البار لأعلى الصدر والكوع لتحت وعصر لوحي الكتف وارجع ببطء.~سحب البار خلف الرقبة|ميل زيادة للخلف وتأرجح|وزن تقيل يخلي الظهر ينحني|رفع الكتف`,
`Back (lats), biceps~Sit with your thighs locked under the pad and lean back slightly. Pull the bar to your upper chest with elbows driving down, squeeze the shoulder blades and return slowly.~Pulling the bar behind the neck|Leaning back too much and swinging|Weight so heavy the back rounds|Shrugging the shoulders`],
row:[`منتصف الظهر، الجناح، الكتف الخلفي، البايسبس~ظهرك مفرود وصدرك لقدام. اسحب المقبض ناحية بطنك وعصر لوحي الكتف وارجع ببطء.~تدوير الظهر|الميل للخلف بالجسم|السحب بالدراع بس|رفع الكتف`,
`Mid back, lats, rear delts, biceps~Keep your back flat and chest up. Pull the handle toward your stomach, squeeze the shoulder blades and return slowly.~Rounding the back|Leaning back to swing the weight|Pulling with the arms only|Shrugging the shoulders`],
bbrow:[`الظهر، الكتف الخلفي، البايسبس~ميّل حوالي 45° وظهرك مستقيم ورقبتك محايدة. اسحب البار ناحية أسفل الصدر أو البطن والكوع للخلف وانزل بتحكم.~تدوير أو تقوس الظهر|رفع الجذع مع كل عدة|وزن زيادة يوقف الحركة|رفع الراس لفوق`,
`Back, rear delts, biceps~Hinge to about 45° with a flat back and neutral neck. Pull the bar toward your lower chest or stomach with elbows back, then lower under control.~Rounding or arching the back|Standing up with every rep|Weight so heavy the range shrinks|Craning the head up`],
dbrow:[`الظهر (الجناح)، البايسبس~حط يد وركبة على البنش وظهرك مستقيم. اسحب الدمبل ناحية الحوض والكوع قريب من الجسم وانزل ببطء.~لف الجذع|السحب بالدراع|رفع الكتف|وزن تقيل`,
`Back (lats), biceps~Place one hand and knee on the bench with a flat back. Pull the dumbbell toward your hip with the elbow close to the body, then lower slowly.~Twisting the torso|Pulling with the arm only|Shrugging|Going too heavy`],
deadlift:[`أسفل الظهر، الأرداف، الفخذ الخلفي، الظهر~البار قريب من رجلك، الظهر مستقيم والصدر مرفوع. ادفع الأرض بقدمك واقف بالورك لقدام وانزل بنفس المسار بتحكم. في السومو الرجلين أوسع والإيدين بين الركبتين.~تدوير الظهر (أخطر خطأ)|البار بعيد عن الجسم|السحب بالظهر بدل دفع الأرض بالرجل|قفل الركبة بعنف|رفع الراس زيادة`,
`Lower back, glutes, hamstrings, back~Keep the bar close to your legs, back flat and chest up. Push the floor away with your feet, stand by driving the hips forward and lower along the same path. In sumo, feet are wider and hands go between the knees.~Rounding the back (the most dangerous mistake)|Bar drifting away from the body|Pulling with the back instead of driving through the legs|Slamming the knees into lockout|Craning the neck up`],
rdl:[`الفخذ الخلفي، الأرداف، أسفل الظهر~الركبة مثنية بسيط. ادفع الحوض للخلف والبار ينزل قريب من رجلك لحد ما تحس بتمدد في الخلفي، وارجع بشد الأرداف.~تدوير الظهر|ثني الركبة زيادة (بيتحول لسكوات)|البار بعيد عن الرجل|النزول أكتر من مرونتك`,
`Hamstrings, glutes, lower back~Keep a soft bend in the knees. Push your hips back with the bar sliding close to your legs until you feel a hamstring stretch, then return by squeezing the glutes.~Rounding the back|Bending the knees too much (turns into a squat)|Bar drifting away from the legs|Lowering beyond your flexibility`],
backext:[`أسفل الظهر، الأرداف~اظبط الجهاز بحيث الحوض على المسند. انزل بظهر مستقيم وارجع لخط مستقيم من الراس للكعب.~الارتفاع فوق الخط المستقيم (فرط تقوس)|الحركة السريعة|وزن زيادة`,
`Lower back, glutes~Set the pad at your hips. Lower with a straight back and come up only to a straight line from head to heels.~Going above the straight line (hyperextending)|Moving fast|Using too much weight`],
cpull:[`الجناح، الصدر، الترايسبس~قف قدام الكابل العلوي وميّل شوية. الدراع مستقيمة بكوع مثني بسيط، اسحب لحد الفخد وعصر الجناح وارجع ببطء.~ثني الكوع زيادة|تحريك الجسم|وزن تقيل`,
`Lats, chest, triceps~Stand facing the high cable and lean forward slightly. Keep the arms nearly straight with a soft elbow bend, pull down to your thighs squeezing the lats, and return slowly.~Bending the elbows too much|Moving the body|Going too heavy`],
shrug:[`الترابيس (أعلى الظهر)~الدمبل جنب الجسم. ارفع الكتف لفوق ناحية الودن وعصر ثانية وانزل ببطء.~تدوير الكتف|ثني الكوع|وزن تقيل يقصّر الحركة|ميل الراس لقدام`,
`Trapezius (upper back)~Hold the dumbbells at your sides. Lift the shoulders straight up toward the ears, squeeze for a second and lower slowly.~Rolling the shoulders|Bending the elbows|Weight so heavy the range shrinks|Pushing the head forward`],
ohp:[`الكتف الأمامي والجانبي، الترايسبس~اجلس أو قف بظهر مستقيم وبطن مشدودة. ادفع الوزن لفوق راسك من غير تقوس الظهر وانزل لمستوى الودن.~تقوس أسفل الظهر|نزول الوزن خلف الرقبة (بيجهد الكتف)|رفع الراس لقدام|وزن تقيل مع ارتداد`,
`Front and side delts, triceps~Sit or stand with a flat back and tight abs. Press the weight overhead without arching the lower back and lower to ear level.~Arching the lower back|Lowering the weight behind the neck (stresses the shoulder)|Pushing the head forward|Heavy weight with bouncing`],
arnold:[`الكتف بكل رؤوسه~ابدأ بالدمبل قدام صدرك وكف إيدك ناحيتك، ادفع لفوق مع لف الكف لقدام وارجع بنفس اللفة.~السرعة والوزن الزيادة|عدم التحكم في اللفة|تقوس الظهر`,
`All three delt heads~Start with the dumbbells in front of your chest, palms facing you. Press up while rotating the palms forward and reverse the motion on the way down.~Rushing and using too much weight|Not controlling the rotation|Arching the back`],
lat:[`الكتف الجانبي~ثني بسيط في الكوع. ارفع الدراع على الجنب لحد مستوى الكتف بس، والكوع أعلى من الكف شوية، وانزل ببطء.~هز الجسم وتأرجحه|الرفع فوق مستوى الكتف|وزن تقيل|رفع الكتف ناحية الودن`,
`Side delts~Keep a slight bend in the elbow. Raise the arm out to the side to shoulder height only, with the elbow slightly above the hand, and lower slowly.~Swinging the body|Raising above shoulder level|Going too heavy|Shrugging toward the ears`],
front:[`الكتف الأمامي~ارفع الدمبل لقدام لحد مستوى الكتف بدراع شبه مفرود وانزل بتحكم.~التأرجح بالجسم|الرفع فوق الكتف|وزن تقيل`,
`Front delts~Raise the dumbbell forward to shoulder height with a nearly straight arm and lower under control.~Swinging the body|Raising above the shoulder|Going too heavy`],
rear:[`الكتف الخلفي، أعلى الظهر~ميّل لقدام بظهر مستقيم (أو اجلس على الجهاز). افتح الدراعين على الجانبين لمستوى الكتف وعصر لوحي الكتف.~استخدام الترابيس والظهر بدل الكتف الخلفي|وزن تقيل مع تأرجح|ميل غير كافي`,
`Rear delts, upper back~Hinge forward with a flat back (or sit on the machine). Open the arms out to shoulder level and squeeze the shoulder blades.~Using the traps and back instead of rear delts|Heavy weight with swinging|Not hinging forward enough`],
facepull:[`الكتف الخلفي، الكفة المدورة، الترابيس~كابل على مستوى الوجه. اسحب الحبل ناحية وجهك وافتح كوعك لبرة وعصر لوحي الكتف.~وزن تقيل وميل للخلف|كوع منخفض|السحب بالدراع بس`,
`Rear delts, rotator cuff, traps~Set the cable at face height. Pull the rope toward your face, flare the elbows out and squeeze the shoulder blades.~Heavy weight and leaning back|Elbows too low|Pulling with the arms only`],
upright:[`الكتف الجانبي، الترابيس~امسك البار بقبضة متوسطة واسحبه قريب من الجسم لحد الصدر، والكوع أعلى من الكف، وانزل بتحكم.~الرفع فوق الصدر (خطر على الكتف)|قبضة ضيقة جدًا|وزن تقيل|هز الجسم`,
`Side delts, traps~Use a medium grip and pull the bar up close to the body to chest height with the elbows above the hands, then lower under control.~Lifting above chest level (risky for the shoulder)|A very narrow grip|Going too heavy|Swinging the body`],
curl:[`البايسبس~الكوع ثابت جنب الجسم. اثني الدراع لفوق وعصر البايسبس وانزل ببطء لحد فرد الدراع.~تأرجح الجسم (غش)|تحريك الكوع لقدام|وزن تقيل|نزول سريع بدون تحكم`,
`Biceps~Keep the elbow fixed at your side. Curl up, squeeze the biceps and lower slowly until the arm is straight.~Swinging the body (cheating)|Letting the elbow drift forward|Going too heavy|Dropping the weight without control`],
hammer:[`البايسبس، العضلة العضدية، الساعد~كف إيدك ناحية الجسم طول الحركة. اثني الدراع لفوق بكوع ثابت وانزل ببطء.~تأرجح|تحريك الكوع|وزن تقيل`,
`Biceps, brachialis, forearms~Keep your palms facing the body throughout. Curl up with a fixed elbow and lower slowly.~Swinging|Moving the elbow|Going too heavy`],
preach:[`البايسبس~ثبّت الدراع على المسند. انزل لحد فرد الدراع تقريبًا ببطء واثني لفوق.~فرد الدراع بسرعة في الأسفل (خطر على وتر البايسبس)|رفع الكوع عن المسند|وزن تقيل`,
`Biceps~Rest your arm on the pad. Lower slowly until the arm is almost straight, then curl up.~Dropping fast into full extension (risks the biceps tendon)|Lifting the elbow off the pad|Going too heavy`],
rcurl:[`الساعد، العضلة العضدية، البايسبس~قبضة من فوق (الكف لتحت). اثني الدراع بكوع ثابت وارجع ببطء.~وزن تقيل|ثني الرسغ|تأرجح`,
`Forearms, brachialis, biceps~Use an overhand grip (palms down). Curl with a fixed elbow and lower slowly.~Going too heavy|Bending the wrists|Swinging`],
wrist:[`عضلات الساعد~اسند الساعد على الفخد أو البنك والكف برة الحافة. اثني الرسغ لفوق وانزل ببطء.~وزن تقيل|تحريك الساعد|مدى حركة ناقص`,
`Forearm muscles~Rest your forearms on your thighs or a bench with the hands past the edge. Curl the wrists up and lower slowly.~Going too heavy|Moving the forearms|Partial range of motion`],
farmer:[`الساعد، القبضة، الترابيس، الكور~امسك دمبل تقيل في كل إيد وامشي بظهر مستقيم وكتف للخلف وخطوات قصيرة.~تقوس الظهر|ميل الجسم لجنب|وزن بيخلي القبضة تفلت`,
`Forearms, grip, traps, core~Hold a heavy dumbbell in each hand and walk with a straight back, shoulders back and short steps.~Arching the back|Leaning to one side|Weight so heavy the grip gives out`],
hgrip:[`الساعد، القبضة~امسك الدمبل بقبضة محايدة (الكف ناحية الجسم) وثبّت أو اثني الرسغ ببطء.~وزن تقيل|تحريك الكوع|مدى حركة ناقص`,
`Forearms, grip~Hold the dumbbell with a neutral grip (palm facing the body) and hold it still or flex the wrist slowly.~Going too heavy|Moving the elbow|Partial range of motion`],
pushdown:[`الترايسبس~كوعك ثابت جنب جسمك. ادفع لتحت لحد فرد الدراع وعصر الترايسبس وارجع لحد 90°.~تحريك الكوع لقدام|الميل بالجسم|وزن تقيل|فتح الكوع`,
`Triceps~Keep your elbows pinned at your sides. Push down until the arms are straight, squeeze the triceps and return to 90°.~Letting the elbows drift forward|Leaning over the weight|Going too heavy|Flaring the elbows`],
french:[`الترايسبس~نام وامسك البار بقبضة ضيقة. اثني الكوع وانزل البار ناحية الجبهة أو خلف الراس بكوع ثابت وارفع.~فتح الكوع على الجانبين|وزن تقيل|تحريك الكتف|ارتداد`,
`Triceps~Lie back and hold the bar with a narrow grip. Bend the elbows and lower the bar toward your forehead or behind your head with fixed elbows, then extend.~Flaring the elbows|Going too heavy|Moving the shoulders|Bouncing`],
cgbp:[`الترايسبس، الصدر~زي البنش العادي لكن القبضة بعرض الكتف والكوع قريب من الجسم.~قبضة ضيقة جدًا (إصابة للرسغ)|فتح الكوع|رفع الحوض`,
`Triceps, chest~Same as the bench press but with a shoulder-width grip and elbows close to the body.~A grip that is too narrow (hurts the wrists)|Flaring the elbows|Lifting the hips`],
bdips:[`الترايسبس، الكتف الأمامي~إيدك على حافة البنش. انزل بالجسم لحد 90° وارجع بفرد الكوع وحوضك قريب من البنش.~نزول زيادة (إجهاد للكتف)|الحوض بعيد عن البنش|الكتف لقدام`,
`Triceps, front delts~Place your hands on the bench edge. Lower your body to 90° and press back up, keeping your hips close to the bench.~Going too deep (stresses the shoulder)|Hips too far from the bench|Shoulders rolling forward`],
kick:[`الترايسبس~ميّل بظهر مستقيم وكوع ثابت وملزوق بالجسم. افرد الدراع للخلف وعصر وارجع.~تحريك الكوع|وزن تقيل مع تأرجح|ظهر محدب`,
`Triceps~Hinge forward with a flat back and the elbow fixed against your side. Extend the arm backward, squeeze and return.~Moving the elbow|Heavy weight with swinging|Rounded back`],
overhead:[`الترايسبس (الرأس الطويل)~اديّ ضهرك للكابل وكوعك قريب من الراس. افرد الدراع لقدام وارجع ببطء.~فتح الكوع|تقوس الظهر|وزن تقيل`,
`Triceps (long head)~Face away from the cable with your elbows close to your head. Extend the arms forward and return slowly.~Flaring the elbows|Arching the back|Going too heavy`],
squat:[`الفخد الأمامي، الأرداف، أسفل الظهر، الكور~القدمين بعرض الكتف أو أوسع شوية والركبة في اتجاه صوابع القدم. انزل بالحوض للخلف وتحت لحد ما تكسر الموازي مع ظهر مستقيم وصدر مرفوع، وقوم بدفع الأرض بكامل القدم.~دخول الركبة للداخل|رفع الكعب من الأرض|تدوير أسفل الظهر في آخر النزول|نزول سطحي|ميل الجذع لقدام زيادة`,
`Quads, glutes, lower back, core~Feet shoulder-width or a bit wider, knees tracking over the toes. Sit the hips back and down to at least parallel with a flat back and chest up, then stand by driving through the whole foot.~Knees caving inward|Heels lifting off the floor|Lower back rounding at the bottom|Shallow depth|Leaning the torso too far forward`],
hack:[`الفخد الأمامي، الأرداف~ضهرك وكتفك على المسند وقدمك بعرض الكتف. انزل لحد 90° أو أكتر وادفع لفوق.~رفع الحوض عن المسند|دخول الركبة للداخل|قفل الركبة بعنف`,
`Quads, glutes~Keep your back and shoulders on the pad with feet shoulder-width. Lower to 90° or deeper and press up.~Lifting the hips off the pad|Knees caving inward|Slamming the knees into lockout`],
legpress:[`الفخد الأمامي، الأرداف~ضهرك ملزوق وحوضك ثابت. انزل بالمنصة لحد 90° في الركبة وادفع من الكعب من غير قفل الركبة بعنف.~رفع الحوض عن المقعد (بيأذي الظهر)|قفل الركبة|دخول الركبة للداخل|نزول قصير بوزن تقيل`,
`Quads, glutes~Keep your back flat on the seat and hips planted. Lower the platform to 90° at the knee and press through the heels without harshly locking out.~Lifting the hips off the seat (hurts the back)|Locking the knees|Knees caving inward|Short reps with heavy weight`],
legext:[`الفخد الأمامي~اظبط المسند فوق الكاحل. افرد الركبة بالكامل وعصر الفخد ثانية وانزل ببطء.~رفع الحوض|ارتداد|وزن تقيل بيأذي الركبة|قفل بعنف`,
`Quads~Set the pad just above the ankle. Straighten the knees fully, squeeze the quads for a second and lower slowly.~Lifting the hips|Bouncing|Weight so heavy it hurts the knees|Snapping into lockout`],
legcurl:[`الفخد الخلفي~اظبط المسند فوق الكعب. اثني الركبة لعصر الفخد الخلفي وانزل ببطء.~رفع الحوض عن الجهاز|ارتداد|وزن تقيل|مدى حركة ناقص`,
`Hamstrings~Set the pad just above the heels. Curl the knees to squeeze the hamstrings and lower slowly.~Lifting the hips off the machine|Bouncing|Going too heavy|Partial range of motion`],
lunge:[`الفخد الأمامي، الأرداف~خطوة كبيرة لقدام. انزل لحد ما الركبتين 90° وركبة الخلف قريبة من الأرض، وادفع بالقدم الأمامية.~خطوة قصيرة (الركبة تعدّي صوابع القدم)|ميل الجذع|دخول الركبة للداخل|فقدان التوازن`,
`Quads, glutes~Take a big step forward. Lower until both knees are at 90° with the back knee close to the floor, then push off the front foot.~Steps too short (knee past the toes)|Leaning the torso|Knees caving inward|Losing balance`],
bulg:[`الفخد الأمامي، الأرداف~قدم الخلف على البنش والأمامية بعيدة بما يكفي. انزل بتحكم وادفع بالقدم الأمامية.~القدم الأمامية قريبة من البنش|ميل كتير بالجذع|دخول الركبة للداخل`,
`Quads, glutes~Rear foot on the bench and the front foot far enough forward. Lower under control and drive through the front foot.~Front foot too close to the bench|Leaning too much|Knee caving inward`],
stepup:[`الفخد الأمامي، الأرداف~صندوق بارتفاع الركبة. اطلع بقدم واحدة وادفع بالكعب وانزل ببطء.~الدفع من القدم الخلفية|ارتفاع زيادة|ميل الجذع`,
`Quads, glutes~Use a knee-high box. Step up with one foot, drive through the heel and lower slowly.~Pushing off the back foot|A box that is too high|Leaning the torso`],
hipthrust:[`الأرداف، الفخد الخلفي~اسند ضهرك العلوي على البنش والبار على الحوض. ادفع الحوض لفوق لحد خط مستقيم من الكتف للركبة وعصر الأرداف.~تقوس أسفل الظهر في الأعلى|الدفع من صوابع القدم|القدم بعيدة أو قريبة جدًا`,
`Glutes, hamstrings~Rest your upper back on the bench with the bar over your hips. Drive the hips up until shoulders, hips and knees form a line and squeeze the glutes.~Arching the lower back at the top|Pushing through the toes|Feet too far or too close`],
glutekick:[`الأرداف~ثبّت الحزام على الكاحل وظهرك مستقيم. ادفع الرجل للخلف وعصر الأرداف.~تقوس الظهر|تأرجح الجسم|مدى حركة ناقص`,
`Glutes~Strap the cuff to your ankle with a flat back. Push the leg back and squeeze the glutes.~Arching the back|Swinging the body|Partial range of motion`],
abd:[`الأرداف، الفخد الداخلي أو الخارجي~اجلس بضهر ملزوق. افتح (أو اقفل) الرجلين بتحكم وعصر ثانية.~وزن تقيل مع ارتداد|ميل الجسم|حركة سريعة`,
`Glutes, outer or inner thighs~Sit with your back against the pad. Open (or close) the legs under control and squeeze for a second.~Heavy weight with bouncing|Leaning the body|Moving fast`],
calf:[`السمانة~ارفع الكعب لفوق لأقصى ما تقدر وعصر ثانية وانزل لتمدد كامل.~ارتداد|مدى حركة ناقص|ثني الركبة في الواقف`,
`Calves~Raise your heels as high as you can, squeeze for a second and lower into a full stretch.~Bouncing|Partial range of motion|Bending the knees in the standing version`],
crunch:[`عضلات البطن~نام أو اجلس. لف عمودك الفقري وقرّب القفص الصدري من الحوض مع زفير، وارجع ببطء.~شد الرقبة بالإيدين|رفع الضهر كله من الأرض|السرعة|حبس النفس`,
`Abs~Lie or sit down. Curl the spine to bring the ribcage toward the pelvis while exhaling, then return slowly.~Pulling on the neck with the hands|Lifting the whole back off the floor|Rushing|Holding the breath`],
legraise:[`أسفل البطن، مثنيات الورك~ارفع الرجلين مفرودتين (أو الركب مثنية) مع تثبيت أسفل الظهر، وانزل ببطء من غير ما تلمس الأرض.~تقوس أسفل الظهر|التأرجح (في المعلق)|الرفع بالزخم`,
`Lower abs, hip flexors~Raise the legs straight (or with bent knees) while keeping the lower back pressed down, and lower slowly without touching the floor.~Arching the lower back|Swinging (on the hanging version)|Using momentum`],
plank:[`الكور (البطن والظهر)~على الساعدين والجسم خط مستقيم من الراس للكعب، شد البطن والأرداف وتنفس طبيعي. في الجانبي ارفع الحوض لحد ما الجسم يبقى مستقيم.~نزول أو رفع الحوض|حبس النفس|رفع الراس|الكتف مش فوق الكوع`,
`Core (abs and back)~On your forearms with the body in a straight line from head to heels, tighten the abs and glutes and breathe normally. For the side plank, lift the hips until the body is straight.~Sagging or piking the hips|Holding the breath|Lifting the head|Shoulders not stacked over the elbows`],
rtwist:[`الجوانب (المائلة)، البطن~اجلس ورجلك مرفوعة شوية وميّل للخلف. لف الجذع لكل جانب بتحكم.~لف الدراع بس من غير الجذع|تقوس الظهر|السرعة`,
`Obliques, abs~Sit with your feet slightly raised and lean back. Rotate the torso to each side under control.~Swinging only the arms without the torso|Rounding the back|Rushing`],
abwheel:[`البطن، الكور، الكتف~على الركبة. ادفع العجلة لقدام بظهر مستقيم وبطن مشدودة وارجع.~نزول أسفل الظهر (تقوس)|مدى أكبر من قدرتك|الرجوع بالدراع`,
`Abs, core, shoulders~Kneel down. Roll the wheel forward with a flat back and tight abs, then roll back.~Letting the lower back sag (arching)|Going further than you can control|Pulling back with the arms`],
mclimb:[`الكور، الكتف، القلب~وضع البلانك العالي والجسم مستقيم. اسحب ركبة بعد التانية ناحية الصدر بإيقاع منتظم.~رفع الحوض|نزول الحوض|الكتف لقدام زيادة`,
`Core, shoulders, heart~From a high plank with a straight body, drive one knee after the other toward your chest at a steady rhythm.~Hips too high|Hips sagging|Shoulders drifting too far forward`],
run:[`القلب والرئتين، الأرجل~ابدأ بإحماء 3–5 دقايق، وحافظ على وضعية مستقيمة وخطوة قصيرة لمدة 20–40 دقيقة. للمشي ممكن تستخدم ميل بسيط.~الإمساك بالمقابض بقوة|خطوة طويلة زيادة|حذاء غير مناسب|عدم الإحماء`,
`Heart, lungs, legs~Start with a 3–5 minute warm-up and keep an upright posture with short strides for 20–40 minutes. For walking you can add a slight incline.~Gripping the handles tightly|Overstriding|Unsuitable shoes|Skipping the warm-up`],
cycle:[`القلب، الأرجل~اظبط الكرسي بحيث تكون الركبة مثنية شوية في أسفل الدورة، وحافظ على مقاومة تسمح بإيقاع ثابت 20–40 دقيقة.~كرسي واطي زيادة|الإمساك بالمقابض بقوة|الانحناء للأمام|مقاومة خفيفة جدًا`,
`Heart, legs~Set the seat so your knee is slightly bent at the bottom of the pedal stroke, and use a resistance that lets you keep a steady pace for 20–40 minutes.~Seat too low|Gripping the handles hard|Hunching forward|Resistance too light`],
rope:[`القلب، السمانة، الكتف~نطات صغيرة على مشط القدم والرسغ هو اللي بيلف الحبل والكوع قريب من الجسم.~نطة عالية|حبل طويل|الهبوط على الكعب`,
`Heart, calves, shoulders~Do small hops on the balls of your feet, turn the rope with the wrists and keep the elbows close to the body.~Jumping too high|A rope that is too long|Landing on the heels`],
stair:[`القلب، الفخد، الأرداف~قف بشكل مستقيم واطلع بخطوات كاملة على القدم كلها.~الاستناد على المقابض|الميل لقدام|خطوات قصيرة`,
`Heart, thighs, glutes~Stand upright and climb with full steps using the whole foot.~Leaning on the handles|Leaning forward|Short steps`],
rowmach:[`القلب، الظهر، الأرجل~ادفع بالرجلين الأول وبعدين الضهر وبعدين اسحب بالدراع، وارجع بنفس الترتيب بالعكس.~السحب بالدراع الأول|تدوير الظهر|الرجوع السريع`,
`Heart, back, legs~Drive with the legs first, then lean the back, then pull with the arms, and reverse the order on the way back.~Pulling with the arms first|Rounding the back|Returning too fast`],
hiit:[`القلب، الجسم كله~بدّل بين 20–40 ثانية مجهود عالي و20–40 ثانية راحة لمدة 10–20 دقيقة، وسخّن قبلها.~عدم الإحماء|الاستمرار بشدة عالية من غير راحة|أرضية زلقة`,
`Heart, whole body~Alternate 20–40 seconds of hard effort with 20–40 seconds of rest for 10–20 minutes, and warm up first.~Skipping the warm-up|Going hard without rest|Slippery floor`]
};
const MAPK={
'صدر':'bp,bp,ip,ip,dp,dp,bp,fly,fly,cfly,cfly,cfly,bp,pu,dips,pulldb',
'ظهر':'pullup,pullup,pulldown,pulldown,row,bbrow,dbrow,bbrow,row,bbrow,deadlift,backext,cpull,cpull,row,shrug',
'كتف':'ohp,ohp,arnold,ohp,ohp,lat,lat,lat,front,rear,rear,facepull,upright',
'بايسبس':'curl,curl,hammer,preach,curl,curl,curl,curl,rcurl',
'ترايسبس':'pushdown,overhead,french,bdips,pu,kick,pushdown,overhead,kick,french,bdips',
'أرجل':'squat,squat,squat,legpress,hack,legext,legcurl,legcurl,rdl,lunge,bulg,stepup,squat,deadlift,hipthrust,glutekick,abd,abd,calf,calf',
'بطن':'crunch,legraise,legraise,plank,plank,crunch,rtwist,abwheel,mclimb,crunch',
'كارديو':'run,run,cycle,cycle,rope,stair,rowmach,hiit',
'ساعد':'wrist,wrist,farmer,hgrip'};
{const idx={};EX.forEach(e=>{(idx[e.g]=idx[e.g]||[]).push(e)});for(const g in MAPK)MAPK[g].split(',').forEach((k,i)=>{idx[g][i].k=k})}
function exinfo(x){const d=TP[x.k];if(!d)return '';const[m,h,mi]=d[LG=='en'?1:0].split('~');const st=x.g=='كارديو'?t('s_card'):x.g=='بطن'?t('s_abs'):t('s_'+(P?P.lv:'beg'));return `<div class=ai><p><b>🎯 ${t('tm')}:</b> ${m}</p><p><b>📋 ${t('how')}:</b> ${h}</p><p><b>⚠️ ${t('mis')}:</b></p><ul style="margin:4px 0 8px;padding-inline-start:20px">${mi.split('|').map(z=>`<li>${z}</li>`).join('')}</ul><p><b>🔢 ${t('setsl')}:</b> ${st}</p></div>`}


/* ===== مكتبة فورمة الغذائية المحلية: قيم تقريبية لكل 100 جم ===== */
const FOOD_BASE = [
  ["بيضة كاملة","Egg, whole",143,12.6,0.7,9.5,"بيض"],
  ["بياض البيض","Egg white",52,10.9,0.7,0.2,"بيض"],
  ["صفار البيض","Egg yolk",322,15.9,3.6,26.5,"بيض"],
  ["لبن كامل الدسم","Whole milk",61,3.2,4.8,3.3,"ألبان"],
  ["لبن خالي الدسم","Skim milk",34,3.4,5.0,0.1,"ألبان"],
  ["زبادي كامل الدسم","Plain yogurt",61,3.5,4.7,3.3,"ألبان"],
  ["زبادي يوناني","Greek yogurt",97,9.0,3.9,5.0,"ألبان"],
  ["جبنة قريش","Cottage cheese",98,11.1,3.4,4.3,"ألبان"],
  ["جبنة بيضاء","White cheese",260,14,4,21,"ألبان"],
  ["جبنة رومي","Roumy cheese",370,25,2,30,"ألبان"],
  ["موزاريلا","Mozzarella",280,28,3,17,"ألبان"],
  ["شيدر","Cheddar",403,25,1.3,33,"ألبان"],
  ["لبنة","Labneh",180,9,6,13,"ألبان"],
  ["قشطة","Cream",340,2,3,35,"ألبان"],
  ["زبدة","Butter",717,0.9,0.1,81,"ألبان"],
  ["شوفان جاف","Dry oats",389,16.9,66.3,6.9,"حبوب"],
  ["أرز أبيض مطبوخ","Cooked white rice",130,2.7,28.2,0.3,"حبوب"],
  ["أرز بني مطبوخ","Cooked brown rice",123,2.7,25.6,1.0,"حبوب"],
  ["أرز أبيض جاف","Dry white rice",365,7.1,80,0.7,"حبوب"],
  ["مكرونة مطبوخة","Cooked pasta",158,5.8,30.9,0.9,"حبوب"],
  ["مكرونة جافة","Dry pasta",371,13,75,1.5,"حبوب"],
  ["عيش بلدي","Egyptian baladi bread",270,9,55,2,"مخبوزات"],
  ["عيش فينو","Fino bread",290,9,55,4,"مخبوزات"],
  ["توست أبيض","White toast",266,8.9,49,3.2,"مخبوزات"],
  ["توست أسمر","Whole wheat toast",247,13,41,4.2,"مخبوزات"],
  ["دقيق قمح","Wheat flour",364,10,76,1,"حبوب"],
  ["ذرة مسلوقة","Boiled corn",96,3.4,21,1.5,"حبوب"],
  ["فشار بدون زيت","Air-popped popcorn",387,13,78,4.5,"حبوب"],
  ["بطاطس مسلوقة","Boiled potato",87,1.9,20.1,0.1,"نشويات"],
  ["بطاطس مشوية","Baked potato",93,2.5,21,0.1,"نشويات"],
  ["بطاطس مقلية","French fries",312,3.4,41,15,"نشويات"],
  ["بطاطا حلوة","Sweet potato",86,1.6,20.1,0.1,"نشويات"],
  ["عدس مطبوخ","Cooked lentils",116,9,20,0.4,"بقوليات"],
  ["عدس جاف","Dry lentils",352,24.6,63,1.1,"بقوليات"],
  ["فول مدمس","Cooked fava beans",110,7.6,19.7,0.4,"بقوليات"],
  ["فاصوليا بيضاء مطبوخة","Cooked white beans",139,9.7,25,0.4,"بقوليات"],
  ["حمص مطبوخ","Cooked chickpeas",164,8.9,27.4,2.6,"بقوليات"],
  ["ترمس مسلوق","Boiled lupini",119,15.6,9.9,2.9,"بقوليات"],
  ["بسلة مطبوخة","Cooked peas",84,5.4,15,0.2,"بقوليات"],
  ["فلافل مقلية","Falafel",333,13.3,31.8,17.8,"بقوليات"],
  ["فول سوداني","Peanuts",567,25.8,16.1,49.2,"مكسرات"],
  ["لوز","Almonds",579,21.2,21.6,49.9,"مكسرات"],
  ["عين جمل","Walnuts",654,15.2,13.7,65.2,"مكسرات"],
  ["كاجو","Cashews",553,18.2,30.2,43.9,"مكسرات"],
  ["بذور عباد الشمس","Sunflower seeds",584,20.8,20,51.5,"بذور"],
  ["طحينة","Tahini",595,17,21,54,"بذور"],
  ["سمسم","Sesame seeds",573,17.7,23.4,49.7,"بذور"],
  ["صدر دجاج مطبوخ","Cooked chicken breast",165,31,0,3.6,"لحوم"],
  ["ورك دجاج مطبوخ","Cooked chicken thigh",209,26,0,10.9,"لحوم"],
  ["دجاجة مشوية بالجلد","Roast chicken with skin",239,27.3,0,13.6,"لحوم"],
  ["كبدة بقري مطبوخة","Cooked beef liver",191,29.1,5.1,5.3,"لحوم"],
  ["لحم بقري قليل الدهن","Lean beef cooked",217,26,0,12,"لحوم"],
  ["لحم مفروم مطبوخ","Cooked ground beef",254,26,0,15,"لحوم"],
  ["لحم ضاني مطبوخ","Cooked lamb",294,25,0,21,"لحوم"],
  ["بسطرمة","Basturma",200,30,1,8,"لحوم"],
  ["سجق","Sausage",301,12,2,27,"لحوم"],
  ["لانشون","Luncheon meat",250,13,4,20,"لحوم"],
  ["تونة بالماء مصفاة","Drained tuna in water",116,25.5,0,0.8,"أسماك"],
  ["سردين","Sardines",208,24.6,0,11.5,"أسماك"],
  ["بلطي مشوي","Grilled tilapia",128,26,0,2.7,"أسماك"],
  ["سمك بوري مشوي","Grilled mullet",150,22,0,6,"أسماك"],
  ["جمبري مطبوخ","Cooked shrimp",99,24,0.2,0.3,"أسماك"],
  ["سلمون مطبوخ","Cooked salmon",206,22,0,12,"أسماك"],
  ["سبيط مطبوخ","Cooked squid",92,15.6,3.1,1.4,"أسماك"],
  ["تفاح","Apple",52,0.3,13.8,0.2,"فاكهة"],
  ["موز","Banana",89,1.1,22.8,0.3,"فاكهة"],
  ["برتقال","Orange",47,0.9,11.8,0.1,"فاكهة"],
  ["مانجو","Mango",60,0.8,15,0.4,"فاكهة"],
  ["عنب","Grapes",69,0.7,18.1,0.2,"فاكهة"],
  ["فراولة","Strawberries",32,0.7,7.7,0.3,"فاكهة"],
  ["بلح طازج","Fresh dates",142,1.8,37.5,0.2,"فاكهة"],
  ["تمر مجفف","Dried dates",282,2.5,75,0.4,"فاكهة"],
  ["تين","Figs",74,0.8,19.2,0.3,"فاكهة"],
  ["جوافة","Guava",68,2.6,14.3,1,"فاكهة"],
  ["رمان","Pomegranate",83,1.7,18.7,1.2,"فاكهة"],
  ["بطيخ","Watermelon",30,0.6,7.6,0.2,"فاكهة"],
  ["أفوكادو","Avocado",160,2,8.5,14.7,"فاكهة"],
  ["طماطم","Tomato",18,0.9,3.9,0.2,"خضار"],
  ["خيار","Cucumber",15,0.7,3.6,0.1,"خضار"],
  ["خس","Lettuce",15,1.4,2.9,0.2,"خضار"],
  ["جرجير","Arugula",25,2.6,3.7,0.7,"خضار"],
  ["سبانخ","Spinach",23,2.9,3.6,0.4,"خضار"],
  ["بروكلي","Broccoli",35,2.4,7.2,0.4,"خضار"],
  ["جزر","Carrot",41,0.9,9.6,0.2,"خضار"],
  ["بصل","Onion",40,1.1,9.3,0.1,"خضار"],
  ["كوسة","Zucchini",17,1.2,3.1,0.3,"خضار"],
  ["باذنجان","Eggplant",25,1,6,0.2,"خضار"],
  ["ملوخية مطبوخة","Cooked molokhia",37,4.1,6.1,0.2,"خضار"],
  ["بسلة وجزر مطبوخ","Cooked peas and carrots",65,3,12,0.4,"خضار"],
  ["زيت زيتون","Olive oil",884,0,0,100,"زيوت"],
  ["زيت ذرة","Corn oil",884,0,0,100,"زيوت"],
  ["سكر أبيض","White sugar",387,0,100,0,"إضافات"],
  ["عسل أبيض","Honey",304,0.3,82.4,0,"إضافات"],
  ["مربى","Jam",278,0.4,69,0.1,"إضافات"],
  ["كاكاو خام غير محلى","Unsweetened cocoa powder",228,19.6,57.9,13.7,"إضافات"],
  ["شيكولاتة بالحليب","Milk chocolate",535,7.6,59.4,29.7,"حلويات"],
  ["بسكويت سادة","Plain biscuits",450,7,72,15,"مخبوزات"],
  ["كيك سادة","Plain cake",350,5,52,14,"حلويات"],
  ["أرز بلبن","Rice pudding",120,3.2,20,3.2,"أكلات مصرية"],
  ["مكرونة بالبشاميل","Macaroni béchamel",190,8,20,8.5,"أكلات مصرية"],
  ["كشري مصري","Egyptian koshari",150,5.5,27,2.2,"أكلات مصرية"],
  ["محشي كرنب","Stuffed cabbage",130,3,19,4.5,"أكلات مصرية"],
  ["محشي ورق عنب","Stuffed vine leaves",160,3,21,7,"أكلات مصرية"],
  ["محشي كوسة","Stuffed zucchini",125,3.2,18,4,"أكلات مصرية"],
  ["مسقعة","Egyptian moussaka",115,2.5,10,7,"أكلات مصرية"],
  ["شوربة عدس","Lentil soup",75,4.5,11,1.5,"أكلات مصرية"],
  ["فتة مصرية","Egyptian fatta",170,6,23,6,"أكلات مصرية"],
  ["طعمية في عيش","Falafel sandwich",260,9,34,10,"أكلات مصرية"],
  ["فول بالزيت","Fava beans with oil",145,7,17,6,"أكلات مصرية"],
  ["كبدة اسكندراني","Alexandrian liver",190,20,5,10,"أكلات مصرية"],
  ["شاورما فراخ","Chicken shawarma",190,19,7,9,"أكلات مصرية"],
  ["شاورما لحمة","Beef shawarma",220,20,6,13,"أكلات مصرية"],
  ["ملوخية بالأرانب","Molokhia with rabbit",105,12,4,5,"أكلات مصرية"],
  ["بسبوسة","Basbousa",390,5,60,15,"حلويات"],
  ["كنافة","Kunafa",420,6,55,20,"حلويات"],
  ["قطايف بالمكسرات","Nut qatayef",360,7,48,16,"حلويات"],
  ["مهلبية","Muhallabia",115,3,18,3,"حلويات"],
  ["جلاش حلو","Sweet goulash",410,6,48,22,"حلويات"],
  ["آيس كريم","Ice cream",207,3.5,24,11,"حلويات"],
  ["عصير برتقال طازج","Fresh orange juice",45,0.7,10.4,0.2,"مشروبات"],
  ["عصير مانجو محلى","Sweetened mango juice",65,0.3,16,0.1,"مشروبات"],
  ["قهوة سادة","Black coffee",2,0.1,0,0,"مشروبات"],
  ["شاي بدون سكر","Tea without sugar",1,0,0.2,0,"مشروبات"],
  ["نسكافيه بالحليب والسكر","Coffee with milk and sugar",55,2,8,1.5,"مشروبات"],
  ["مشروب كاكاو بالحليب","Cocoa milk drink",85,3.5,12,2.5,"مشروبات"],
  ["بروتين مصل اللبن مسحوق","Whey protein powder",400,80,8,6,"مكملات غذائية"],
  ["حليب بودرة كامل الدسم","Whole milk powder",496,26,38,27,"ألبان"],
  ["خميرة غذائية","Nutritional yeast",325,50,36,5,"إضافات"]
,
["ملوخية بالفراخ","Molokhia with chicken",90,7,5,5,"أكلات مصرية"],
["محشي ورق عنب","Stuffed vine leaves",160,4,22,6,"أكلات مصرية"],
["بامية باللحمة","Okra with beef",110,8,7,5,"أكلات مصرية"],
["مسقعة","Moussaka",130,4,10,8,"أكلات مصرية"],
["حواوشي","Hawawshi",280,15,24,14,"أكلات مصرية"],
["كبدة إسكندراني","Alexandrian liver",220,20,6,13,"أكلات مصرية"],
["سجق مقلي","Fried sausage",320,16,6,26,"أكلات مصرية"],
["رز معمر","Rice with milk and butter",210,6,26,9,"أكلات مصرية"],
["رز بلبن","Rice pudding",130,3,22,3.5,"أكلات مصرية"],
["أم علي","Om Ali",250,5,30,12,"أكلات مصرية"],
["بسبوسة","Basbousa",400,5,55,18,"أكلات مصرية"],
["كنافة بالكريمة","Konafa with cream",380,6,48,18,"أكلات مصرية"],
["قطايف بالجوز","Qatayef with nuts",300,6,40,13,"أكلات مصرية"],
["فتة باللحمة","Fattah with beef",180,9,18,8,"أكلات مصرية"],
["حمام محشي","Stuffed pigeon",190,18,8,10,"أكلات مصرية"],
["سمك بوري مشوي","Grilled bouri fish",140,20,0,6,"أكلات مصرية"],
["رنجة","Smoked herring",170,22,0,9,"أكلات مصرية"],
["فسيخ","Fesikh",200,24,0,12,"أكلات مصرية"],
["شكشوكة بالبيض","Shakshuka",110,6,6,7,"أكلات مصرية"],
["بيض بالبسطرمة","Eggs with pastirma",180,12,2,14,"أكلات مصرية"],
["جبنة بالطماطم","Cheese with tomato",180,11,4,13,"أكلات مصرية"],
["عيش بلدي","Baladi bread",265,9,53,1.5,"أكلات مصرية"],
["عيش فينو","Fino bread",275,9,55,2,"أكلات مصرية"],
["كبدة مشوية","Grilled liver skewer",190,22,3,10,"أكلات مصرية"],
["ممبار","Mombar",250,15,20,12,"أكلات مصرية"],
["بليلة","Belila",140,5,26,2.5,"أكلات مصرية"],
["عدس بجبة","Lentil stew",116,9,20,0.4,"أكلات مصرية"],
["رز بالشعرية","Rice with vermicelli",160,4,30,3,"أكلات مصرية"],
["صيادية سمك","Sayadiya rice with fish",150,12,20,3,"أكلات مصرية"],
["جمبري جاري","Shrimp gari",130,12,18,2.5,"أكلات مصرية"],
["كباب حلة","Kebab hala",200,20,5,11,"أكلات مصرية"],
["عصير قصب","Sugarcane juice",60,0,15,0,"أكلات مصرية"],
["سحلب","Sahlab",120,3,22,2.5,"أكلات مصرية"],
["تمر هندي","Tamarind drink",55,0.4,14,0.1,"أكلات مصرية"],
["كركديه","Hibiscus drink",20,0,5,0,"أكلات مصرية"],
["خشاف","Khoshaf",80,0.5,20,0.2,"أكلات مصرية"],
["لقمة القاضي","Lokma",320,4,45,14,"أكلات مصرية"],
["بلح الشام","Balah el sham",330,5,45,15,"أكلات مصرية"],
["زلابية","Zalabia",350,4,48,16,"أكلات مصرية"],
["كبسة دجاج","Chicken kabsa",180,11,22,5,"أكلات خليجية"],
["كبسة لحم","Lamb kabsa",200,12,21,8,"أكلات خليجية"],
["مندي دجاج","Chicken mandi",185,12,22,5.5,"أكلات خليجية"],
["مظبي لحم","Madhbi lamb",210,14,15,11,"أكلات خليجية"],
["حنيذ","Haneeth",195,13,18,8,"أكلات خليجية"],
["جريش","Jareesh",130,4,22,3,"أكلات خليجية"],
["مرقوق","Marqooq",150,8,18,5,"أكلات خليجية"],
["مطازيز","Matazeez",145,5,20,4.5,"أكلات خليجية"],
["سليق","Saleeg",160,11,18,5,"أكلات خليجية"],
["معصوب","Masoub",230,4,40,7,"أكلات خليجية"],
["تميس","Tamees bread",270,9,54,2,"أكلات خليجية"],
["خبز أحمر","Red bread",265,9,53,2,"أكلات خليجية"],
["لقيمات","Luqaimat",340,3,50,14,"أكلات خليجية"],
["كليجا","Kleija",380,5,60,14,"أكلات خليجية"],
["معمول بالتمر","Date maamoul",360,4,55,14,"أكلات خليجية"],
["مصابيب","Masabib",220,6,38,5,"أكلات خليجية"],
["هريس","Harees",150,5,22,4.5,"أكلات خليجية"],
["ثريد","Thareed",140,6,17,5,"أكلات خليجية"],
["مجبوس دجاج","Chicken machboos",185,11,23,5,"أكلات خليجية"],
["برياني دجاج","Chicken biryani",190,11,24,5.5,"أكلات خليجية"],
["قوزي","Quzi",220,15,16,11,"أكلات خليجية"],
["شاورما دجاج صحن","Chicken shawarma plate",165,15,8,8,"أكلات خليجية"],
["شاي كرك","Karak tea",70,2,11,2,"أكلات خليجية"],
["قهوة عربية","Arabic coffee",2,0,0.3,0,"أكلات خليجية"],
["تمر","Dates",280,2.5,75,0.4,"أكلات خليجية"],
["رز بخاري","Bukhari rice",160,3,32,2,"أكلات خليجية"],
["منسف","Mansaf",190,13,18,7,"أكلات شامية"],
["مقلوبة","Maqluba",170,8,22,6,"أكلات شامية"],
["شيش طاووق","Shish tawook",190,24,3,9,"أكلات شامية"],
["كبة مقلية","Fried kibbeh",280,12,20,17,"أكلات شامية"],
["فتوش","Fattoush",90,2,10,5,"أكلات شامية"],
["تبولة","Tabbouleh",110,2,12,6,"أكلات شامية"],
["حمص بطحينة","Hummus",170,7,14,10,"أكلات شامية"],
["متبل","Mutabbal",150,3,8,12,"أكلات شامية"],
["مجدرة","Mujaddara",150,5,25,4,"أكلات شامية"],
["مسخن","Musakhan",175,12,16,7,"أكلات شامية"],
["مناقيش زعتر","Zaatar manakish",300,7,40,12,"أكلات شامية"],
["مناقيش جبنة","Cheese manakish",330,12,38,14,"أكلات شامية"],
["صحن فلافل","Falafel plate",330,13,32,17,"أكلات شامية"],
["كنافة نابلسية","Nabulsi konafa",400,7,48,20,"أكلات شامية"],
["عوامة","Awameh",350,3,50,16,"أكلات شامية"],
["حلاوة بالجبن","Halawa with cheese",380,8,55,15,"أكلات شامية"],
["كباب حلبي","Aleppo kebab",250,21,2,18,"أكلات شامية"],
["كفتة مشوية","Grilled kofta",235,18,4,17,"أكلات شامية"],
["فتة حمص","Hummus fattah",160,6,18,7,"أكلات شامية"],
["لبنة بالزيت","Labneh with oil",210,9,5,17,"أكلات شامية"],
["زعتر بالزيت","Zaatar with oil",300,5,20,22,"أكلات شامية"],
["بقلاوة","Baklava",420,6,45,25,"أكلات شامية"],
["كسكسي بالخضار","Vegetable couscous",130,4,22,3,"أكلات مغربية"],
["كسكسي باللحم","Lamb couscous",160,8,20,5,"أكلات مغربية"],
["طاجين دجاج","Chicken tagine",140,10,9,7,"أكلات مغربية"],
["حريرة","Harira",90,4,14,2,"أكلات مغربية"],
["مسمن","Msemen",330,6,40,16,"أكلات مغربية"],
["بريوات باللوز","Almond briouat",400,6,45,22,"أكلات مغربية"],
["رفيسة","Rfissa",180,6,28,5,"أكلات مغربية"],
["بسطيلة دجاج","Chicken bastilla",230,11,20,12,"أكلات مغربية"],
["سلو","Sellou",450,8,50,25,"أكلات مغربية"],
["حرشة","Harcha",300,5,42,12,"أكلات مغربية"],
["شاي بالنعناع","Mint tea",40,0,10,0,"أكلات مغربية"],
["مروزية","Mrouzia",220,14,14,12,"أكلات مغربية"],
["شكشوكة مغربية","Moroccan shakshuka",110,6,7,6,"أكلات مغربية"],
["دولمة","Dolma",130,6,14,5,"أكلات عراقية"],
["مسقوف","Maskouf",170,14,12,7,"أكلات عراقية"],
["كباب عراقي","Iraqi kebab",260,20,3,19,"أكلات عراقية"],
["تشريب","Tashreeb",160,9,18,6,"أكلات عراقية"],
["لبلبي","Lablabi",170,8,26,4,"أكلات عراقية"],
["كاهي","Kahi",250,6,30,12,"أكلات عراقية"],
["شربت زبيب","Raisin sharbat",120,0,30,0,"أكلات عراقية"],
["قيمة","Qeema",150,9,12,7,"أكلات عراقية"]];
const FOOD_EMO={"بيضة كاملة": "🥚", "بياض البيض": "🥚", "صفار البيض": "🍳", "لبن كامل الدسم": "🥛", "لبن خالي الدسم": "🥛", "زبادي كامل الدسم": "🥣", "زبادي يوناني": "🥣", "جبنة قريش": "🧀", "جبنة بيضاء": "🧀", "جبنة رومي": "🧀", "موزاريلا": "🧀", "شيدر": "🧀", "لبنة": "🥣", "قشطة": "🍦", "زبدة": "🧈", "شوفان جاف": "🥣", "أرز أبيض مطبوخ": "🍚", "أرز بني مطبوخ": "🍚", "أرز أبيض جاف": "🌾", "مكرونة مطبوخة": "🍝", "مكرونة جافة": "🍝", "عيش بلدي": "🫓", "عيش فينو": "🥖", "توست أبيض": "🍞", "توست أسمر": "🍞", "دقيق قمح": "🌾", "ذرة مسلوقة": "🌽", "فشار بدون زيت": "🍿", "بطاطس مسلوقة": "🥔", "بطاطس مشوية": "🥔", "بطاطس مقلية": "🍟", "بطاطا حلوة": "🍠", "عدس مطبوخ": "🍲", "عدس جاف": "🫘", "فول مدمس": "🫘", "فاصوليا بيضاء مطبوخة": "🫘", "حمص مطبوخ": "🫘", "ترمس مسلوق": "🫘", "بسلة مطبوخة": "🫛", "فلافل مقلية": "🧆", "فول سوداني": "🥜", "لوز": "🌰", "عين جمل": "🌰", "كاجو": "🥜", "بذور عباد الشمس": "🌻", "طحينة": "🫙", "سمسم": "🌾", "صدر دجاج مطبوخ": "🍗", "ورك دجاج مطبوخ": "🍗", "دجاجة مشوية بالجلد": "🍗", "كبدة بقري مطبوخة": "🥩", "لحم بقري قليل الدهن": "🥩", "لحم مفروم مطبوخ": "🍖", "لحم ضاني مطبوخ": "🍖", "بسطرمة": "🥓", "سجق": "🌭", "لانشون": "🥪", "تونة بالماء مصفاة": "🐟", "سردين": "🐟", "بلطي مشوي": "🐟", "سمك بوري مشوي": "🐠", "جمبري مطبوخ": "🦐", "سلمون مطبوخ": "🍣", "سبيط مطبوخ": "🦑", "تفاح": "🍎", "موز": "🍌", "برتقال": "🍊", "مانجو": "🥭", "عنب": "🍇", "فراولة": "🍓", "بلح طازج": "🌴", "تمر مجفف": "🌴", "تين": "🍑", "جوافة": "🍐", "رمان": "🍒", "بطيخ": "🍉", "أفوكادو": "🥑", "طماطم": "🍅", "خيار": "🥒", "خس": "🥬", "جرجير": "🌿", "سبانخ": "🥬", "بروكلي": "🥦", "جزر": "🥕", "بصل": "🧅", "كوسة": "🥒", "باذنجان": "🍆", "ملوخية مطبوخة": "🌿", "بسلة وجزر مطبوخ": "🥕", "زيت زيتون": "🫒", "زيت ذرة": "🌽", "سكر أبيض": "🍬", "عسل أبيض": "🍯", "مربى": "🍓", "كاكاو خام غير محلى": "🍫", "شيكولاتة بالحليب": "🍫", "بسكويت سادة": "🍪", "كيك سادة": "🍰", "أرز بلبن": "🍮", "مكرونة بالبشاميل": "🍝", "كشري مصري": "🍲", "محشي كرنب": "🥬", "محشي ورق عنب": "🌿", "محشي كوسة": "🥒", "مسقعة": "🍆", "شوربة عدس": "🥣", "فتة مصرية": "🍛", "طعمية في عيش": "🥙", "فول بالزيت": "🫘", "كبدة اسكندراني": "🥩", "شاورما فراخ": "🌯", "شاورما لحمة": "🌯", "ملوخية بالأرانب": "🥘", "بسبوسة": "🍰", "كنافة": "🥮", "قطايف بالمكسرات": "🥞", "مهلبية": "🍮", "جلاش حلو": "🥧", "آيس كريم": "🍨", "عصير برتقال طازج": "🧃", "عصير مانجو محلى": "🥭", "قهوة سادة": "☕", "شاي بدون سكر": "🍵", "نسكافيه بالحليب والسكر": "☕", "مشروب كاكاو بالحليب": "🍫", "بروتين مصل اللبن مسحوق": "💪", "حليب بودرة كامل الدسم": "🥛", "خميرة غذائية": "✨"};const FOOD_HUE={"بيض": 45, "ألبان": 205, "حبوب": 38, "مخبوزات": 30, "نشويات": 25, "بقوليات": 100, "مكسرات": 28, "بذور": 50, "لحوم": 355, "أسماك": 195, "فاكهة": 340, "خضار": 135, "زيوت": 62, "إضافات": 280, "حلويات": 320, "أكلات مصرية": 12, "مشروبات": 175, "مكملات غذائية": 260};const FOOD_NOPHOTO=new Set(["أرز بلبن", "مشروب كاكاو بالحليب", "نسكافيه بالحليب والسكر", "أرز أبيض جاف", "حليب بودرة كامل الدسم", "بروتين مصل اللبن مسحوق", "توست أبيض", "توست أسمر"]);
const FOOD_SERVINGS = {"بيضة كاملة":[["بيضة صغيرة",38],["بيضة متوسطة",50],["بيضة كبيرة",56],["بيضتان متوسطتان",100]],"بياض البيض":[["بياض بيضة",33],["بياض بيضتين",66],["بياض 3 بيضات",99]],"صفار البيض":[["صفار بيضة",17],["صفار بيضتين",34]],"لبن كامل الدسم":[["نصف كوب",125],["كوب",250],["مج",300]],"لبن خالي الدسم":[["نصف كوب",125],["كوب",250]],"زبادي كامل الدسم":[["علبة صغيرة",105],["علبة متوسطة",170],["كوب",245]],"زبادي يوناني":[["علبة صغيرة",150],["علبة",170],["كوب",245]],"جبنة قريش":[["3 ملاعق كبيرة",60],["نصف كوب",110],["كوب",220]],"جبنة بيضاء":[["قطعة صغيرة",30],["شريحة",25],["قطعة متوسطة",50]],"شوفان جاف":[["3 ملاعق كبيرة",30],["نصف كوب",40],["كوب",80]],"أرز أبيض مطبوخ":[["نصف كوب",80],["كوب",160],["طبق صغير",200],["طبق متوسط",300]],"أرز بني مطبوخ":[["نصف كوب",80],["كوب",195],["طبق متوسط",280]],"أرز أبيض جاف":[["ربع كوب",45],["نصف كوب",90],["كوب",180]],"مكرونة مطبوخة":[["نصف كوب",70],["كوب",140],["طبق متوسط",250]],"عيش بلدي":[["ربع رغيف",22],["نصف رغيف",45],["رغيف متوسط",90],["رغيف كبير",120]],"عيش فينو":[["نصف رغيف",30],["رغيف",60]],"توست أبيض":[["شريحة",25],["شريحتان",50]],"توست أسمر":[["شريحة",28],["شريحتان",56]],"ذرة مسلوقة":[["نصف كوب حبوب",80],["كوز متوسط بدون قلب",100]],"بطاطس مسلوقة":[["حبة صغيرة",100],["حبة متوسطة",170],["حبة كبيرة",250]],"بطاطس مشوية":[["حبة متوسطة",170],["حبة كبيرة",250]],"بطاطا حلوة":[["حبة صغيرة",100],["حبة متوسطة",180],["حبة كبيرة",250]],"عدس مطبوخ":[["نصف كوب",100],["كوب",198],["طبق شوربة متوسط",250]],"فول مدمس":[["4 ملاعق كبيرة",100],["نصف كوب",85],["كوب",170],["طبق متوسط",250]],"حمص مطبوخ":[["نصف كوب",82],["كوب",164]],"ترمس مسلوق":[["نصف كوب",85],["كوب",170]],"فلافل مقلية":[["قرص صغير",25],["قرص متوسط",35],["3 أقراص متوسطة",105]],"فول سوداني":[["ملعقة كبيرة",16],["قبضة يد صغيرة",30],["ربع كوب",36]],"لوز":[["10 حبات",12],["20 حبة",24],["قبضة صغيرة",28]],"صدر دجاج مطبوخ":[["قطعة صغيرة",90],["قطعة متوسطة",120],["قطعة كبيرة",170],["كف اليد تقريبًا",100]],"ورك دجاج مطبوخ":[["ورك متوسط بدون عظم",90],["وركان متوسطان",180]],"كبدة بقري مطبوخة":[["3 ملاعق كبيرة",75],["طبق صغير",120],["طبق متوسط",180]],"لحم بقري قليل الدهن":[["قطعة صغيرة",90],["قطعة متوسطة",120],["قطعة كبيرة",170]],"تونة بالماء مصفاة":[["نصف علبة مصفاة",60],["علبة صغيرة مصفاة",100],["علبة متوسطة مصفاة",120]],"بلطي مشوي":[["سمكة صغيرة صافي لحم",100],["سمكة متوسطة صافي لحم",150],["سمكة كبيرة صافي لحم",200]],"جمبري مطبوخ":[["10 حبات متوسطة",85],["15 حبة متوسطة",130]],"موز":[["نصف موزة",60],["موزة صغيرة",90],["موزة متوسطة",118],["موزة كبيرة",135]],"تفاح":[["تفاحة صغيرة",150],["تفاحة متوسطة",180],["تفاحة كبيرة",220]],"برتقال":[["برتقالة صغيرة",100],["برتقالة متوسطة",130],["برتقالة كبيرة",180]],"مانجو":[["نصف ثمرة متوسطة",100],["كوب مكعبات",165],["ثمرة متوسطة صافي",200]],"تمر مجفف":[["تمرة صغيرة",7],["تمرة مجدول كبيرة",24],["3 تمرات صغيرة",21]],"بلح طازج":[["حبة",15],["5 حبات",75]],"جوافة":[["ثمرة صغيرة",100],["ثمرة متوسطة",150]],"بطيخ":[["كوب مكعبات",150],["شريحة متوسطة",280]],"طماطم":[["ثمرة صغيرة",80],["ثمرة متوسطة",120],["ثمرة كبيرة",180]],"خيار":[["ثمرة صغيرة",100],["ثمرة متوسطة",150]],"زيت زيتون":[["ملعقة صغيرة",5],["ملعقة كبيرة",14]],"زيت ذرة":[["ملعقة صغيرة",5],["ملعقة كبيرة",14]],"سكر أبيض":[["ملعقة صغيرة",4],["ملعقة كبيرة",12]],"عسل أبيض":[["ملعقة صغيرة",7],["ملعقة كبيرة",21]],"أرز بلبن":[["نصف كوب",120],["كوب صغير",180],["طبق متوسط",250]],"مكرونة بالبشاميل":[["قطعة صغيرة",150],["قطعة متوسطة",220],["طبق متوسط",300]],"كشري مصري":[["طبق صغير",250],["طبق متوسط",350],["طبق كبير",500]],"محشي كرنب":[["5 صوابع متوسطة",150],["10 صوابع",300]],"محشي ورق عنب":[["5 صوابع متوسطة",100],["10 صوابع",200]],"محشي كوسة":[["حبة متوسطة",100],["3 حبات",300]],"مسقعة":[["نصف كوب",120],["طبق صغير",200],["طبق متوسط",300]],"شوربة عدس":[["كوب",240],["طبق متوسط",300]],"فتة مصرية":[["طبق صغير",250],["طبق متوسط",400]],"طعمية في عيش":[["ساندوتش صغير",150],["ساندوتش متوسط",200]],"فول بالزيت":[["نصف كوب",100],["طبق صغير",200],["طبق متوسط",300]],"كبدة اسكندراني":[["ساندوتش صغير",150],["طبق متوسط",200]],"شاورما فراخ":[["ساندوتش صغير",180],["ساندوتش متوسط",250],["طبق بدون عيش",200]],"شاورما لحمة":[["ساندوتش صغير",180],["ساندوتش متوسط",250],["طبق بدون عيش",200]],"بسبوسة":[["قطعة صغيرة",50],["قطعة متوسطة",80]],"كنافة":[["قطعة صغيرة",60],["قطعة متوسطة",100]],"قطايف بالمكسرات":[["قطعة",60],["قطعتان",120]],"مهلبية":[["كوب صغير",150],["كوب متوسط",200]],"جلاش حلو":[["قطعة صغيرة",50],["قطعة متوسطة",80]],"آيس كريم":[["سكوب",60],["كوب صغير",130]],"عصير برتقال طازج":[["نصف كوب",120],["كوب",240]],"عصير مانجو محلى":[["نصف كوب",120],["كوب",240]]};
const FOOD_PORTIONS = [25,30,40,50,60,75,80,90,100,120,125,150,180,200,220,250,300,350,400,500];
const FOOD_FACTS = FOOD_BASE.flatMap((f,i)=>FOOD_PORTIONS.map(g=>({i,g,kcal:+(f[2]*g/100).toFixed(1),protein:+(f[3]*g/100).toFixed(1),carbs:+(f[4]*g/100).toFixed(1),fat:+(f[5]*g/100).toFixed(1)})));
let foodSearch='',foodQuery='',foodCat='الكل',foodGrams=100,foodSelected=0;
const foodNum=n=>Number(n).toFixed(1).replace(/\.0$/,'');
function foodDbHtml(){
 const cats=['الكل',...new Set(FOOD_BASE.map(x=>x[6]))];
 const term=nz(foodSearch.trim());
 const found=FOOD_BASE.map((f,i)=>({f,i})).filter(({f})=>foodCat=='الكل'||f[6]==foodCat).filter(({f})=>!term||nz(f[0]+' '+f[1]+' '+f[6]).includes(term));
 const selected=FOOD_BASE[foodSelected]||FOOD_BASE[0],factor=(+foodGrams||0)/100;
 const foodEmoji=f=>{const pp=FOOD_NOPHOTO.has(f[0])?'':foodPic(f[0]);if(pp)return '<img loading="lazy" decoding="async" class=fp src="'+pp+'" alt="">';const e=FOOD_EMO[f[0]]||'🍽️',h=FOOD_HUE[f[6]]??215;return '<span class=fe style="--h:'+h+'">'+e+'</span>'};
 const nutrition=`<div class="m m4 food-macros"><div><b>${foodNum(selected[2]*factor)}</b><span>سعرة</span></div><div><b>${foodNum(selected[3]*factor)}g</b><span>بروتين</span></div><div><b>${foodNum(selected[4]*factor)}g</b><span>كارب</span></div><div><b>${foodNum(selected[5]*factor)}g</b><span>دهون</span></div></div>`;
 return `<section class="food-library-hero"><div class="food-library-title"><span class="food-crown">👑</span><div><h2>موسوعة فورمة الغذائية</h2><p>كل أكلك… أرقامه قدامك</p></div><span class="food-stack">📚</span></div><p class="food-library-desc">ابحث عن أي طعام واعرف السعرات والبروتين والكارب والدهون لكل 100 جرام، مع إمكانية حساب الكمية اللي بتاكلها.</p>
 <div class="food-search-wrap"><span>⌕</span><input value="${esc(foodQuery).replace(/"/g,'&quot;').replace(/'/g,'&#39;')}" placeholder="ابحث بسهولة عن أي طعام..." oninput="foodQuery=this.value" onkeydown="if(event.key==='Enter'){foodSearch=foodQuery.trim();render()}"><button type="button" class="food-search-btn" onclick="foodSearch=foodQuery.trim();render()">${LG=='en'?'Search':'بحث'}</button></div>
 <div class="food-categories">${cats.map((c,i)=>`<button class="food-cat ${foodCat==c?'on':''}" onclick="foodCat='${c}';render()">${({'الكل':'🍽️','بيض':'🥚','ألبان':'🥛','حبوب':'🌾','لحوم':'🥩','أسماك':'🐟','خضروات':'🥦','فاكهة':'🍎','فواكه':'🍎','مكسرات':'🥜','بذور':'🌰','دهون':'🧈','بقوليات':'🫘'})[c]||'🥗'} ${c}</button>`).join('')}</div>
 <div class="food-results-head"><b>نتائج البحث</b><span><strong>${found.length}</strong> صنف غذائي</span></div>
 <div class="food-grid">${found.map(({f,i})=>`<button class="food-item ${foodSelected==i?'selected':''}" onclick="foodSelected=${i};foodGrams=100;render()"><span class="food-item-emoji">${foodEmoji(f)}</span><span class="food-item-copy"><b>${f[0]}</b><small>${f[2]} سعرة <i>•</i> ${f[3]}g بروتين / 100g</small></span><span class="food-item-arrow">‹</span></button>`).join('')}</div>
 <p class="food-footnote">القيم الغذائية تقديرية وقد تختلف حسب النوع وطريقة التحضير. إجمالي قاعدة البيانات: ${FOOD_BASE.length} صنف.</p></section>
 <section class="food-selected-card"><div class="food-selected-head"><span class="food-selected-icon">${foodEmoji(selected)}</span><div><small>الصنف المختار</small><h2>${selected[0]}</h2><p>${selected[6]} • ${selected[1]}</p></div></div>
 <label>اختار حجم الحصة</label><div class="food-portions">${(FOOD_SERVINGS[selected[0]]||[]).map(([label,g])=>`<button class="food-cat" onclick="foodGrams=${g};render()">${label} • ${g} جم</button>`).join('')||'<span class="note">اكتب الكمية بالجرام</span>'}</div>
 <label>أو أدخل الكمية بالجرام</label><input class="food-grams" type=number min=1 max=3000 value="${foodGrams}" oninput="foodGrams=Math.max(1,Math.min(3000,+this.value||1));foodResultUpdate()">
 <div class="food-portions">${[50,100,150,200,250,300].map(g=>`<button class="food-cat" onclick="foodGrams=${g};render()">${g} جم</button>`).join('')}</div><div id="food-result">${nutrition}</div>
 <p class="food-footnote">لكل 100 جم: ${selected[2]} سعرة • بروتين ${selected[3]} جم • كارب ${selected[4]} جم • دهون ${selected[5]} جم.</p></section>`;
}
function foodResultUpdate(){const e=document.getElementById('food-result');if(!e)return;const f=FOOD_BASE[foodSelected],k=(+foodGrams||0)/100;e.innerHTML=`<div class="m m4"><div><b>${foodNum(f[2]*k)}</b><span>سعرة</span></div><div><b>${foodNum(f[3]*k)}g</b><span>بروتين</span></div><div><b>${foodNum(f[4]*k)}g</b><span>كارب</span></div><div><b>${foodNum(f[5]*k)}g</b><span>دهون</span></div></div>`}

/* ===== حسابات ===== */
function calc(p){const w=+p.w,h=+p.h,a=+p.a;let bmr=10*w+6.25*h-5*a+(p.sx=='m'?5:-161);const tt=bmr*(+p.act);const k=Math.round(tt*({cut:.8,bulk:1.12,keep:1}[p.goal]));const pr=Math.round(w*(p.goal=='cut'?2.2:2)),f=Math.round(w*.9),c=Math.round((k-pr*4-f*9)/4);return{k,pr,f,c,bmi:(w/((h/100)**2)).toFixed(1),wt:(w*.035).toFixed(1)}}
function rec(p){const d=+p.days;if(d>=6)return p.lv=='adv'?1:0;if(d==5)return p.lv=='beg'?2:0;if(d==4)return p.lv=='beg'?2:3;return p.lv=='beg'?2:0}
const prof=()=>P?`العميل: ${P.sx=='m'?'ذكر':'أنثى'}، ${P.a} سنة، ${P.h} سم، ${P.w} كجم، الهدف: ${{cut:'تنشيف',bulk:'تضخيم',keep:'ثبات'}[P.goal]}، الطبقة الاقتصادية: ${{low:'محدودة',mid:'متوسطة',hi:'مرتفعة'}[P.cl]}، ${P.days} أيام تمرين، المستوى: ${{beg:'مبتدئ',mid:'متوسط',adv:'متقدم'}[P.lv]}، السعرات المحسوبة ${calc(P).k}.${nfProfExtra()}`:'لا توجد بيانات.';
const sys=()=>LG=='en'?"You are a smart fitness and nutrition coach in the Forma app. Always reply in English, concise and well organized, and consider the person's budget and foods available in Egypt. Recommend a medical check-up if there is any illness. The profile below is written in Arabic. ":'أنت مدرب لياقة وتغذية ذكي في تطبيق فورمة. رد بالعامية المصرية، مختصر ومنظم، وراعِ ميزانية الشخص وأكلات مصرية متاحة. نبّه للكشف الطبي عند وجود أمراض. ';
/* ===== مدرب فورمة: ذكاء جوه التطبيق نفسه (من غير إنترنت ومن غير أي خدمة خارجية) ===== */
const nz=s=>String(s).toLowerCase().replace(/[ً-ْ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
const R=(a,b)=>LG=='en'?b:a;
const DAYS={ar:['السبت','الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'],en:['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday']};
const PL={ar:{low:[['غدا: كشري بكمية معقولة + بيضتين','غدا: رز + كبدة + سلطة'],['عشا: تونة + سلطة + عيش','عشا: فول بزيت قليل + بيضة + سلطة']],mid:[['غدا: رز + لحمة قليلة الدهن + خضار','غدا: مكرونة + صدور فراخ + سلطة'],['عشا: زبادي يوناني + شوفان + فاكهة','عشا: أومليت بيض بالخضار + عيش حبوب']],hi:[['غدا: صدور فراخ مشوية + رز بني + خضار','غدا: سمك مشوي + بطاطس مشوية + سلطة'],['عشا: ستيك قليل الدهن + خضار مشوي','عشا: سلطة تونة + أفوكادو + توست حبوب']]},
en:{low:[['Lunch: koshari in a sensible portion + 2 eggs','Lunch: rice + liver + salad'],['Dinner: tuna + salad + bread','Dinner: fava beans with a little oil + egg + salad']],mid:[['Lunch: rice + lean beef + vegetables','Lunch: pasta + chicken breast + salad'],['Dinner: Greek yogurt + oats + fruit','Dinner: vegetable omelet + whole-grain bread']],hi:[['Lunch: grilled chicken breast + brown rice + vegetables','Lunch: grilled fish + roasted potatoes + salad'],['Dinner: lean steak + grilled vegetables','Dinner: tuna salad + avocado + whole-grain toast']]}};
function exText(x){const d=TP[x.k];if(!d)return nm(x);const[m,h,mi]=d[LG=='en'?1:0].split('~');return `**${nm(x)}**\n🎯 ${m}\n📋 ${h}\n⚠️ ${t('mis')}:\n${mi.split('|').map(z=>'• '+z).join('\n')}\n🔢 ${x.g=='كارديو'?t('s_card'):x.g=='بطن'?t('s_abs'):t('s_'+(P?P.lv:'beg'))}`}
const GEN=new Set(['بار','دامبل','كابل','ماكينه','سميث','مائل','واسع','ضيق','جالس','واقف','ممدد','ضغط','سحب','رفرفه','قبضه','ذراع','مستقيم','امامي','خلفي','جانبي','منحدر','تمرين','تمارين','with','the']);
const TOK=s=>s.split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>=3);
function findEx(n,fuzzy){let best=null,bl=0;for(const x of EX)for(const s of [nz(x.n),x.en.toLowerCase()]){const ok=s.length>4?n.includes(s):(' '+n+' ').includes(' '+s+' ');if(ok&&s.length>bl){best=x;bl=s.length}}if(best||!fuzzy)return best;const Q=TOK(n);let sc=0;for(const x of EX){const hit=[...TOK(nz(x.n)),...TOK(x.en.toLowerCase())].filter(w=>!GEN.has(w)&&Q.includes(w)).length;if(hit>sc){sc=hit;best=x}}return best}
const GK={'صدر':/صدر|chest|pecs?\b/,'ظهر':/ظهر|\bback\b|lats?\b/,'كتف':/كتف|shoulder|delts?\b/,'بايسبس':/بايسبس|biceps?/,'ترايسبس':/ترايسبس|triceps?/,'أرجل':/ارجل|رجل|\blegs?\b|quads?|hamstring/,'بطن':/بطن|\babs\b|\bcore\b/,'كارديو':/كارديو|cardio/,'ساعد':/ساعد|forearm/};
function localAI(msgs){const raw=msgs[msgs.length-1].content,n=nz(raw.split('\n')[0]).trim(),c=calc(P);
const ex=findEx(n,false);if(ex)return exText(ex);
if(/دهون|كرش|دهن|belly|fat loss|lose fat|lose weight|weight loss|تخسيس|تنشيف|نزول وزن|انزل وزن|اخس/.test(n)){const k=calc(Object.assign({},P,{goal:'cut'}));return R(`مفيش تمرين بيحرق دهون البطن لوحده (الحرق الموضعي مش حقيقي). الدهون بتنزل من الجسم كله مع عجز في السعرات:\n• سعراتك للتنشيف حوالي **${k.k}** سعرة يوميًا حسب بياناتك\n• بروتين **${k.pr}g** يوميًا عشان تحافظ على العضل\n• تمارين مقاومة 3–5 مرات في الأسبوع + مشي 30–45 دقيقة يوميًا\n• نوم 7–9 ساعات، وقلّل السكريات والمشروبات المحلاة\n• تمارين البطن بتقوّي العضل بس مش بتحرق الدهون اللي فوقه`,`No exercise burns belly fat on its own (spot reduction is a myth). Fat comes off the whole body when you eat in a calorie deficit:\n• Your cutting calories are about **${k.k}** kcal a day based on your data\n• **${k.pr}g** protein a day to keep your muscle\n• Resistance training 3–5 times a week + 30–45 minutes of walking daily\n• Sleep 7–9 hours and cut sugar and sweet drinks\n• Ab exercises strengthen the muscle but do not burn the fat covering it`)}
if(/تمرين|تمارين|exercise|workout|اتمرن|train/.test(n))for(const g in GK)if(GK[g].test(n)){const l=EX.filter(e=>e.g==g);return R(`تمارين ${g} (${l.length}):\n`,`${GN[g]} exercises (${l.length}):\n`)+l.map(e=>'• '+nm(e)).join('\n')+R('\n\nاكتب اسم أي تمرين منهم وأنا أشرحه لك، أو افتح تبويب "التمارين".','\n\nType any exercise name and I will explain it, or open the "Exercises" tab.')}
if(/نظام|جدول|برنامج|split|routine|program|schedule/.test(n)&&/تمرين|تمارين|train|workout|split|routine|program|gym|تمرن/.test(n)){const s=SP[rec(P)],ds=s.days.map((d,j)=>`${j+1}. ${tr(DN,d[0])} (${d[1].split(',').map(gn).join(LG=='en'?', ':'، ')})`).join('\n');return R(`أنسب نظام ليك: **${s.n}** (${s.d})\n${ds}\n\n💡 سخّن 5–10 دقايق قبل التمرين، وزوّد الوزن أو العدات تدريجيًا كل أسبوع، وخد يوم راحة على الأقل في الأسبوع. تقدر تشوف كل الأنظمة في تبويب "الأنظمة".`,`Best split for you: **${tr(SPN,s.n)}** (${s.d.replace('أيام','days')})\n${ds}\n\n💡 Warm up 5–10 minutes, add weight or reps gradually each week, and take at least one rest day a week. You can see every split in the "Splits" tab.`)}
if(/جدول|اسبوع|week/.test(n)&&/اكل|وجبات|دايت|غذاء|غذائي|diet|meal|food|nutrition/.test(n))return weekLocal();
if(/اكل|وجبات|دايت|غذاء|غذائي|diet|meal|food|nutrition|eat/.test(n)){const sp=[.25,.35,.15,.25],FL=nfTodayLines();return R(`هدفك اليومي: **${c.k}** سعرة | بروتين **${c.pr}g** | كارب **${c.c}g** | دهون **${c.f}g**\n`,`Your daily target: **${c.k}** kcal | protein **${c.pr}g** | carbs **${c.c}g** | fat **${c.f}g**\n`)+FL.map((m,i)=>`• ${m} (${Math.round(c.k*sp[i])} ${t('kcal')})`).join('\n')+R('\n\nلو عايز جدول أسبوع كامل اكتب: "جدول غذائي لأسبوع".','\n\nFor a full week, type: "weekly meal plan".')}
if(/سعرات|سعره|سعراتي|ماكروز|كالوري|calories|calorie|macros|kcal/.test(n))return R(`حسب بياناتك:\n• السعرات: **${c.k}** يوميًا\n• بروتين: **${c.pr}g** | كارب: **${c.c}g** | دهون: **${c.f}g**\n• BMI: ${c.bmi}\nالحساب بمعادلة Mifflin-St Jeor ومستوى نشاطك وهدفك. دي أرقام تقريبية، عدّلها حسب نتيجتك بعد 2–3 أسابيع.`,`Based on your data:\n• Calories: **${c.k}** a day\n• Protein: **${c.pr}g** | Carbs: **${c.c}g** | Fat: **${c.f}g**\n• BMI: ${c.bmi}\nCalculated with the Mifflin-St Jeor equation, your activity level and goal. These are estimates, so adjust them based on your results after 2–3 weeks.`);
if(/بروتين|protein/.test(n))return R(`مصادر بروتين رخيصة ومتاحة (القيم تقريبية):\n• بيض: حوالي 6g للبيضة\n• عدس وفول: حوالي 8–9g لكل 100g مطبوخ\n• جبنة قريش: حوالي 11g لكل 100g\n• فراخ (وراك/أجنحة/صدور): حوالي 25g لكل 100g مطبوخ\n• تونة معلبة: حوالي 25g لكل 100g\n• كبدة: حوالي 20–25g لكل 100g\n• سوداني: حوالي 25g لكل 100g (سعراته عالية)\n• لبن وزبادي: 3–6g لكل 100g\nهدفك اليومي: **${c.pr}g** بروتين.`,`Cheap, easy-to-find protein sources (approximate values):\n• Eggs: about 6g each\n• Lentils and fava beans: about 8–9g per 100g cooked\n• Cottage cheese: about 11g per 100g\n• Chicken (thighs/wings/breast): about 25g per 100g cooked\n• Canned tuna: about 25g per 100g\n• Liver: about 20–25g per 100g\n• Peanuts: about 25g per 100g (high in calories)\n• Milk and yogurt: 3–6g per 100g\nYour daily target: **${c.pr}g** protein.`);
if(/تضخيم|اكبر|عضل|bulk|gain|massa|muscle/.test(n)){const k=calc(Object.assign({},P,{goal:'bulk'}));return R(`للتضخيم:\n• سعرات حوالي **${k.k}** يوميًا (فائض بسيط)\n• بروتين **${k.pr}g** يوميًا\n• تمارين تقيلة على التمارين المركبة (سكوات، بنش، ديدلفت، عقلة) مع زيادة تدريجية في الوزن\n• نوم كفاية وراحة 48 ساعة للعضلة قبل ما تضربها تاني\n• اتوقع زيادة وزن حوالي 0.25–0.5 كجم في الأسبوع، أكتر من كده غالبًا دهون`,`For muscle gain:\n• Around **${k.k}** kcal a day (a small surplus)\n• **${k.pr}g** protein a day\n• Train heavy on compound lifts (squat, bench, deadlift, pull-up) and add weight gradually\n• Enough sleep and about 48 hours of rest before training a muscle again\n• Expect about 0.25–0.5 kg of weight gain a week; more than that is mostly fat`)}
if(/مياه|ماء|ميه|water|hydrat/.test(n))return R(`محتاج حوالي **${c.wt} لتر** مياه يوميًا، وزوّد في الحر وأيام التمرين.`,`You need about **${c.wt} L** of water a day; drink more in hot weather and on training days.`);
if(/نوم|استشفاء|راحه|sleep|recovery|rest/.test(n))return R('النوم 7–9 ساعات هو أهم عامل للتعافي وبناء العضل. خد يوم راحة واحد على الأقل في الأسبوع، وماتضربش نفس العضلة قبل 48 ساعة، وكل بروتين كفاية وشرب مياه.','Sleeping 7–9 hours is the biggest factor for recovery and muscle growth. Take at least one rest day a week, do not train the same muscle again within 48 hours, and get enough protein and water.');
if(/مكمل|كرياتين|واي|creatine|whey|supplement|bcaa/.test(n))return R('المكملات مش ضرورية. الأكل والنوم والتمرين هم الأساس. الكرياتين مونوهيدرات (3–5g يوميًا) من أكتر المكملات اللي عليها أدلة، والواي مجرد وسيلة سهلة لتكملة البروتين. لو عندك مرض أو بتاخد أدوية اسأل دكتور قبل أي مكمل.','Supplements are not necessary; food, sleep and training come first. Creatine monohydrate (3–5g a day) is among the best-studied supplements, and whey is just a convenient way to top up protein. If you have a medical condition or take medication, ask a doctor before any supplement.');
if(/احماء|اسخن|سخن|warm/.test(n))return R('الإحماء: 5 دقايق كارديو خفيف، بعدين حركات تحريك للمفاصل اللي هتشتغل، وبعدين 1–2 مجموعة خفيفة من أول تمرين بنصف الوزن.','Warm-up: 5 minutes of light cardio, then mobility for the joints you will use, then 1–2 light sets of your first exercise at about half the weight.');
if(/الم|وجع|اصابه|تكسير|ركبتي|كتفي|ظهري|ضهري|pain|injur|sore|hurt/.test(n))return R('التكسير العضلي الخفيف بعد التمرين (24–72 ساعة) طبيعي. لكن لو الألم حاد أو في المفصل أو معاه ورم أو تنميل أو بيزيد مع الوقت، وقّف التمرين على المنطقة دي واستشر دكتور. التطبيق إرشادي ومش بديل عن الطبيب.','Mild muscle soreness 24–72 hours after training is normal. But if the pain is sharp, in a joint, comes with swelling or numbness, or keeps getting worse, stop training that area and see a doctor. This app is for guidance only and is not a substitute for a doctor.');
if(/كارديو|cardio|مشي|جري|running|walk/.test(n))return R('كارديو مناسب: مشي سريع أو دراجة 20–40 دقيقة، 3–5 مرات في الأسبوع. لو بتنشف، المشي اليومي 30–45 دقيقة سهل ومش بيستنزف طاقتك للتمرين. HIIT مرتين في الأسبوع كفاية.','Good cardio: brisk walking or cycling for 20–40 minutes, 3–5 times a week. If you are cutting, daily walking for 30–45 minutes is easy and does not drain your training energy. HIIT twice a week is plenty.');
if(/مبتدا|مبتدئ|مبتدي|beginner|ابدا|اول مره|start/.test(n))return R('لو مبتدئ: ابدأ بنظام Upper / Lower (4 أيام) أو 3 أيام فول بدي، ركّز على التمارين الأساسية (سكوات، بنش، سحب، ضغط كتف) بوزن خفيف وأداء صح، 3 مجموعات × 10–12 عدة، وزوّد الوزن شوية شوية.','If you are a beginner: start with Upper / Lower (4 days) or 3 full-body days, focus on the basics (squat, bench, pulls, shoulder press) with light weight and good form, 3 sets × 10–12 reps, and add weight little by little.');
if(/^(هاي|اهلا|مرحبا|السلام|ازيك|hi|hello|hey)/.test(n))return R('أهلاً! أنا مدرب فورمة 💪 اسألني عن أي تمرين (اكتب اسمه وأشرحه لك)، نظام التمرين، الأكل، السعرات، بدائل البروتين، أو نزول الدهون.','Hi! I am the Forma coach 💪 Ask me about any exercise (type its name and I will explain it), your split, food, calories, protein options or fat loss.');
if(/شكرا|thanks|thank/.test(n))return R('العفو! بالتوفيق في تمرينك 💪','You are welcome! Good luck with your training 💪');
const fz=/شرح|طريقه|ازاي|كيف|اعمل|اخطاء|غلط|how|explain|form|mistake|technique/.test(n)||n.split(/\s+/).length<=3?findEx(n,true):null;if(fz)return exText(fz);
return R('مش متأكد فهمت قصدك. ممكن تسألني عن: اسم أي تمرين (مثلًا "فلاي دامبل")، تمارين عضلة معينة (مثلًا "تمارين صدر")، نظام تمرين، السعرات، الأكل، بدائل بروتين رخيصة، نزول الدهون، المكملات، أو الراحة.','I am not sure I understood. Try asking about: any exercise name (e.g. "dumbbell fly"), exercises for a muscle (e.g. "chest exercises"), a training split, calories, food, cheap protein, fat loss, supplements, or recovery.')}
async function extAI(msgs){const u=CFG.url||'https://api.openai.com/v1/chat/completions',r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+CFG.key},body:JSON.stringify({model:CFG.model||'gpt-4o-mini',messages:[{role:'system',content:sys()+prof()},...msgs.map(m=>({role:m.role,content:m.imgs&&m.imgs.length?[{type:'text',text:m.content},...m.imgs.map(u=>({type:'image_url',image_url:{url:u}}))]:m.content}))]})});if(!r.ok)throw{message:t('exterr')+' ('+r.status+')'};const j=await r.json();return j.choices[0].message.content}
async function ai(msgs){if(CFG.key)return extAI(msgs);try{const sv=await srvAI(msgs);if(sv)return sv}catch(e){}const l=msgs[msgs.length-1];if(l.att&&!l.q)return t('att_note');const r=localAI(msgs);return l.att?r+'\n\n'+t('att_note'):r}
async function run(el,prompt){el.innerHTML=`<span class=note>${t('coachth')}</span>`;try{el.innerHTML=md(await ai([{role:'user',content:prompt}]))}catch(e){el.textContent=e.message||t('err2')}}


/* ===== اللوجو ===== */
function logo(){return `<img loading="lazy" decoding="async" src="img/splash-logo.png" alt="فورمة" style="width:100%;display:block;">`}

/* ===== شاشة البداية + أول مرة ===== */
/* شاشة التحميل بقت في index.html نفسه (٣ ثواني)، وهنا بنستنى بس خلاصها قبل ما نكمل */
function splash(done){
  if(!done)return;
  if(window.formaSplashDone){window.formaSplashDone(done);return}
  try{done()}catch(e){}
}
function hideSp(){if(window.__spHide){window.__spHide();return}const s=$('#sp');s.classList.add('out');setTimeout(()=>{s.style.display='none'},500)}
function onboard(cur){onb=true;const s=$('#sp');s.style.display='flex';s.classList.remove('out');s.classList.remove('spl');s.innerHTML=`<div class=sp-in><div style="width:min(55vw,220px)">${logo()}</div><div class="card ob"><h2>${t('intro')}</h2><p class=note>${t('intro2')}</p>${lgSel()}${form(cur||{})}<button class=btn onclick="save(1)">${t('calc')}</button><p class=note style="margin-top:10px">${t('disc')}</p></div></div>`}

/* ===== الفورم والإعدادات ===== */
const F=(id,l,v)=>`<div><label>${l}</label><input id=${id} type=number inputmode=numeric value="${v||''}"></div>`;
const S=(id,l,o,v)=>`<div><label>${l}</label><select id=${id}>${o.map(x=>`<option value="${x[0]}" ${v==x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div>`;
function lgSel(){return `<div><label>${t('lang')}</label><select id=lg onchange="setLg(this.value)"><option value=ar ${LG=='ar'?'selected':''}>العربية</option><option value=en ${LG=='en'?'selected':''}>English</option></select></div>`}
function form(p){p=Object.assign({sx:'m',goal:'keep',cl:'mid',act:'1.55',days:'4',lv:'beg'},p);return `<div class=g2>${S('sx',t('sx'),[['m',t('m')],['f',t('f')]],p.sx)}${F('a',t('age'),p.a)}${F('h',t('h'),p.h)}${F('w',t('w'),p.w)}</div>
${S('goal',t('goal'),[['cut',t('g_cut')],['bulk',t('g_bulk')],['keep',t('g_keep')]],p.goal)}
${S('cn',t('cn'),CN_LIST.map(c=>[c.k,c.f+' '+(LG=='en'?c.en:c.ar)]),p.cn||'eg')}
${S('cl',t('cl'),[['low',t('cl_low')],['mid',t('cl_mid')],['hi',t('cl_hi')]],p.cl)}
<div class=g2>${S('act',t('act'),[['1.2',t('a1')],['1.375',t('a2')],['1.55',t('a3')],['1.725',t('a4')]],p.act)}${S('days',t('days'),[['3','3'],['4','4'],['5','5'],['6','6']],p.days)}</div>
${S('lv',t('lv'),[['beg',t('lv_beg')],['mid',t('lv_mid')],['adv',t('lv_adv')]],p.lv)}${nfDisForm(p)}<p id=er class=note style="color:#ff6b78"></p>`}
function readForm(){const g=i=>{const e=$('#'+i);return e?e.value:''};return{sx:g('sx'),a:g('a'),h:g('h'),w:g('w'),goal:g('goal'),cl:g('cl'),cn:g('cn')||'eg',act:g('act'),days:g('days'),lv:g('lv'),dis:[...document.querySelectorAll('.dis-cb:checked')].map(e=>e.value)}}
function extForm(){return `<h2 style="margin-top:16px">${t('ext_t')}</h2><p class=note>${t('ext_n')}</p><label>${t('ext_u')}</label><input id=xu dir=ltr placeholder="https://api.openai.com/v1/chat/completions" value="${esc(CFG.url)}"><label>${t('ext_k')}</label><input id=xk dir=ltr type=password value="${esc(CFG.key)}"><label>${t('ext_m')}</label><input id=xm dir=ltr placeholder="gpt-4o-mini" value="${esc(CFG.model)}">`}
function settings(cur){const s=$('#sh');s.className='sheet show';s.innerHTML=`<h2>⚙️ ${t('settings')}</h2>${subNote()}${lgSel()}<h2 style="margin-top:16px">${t('prof')}</h2>${form(cur||P||{})}${extForm()}<button class=btn onclick="save()">${t('save')}</button><h2 style="margin-top:16px">💾 النسخ الاحتياطي</h2><p class="note">اعمل نسخة من كل بياناتك واستوردها على أي جهاز تاني (مثل التطبيق المثبت على الآيفون).</p><button class="btn s" onclick="bkExport()">💾 تصدير بياناتي</button><button class="btn s" onclick="bkImport()">📥 استيراد نسخة</button><button class="btn s" onclick="devEntry()">🛠️ المطور</button><button class="btn s" onclick="support()">🆘 ${t('dev')}</button><button class="btn s" onclick="resetAll(this)">${t('reset')}</button><div class="g2"><button class="btn s" onclick="$('#sh').className='sheet'">إلغاء</button><button class="btn s" onclick="$('#sh').className='sheet'">${t('close')}</button></div>`}
function save(first){const p=readForm();if(!(Number(p.a)>0&&p.h>100&&p.w>30)){const e=$('#er');if(e)e.textContent=t('chk');return}P=p;cnApply();try{localStorage.setItem('forma',JSON.stringify(p))}catch(e){}if($('#xu')){CFG={url:$('#xu').value.trim(),key:$('#xk').value.trim(),model:$('#xm').value.trim()};try{localStorage.setItem('forma_ai',JSON.stringify(CFG))}catch(e){}}if(first){onb=false;hideSp();go('home')}else{$('#sh').className='sheet';nav();render()}}
function resetAll(b){if(!b.dataset.s){b.dataset.s=1;b.textContent=t('rconf');return}P=null;hist=[];try{localStorage.removeItem('forma')}catch(e){}$('#sh').className='sheet';$('#v').innerHTML='';onboard()}
function applyLg(){document.documentElement.lang=LG;document.documentElement.dir=LG=='ar'?'rtl':'ltr';$('#tg').innerHTML=t('tag');if(typeof trApply=='function')trApply()}
function setLg(v){const cur=$('#sx')?readForm():null;LG=v;try{localStorage.setItem('forma_lg',v)}catch(e){}applyLg();nav();if(P)render();if(onb)onboard(cur);else settings(cur)}

/* ===== التنقل والعرض ===== */
const ICO={'fire': 'img/3141777416.webp', 'arm': 'img/5a0ce65e10.webp', 'wheat': 'img/a1da9da83c.webp', 'drop': 'img/c4d0b41116.webp', 'dumb': 'img/b6256616dc.webp', 'wt': 'img/f1e718d064.webp', 'undo': 'img/37689c775d.webp', 'fig': 'img/37e9e8d965.webp', 'skip': 'img/aa9c011370.webp', 'holo': 'img/4f9cd8f362.webp'};const MEALIMG=['img/8904c43348.webp', 'img/bcbea90936.webp', 'img/3c448004fa.webp', 'img/e802cc6f84.webp'];const FPIC={'egg': 'img/3871ae5c05.webp', 'milk': 'img/14460dced8.webp', 'yog': 'img/e5feadcb20.webp', 'feta': 'img/92b8d0f842.webp', 'roman': 'img/daca61c853.webp', 'ched': 'img/cb5e6e4741.webp', 'qesh': 'img/f15c11192c.webp', 'oats': 'img/71efbbb05b.webp', 'pita': 'img/966a8a921a.webp', 'yolk': 'img/d3ad1cf407.webp', 'skim': 'img/f21d5f2573.webp', 'greek': 'img/4ef7f28ce6.webp', 'wcheese': 'img/bf8c464197.webp', 'mozz': 'img/9de0c5be7e.webp', 'labna': 'img/ef82239330.webp', 'butter': 'img/163ec81d8b.webp', 'rice': 'img/d1cb12bb25.webp'};
const FPR=[[/صفار/,'yolk'],[/موزاريلا/,'mozz'],[/فيتا/,'feta'],[/رومي/,'roman'],[/شيدر/,'ched'],[/جبنة (بيضاء|قريش)/,'wcheese'],[/لبنة/,'labna'],[/قشطة/,'qesh'],[/يوناني/,'greek'],[/زبادي/,'yog'],[/لبن خالي/,'skim'],[/لبن|حليب/,'milk'],[/زبدة/,'butter'],[/شوفان/,'oats'],[/أرز أبيض/,'rice'],[/^عيش|^توست/,'pita'],[/بيض/,'egg']];
function foodPic(n){n=n||'';for(const [r,k] of FPR)if(r.test(n))return FPIC[k];return ''}
const NAVIC={'home': 'img/nav-home.svg', 'food': 'img/nav-food.svg', 'lab': 'img/nav-lab.svg', 'ex': 'img/nav-ex.svg', 'champions': 'img/nav-champions.svg'};
function nav(){const N=[['lab','🍽️','تحليل الأكل'],['food','🍴','التغذية'],['home','🏠','الرئيسية'],['ex','🏋️','التمارين'],['champions','🏆','احترافي']];$('#nav').innerHTML=N.map(x=>`<button class="${tab==x[0]?'on':''}" onclick="go('${x[0]}')"><span><img loading="lazy" decoding="async" src="${NAVIC[x[0]]}" alt=""></span>${t(x[2])}</button>`).join('')}
function go(k){tab=k;nav();render();scrollTo(0,0)}

/* ===== استوديو تطور فورمة: سجل محلي بدون تخمين نسب الدهون أو العضلات ===== */
let formaLogs=[];try{formaLogs=JSON.parse(localStorage.getItem('forma_progress')||'[]')}catch(e){formaLogs=[]}

/* معرض صور التقدم - أربع زوايا، تخزين محلي بعد تصغير الصورة */
const FORMA_VIEWS=[['front','📷','صورة أمامية'],['back','📷','صورة خلفية'],['right','📷','جانب اليمين'],['left','📷','جانب الشمال']];
let formaPhotos={};try{formaPhotos=JSON.parse(localStorage.getItem('forma_progress_photos')||'{}')}catch(e){formaPhotos={}}
const POSE_SVG={
 front:`<svg viewBox="0 0 60 92" width="34" height="52" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="30" cy="13" r="8"/><path d="M30 21v25"/><path d="M17 30h26"/><path d="M17 30l-4 22"/><path d="M43 30l4 22"/><path d="M30 46l-7 22"/><path d="M30 46l7 22"/><circle cx="26.5" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="33.5" cy="12" r="1.2" fill="currentColor" stroke="none"/></svg>`,
 back:`<svg viewBox="0 0 60 92" width="34" height="52" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="30" cy="13" r="8"/><path d="M30 21v25"/><path d="M17 30h26"/><path d="M17 30l-4 22"/><path d="M43 30l4 22"/><path d="M30 46l-7 22"/><path d="M30 46l7 22"/><path d="M30 22v22" stroke-dasharray="2 3"/><path d="M21 33c4-2 14-2 18 0" opacity=".65"/></svg>`,
 right:`<svg viewBox="0 0 60 92" width="34" height="52" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="30" cy="13" r="8"/><path d="M37 12l4 2"/><path d="M30 21v25"/><path d="M31 31l7 20"/><path d="M30 46l-2 22"/><path d="M26 68h9"/></svg>`,
 left:`<svg viewBox="0 0 60 92" width="34" height="52" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(60,0) scale(-1,1)"><circle cx="30" cy="13" r="8"/><path d="M37 12l4 2"/><path d="M30 21v25"/><path d="M31 31l7 20"/><path d="M30 46l-2 22"/><path d="M26 68h9"/></g></svg>`
};
function photoGalleryHtml(){
 return `<div class="card"><h2>📸 معرض صور التقدم</h2>
 <div class="g2">${FORMA_VIEWS.map(([id,ico,label])=>`<div class="card" style="margin:0;padding:10px">
 <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
 <span style="flex:0 0 auto;display:flex;align-items:center;justify-content:center;width:46px;height:62px;background:#0f1424;border:1px solid #2b3650;border-radius:10px;color:#a8bcda">${POSE_SVG[id]||''}</span>
 <b style="line-height:1.35">${ico} ${label}</b></div>
 <div style="margin:0 0 9px;min-height:125px;display:flex;align-items:center;justify-content:center;background:#080a13;border:1px dashed #64748b;border-radius:12px;overflow:hidden">
 ${formaPhotos[id]?`<img loading="lazy" decoding="async" src="${formaPhotos[id]}" alt="${label}" style="width:100%;max-height:230px;object-fit:contain">`:`<span class=note>لم تتم إضافة صورة</span>`}
 </div>
 <input type=file accept="image/*" onchange="saveProgressPhoto('${id}',this.files[0])" aria-label="اختيار صورة من المعرض">
 ${formaPhotos[id]?`<button class="btn s" onclick="deleteProgressPhoto('${id}')">حذف الصورة</button>`:''}
 </div>`).join('')}</div>
 <p class=note>اضغط «اختيار ملف» ثم اختر الصور من معرض الصور على جهازك. الصور تبقى على هذا الجهاز والمتصفح فقط.</p>
 </div>`;
}
async function decodePhoto(file){
 try{
  if(window.createImageBitmap){return await createImageBitmap(file,{imageOrientation:'from-image'})}
 }catch(e){}
 return await new Promise((ok,no)=>{
  const i=new Image();
  i.onload=()=>ok(i);
  i.onerror=()=>no(new Error('decode'));
  i.src=URL.createObjectURL(file);
 });
}
async function saveProgressPhoto(id,file){
 if(!file)return;
 if(!file.type.startsWith('image/')){alert('اختار صورة فقط');return}
 let src=null;
 try{src=await decodePhoto(file)}catch(e){src=null}
 if(!src){alert('مش قادر أفتح الصورة. جرّب صورة JPG أو PNG من الكاميرا أو المعرض.');return}
 const w=src.width||src.naturalWidth||0,h=src.height||src.naturalHeight||0;
 if(!w||!h){alert('مش قادر أفتح الصورة. جرّب صورة تانية.');return}
 const max=1100,scale=Math.min(1,max/Math.max(w,h));
 const c=document.createElement('canvas');
 c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));
 c.getContext('2d').drawImage(src,0,0,c.width,c.height);
 try{if(src.close)src.close()}catch(e){}
 const data=c.toDataURL('image/jpeg',.8);
 formaPhotos[id]=data;
 try{localStorage.setItem('forma_progress_photos',JSON.stringify(formaPhotos));render()}
 catch(e){delete formaPhotos[id];alert('مساحة التخزين غير كافية. احذف صورة قديمة وجرب صورة أصغر.')}
}
function deleteProgressPhoto(id){delete formaPhotos[id];localStorage.setItem('forma_progress_photos',JSON.stringify(formaPhotos));render()}


let inbodyResultVisible=false,inbodyData=null;
async function inbodyAnalyze(){
 const rq=bodyReq();
 if(!rq.ok){alert(bodyReqMsg());return}
 if(!P){alert('احفظ بيانات العميل الأول من صفحة الملف الشخصي.');return}
 const waistRaw=Number(document.getElementById('ib-waist')?.value||0);
 const waist=(waistRaw>=20&&waistRaw<=200)?waistRaw:null; // محيط الخصر اختياري
 const h=Number(P.h),w=Number(P.w),age=Number(P.a),heightM=h/100;
 if(!(h>=50&&h<=250&&w>=2&&w<=350&&age>=2)){alert('راجع السن والطول والوزن في الملف الشخصي.');return}
 const bmi=w/(heightM*heightM),isMale=P.sx==='m';
 // Body-fat estimate: photo shape (when the model can read it) blended with
 // waist/height (RFM) + BMI/age/sex. Population formulas, not a body-composition measurement.
 let vis=null;
 if(clipPipe){ try{ toast('⏳ بقدّر من الصور…'); vis=await clipBodyBand(formaPhotos.front||formaPhotos.back); }catch(e){} }
 let fat=vis?blendFat(vis,h,w,age,isMale,waist):bodyFatNum(h,w,age,isMale,waist).fat;
 fat=Math.max(3,Math.min(60,fat));
 const fatMass=w*fat/100,leanMass=w-fatMass;
 // Rough display estimates only; not measured skeletal muscle or total body water.
 const muscleShare=isMale?0.50:0.45;
 const muscleMass=leanMass*muscleShare;
 const waterMass=leanMass*0.73;
 const musclePct=muscleMass/w*100,waterPct=waterMass/w*100;
 const waistHeight=waist?waist/h:null;
 const method=(vis?'تقدير من شكل الجسم في الصور':'تقدير حسابي')+(waist?' مع الطول والوزن والسن ومحيط الخصر':' مع الطول والوزن والسن (من غير محيط الخصر)')+'، تقدير تقريبي وليس قياس جهاز InBody.';
 inbodyData={photos:4,age,height:h,weight:w,sex:isMale?'ذكر':P.sx==='f'?'أنثى':'—',waist:waist||'',bmi:bmi.toFixed(1),waistHeight:waistHeight?(waistHeight*100).toFixed(1):'—',fat:fat.toFixed(1),fatMass:fatMass.toFixed(1),leanMass:leanMass.toFixed(1),musclePct:musclePct.toFixed(1),muscleMass:muscleMass.toFixed(1),waterPct:waterPct.toFixed(1),waterMass:waterMass.toFixed(1),method,created:new Date().toLocaleString(LG=='en'?'en-GB':'ar-EG')};
 inbodyResultVisible=true;render();
}

const BODY_M=[['a photo of a very lean person with extremely low body fat and visible muscle definition',6,9],
['a photo of a lean person with low body fat and a flat stomach',10,13],
['a photo of a person with an average build and average body fat',14,18],
['a photo of a person with a large belly and high body fat',19,25],
['a photo of a person with a very large belly and very high body fat',26,35]];
const BODY_F=[['a photo of a very lean woman with extremely low body fat and visible muscle definition',14,17],
['a photo of a lean woman with low body fat and a flat stomach',18,22],
['a photo of a woman with an average build and average body fat',23,28],
['a photo of a woman with a large belly and high body fat',29,36],
['a photo of a woman with a very large belly and very high body fat',37,45]];
const BODY_NO=['a photo of food on a plate','a photo of a room or furniture','a photo of a landscape or street','a screenshot of a phone screen'];
let bodyBusy=false;
function bodyFatNum(h,w,age,isMale,waist){
  const bmi=w/((h/100)*(h/100));
  const deur=1.20*bmi+0.23*age-10.8*(isMale?1:0)-5.4;
  let fat=deur,src='deur';
  if(waist&&waist>=20&&waist<=200){const rfm=(isMale?64:76)-20*(h/waist);fat=rfm*0.6+deur*0.4;src='rfm'}
  return {fat:Math.max(3,Math.min(55,fat)),bmi,deur,rfm:src=='rfm'?fat:null};
}
function bodyStatus(t){const el=document.getElementById('ib-photo-status');if(el)el.textContent=t}
async function clipBodyBand(src){
  if(!clipPipe){
    try{await labPrime()}
    catch(e1){await new Promise(r=>setTimeout(r,900));await labPrime()}
  }
  try{
    const isMale=P?P.sx!=='f':true;
    const bands=isMale?BODY_M:BODY_F;
    const labels=bands.map(b=>b[0]).concat(BODY_NO);
    const out=await clipPipe(src,labels,{hypothesis_template:'this is {}'});
    const top=out[0],bi=bands.findIndex(b=>b[0]===top.label);
    if(bi<0)return null;
    const score=top.score||0,pad=score<0.35?3:0;
    const lo=Math.max(3,bands[bi][1]-pad),hi=Math.min(55,bands[bi][2]+pad);
    // مركز موزون بدرجات كل النطاقات بدل ما نقفز على النطاق الأعلى
    let wsum=0,msum=0;
    out.forEach(o=>{const b=bands.find(x=>x[0]===o.label);if(b){wsum+=o.score;msum+=o.score*((b[1]+b[2])/2)}});
    let wmid=wsum>0?msum/wsum:(lo+hi)/2;
    wmid=Math.max(lo-1,Math.min(hi+1,wmid));
    return {lo,hi,mid:wmid,top:(lo+hi)/2,score};
  }catch(e){return null}
}
function blendFat(vis,h,w,age,isMale,waist){
  const num=bodyFatNum(h,w,age,isMale,waist).fat;
  if(!vis)return num;
  let numeric=num;
  const bmiV=w/((h/100)*(h/100));
  if(vis.mid<=13&&bmiV>=23.5&&!waist) numeric=Math.min(numeric,vis.mid+4);
  const wv=0.55+0.3*Math.min(1,Math.max(0,(vis.score-0.3)/0.4));
  let est=vis.mid*wv+numeric*(1-wv);
  return Math.max(vis.lo-2,Math.min(vis.hi+2,est));
}
async function bodySrc1024(src){
 const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('decode'));i.src=src});
 const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,max=1024;
 if(Math.max(w,h)<=max)return src;
 const k=max/Math.max(w,h);
 const c=document.createElement('canvas');
 c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));
 c.getContext('2d').drawImage(im,0,0,c.width,c.height);
 return c.toDataURL('image/jpeg',.85);
}
async function bodyPhotoEstimate(){
  const rq=bodyReq();
  if(!rq.ok){alert(bodyReqMsg());return}
  const src=formaPhotos.front||formaPhotos.back||formaPhotos.right||formaPhotos.left;
  if(!src){bodyStatus('ارفع صورة الجسم الأول.');return}
  if(bodyBusy)return;bodyBusy=true;
  bodyStatus('⏳ بفحص الصورة… أول مرة بيحمّل الموديل فممكن تاخد شوية');
  try{
    let img;
    try{img=await bodySrc1024(src)}
    catch(e){bodyBusy=false;bodyStatus('مش قادر أقرا الصورة دي. جرّب صورة JPG من الكاميرا.');return}
    let vis=null,loadFail=false;
    for(let attempt=0;attempt<2&&!vis;attempt++){
      try{vis=await clipBodyBand(img)}
      catch(e){loadFail=true;await new Promise(r=>setTimeout(r,800))}
    }
    if(!vis){
      bodyBusy=false;
      bodyStatus(loadFail
        ?'مش قادر أحمّل موديل التحليل. اتأكد إن النت شغال وجرّب تاني.'
        :'مش لاقي جسم واضح في الصورة. جرّب صورة كاملة من قدام في نور كويس.');
      return;
    }
    const isMale=P?P.sx!=='f':true;
    const lo=vis.lo,hi=vis.hi,mid=vis.mid;
    const h=P?Number(P.h):0,w=P?Number(P.w):0,age=P?Number(P.a):0;
    const haveW=w>=2&&w<=350,haveH=h>=50&&h<=250,haveAge=age>=2;
    const waistRaw=Number((document.getElementById('ib-waist')||{}).value||0);
    const waist=(waistRaw>=20&&waistRaw<=200)?waistRaw:null;
    const est=(haveW&&haveH&&haveAge)?blendFat(vis,h,w,age,isMale,waist):mid;
    const fatMass=haveW?w*est/100:null,leanMass=haveW?w-fatMass:null;
    const muscleShare=isMale?0.50:0.45;
    const muscleMass=leanMass!=null?leanMass*muscleShare:null,waterMass=leanMass!=null?leanMass*0.73:null;
    const musclePct=haveW&&muscleMass!=null?muscleMass/w*100:(100-est)*muscleShare;
    const waterPct=haveW&&waterMass!=null?waterMass/w*100:(100-est)*0.73;
    const bmi=haveW&&haveH?w/((h/100)*(h/100)):null;
    inbodyData={photos:FORMA_VIEWS.filter(v=>!!formaPhotos[v[0]]).length,age:age||'—',height:haveH?h:'—',weight:haveW?w:'—',
      sex:P?(P.sx==='f'?'أنثى':'ذكر'):'—',waist:waist||'',
      bmi:bmi?bmi.toFixed(1):'—',waistHeight:waist&&haveH?(waist/h*100).toFixed(1):'—',
      fat:Math.round(est),fatRange:`بين ${Math.round(lo)}% و${Math.round(hi)}%`,fatMass:fatMass!=null?fatMass.toFixed(1):'—',
      leanMass:leanMass!=null?leanMass.toFixed(1):'—',
      musclePct:musclePct.toFixed(1),muscleMass:muscleMass!=null?muscleMass.toFixed(1):'—',
      waterPct:waterPct.toFixed(1),waterMass:waterMass!=null?waterMass.toFixed(1):'—',
      method:'تقدير من شكل الجسم في الصورة'+(haveW&&haveH&&haveAge?' مع الوزن والطول والسن'+(waist?' ومحيط الخصر':''):'')+'. تقدير تقريبي وليس قياس جهاز.'};
    inbodyResultVisible=true;bodyBusy=false;
    bodyStatus('');
    render();
  }catch(e){
    bodyBusy=false;
    try{console.error('bodyPhotoEstimate',e)}catch(_){}
    bodyStatus('حصلت مشكلة وأنا بحسب. جرّب تاني أو ارفع صورة أوضح.');
  }
}
function bodyReq(){
 const photosOk=FORMA_VIEWS.every(([id])=>!!formaPhotos[id]);
 const h=Number(P&&P.h),w=Number(P&&P.w),age=Number(P&&P.a);
 const dataOk=(h>=50&&h<=250)&&(w>=2&&w<=350)&&(age>=2)&&!!P&&(P.sx==='m'||P.sx==='f');
 return {ok:photosOk&&dataOk,photosOk,dataOk};
}
function bodyReqMsg(){
 const r=bodyReq();
 if(r.ok)return '';
 if(!r.photosOk)return 'الرجاء وضع جميع الصور المطلوبة';
 return 'الرجاء استكمال بيانات الملف الشخصي أول';
}
function bodyReqHtml(){
 const r=bodyReq();
 if(r.ok)return '<p class=note id="ib-req" style="color:#34d399">✅ كل الصور والبيانات مكتملة — اضغط «احسب».</p>';
 return '<p class=note id="ib-req" style="color:#fbbf24">⚠️ '+bodyReqMsg()+'</p>';
}
function inBodyHtml(){
 const esc=v=>String(v??'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const d=inbodyData;
 const rq=bodyReq();
 const result=inbodyResultVisible&&d?`<div class="card" id="forma-inbody-report" style="margin-top:12px;background:#090d19">
 <h2>📊 تقرير FORMA INBODY</h2>
 <div class="m"><div><b>${d.photos}/4</b><span>الصور المستلمة</span></div><div><b>${esc(d.age)}</b><span>العمر</span></div><div><b>${esc(d.height)}</b><span>الطول (سم)</span></div><div><b>${esc(d.weight)}</b><span>الوزن (كجم)</span></div></div>
 <p><b>النوع:</b> ${esc(d.sex)}　 ${d.waist?`<b>محيط الخصر:</b> ${esc(d.waist)} سم`:""}</p>
 <div class="card" style="background:#111827;margin:10px 0"><b>مؤشر كتلة الجسم (BMI)</b><h2>${esc(d.bmi)}</h2></div>
 ${d.waistHeight&&d.waistHeight!=="—"?`<div class="card" style="background:#111827;margin:10px 0"><b>نسبة الخصر إلى الطول</b><h2>${esc(d.waistHeight)}%</h2></div>`:""}
 <div class="card" style="background:#111827;margin:10px 0"><b>نسبة الدهون</b><h2>${esc(d.fat)}%</h2><p class="note">${d.fatRange?esc(d.fatRange)+" · ":""}كتلة الدهون: ${esc(d.fatMass)} كجم</p></div>
 <div class="card" style="background:#111827;margin:10px 0"><b>الكتلة الخالية من الدهون</b><h2>${esc(d.leanMass)} كجم</h2></div>
 <div class="card" style="background:#111827;margin:10px 0"><b>نسبة العضلات</b><h2>${esc(d.musclePct)}%</h2><p class="note">كتلة عضلية: ${esc(d.muscleMass)} كجم</p></div>
 <div class="card" style="background:#111827;margin:10px 0"><b>نسبة الماء</b><h2>${esc(d.waterPct)}%</h2><p class="note">كمية الماء: ${esc(d.waterMass)} كجم</p></div>
 ${d.method?``:''}
 <p class="note">أرقام تقريبية، مش قياس جهاز.</p>
 <button class="btn" onclick="window.print()">🖨️ طباعة التقرير / حفظ PDF</button></div>`:'';
 return `<div class="card" style="background:radial-gradient(circle at 0 0,#e11d2e35,transparent 48%),radial-gradient(circle at 100% 100%,#2b6bff35,transparent 50%),#12121d">
 <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><h2>🧬 FORMA INBODY</h2><img loading="lazy" decoding="async" class=holo src="${ICO.holo}" alt=""><span class=tag>حساب مجاني محلي</span></div>
 <p class=note>ارفع صورة الجسم واضغط «قدّر من الصورة» — من غير أي أرقام.</p></div>
 ${photoGalleryHtml()}
 <div class=card><h3>📏 قياسات إضافية</h3><label for="ib-waist">محيط الخصر (سم)</label><input id="ib-waist" type="number" min="20" max="200" step="0.5" placeholder="مثال: 78" value="${d?esc(d.waist):''}"><p class=note>قِس حول منتصف المسافة بين أسفل الضلوع وأعلى عظمة الحوض، من غير شد شريط القياس.</p>
 ${bodyReqHtml()}
 <button class=btn id="ib-btn-photo" ${rq.ok?'':'disabled'} style="${rq.ok?'':'opacity:.45'}" onclick="bodyPhotoEstimate()">📷 قدّر من الصورة</button><p class=note id="ib-photo-status">ارفع صورة الجسم واضغط «قدّر من الصورة».</p><button class="btn s" id="ib-btn-ana" ${rq.ok?'':'disabled'} style="${rq.ok?'':'opacity:.45'}" onclick="inbodyAnalyze()">عندي محيط خصر — احسب بدقة أكتر</button>${result}</div>`;
}

function progTrendHtml(){const pts=formaLogs.filter(x=>x.date&&+x.weight>0).map(x=>({d:x.date,w:+x.weight})).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
if(pts.length<2)return `<div class="card"><h2>⚖️ منحنى وزنك</h2><p class="note">${pts.length?'سجّلت وزن واحد. سجّل وزنك مرة تانية عشان يظهر المنحنى.':'سجّل وزنك في أكتر من تسجيل وهيظهر لك منحنى تطورك هنا.'}</p></div>`;
const W=300,H=120,pl=8,pr=8,pt=14,pb=14,ws=pts.map(p=>p.w),mn=Math.min(...ws)-.5,mx=Math.max(...ws)+.5,xs=i=>pl+(W-pl-pr)*i/(pts.length-1),ys=w=>pt+(H-pt-pb)*(1-(w-mn)/(mx-mn)),
line=pts.map((p,i)=>(i?'L':'M')+xs(i).toFixed(1)+' '+ys(p.w).toFixed(1)).join(' '),area=line+` L${xs(pts.length-1).toFixed(1)} ${H-pb} L${xs(0).toFixed(1)} ${H-pb} Z`,
df=+(pts[pts.length-1].w-pts[0].w).toFixed(1),ad=Math.abs(df),g=P&&P.goal,
msg=df==0?'وزنك ثابت من أول تسجيل':(df<0?'نزلت ':'زودت ')+ad+' كجم من أول تسجيل',
col=df==0?'#9a9ab0':((g=='cut'&&df<0)||(g=='bulk'&&df>0))?'#22c55e':'#ffb020',
bdg=(g=='cut'&&df<=-1)?'🏅 شارة: بداية نزول':(g=='bulk'&&df>=1)?'🏅 شارة: بداية تضخيم':(g=='keep'&&ad<=1&&pts.length>=3)?'🏅 شارة: ثبات':'';
return `<div class="card"><h2>⚖️ منحنى وزنك</h2><p style="margin:0 0 6px;font-size:20px;font-weight:900;color:${col}">${msg}</p>${bdg?`<span class="tag" style="margin:0 0 8px">${bdg}</span>`:''}<svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block"><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".45"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><line x1="${pl}" x2="${W-pr}" y1="${ys(pts[0].w).toFixed(1)}" y2="${ys(pts[0].w).toFixed(1)}" stroke="#ffffff55" stroke-dasharray="4 4"/><path d="${area}" fill="url(#wg)"/><path d="${line}" pathLength="1000" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray:1000;animation:dr 1.2s ease-out forwards"/>${pts.map((p,i)=>`<circle cx="${xs(i).toFixed(1)}" cy="${ys(p.w).toFixed(1)}" r="${i==pts.length-1?4.5:3}" fill="${i==pts.length-1?'#fff':col}"/>`).join('')}</svg><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--mu)"><span>${pts[0].d} • ${pts[0].w} كجم</span><span>${pts[pts.length-1].d} • ${pts[pts.length-1].w} كجم</span></div><p class="note">الخط المتقطع هو وزنك في أول تسجيل.</p></div>`}
function progressHtml(){
 const latest=formaLogs[0]||{};
 const safe=(v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 return `<div class="card" style="background:radial-gradient(circle at 0 0,#e11d2e33,transparent 45%),radial-gradient(circle at 100% 100%,#2b6bff33,transparent 50%),#12121d">
 <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2>📈 FORMA PROGRESS STUDIO</h2><span class=tag>محلي • خاص بجهازك</span></div>
 <div class=m><div><b>${formaLogs.length}</b><span>تسجيلات</span></div><div><b>${latest.weight||'—'}</b><span>وزن آخر تسجيل كجم</span></div><div><b>${latest.sleep||'—'}</b><span>ساعات نوم</span></div><div><b>${latest.energy||'—'}</b><span>طاقة / 5</span></div></div></div>
 ${progTrendHtml()}
<div class=card><h2>📝 تسجيل جديد</h2>
 <div class=g2><div><label>التاريخ</label><input id=pg-date type=date value="${new Date().toISOString().slice(0,10)}"><div class=note style="margin-top:4px">${new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</div></div><div><label>الوزن (اختياري، كجم)</label><input id=pg-weight type=number min=20 max=300 step=.1 placeholder="مثال: 60"></div>
 <div><label>النوم (ساعات)</label><input id=pg-sleep type=number min=0 max=24 step=.5 placeholder="مثال: 8"></div><div><label>مستوى الطاقة من 1 إلى 5</label><select id=pg-energy><option value="">اختر</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></div>
 <div><label>أفضل أداء تمرين (اختياري)</label><input id=pg-exercise placeholder="مثال: ضغط صدر"></div><div><label>الوزن المستخدم (كجم)</label><input id=pg-lift type=number min=0 max=500 step=.5 placeholder="مثال: 30"></div>
 <div><label>عدد التكرارات</label><input id=pg-reps type=number min=0 max=200 placeholder="مثال: 10"></div><div><label>عدد أيام التمرين هذا الأسبوع</label><select id=pg-days><option value="">اختر</option>${[0,1,2,3,4,5,6,7].map(n=>`<option>${n}</option>`).join('')}</select></div></div>
 <label>ملاحظات اختيارية</label><textarea id=pg-notes rows=2 placeholder="مثال: التزمت بالتمرين وكان نومي أفضل"></textarea>
 <button class=btn onclick="saveProgress()">حفظ التسجيل</button></div>
 <div class=card><h2>🏆 سجل تطورك</h2>${formaLogs.length?formaLogs.slice(0,12).map((x,i)=>`<div style="padding:10px 0;border-bottom:1px solid #29293a"><b>${safe(x.date||'')}</b><div class=note>${x.weight?`الوزن: ${safe(x.weight)} كجم • `:''}${x.sleep?`النوم: ${safe(x.sleep)} ساعة • `:''}${x.energy?`الطاقة: ${safe(x.energy)}/5 • `:''}${x.days!==''&&x.days!=null?`التمرين: ${safe(x.days)} أيام`:''}</div>${x.exercise?`<div>🏋️ ${safe(x.exercise)}: ${safe(x.lift||'—')} كجم × ${safe(x.reps||'—')} تكرار</div>`:''}${x.notes?`<div class=note>${safe(x.notes)}</div>`:''}</div>`).join(''):`<p class=note>لسه مفيش تسجيلات. ابدأ بأول تسجيل عشان تشوف تاريخ تقدمك.</p>`}
 <button class="btn s" onclick="exportProgress()">تصدير سجلي كملف JSON</button><button class="btn s" onclick="clearProgress()">مسح سجل التطور</button></div>
 <div class=card><h2>⏱️ مؤقت الراحة</h2><p class=note>مؤقت بسيط يعمل داخل الصفحة دون اتصال.</p><div class=m><div><b id=pg-timer>90</b><span>ثانية</span></div></div><div class=chips><button class=chip onclick="startRest(30)">30 ثانية</button><button class=chip onclick="startRest(60)">60 ثانية</button><button class=chip onclick="startRest(90)">90 ثانية</button><button class=chip onclick="startRest(120)">120 ثانية</button><button class=chip onclick="stopRest()">إيقاف</button></div></div>`;
}
let restInterval=null,restLeft=90;
function startRest(n){clearInterval(restInterval);restLeft=n;const el=document.getElementById('pg-timer');if(el)el.textContent=restLeft;restInterval=setInterval(()=>{restLeft=Math.max(0,restLeft-1);const e=document.getElementById('pg-timer');if(e)e.textContent=restLeft;if(restLeft<=0){clearInterval(restInterval);restInterval=null;if(navigator.vibrate)navigator.vibrate([150,80,150]);}},1000)}
function stopRest(){clearInterval(restInterval);restInterval=null;restLeft=0;const e=document.getElementById('pg-timer');if(e)e.textContent='0'}
function saveProgress(){
 const val=id=>document.getElementById(id)?.value??'';
 const x={date:val('pg-date'),weight:val('pg-weight'),sleep:val('pg-sleep'),energy:val('pg-energy'),exercise:val('pg-exercise'),lift:val('pg-lift'),reps:val('pg-reps'),days:val('pg-days'),notes:val('pg-notes')};
 if(!x.date){alert('اختار التاريخ الأول');return}
 formaLogs.unshift(x);try{localStorage.setItem('forma_progress',JSON.stringify(formaLogs))}catch(e){alert('مساحة التخزين على الجهاز ممتلئة. صدّر سجلك وامسح بعض التسجيلات.')}
 render();
}
function exportProgress(){const blob=new Blob([JSON.stringify(formaLogs,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='forma-progress.json';a.click();URL.revokeObjectURL(a.href)}
function clearProgress(){if(!confirm('متأكد إنك عايز تمسح سجل التطور من الجهاز؟'))return;formaLogs=[];localStorage.removeItem('forma_progress');render()}

/* ===== استوديو فورمة: تحليل الوجبات + يوميات الأكل + المياه + سجل التمرين ===== */
let mealPhotoData='',mealAIResult='',mealBusy=false;
let formaMeals=[];try{formaMeals=JSON.parse(localStorage.getItem('forma_meal_diary')||'[]')}catch(e){formaMeals=[]}
let formaWater={};try{formaWater=JSON.parse(localStorage.getItem('forma_water')||'{}')}catch(e){formaWater={}}
var W={i:0,w:'',r:'',sets:[],done:null,left:0,tot:0,rest:90},wkT=null;
let formaWorkout=[];try{formaWorkout=JSON.parse(localStorage.getItem('forma_workout_log')||'[]')}catch(e){formaWorkout=[]}
const labToday=()=>new Date().toLocaleDateString('en-CA');
function labMeals(){return formaMeals.filter(x=>x.day===labToday())}
function labTotals(){return labMeals().reduce((a,x)=>({k:a.k+x.k,p:a.p+x.p,c:a.c+x.c,f:a.f+x.f}),{k:0,p:0,c:0,f:0})}
function labSave(){try{localStorage.setItem('forma_meal_diary',JSON.stringify(formaMeals));localStorage.setItem('forma_water',JSON.stringify(formaWater));localStorage.setItem('forma_workout_log',JSON.stringify(formaWorkout))}catch(e){}}
function addFoodToDiary(){const f=FOOD_BASE[foodSelected];if(!f)return;const g=Math.max(1,Math.min(3000,+foodGrams||100)),z=g/100;formaMeals.unshift({id:Date.now(),day:labToday(),name:f[0],g,k:+(f[2]*z).toFixed(1),p:+(f[3]*z).toFixed(1),c:+(f[4]*z).toFixed(1),f:+(f[5]*z).toFixed(1)});labSave();render()}
function removeDiaryMeal(id){formaMeals=formaMeals.filter(x=>x.id!==id);labSave();render()}
function waterChange(n){const k=labToday();formaWater[k]=Math.max(0,Math.min(30,(formaWater[k]||0)+n));labSave();render()}
function saveWorkout(){const name=$('#lab-ex-name')?.value.trim(),sets=+($('#lab-ex-sets')?.value||0),reps=+($('#lab-ex-reps')?.value||0),weight=+($('#lab-ex-weight')?.value||0);if(!name){alert('اكتب اسم التمرين الأول');return}formaWorkout.unshift({id:Date.now(),day:labToday(),name,sets,reps,weight});labSave();render()}
function deleteWorkout(id){formaWorkout=formaWorkout.filter(x=>x.id!==id);labSave();render()}
function loadMealPhoto(input){const file=input.files&&input.files[0];if(!file)return;if(!file.type.startsWith('image/')){alert('اختار صورة بصيغة صورة عادية');return}const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const scale=Math.min(1,1200/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext('2d').drawImage(img,0,0,c.width,c.height);mealPhotoData=c.toDataURL('image/jpeg',.78);mealAIResult='';L.added=false;L.ok=false;L.sug=null;L.gem=null;L.gemErr='';L.busy=true;render();labDetect();setTimeout(()=>{const e=document.getElementById('lab-res');if(e)e.scrollIntoView({behavior:'smooth',block:'nearest'})},60)};img.onerror=()=>alert('مش قادر أفتح الصورة');img.src=reader.result};reader.readAsDataURL(file)}
/* ===== تحليل الأكل: نماذج رؤية تعمل داخل المتصفح + قيم غذائية تقديرية ===== */
/* [إيموجي, الاسم, سعرة/100جم, بروتين, كارب, دهون, وحدة الحصة, وزن الوحدة بالجرام] - قيم تقريبية */
const LAB_MEALS=[
['🍕','بيتزا جبنة',266,11,33,10,'شريحة',105],
['🍕','بيتزا لحوم/بيبروني',285,12,30,13,'شريحة',110],
['🍕','بيتزا خضار',235,10,31,8,'شريحة',100],
['🍔','برجر لحمة',255,14,22,12,'ساندوتش',190],
['🍗','ساندوتش كريسبي',260,13,26,12,'ساندوتش',200],
['🌯','شاورما فراخ',205,14,19,8,'ساندوتش',220],
['🌯','شاورما لحمة',235,14,18,12,'ساندوتش',220],
['🌭','هوت دوج',265,10,23,15,'ساندوتش',120],
['🍟','بطاطس مقلية',312,3.4,41,15,'علبة',100],
['🍗','فراخ مقلية',260,19,9,15,'قطعة',110],
['🍗','فراخ مشوية',190,27,0,8,'قطعة',120],
['🥩','ستيك لحمة مشوي',250,26,0,15,'قطعة',150],
['🐟','سمك مشوي',130,22,0,4,'قطعة',150],
['🍝','مكرونة بالصلصة',150,5.5,27,2.5,'طبق',300],
['🥘','مكرونة بشاميل',190,8,20,8.5,'قطعة',220],
['🍚','كشري',150,5.5,27,2.2,'طبق',350],
['🫘','فول بالزيت',145,7,17,6,'طبق',250],
['🧆','طعمية في عيش',260,9,34,10,'ساندوتش',200],
['🥞','فطير مشلتت',380,7,40,21,'فطيرة',150],
['🥗','سلطة',40,1.5,6,1.5,'طبق',200],
['🥞','بان كيك',230,6,28,10,'قطعة',75],
['🍩','دونات',420,5,50,22,'قطعة',60],
['🍰','كيك/حلويات',350,4,50,15,'قطعة',90],
['🍦','آيس كريم',207,3.5,24,11,'سكوب',65],
['🍫','شوكولاتة',540,6,58,31,'لوح',45]
];
const L={d:0,s:1,n:1,r:1,added:false,clip:null,picked:false,calc:false};
function labSet(k,v){L[k]=v;L.added=false;render()}
function labPick(i){L.d=i;L.picked=true;L.calc=false;L.added=false;render()}
function labManualHtml(){if(!L.calc||!L.picked)return '';const m=LAB_MEALS[L.d],r=labCalc();return `<div class="card" id="lab-manual"><h2>🧮 حساب الأكلة</h2><p class="note" style="margin-top:0">${m[0]} ${esc(m[1])} • ${L.n} ${m[6]} • ≈ ${r.g} جم</p><div class="m"><div><b style="font-size:15px">${Math.round(r.k)}</b><span>سعرة</span></div><div><b style="font-size:17px;color:#22c55e">${Math.round(r.p)}</b><span>بروتين (جم)</span></div><div><b style="font-size:15px">${Math.round(r.c)}</b><span>كارب (جم)</span></div><div><b style="font-size:15px">${Math.round(r.f)}</b><span>دهون (جم)</span></div></div>${labExtra(r,m)}<button class="btn" onclick="labAddDiary()">${L.added?'✅ اتضافت ليوميات النهاردة':'➕ ضيفها ليوميات الأكل'}</button></div>`}
function labCalc(){const m=LAB_MEALS[L.d],g=m[7]*L.n*L.s,z=g/100,f0=m[5]*z,f=f0*(1+(L.r-1)*2);return{g:Math.round(g),k:m[2]*z+(f-f0)*9,p:m[3]*z,c:m[4]*z,f}}
function labRng(v,st){const a=Math.round(v*.85/st)*st,b=Math.round(v*1.15/st)*st;return a==b?String(a):a+'–'+b}
function labAddDiary(){try{const _p=mealPhotoData,_d=L.d;if(_p)labSig(_p).then(sg=>labMemAdd(sg,_d))}catch(e){}const m=LAB_MEALS[L.d],r=labCalc();formaMeals.unshift({id:Date.now(),day:labToday(),name:m[1]+' ('+L.n+' '+m[6]+')',g:r.g,k:+r.k.toFixed(1),p:+r.p.toFixed(1),c:+r.c.toFixed(1),f:+r.f.toFixed(1)});labSave();L.added=true;render()}
function labSearch(){
 const el=document.getElementById('lab-q');
 if(el)labQ=(el.value||'').trim();
 render();
 const r=document.getElementById('lab-list');
 if(r&&r.scrollIntoView)r.scrollIntoView({block:'nearest'});
}
function labHtml0(){const m=LAB_MEALS[L.d],r=labCalc(),SZ=[['صغير',.75],['وسط',1],['كبير',1.3]],RC=[['خفيف',.9],['عادي',1],['دسم',1.15]],has=!!mealPhotoData;
const res=has&&L.gem?labGemHtml():has&&!L.ok&&(L.busy||L.sug)?labSugHtml():has?`<div id="lab-res" style="margin-top:12px"><h2 style="font-size:20px">📋 تحليل الصورة (تقديري)</h2><p class="note">التعرّف يتم على جهازك بنماذج صور مجانية: Food-101 للأكلات العالمية المعروفة، وCLIP للأصناف الإقليمية. راجع اسم الأكلة والكمية قبل الحفظ؛ النتيجة تقديرية وليست قياسًا دقيقًا.</p><div class="m"><div><b style="font-size:17px;color:#22c55e">${labRng(r.p,1)}</b><span>بروتين (جم)</span></div><div><b style="font-size:15px">${labRng(r.k,5)}</b><span>سعرة</span></div><div><b style="font-size:15px">${labRng(r.c,1)}</b><span>كارب (جم)</span></div><div><b style="font-size:15px">${labRng(r.f,1)}</b><span>دهون (جم)</span></div></div><p class="note">${m[0]} ${esc(m[1])} • ${L.n} ${m[6]} • ≈ ${r.g} جم</p>${labExtra(r,m)}<button class="btn" onclick="labAddDiary()">${L.added?'✅ اتضافت ليوميات النهاردة':'➕ ضيفها ليوميات الأكل'}</button></div>`:'';
const CUIS=[['all','الكل'],['intl','عالمي'],['eg','مصري'],['gulf','خليجي'],['lev','شامي'],['mag','مغربي'],['iq','عراقي']];
if(!labCnSet)labCnInit();
const labQN=nz(labQ);
const labIdx=LAB_MEALS.map((x,i)=>i).filter(i=>labQN?true:(labCn=='all'?true:(labCn=='intl'?!LAB_CN[i]:LAB_CN[i]==labCn))).filter(i=>!labQN||nz(LAB_MEALS[i][1]).includes(labQN));
const ctl=`<div class="card"><h2>✏️ اختار الصنف والكمية</h2><div style="margin:0 0 20px"><input id="lab-q" placeholder="ابحث عن أكلة... (كبسة، محشي، شاورما)" value="${esc(labQ).replace(/"/g,'&quot;')}" onkeydown="if(event.key==='Enter'){event.preventDefault();labSearch()}" style="margin:0 0 10px"><button class="btn s" style="margin:0" onclick="labSearch()">🔍 بحث</button></div><div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:8px">${CUIS.map(c=>`<button class="chip ${labCn==c[0]?'on':''}" style="flex:none;white-space:nowrap" onclick="labCn='${c[0]}';render()">${c[1]}${c[0]=='all'?'':' ('+(c[0]=='intl'?LAB_CN.filter(x=>!x).length:labCuisineCount(c[0]))+')'}</button>`).join('')}</div>${labQN
 ? (labIdx.length
   ? `<div id="lab-list" style="margin:0 0 16px;display:flex;flex-direction:column;gap:10px">${labIdx.slice(0,8).map(i=>{const x=LAB_MEALS[i];return `<button onclick="labPick(${i})" style="display:flex;align-items:center;gap:14px;width:100%;text-align:right;padding:14px 16px;border-radius:18px;border:2px solid #e11d2e;background:linear-gradient(135deg,#3a0c15,#1a0b18 55%,#0b1220);box-shadow:0 8px 26px #e11d2e33"><span style="font-size:42px;line-height:1">${x[0]}</span><span style="flex:1"><b style="display:block;font-size:21px;font-weight:900;color:#fff;line-height:1.3">${x[1]}</b><span class="note" style="font-size:13px">${x[2]} سعرة لكل ١٠٠ جم</span></span></button>`}).join('')}</div>`
   : `<div id="lab-list" style="margin:0 0 16px"><div style="padding:20px;border-radius:18px;border:2px dashed #e11d2e88;background:#170a12;text-align:center"><b style="font-size:19px">الأكلة مش موجودة</b></div></div>`)
 : `<div id="lab-list" style="display:flex;gap:6px;overflow-x:auto;padding-bottom:8px">${labIdx.map(i=>{const x=LAB_MEALS[i];return `<button class="chip ${L.picked&&L.d==i?'on':''}" style="flex:none;white-space:nowrap" onclick="labPick(${i})">${x[0]} ${x[1]}</button>`}).join('')}</div>`}<label>الكمية (${m[6]})</label><div class="ctr"><button class="ck" onclick="labSet('n',Math.max(.5,L.n-.5))">−</button><b>${L.n}</b><button class="ck" onclick="labSet('n',Math.min(20,L.n+.5))">+</button></div><label>الحجم</label><div class="chips">${SZ.map(x=>`<button class="chip ${L.s==x[1]?'on':''}" onclick="labSet('s',${x[1]})">${x[0]}</button>`).join('')}</div><label>الدسامة</label><div class="chips">${RC.map(x=>`<button class="chip ${L.r==x[1]?'on':''}" onclick="labSet('r',${x[1]})">${x[0]}</button>`).join('')}</div><button class="btn lab-calc ${L.picked?'':'dim'}" ${L.picked?'':'disabled'} style="margin-top:14px;width:100%" onclick="L.calc=true;render();setTimeout(()=>{const e=document.getElementById('lab-manual');e&&e.scrollIntoView({behavior:'smooth',block:'center'})},60)">🧮 حساب الأكلة</button>${L.picked?'':'<p class="note" style="text-align:center;margin:6px 0 0">اختار الأكلة الأول عشان الزرار يشتغل</p>'}</div>${labManualHtml()}`;

return `<div class="card" style="background:radial-gradient(circle at 0 0,#e11d2e35,transparent 45%),radial-gradient(circle at 100% 100%,#2b6bff35,transparent 50%),#12121d;border:1px solid #2b6bff55"><h2>🍽️ تحليل الأكل</h2><div class="m m2" style="gap:10px"><label class="btn" style="display:block;text-align:center;cursor:pointer;margin-top:0">📷 صوّر الأكل<input type="file" accept="image/*" capture="environment" onchange="loadMealPhoto(this)" style="display:none"></label><label class="btn s" style="display:block;text-align:center;cursor:pointer;margin-top:0">🖼️ من الاستوديو<input type="file" accept="image/*" onchange="loadMealPhoto(this)" style="display:none"></label></div>${has?`<img loading="lazy" decoding="async" src="${mealPhotoData}" alt="صورة الوجبة" style="width:100%;max-height:300px;object-fit:contain;border-radius:14px;margin-top:12px"><button class="btn s" style="margin-top:8px" onclick="mealPhotoData='';render()">حذف الصورة</button>`:''}${res}</div>${ctl}`}

function render(){const v=$('#v');if(!P){v.innerHTML='';return}
if(tab=='lab'){v.innerHTML=labHtml()}
if(tab=='food'){v.innerHTML=nfFoodTab()}
if(tab=='recipes'){v.innerHTML=nfLibHtml()}
if(tab=='foods'){v.innerHTML=foodDbHtml()} if(tab=='progress'){v.innerHTML=progressHtml()} if(tab=='inbody'){v.innerHTML=inBodyHtml()}

if(tab=='split'){v.innerHTML=sysSel!=null?sysDetailHtml():systemsHtml()}
if(tab=='ex'){const tg=`<div class=chips><button class="chip ${xm=='gym'?'on':''}" onclick="xm='gym';render()">🏋️ ${R('الجيم','Gym')}</button><button class="chip ${xm=='home'?'on':''}" onclick="xm='home';render()">🏠 ${R('البيت','Home')}</button></div>`;
if(fg=='الكل'&&!q){v.innerHTML=tg+`<input placeholder="${t('search')}" oninput="q=this.value;render();setTimeout(()=>{const i=$('main input');i&&i.focus()},0)"><p class=note>${R('اختار العضلة اللي عايز تتمرن عليها','Pick a muscle group')}</p>`+mgrid()}
else{v.innerHTML=tg+`<input placeholder="${t('search')}" value="${esc(q)}" oninput="q=this.value;lst()">${sysF?`<button class="btn s" style="margin:8px 0" onclick="sysF=null;render()">← ${gn(fg)} • <b>${sysPartName}</b></button>`:(fg!='الكل'?`<button class="btn s" style="margin:8px 0" onclick="fg='الكل';q='';render()">← ${R('كل العضلات','All muscles')} • <b>${gn(fg)}</b></button>`:'')}<div class=card id=lst></div>`;lst()}}
if(tab=='home'){v.innerHTML=homeHtml()}
if(tab=='champions'){v.innerHTML=champSelected?champDetailHtml(champSelected):championsHtml()}
if(tab=='wk'){v.innerHTML=wkHtml()}
if(tab=='streak'){v.innerHTML=stHtml()}

}

/* ===== الالتزام / الستريك ===== */
let ST=null;
const stKey=()=>'forma_st_'+((AUTH&&AUTH.user)||'guest');
function stLoad(){if(ST)return ST;try{ST=JSON.parse(localStorage.getItem(stKey())||'null')}catch(e){}if(!ST||!ST.days)ST={days:{},cups:[]};if(!ST.cups)ST.cups=[];return ST}
function stSave(){try{localStorage.setItem(stKey(),JSON.stringify(ST))}catch(e){}}
const dk=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dAdd=(k,n)=>{const a=k.split('-').map(Number);return dk(new Date(a[0],a[1]-1,a[2]+n))};
const wTarget=()=>Math.max(4,Math.ceil(+calc(P).wt*4));
const dget=k=>{const r=stLoad().days[k]||{};return{w:r.w||0,m:[0,1,2,3].map(i=>(r.m&&r.m[i])?1:0),t:r.t||0,s:r.s?1:0,g:r.g||0}};
const full=k=>{const d=dget(k);return d.w>=(d.g||wTarget())&&d.m.every(x=>x)&&d.t>0&&!!d.s};
function dayPts(k){const d=dget(k),g=d.g||wTarget();let p=Math.round(10*Math.min(d.w,g)/g)+d.m.filter(x=>x).length*5+(d.t==1?20:d.t==2?10:0)+(d.s?10:0);if(full(k))p+=20;return p}
function stStreak(){let k=dk();if(!full(k))k=dAdd(k,-1);let n=0;while(full(k)){n++;k=dAdd(k,-1)}return n}
function stBest(){const ks=Object.keys(stLoad().days).filter(full).sort();let b=0,c=0,pv=null;for(const k of ks){c=(pv&&dAdd(pv,1)==k)?c+1:1;if(c>b)b=c;pv=k}return b}
const CUPB=[0,300,150,75],CUPI=['—','🏆','🥈','🥉'];
function stScore(){const S=stLoad();let s=0;for(const k in S.days)s+=dayPts(k);for(const c of S.cups)s+=CUPB[c.tier]||0;return s}
const stLevel=s=>Math.floor(s/500)+1;
function mInfo(m){const a=m.split('-').map(Number),D=new Date(a[0],a[1],0).getDate();let F=0;for(let i=1;i<=D;i++)if(full(m+'-'+String(i).padStart(2,'0')))F++;return{F,D}}
const tierOf=(F,D)=>F>=D*.9?1:F>=D*.7?2:F>=D*.5?3:0;
function monthName(m){const a=m.split('-').map(Number);return new Date(a[0],a[1]-1,1).toLocaleDateString(LG=='en'?'en-US':'ar-EG',{month:'long',year:'numeric'})}
function stAwards(){const S=stLoad(),cur=dk().slice(0,7),ms=[...new Set(Object.keys(S.days).map(k=>k.slice(0,7)))].filter(m=>m<cur&&!S.cups.some(c=>c.m==m)).sort(),out=[];for(const m of ms){const i=mInfo(m),c={m,f:i.F,d:i.D,tier:tierOf(i.F,i.D)};S.cups.push(c);out.push(c)}if(out.length)stSave();return out}
function toast(x){const e=document.createElement('div');e.className='toast';e.textContent=x;document.body.appendChild(e);setTimeout(()=>e.remove(),3200)}
function stSet(fn){const S=stLoad(),k=dk(),was=full(k),d=dget(k);fn(d);d.g=wTarget();S.days[k]=d;stSave();render();if(!was&&full(k))toast(t('st_done'))}
const stW=n=>stSet(d=>{d.w=Math.max(0,Math.min(20,d.w+n))});
const stM=i=>stSet(d=>{d.m[i]=d.m[i]?0:1}); const stWater=()=>stSet(d=>{const g=wTarget();d.w=(d.w>=g?0:g)});
const stT=v=>stSet(d=>{d.t=v});
const stS=()=>stSet(d=>{d.s=d.s?0:1});
function cupCanvas(c){
 const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#1a1030');g.addColorStop(.5,'#2a0f1e');g.addColorStop(1,'#0b1020');
 x.fillStyle=g;x.fillRect(0,0,W,H);
 const rg=x.createRadialGradient(W/2,520,20,W/2,520,440);rg.addColorStop(0,'rgba(255,60,90,.5)');rg.addColorStop(1,'rgba(255,60,90,0)');
 x.fillStyle=rg;x.beginPath();x.arc(W/2,520,440,0,7);x.fill();
 x.textAlign='center';x.textBaseline='middle';
 x.font='360px "Apple Color Emoji","Noto Color Emoji",serif';x.fillText(c.tier?CUPI[c.tier]:'😔',W/2,560);
 x.fillStyle='#ffffff';x.font='bold 78px system-ui,-apple-system,"Segoe UI",sans-serif';x.fillText(t('st_cup'+c.tier),W/2,810);
 x.fillStyle='#ffd166';x.font='bold 54px system-ui,sans-serif';x.fillText(monthName(c.m),W/2,900);
 const nm=(P&&(P.n||P.name||P.u))||'';
 if(nm){x.fillStyle='#cfd6e4';x.font='46px system-ui,sans-serif';x.fillText(nm,W/2,980)}
 x.fillStyle='#9aa6bd';x.font='40px system-ui,sans-serif';x.fillText(c.f+'/'+c.d+(c.tier?' • +'+CUPB[c.tier]+' '+t('st_pts'):''),W/2,1050);
 x.fillStyle='#ffffff';x.font='bold 76px system-ui,sans-serif';x.fillText('FORMA',W/2,1215);
 x.fillStyle='#8f9bb3';x.font='34px system-ui,sans-serif';x.fillText('فورمة مش كلام… فورمة فعل',W/2,1275);
 return cv;
}
async function shareCup(c){
 try{
  const cv=cupCanvas(c);
  const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
  if(!blob){toast('مش قادر أعمل الصورة');return}
  const f=new File([blob],'forma-cup.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'FORMA'});return}catch(e){if(e&&e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='forma-cup.png';document.body.appendChild(a);a.click();a.remove();
  toast('اتحفظت الصورة');
 }catch(e){toast('مش قادر أشارك الصورة')}
}
function showCups(a){
 const c=a[0];window.__cup=c;
 const s=$('#sh');s.className='sheet show';
 s.innerHTML=`<div style="text-align:center;padding:4px 2px 2px">
 <div style="font-size:104px;line-height:1.05;filter:drop-shadow(0 0 26px #ff3b5c99)">${c.tier?CUPI[c.tier]:'😔'}</div>
 <h2 style="margin:10px 0 4px;font-size:26px">${t('st_congrats')} ${t('st_cup'+c.tier)}</h2>
 <p class=note style="margin:0 0 4px;font-size:14px">${monthName(c.m)} · ${c.f}/${c.d}${c.tier?' · +'+CUPB[c.tier]+' '+t('st_pts'):''}</p>
 ${a.length>1?`<p class=note style="margin:0">+${a.length-1} ${t('st_cups')}</p>`:''}
 </div>
 <button class="btn" onclick="shareCup(window.__cup)">📸 شارك الصورة</button>
 <button class="btn s" onclick="$('#sh').className='sheet'">${t('close')}</button>`;
}
function stHtml(){const aw=stAwards();if(aw.length)setTimeout(()=>showCups(aw),350);
const S=stLoad(),k=dk(),d=dget(k),g=wTarget(),sc=stScore(),sk=stStreak(),cur=k.slice(0,7),mi=mInfo(cur),
tasks=(d.w>=g?1:0)+d.m.filter(x=>x).length+(d.t>0?1:0)+(d.s?1:0),need=[0,Math.ceil(mi.D*.9),Math.ceil(mi.D*.7),Math.ceil(mi.D*.5)];
const l7=[6,5,4,3,2,1,0].map(i=>{const x=dAdd(k,-i);return `<span class="dot ${full(x)?'on':''} ${i==0?'td':''}">${+x.slice(8)}</span>`}).join('');
return `<div class="card streak"><div class=flame>${sk>0?'🔥':'💤'}</div><div class=snum>${sk}</div><div class=note>${t('st_days')}</div>
<div class="m m3" style="margin-top:12px"><div><b>${sc}</b><span>${t('st_score')}</span></div><div><b>${stBest()}</b><span>${t('st_best')}</span></div><div><b>${stLevel(sc)}</b><span>${t('st_lvl')}</span></div></div>
<div class=pbar><i style="width:${(sc%500)/5}%"></i></div><p class=note style="margin:0">${sc%500} / 500</p></div>
<div class=card><h2>✅ ${t('st_today')}</h2><div class=pbar><i style="width:${tasks/7*100}%"></i></div><p class=note>${tasks==7?t('st_done'):t('st_left',{n:7-tasks})} • +${dayPts(k)} ${t('st_pts')}</p>
<div class=task><span>💧 ${t('st_water')} <span class=note style="margin-inline-start:6px">≈ ${(g*.25).toFixed(1)} ${LG=='en'?'L':'لتر'}</span></span><button class="ck ${d.w>=g?'on':''}" onclick="stWater()">${d.w>=g?'✓':''}</button></div>
${[0,1,2,3].map(i=>`<div class=task><span>🍽️ ${t('st_m'+i)}</span><button class="ck ${d.m[i]?'on':''}" onclick="stM(${i})">${d.m[i]?'✓':''}</button></div>`).join('')}
<div class=task style="display:block"><span>🏋️ ${t('st_work')}</span><div class=chips>${[0,1,2].map(v=>`<button class="chip ${d.t==v?'on':''}" onclick="stT(${v})">${t('st_wk'+v)}</button>`).join('')}</div></div>
<div class=task><span>😴 ${t('st_sleep')}</span><button class="ck ${d.s?'on':''}" onclick="stS()">${d.s?'✓':''}</button></div></div>
<div class=card><h2>🏆 ${t('st_month')}</h2><p class=note>${monthName(cur)}</p><div class=pbar><i style="width:${mi.F/mi.D*100}%"></i></div><p style="margin:4px 0 8px">${t('st_mfull',{f:mi.F,d:mi.D})}</p>
<div class="m m3"><div><b>🥉</b><span>${need[3]} ${t('st_dd')}</span></div><div><b>🥈</b><span>${need[2]} ${t('st_dd')}</span></div><div><b>🏆</b><span>${need[1]} ${t('st_dd')}</span></div></div>
<p class=note style="margin:12px 0 0">${t('st_l7')}</p><div class=dots>${l7}</div></div>
<div class=card><h2>🎖️ ${t('st_cups_t')}</h2>${S.cups.length?S.cups.slice().reverse().map(c=>`<div class=task><span>${CUPI[c.tier]} ${monthName(c.m)}</span><span class=note>${c.f}/${c.d}</span></div>`).join(''):`<p class=note>${t('st_nocups')}</p>`}<p class=note style="margin-top:10px">${t('st_rule')}</p></div>`}

/* ===== تسجيل الدخول ===== */
const DEV_H='5d94a890e6bfe72261afa40dba7136f31a8a13730dbf0421161e3c4dd59828eb',SECRET='FormaSecret#2026'; // غيّر SECRET قبل توليد أي حساب
let DEVUN='',DEVPW=''; // بيانات المطور بتفضل في الذاكرة بس طول الجلسة
function sha256js(m){const K=[];for(let i=2,n=0;n<64;i++){let p=1;for(let j=2;j*j<=i;j++)if(i%j==0){p=0;break}if(p){K[n++]=(Math.pow(i,1/3)%1*4294967296)|0}}let H=[];for(let i=2,n=0;n<8;i++){let p=1;for(let j=2;j*j<=i;j++)if(i%j==0){p=0;break}if(p){H[n++]=(Math.pow(i,.5)%1*4294967296)|0}}const b=new TextEncoder().encode(m),l=b.length,t=((l+9+63)>>6)<<6,a=new Uint8Array(t);a.set(b);a[l]=128;const dv=new DataView(a.buffer);dv.setUint32(t-8,Math.floor(l*8/4294967296));dv.setUint32(t-4,(l*8)>>>0);const w=new Array(64),R=(x,n)=>(x>>>n)|(x<<(32-n));for(let o=0;o<t;o+=64){for(let i=0;i<16;i++)w[i]=dv.getUint32(o+i*4);for(let i=16;i<64;i++){const s0=R(w[i-15],7)^R(w[i-15],18)^(w[i-15]>>>3),s1=R(w[i-2],17)^R(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0}let[A,B,C,D,E,F,G,Hh]=H;for(let i=0;i<64;i++){const S1=R(E,6)^R(E,11)^R(E,25),ch=(E&F)^(~E&G),t1=(Hh+S1+ch+K[i]+w[i])|0,S0=R(A,2)^R(A,13)^R(A,22),mj=(A&B)^(A&C)^(B&C),t2=(S0+mj)|0;Hh=G;G=F;F=E;E=(D+t1)|0;D=C;C=B;B=A;A=(t1+t2)|0}H=[H[0]+A|0,H[1]+B|0,H[2]+C|0,H[3]+D|0,H[4]+E|0,H[5]+F|0,H[6]+G|0,H[7]+Hh|0]}return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}
const sha=async x=>{try{if(window.crypto&&crypto.subtle)return[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(x)))].map(b=>b.toString(16).padStart(2,'0')).join('')}catch(e){}return sha256js(x)};
const BOT_URL='https://t.me/Forma11bot',DEV_URL='https://t.me/Forma11bot',EPOCH=1767225600000;
const LS={g:(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},s:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let AUTH=(a=>a&&!a.dev?a:null)(LS.g('forma_auth',null));try{localStorage.removeItem('forma_gh')}catch(e){}
function recMins(r){if(!r)return null;var m=+r.mins;if(isFinite(m)&&m>0)return m;var d=+r.days;if(isFinite(d)&&d>0)return d*1440;return null}
function recEnd(r){if(!r)return null;var e=+r.end;if(isFinite(e)&&e>1e12)return e;var m=recMins(r),st=+r.start;if(m==null||!isFinite(st)||st<=0)return null;return st+m*6e4}
function recFix(r){if(!r)return r;var m=recMins(r),e=recEnd(r);if(m!=null)r.mins=m;if(e!=null)r.end=e;return r}
const saveAuth=()=>{try{if(AUTH&&!AUTH.dev)localStorage.setItem('forma_auth',JSON.stringify(AUTH));else localStorage.removeItem('forma_auth')}catch(e){}};

const ea=x=>esc(x).replace(/"/g,'&quot;');
const G=h=>{let g=$('#gate');if(!g){g=document.createElement('div');g.id='gate';document.body.appendChild(g)}g.style.display='flex';g.innerHTML=h};
const toBot=()=>{location.href=BOT_URL};
function support(){if(!window.open(DEV_URL,'_blank'))location.href=DEV_URL}
function logout(){AUTH=null;saveAuth();location.reload()}
function subRec(){try{return AUTH&&!AUTH.dev?LS.g('forma_sub_'+AUTH.user,null):null}catch(e){return null}}
function subNote(){if(!AUTH||AUTH.dev)return'';const r=subRec(),e=r?recEnd(r):null;if(e==null)return`<p class=note>${t('sub_on')}</p>`;return`<p class=note>${t('sub_end',{d:new Date(e).toLocaleDateString(LG=='en'?'en-US':'ar-EG')})}</p>`}
function cp(x){const f=()=>{const a=document.createElement('textarea');a.value=x;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();toast('تم النسخ ✅')};try{navigator.clipboard.writeText(x).then(()=>toast('تم النسخ ✅'),f)}catch(e){f()}}

/* كود الباسورد: موقّع ومربوط بالاسم والمدة، فيشتغل على أي جهاز من غير سيرفر */
const AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const DID=(()=>{let d=LS.g('forma_did',null);if(!d||d.length!=8){d=Array.from({length:8},()=>AB[Math.floor(Math.random()*32)]).join('');LS.s('forma_did',d)}return d})(),DIDF=DID.slice(0,4)+'-'+DID.slice(4);
function h53(s){let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0,c;i<s.length;i++){c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return(h1>>>0)}
function enc(b){let o='',bits=0,v=0;for(const x of b){v=(v<<8)|x;bits+=8;while(bits>=5){o+=AB[(v>>>(bits-5))&31];bits-=5}v&=(1<<bits)-1}return o}
function dec(s){let v=0,bits=0,b=[];for(const c of s){const i=AB.indexOf(c);if(i<0)return null;v=(v<<5)|i;bits+=5;if(bits>=8){b.push((v>>>(bits-8))&255);bits-=8;v&=(1<<bits)-1}}return b}
function mk(u,mn,v){const iss=Math.floor((Date.now()-EPOCH)/6e4),d=0x8000|(mn&0x7FFF),b=[(mn>>>15)&255,iss>>>16&255,iss>>>8&255,iss&255,d>>>8&255,d&255],m=h53(u+b.join(',')+v+SECRET);b.push(m>>>24&255,m>>>16&255,m>>>8&255,m&255);return enc(b).match(/.{4}/g).join('-')}
function parse(u,p){p=String(p).toUpperCase().replace(/[^A-Z0-9]/g,'');if(p.length!=16)return null;const b=dec(p);if(!b||b.length!=10)return null;if(((b[6]<<24|b[7]<<16|b[8]<<8|b[9])>>>0)!==h53(u+b.slice(0,6).join(',')+DID+SECRET))return null;const d=b[4]<<8|b[5];return{iss:b[1]<<16|b[2]<<8|b[3],mins:(d&0x8000)?((b[0]<<15)|(d&0x7FFF)):d*1440}}
function login(u,p){
  u=u.trim().toLowerCase();
  const K='forma_sub_'+u;
  let r=LS.g(K,null);
  const c=parse(u,p);
  if(c){
    const ri=(r&&+r.iss)||0,cm=(c.mins>0?c.mins:null),e0=r?recEnd(r):null,over=(e0!=null&&Date.now()>=e0);
    if(e0!=null&&over&&c.iss<=ri)return'expired';
    if((!r||e0==null||over||c.iss>ri)&&cm){
      const st=(!over&&e0!=null&&e0>Date.now())?e0:Date.now();
      r={iss:Math.max(c.iss,ri),start:st,mins:cm};
    }else if(r&&cm&&recMins(r)==null){r.mins=cm}
    recFix(r);LS.s(K,r);
  }else if(!r){return'bad'}
  const end=recEnd(r);
  if(end!=null&&Date.now()>=end)return'expired';
  AUTH={user:u,exp:end!=null?Math.floor(end/1e3):null};
  saveAuth();return'ok'}

/* شاشات الدخول */
function gate(msg){const _sp=$('#sp');if(_sp){_sp.style.display='none';_sp.classList.add('out')}G(`<div class=card><div style="text-align:center"><img loading="lazy" decoding="async" src="img/splash-logo.png" style="width:96px;height:auto" alt="FORMA"></div><h2 style="text-align:center">تسجيل الدخول</h2><label>اسم المستخدم</label><input id=gu dir=ltr autocapitalize=off autocomplete=username><label>الباسورد</label><input id=gp dir=ltr type=password autocomplete=current-password onkeydown="if(event.key=='Enter')doLogin()"><button class=btn onclick=doLogin()>دخول للموقع</button><p class=lgmsg id=gm>${msg||''}</p><p class=note style="text-align:center;margin:6px 0">كود جهازك (ابعته للمطور مع طلب الاشتراك):<br><b dir=ltr style="user-select:all;font-size:16px">${DIDF}</b> <button class=chip onclick="cp(DIDF)">📋 نسخ</button></p><button class="btn s" onclick=showPlans()>💳 اشترك الآن</button><button class="btn s" onclick=devLogin()>🛠️ المطور</button></div>`)}
/* سؤال النسخة القديمة بعد الدخول */
function needRestore(){try{return !localStorage.getItem('forma')&&!localStorage.getItem('forma_import_skip')}catch(e){return false}}
function openRestore(){try{if(window.bkImport)window.bkImport({firstRun:true})}catch(e){}}
function restoreSkip(){try{localStorage.setItem('forma_import_skip','1')}catch(e){}enter()}
window.formaRestoreDone=function(){try{enter()}catch(e){}};
function afterLogin(){if(needRestore()){restoreAsk();return}enter()}
function restoreAsk(){G(`<div class=card style="text-align:center"><div style="font-size:44px">📥</div><h2>عندك نسخة قديمة؟</h2><p class=note>لو كنت بتستخدم فورمة قبل كده على جهاز تاني أو من سفاري، استورد نسختك وهترجع بياناتك كلها: اسمك والاستريك والنقط والخطط والسجل.</p><button class=btn onclick="openRestore()">📥 استيراد نسختي</button><button class="btn s" onclick="restoreSkip()">ابدأ من جديد</button></div>`)}
function doLogin(){const r=login($('#gu').value,$('#gp').value);if(r=='ok'){afterLogin();return}if(r=='expired'){expired($('#gu').value);return}$('#gm').textContent='❌ خطأ في اسم المستخدم أو الباسورد'}
const plans=()=>PLC||LS.g('forma_plans',[{id:'p1',n:'شهر',pr:'100 جنيه'},{id:'p2',n:'3 شهور',pr:'250 جنيه'},{id:'p3',n:'سنة',pr:'800 جنيه'}]);
async function showPlans(){await plansLoad();const l=plans();G(`<div class=card><h2>الباقات والأسعار</h2>${l.map(p=>`<button class="btn s" style="display:flex;justify-content:space-between" data-id="${ea(p.id)}" onclick="pick(this.dataset.id)"><span>${esc(p.n)}</span><b>${esc(p.pr)}</b></button>`).join('')||'<p class=note>لا توجد باقات حاليا</p>'}<button class="btn s" onclick=gate()>رجوع</button></div>`)}
function pick(id){location.href=BOT_URL+'?start='+encodeURIComponent(id)}
function expired(un){
  const u=(un||(AUTH&&AUTH.user)||'').trim().toLowerCase();
  let e=null;
  try{const r=u?LS.g('forma_sub_'+u,null):null;e=r?recEnd(r):null}catch(x){}
  AUTH=null;saveAuth();
  const _sp=$('#sp');if(_sp){_sp.style.display='none';_sp.classList.add('out')}
  G(`<div class=card style="text-align:center"><div style="font-size:54px">⏰</div><h2>اشتراكك خلص</h2><p>مدة اشتراكك خلصت${e?': '+new Date(e).toLocaleDateString('ar-EG'):''}.</p><p class=note>جدد الاشتراك وهترجع تكمل من مكانك، وبياناتك كلها زي ما هي.</p><button class=btn onclick=showPlans()>💳 تجديد الاشتراك</button><button class="btn s" onclick=support()>📨 كلم المطور</button><button class="btn s" onclick=gate()>رجوع لتسجيل الدخول</button></div>`)}

/* المطور */
let LOGIN_ON=false,SITE_OFF=false;
async function cfgLoad(){try{const r=await fetch('config.json?v=perf1',{cache:'no-store'});if(r.ok){const j=await r.json();LOGIN_ON=!!j.login;SITE_OFF=!!j.off;return}}catch(e){}try{const r=await fetch(API+'/api/config',{cache:'no-store'});if(r.ok){const j=await r.json();LOGIN_ON=!!j.login;SITE_OFF=!!j.off}}catch(e){}}
function offPage(){G(`<div class=card style="text-align:center"><div style="font-size:54px">🛠️</div><h2>الموقع مقفول لحدوث صيانة</h2><p>هنرجع بأسرع وقت، ارجع بعد شوية 🙏</p><button class="btn s" onclick=devLogin()>🛠️ المطور</button></div>`)}
function devBack(){if(SITE_OFF)offPage();else if(LOGIN_ON&&!AUTH)gate();else{const g=$('#gate');if(g)g.style.display='none'}}
function devEntry(){$('#sh').className='sheet';if(AUTH&&AUTH.dev)devPanel();else devLogin()}
async function saveLogin(v){const say=(t,ok)=>{const m=$('#dm');if(m){m.className=ok?'lgmsg ok':'lgmsg';m.textContent=t}},cfg={login:LOGIN_ON,off:SITE_OFF,...(typeof v=='object'?v:{login:!!v})};
 if(DEVPW)try{const r=await fetch(API+'/api/config',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({u:DEVUN,p:DEVPW,config:cfg})});if(r.ok){LOGIN_ON=!!cfg.login;SITE_OFF=!!cfg.off;devPanel();say('✅ اتحفظ لكل العملاء',1);return}}catch(e){}
 const c=ghCfg();if(!c){say('⚠️ لازم تدخل بيانات GitHub');return}
 try{const url='https://api.github.com/repos/'+c.repo+'/contents/config.json',H={'Authorization':'Bearer '+c.token,'Accept':'application/vnd.github+json'};let sha;const g=await fetch(url,{headers:H,cache:'no-store'});if(g.ok)sha=(await g.json()).sha;const body={message:'update config',content:b64u(JSON.stringify(cfg))};if(sha)body.sha=sha;const r=await fetch(url,{method:'PUT',headers:H,body:JSON.stringify(body)});if(r.ok){LOGIN_ON=!!cfg.login;SITE_OFF=!!cfg.off;devPanel();say('✅ اتحفظ، هيظهر للعملاء خلال دقيقة تقريبًا',1);return}sessionStorage.removeItem('forma_gh');say('❌ فشل الحفظ ('+r.status+')')}catch(e){say('❌ مفيش اتصال بـ GitHub')}}
function devLogin(){G(`<div class=card><h2 style="text-align:center">🛠️ دخول المطور</h2><label>الاسم</label><input id=du dir=ltr autocapitalize=off><label>الباسورد</label><input id=dp dir=ltr type=password autocapitalize=off autocorrect=off spellcheck=false onkeydown="if(event.key=='Enter')devGo()"><button class=btn onclick=devGo()>دخول</button><p class=lgmsg id=dm></p><button class="btn s" onclick=devBack()>رجوع</button></div>`)}
async function devGo(){const un=$('#du').value.trim(),pw=$('#dp').value;let ok=false;try{ok=(await sha(un.toLowerCase()+'|'+pw+'|forma-dev'))===DEV_H}catch(e){}if(ok){DEVUN=un;DEVPW=pw;AUTH={user:'dev',dev:1};saveAuth();devMenu()}else $('#dm').textContent='❌ خطأ في الاسم أو الباسورد'}
function devMenu(){G(`<div class=card style="text-align:center"><div style="font-size:44px">🛠️</div><h2>أهلا يا مطور</h2><button class=btn onclick=enter()>🚪 دخول البرنامج</button><button class="btn s" onclick="plansLoad().then(()=>{DV=null;devPanel()})">⚙️ الاشتراكات والأسعار</button><button class="btn s" onclick="subDash()">📊 اشتراكات العملاء</button><button class="btn s" onclick=logout()>خروج</button></div>`)}
let DV=null;
function plRead(){DV=DV.map((p,i)=>({id:p.id,n:$('#pn'+i).value.trim(),pr:$('#pp'+i).value.trim()}))}
function plAdd(){plRead();DV.push({id:'',n:'',pr:''});devPanel()}
function plDel(i){plRead();DV.splice(i,1);devPanel()}
function plSave(){plRead();DV=DV.filter(p=>p.n).map((p,i)=>({id:'p'+(i+1),n:p.n,pr:p.pr}));PLC=DV;LS.s('forma_plans',DV);devPanel();savePlans(DV)}
function devPanel(){DV=DV||plans().map(x=>({...x}));const A=LS.g('forma_accts',[]),act=A.length;
G(`<div class=card style="max-width:460px"><h2>🛠️ لوحة المطور</h2><button class="btn" onclick="subDash()">📊 اشتراكات العملاء (أرقام حقيقية)</button><h2>⏻ تشغيل / إيقاف الموقع</h2><p class=note>الحالة: ${SITE_OFF?"متوقف عند كل العملاء":"شغال"}</p><button class=btn onclick="saveLogin({off:${!SITE_OFF}})">${SITE_OFF?"▶️ تشغيل الموقع":"⛔ إيقاف الموقع عند كل العملاء"}</button><h2 style="margin-top:14px">🔐 صفحة تسجيل الدخول</h2><p class=note>الحالة: ${LOGIN_ON?"شغالة عند كل العملاء":"مقفولة (الدخول مجاني)"}</p><button class=btn onclick="saveLogin(${!LOGIN_ON})">${LOGIN_ON?"🚫 إزالة صفحة تسجيل الدخول":"➕ إضافة صفحة تسجيل الدخول"}</button><h2 style="margin-top:14px">الخطط والأسعار</h2>${DV.map((p,i)=>`<div class=g2 style="grid-template-columns:1fr 1fr auto;margin-bottom:6px"><input id=pn${i} value="${ea(p.n)}" placeholder="اسم الخطة"><input id=pp${i} value="${ea(p.pr)}" placeholder="السعر"><button class=ck onclick="plDel(${i})">✕</button></div>`).join('')}<button class="btn s" onclick=plAdd()>+ إضافة خطة</button><button class=btn onclick=plSave()>✅ تأكيد</button><p class="lgmsg ok" id=dm></p><button class="btn s" onclick=genPage()>➕ إنشاء حساب مشترك</button><button class="btn s" onclick=devMenu()>رجوع</button></div>`)}
function genPage(){G(`<div class=card><h2>➕ إنشاء حساب مشترك</h2><label>اسم المستخدم</label><input id=gn dir=ltr autocapitalize=off><label>كود جهاز العميل</label><input id=gv dir=ltr autocapitalize=characters placeholder=XXXX-XXXX><div class=g2><div><label>المدة</label><input id=gd type=number inputmode=numeric value=1 min=0></div><div><label>الوحدة</label><select id=gt><option value=1>دقيقة</option><option value=60>ساعة</option><option value=1440>يوم</option><option value=43200 selected>شهر</option></select></div></div><label>دقائق إضافية</label><input id=gx type=number inputmode=numeric value=0 min=0><button class=btn onclick=genDo()>🎲 توليد الباسورد</button><p class=lgmsg id=gm></p><div id=gr></div><button class="btn s" onclick=devPanel()>رجوع</button></div>`)}
function genDo(){const u=$('#gn').value.trim().toLowerCase().replace(/[^\p{L}\p{N}_.-]/gu,''),n=Math.floor(+$('#gd').value||0)*(+$('#gt').value)+Math.floor(+$('#gx').value||0);if(!u||!(n>0)||n>8388607){$('#gm').textContent='اكتب الاسم والمدة صح';return}
const dv=$('#gv').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(dv.length!=8||[...dv].some(c=>!AB.includes(c))){$('#gm').textContent='اكتب كود جهاز العميل صح (8 حروف وأرقام)';return}
const pw=mk(u,n,dv),A=LS.g('forma_accts',[]);A.push({u,mins:n,t:Date.now()});LS.s('forma_accts',A);$('#gm').textContent='';
$('#gr').innerHTML=`<div class=card style="margin-top:10px"><label>الاسم</label><b dir=ltr style="display:block;font-size:18px">${esc(u)}</b><label>الباسورد</label><b dir=ltr style="display:block;font-size:18px;letter-spacing:1px">${pw}</b><button class="btn s" data-v="الاسم: ${ea(u)}&#10;الباسورد: ${pw}" onclick="cp(this.dataset.v)">📋 نسخ الاسم والباسورد</button></div>`}

function enter(){const g=$('#gate');if(g)g.style.display='none';ST=null;nav();if(P)render()}
function canWeek(){return true}
function boot(){splash(bootNow)}
function subEndNow(){try{if(!AUTH||AUTH.dev)return null;const r=subRec(),e=r?recEnd(r):null;return e==null?null:e}catch(x){return null}}
function subOver(){const e=subEndNow();return e!=null&&Date.now()>=e}
function subWatch(){if(!(LOGIN_ON&&AUTH&&!AUTH.dev))return;if(window.FORMA_SUBS&&FORMA_SUBS.blocked()){FORMA_SUBS.suspended();return}if(subOver())expired()}
function bootNow(){if(SITE_OFF){offPage();return}if(!LOGIN_ON){if(needRestore()){restoreAsk();return}enter();return}if(AUTH&&AUTH.dev){enter();return}if(!AUTH){gate();return}if(window.FORMA_SUBS){FORMA_SUBS.gate(function(off){if(off){FORMA_SUBS.suspended();return}bootEnter()});return}bootEnter()}
function bootEnter(){const e=subEndNow();if(e!=null){AUTH.exp=Math.floor(e/1e3);saveAuth();if(Date.now()>=e){expired();return}}if(needRestore()){restoreAsk();return}enter()}
setInterval(subWatch,60000);document.addEventListener('visibilitychange',function(){if(document.visibilityState=='visible')subWatch()});

function weekPlan(){let el=$('#fo');if(!el){const d=document.createElement('div');d.className='card';d.innerHTML='<div id=fo class=ai></div>';$('#v').appendChild(d);el=$('#fo')}const c=calc(P);if(CFG.key)run(el,t('weekp',{m:c.pr+'/'+c.c+'/'+c.f})+nfProfExtra());else el.innerHTML=md(weekLocal());el.scrollIntoView({behavior:'smooth',block:'start'})}
function lst(){const ql=q.toLowerCase();if(xm=='home')return lstH(ql);
 const row=e=>`<button class=ex onclick="info('${e.n}','${e.e}')"><span>${nm(e)}</span><span><span class=tag>${eq(e.e)}</span><span class=tag>${gn(e.g)}</span></span></button>`;
 if(fg!='الكل'&&!q&&!sysF&&EX_PARTS[fg]){
  const out=EX_PARTS[fg].map(([pn,list])=>{const items=EX.filter(e=>list.indexOf(e.n)>=0);return items.length?`<div class="ex-ph"><span class="ex-ph-t"><i>${EXPH_ICO}</i><b>${pn}</b></span><span class="note">${items.length} ${R('تمرين','exercises')}</span></div>`+items.map(row).join(''):''}).join('');
  $('#lst').innerHTML=out||`<p class=note>${t('nores')}</p>`;return}
 const l=EX.filter(e=>(fg=='الكل'||e.g==fg)&&(!sysF||sysF.indexOf(e.n)>=0)&&(e.n.includes(q)||e.en.toLowerCase().includes(ql)));$('#lst').innerHTML=l.map(row).join('')||`<p class=note>${t('nores')}</p>`}
let CX=null;
function info(n,e){const x=EX.find(z=>z.n==n),s=$('#sh'),nn=x?nm(x):n;CX={n:nn,e};let p='';if(LG=='en')p=p.replace(/<p style=[\s\S]*$/,'');s.className='sheet show';s.innerHTML=`<h2>${nn}</h2>${x?exImg(x):''}${x?exinfo(x):''}${CFG.key?`<button class="btn s" onclick="aiEx()">${t('aiexp')}</button>`:''}<div id=ei class=ai></div><button class="btn s" onclick="$('#sh').className='sheet'">${t('close')}</button>`}
function aiEx(){if(CX)run($('#ei'),t('exp',{n:CX.n,e:eq(CX.e)}))}
const rdImg=f=>new Promise(r=>{const im=new Image();im.onload=()=>{const s=Math.min(1,1024/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.8))};im.onerror=()=>r(null);im.src=URL.createObjectURL(f)});
async function say(x0){const i=$('#qi'),x=x0||(i?i.value.trim():'');if(!x&&!AT.length)return;const files=AT.slice();AT=[];const imgs=[];let txt='';for(const f of files){if(f.type.startsWith('image/')){const u=await rdImg(f);if(u)imgs.push(u)}else{try{txt+='\n[file: '+f.name+']\n'+(await f.text()).slice(0,6000)}catch(e){}}}const base=x||t('analyze'),show=base+(files.length?' 📎'+files.length:'');hist.push({role:'user',content:base+txt,show,imgs,att:files.length,q:x});render();const el=document.createElement('div');el.className='msg a';$('#ch').appendChild(el);el.innerHTML=`<span class=note>${t('think')}</span>`;try{const a=await ai(hist.slice(-10));hist.push({role:'assistant',content:a});el.innerHTML=md(a)}catch(e){hist.pop();el.textContent=e.message||t('err')}}
function photo(k){const el=$('#ph');if(!el)return;let d=null;try{d=localStorage.getItem('forma_ph_'+k)}catch(e){}el.innerHTML=(d?`<img loading="lazy" decoding="async" src="${d}" style="width:100%;border-radius:12px;margin:8px 0">`:`<p class=note>${t('nophoto')}</p>`)+`<label class="btn s" style="display:block;text-align:center;margin:8px 0">📷 ${d?t('chg'):t('add')} ${t('phl')}<input type=file accept="image/*" hidden id=pf></label>`;$('#pf').onchange=ev=>{const f=ev.target.files[0];if(!f)return;el.innerHTML=`<p class=note>${t('upl')}</p>`;const im=new Image();im.onload=()=>{const s=Math.min(1,800/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);try{localStorage.setItem('forma_ph_'+k,c.toDataURL('image/jpeg',.7))}catch(x){alert(t('upf'))}photo(k)};im.onerror=()=>photo(k);im.src=URL.createObjectURL(f)}}
function pic(n,e){const R=(x,y,w,h,f='#6b7280',r=3)=>`<rect x=${x} y=${y} width=${w} height=${h} rx=${r} fill=${f} stroke=#111 stroke-width=1.2 />`,Ln=(a,b,c,d,w=3,f='#9ca3af')=>`<line x1=${a} y1=${b} x2=${c} y2=${d} stroke=${f} stroke-width=${w} stroke-linecap=round />`,Ci=(x,y,r,f='#2b2b2b')=>`<circle cx=${x} cy=${y} r=${r} fill=${f} stroke=#111 stroke-width=1.2 />`;
const stack=(x)=>R(x,18,22,90,'#4b5563')+[0,1,2,3,4,5,6].map(i=>R(x+3,24+i*11,16,8,'#d1d5db',1)).join('');
const bench=(y)=>R(45,y,110,10,'#374151')+R(55,y+10,6,100-y,'#6b7280',1)+R(140,y+10,6,100-y,'#6b7280',1);
const db=(x,y)=>R(x,y,40,6,'#d1d5db',2)+R(x-10,y-12,12,30,'#2b2b2b',2)+R(x+38,y-12,12,30,'#2b2b2b',2);
let s,t;
if(n.includes('بك ديك')||(n.includes('فلاي')&&e=='ماكينة')){t='جهاز الفلاي (بك ديك)';s=R(50,106,100,8,'#4b5563')+stack(150)+R(88,76,26,10,'#374151')+R(88,30,26,48,'#374151')+Ln(101,40,52,58,9,'#6b7280')+Ln(101,40,148,58,9,'#6b7280')+R(40,40,14,38,'#e5e7eb',5)+R(146,40,14,38,'#e5e7eb',5)}
else if(n.includes('بنش')&&e=='بار'){t='بنش مع ستاند وبار أوزان';s=bench(78)+R(66,30,5,50,'#9ca3af',1)+R(130,30,5,50,'#9ca3af',1)+R(18,40,170,4,'#d1d5db',1)+R(28,22,10,40,'#2b2b2b',2)+R(166,22,10,40,'#2b2b2b',2)}
else if(n.includes('بنش')&&e=='دامبل'){t='بنش مستوي مع دامبل';s=bench(78)+db(40,52)+db(115,52)}
else if(e=='دامبل'){t='دامبل (زوج)';s=db(20,50)+db(115,50)+R(15,100,170,6,'#4b5563')}
else if(e=='بار'){t='بار أولمبي مع أوزان';s=R(15,56,170,6,'#d1d5db',2)+R(28,30,12,58,'#2b2b2b',2)+R(40,38,10,42,'#2b2b2b',2)+R(160,30,12,58,'#2b2b2b',2)+R(150,38,10,42,'#2b2b2b',2)}
else if(e=='سميث'){t='جهاز سميث';s=R(40,108,120,6,'#4b5563')+R(60,8,5,100,'#9ca3af',1)+R(135,8,5,100,'#9ca3af',1)+R(45,46,110,5,'#d1d5db',1)+R(38,36,9,26,'#2b2b2b',2)+R(153,36,9,26,'#2b2b2b',2)+bench(86)}
else if(n.includes('سحب أمامي')){t='جهاز السحب من أعلى (لات بلاون)';s=R(40,108,120,6,'#4b5563')+stack(150)+R(70,8,100,7,'#4b5563')+Ln(115,15,70,40,1.2,'#e5e7eb')+Ln(115,15,160,40,1.2,'#e5e7eb')+R(62,38,98,5,'#d1d5db',2)+R(84,84,32,8,'#374151')+R(95,72,22,6,'#374151')}
else if(n.includes('ليج برس')||n.includes('هاك')){t='جهاز الليج برس';s=Ln(30,104,150,36,7,'#4b5563')+`<polygon points='140,18 160,30 128,70 108,56' fill=#9ca3af stroke=#111 stroke-width=1.2 />`+`<polygon points='28,92 66,66 72,78 36,104' fill=#374151 stroke=#111 stroke-width=1.2 />`+R(20,106,150,6,'#4b5563')}
else if(e=='كابل'){t='جهاز الكابل مع مقبض';s=R(50,108,110,6,'#4b5563')+stack(120)+R(116,8,30,8,'#4b5563')+Ci(125,24,5,'#d1d5db')+Ln(125,24,60,84,1.2,'#e5e7eb')+R(50,82,20,5,'#d1d5db',2)}
else if(n.includes('مشي')||n.includes('جري')||n.includes('السلم')){t='سير متحرك';s=R(25,88,120,12,'#374151')+Ln(150,30,150,88,6,'#4b5563')+R(125,20,50,18,'#1f2937')+Ln(140,45,100,70,3,'#9ca3af')+R(20,100,130,6,'#4b5563')}
else if(n.includes('دراجة')||n.includes('إليبتيكال')||n.includes('تجديف ماكينة')||n.includes('التجديف')){t='جهاز كارديو';s=Ci(60,86,24,'none')+Ci(140,86,24,'none')+Ln(60,86,95,50,4,'#6b7280')+Ln(95,50,140,86,4,'#6b7280')+Ln(95,50,120,40,3,'#9ca3af')+R(84,40,24,6,'#374151')+Ln(120,40,128,28,3,'#9ca3af')}
else if(n.includes('عقلة')||n.includes('ديبس')){t='بار العقلة / الديبس';s=R(30,12,6,98,'#6b7280',1)+R(164,12,6,98,'#6b7280',1)+R(30,12,140,6,'#d1d5db',2)+R(60,56,6,50,'#6b7280',1)+R(134,56,6,50,'#6b7280',1)+R(60,56,80,5,'#9ca3af',2)+R(20,108,160,6,'#4b5563')}
else if(e=='ماكينة'){t='جهاز مقاومة بمخزن أوزان';s=R(40,108,120,6,'#4b5563')+stack(150)+R(70,76,40,10,'#374151')+R(64,26,10,52,'#374151')+Ln(74,40,110,46,6,'#9ca3af')+R(108,40,12,12,'#e5e7eb',4)+Ln(110,80,140,80,2,'#6b7280')}
else{t='مات تمارين (بدون جهاز)';s=R(25,80,150,14,'#4b5563',7)+R(40,72,120,8,'#374151',4)}
return `<svg viewBox='0 0 200 120' style='width:100%;background:#1a1a24;border-radius:12px'>${s}</svg><p style='text-align:center;font-weight:900;margin:6px 0'>${t}</p>`}


/* حماية من التصوير (قدر الإمكان على الويب) */
{const sh=document.createElement('div');sh.id='shield';sh.textContent='🔒 المحتوى محمي';document.body.appendChild(sh);
const on=()=>{sh.style.display='flex'},off=()=>{sh.style.display='none'};
document.addEventListener('visibilitychange',()=>document.hidden?on():off());
addEventListener('pagehide',on);addEventListener('pageshow',off);
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('dragstart',e=>e.preventDefault());
document.addEventListener('keyup',e=>{if(e.key=='PrintScreen'||e.keyCode==44){on();try{navigator.clipboard.writeText('🔒')}catch(x){}setTimeout(off,1500)}});
document.addEventListener('keydown',e=>{const k=(e.key||'').toLowerCase();if(e.key=='PrintScreen'||((e.ctrlKey||e.metaKey)&&['p','s'].includes(k))||(e.metaKey&&e.shiftKey&&['3','4','5','s'].includes(k))){e.preventDefault();on();setTimeout(off,1500)}})}

/* ===== سيرفر مشترك (خطط + ذكاء اصطناعي) ===== */
const API='';let PLC=null,xm='gym';
async function plansLoad(){
 /* بيقرأ الأسعار من ملف plans.json اللي على الاستضافة نفسها، فبتظهر لكل الأجهزة */
 try{const r=await fetch('plans.json?v=perf1',{cache:'no-store'});if(r.ok){const j=await r.json();if(Array.isArray(j)&&j.length){PLC=j;LS.s('forma_plans',j);return}}}catch(e){}
 try{const r=await fetch(API+'/api/plans',{cache:'no-store'});if(r.ok){const j=await r.json();if(Array.isArray(j)&&j.length){PLC=j;LS.s('forma_plans',j)}}}catch(e){}
}
function ghCfg(){let c=null;try{c=JSON.parse(sessionStorage.getItem('forma_gh')||'null')}catch(e){}if(!c||!c.repo||!c.token){const repo=prompt('اسم الريبو على GitHub بالشكل: username/repo');if(!repo)return null;const token=prompt('GitHub Token (بيتحفظ على جهازك انت بس)');if(!token)return null;c={repo:repo.trim(),token:token.trim()};try{sessionStorage.setItem('forma_gh',JSON.stringify(c))}catch(e){}}return c}
function b64u(t){const b=new TextEncoder().encode(t);let s='';b.forEach(x=>s+=String.fromCharCode(x));return btoa(s)}
async function savePlans(d){
 const m=$('#dm');
 const say=(t,ok)=>{if(m){m.className=ok?'lgmsg ok':'lgmsg';m.textContent=t}};
 /* 1) سيرفر server.py لو شغال */
 if(DEVPW)try{const r=await fetch(API+'/api/plans',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({u:DEVUN,p:DEVPW,plans:d})});if(r.ok){say('✅ اتحفظت على السيرفر وهتظهر لكل العملاء',1);return}}catch(e){}
 /* 2) GitHub: بنحدّث ملف plans.json في الريبو */
 const c=ghCfg();if(!c){say('⚠️ اتحفظت على جهازك بس — لازم تدخل بيانات GitHub');return}
 try{
  const url='https://api.github.com/repos/'+c.repo+'/contents/plans.json',H={'Authorization':'Bearer '+c.token,'Accept':'application/vnd.github+json'};
  let sha;const g=await fetch(url,{headers:H,cache:'no-store'});if(g.ok){sha=(await g.json()).sha}else if(g.status==401||g.status==403){sessionStorage.removeItem('forma_gh');say('❌ التوكن غلط أو من غير صلاحية Contents: Read and write');return}
  const body={message:'update plans',content:b64u(JSON.stringify(d,null,1))};if(sha)body.sha=sha;
  const r=await fetch(url,{method:'PUT',headers:H,body:JSON.stringify(body)});
  if(r.ok){say('✅ اتحفظت! هتظهر على كل الأجهزة خلال دقيقة تقريبًا (وقت ما GitHub Pages يحدّث)',1);return}
  if(r.status==401||r.status==403||r.status==404)sessionStorage.removeItem('forma_gh');
  say('❌ فشل الحفظ على GitHub ('+r.status+') — اتأكد من اسم الريبو والتوكن')
 }catch(e){say('❌ مفيش اتصال بـ GitHub')}
}
const CTX=()=>'\nتعليمات: افهم سؤال العميل كويس وحلله خطوة بخطوة قبل ما ترد، وجاوب إجابة منطقية مخصصة لبياناته (السن/الوزن/الهدف/الميزانية/أيام التمرين) مش إجابة محفوظة. اتصرف كخبير مستقل وحاسم: لو ناقص تفصيلة بسيطة افترض افتراض منطقي وقوله وكمّل بدل ما تسأل، ومتسألش غير لو الإجابة هتتغير جذريًا. ادي خطوات عملية وأرقام مناسبة لبياناته. اشرح السبب ورا نصيحتك. لو في مرض أو إصابة أو ألم حاد انصح بالكشف الطبي. ماتخترعش أرقام طبية. لو السؤال مالوش علاقة باللياقة والتغذية اعتذر بلطف ووجّهه. تمارين التطبيق: '+EX.map(e=>e.n).join('، ')+'، وتمارين البيت: '+HOME.map(h=>h[1]).join('، ')+'.';
const FRIENDLY='المدرب الذكي مش متاح دلوقتي، جرب كمان شوية 🙏';const NOSRV_T='⚠️ المدرب الذكي مش متصل بالسيرفر. شغّل server.py وحط مفتاح الـAPI فيه، وافتح الموقع من http://127.0.0.1:8000 (مش من الملف مباشرة).';
async function srvAI(msgs){let r;try{r=await fetch(API+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({system:sys()+prof()+CTX(),messages:msgs.map(m=>({role:m.role,content:m.content,imgs:m.imgs||[]}))})})}catch(e){throw{message:AUTH&&AUTH.dev?NOSRV_T:FRIENDLY}}
const j=await r.json().catch(()=>({}));if(!r.ok)throw{message:r.status==404?NOSRV:r.status==429?'استنى شوية وجرب تاني ⏳':(AUTH&&AUTH.dev?'⚠️ مشكلة في مفتاح أو إعدادات الذكاء الاصطناعي على السيرفر: '+(j.error||r.status):FRIENDLY)};return j.text||''}

/* ===== خريطة العضلة المستهدفة ===== */
const MI=d=>`<g>${d}</g><g transform="translate(100,0) scale(-1,1)">${d}</g>`;
const MSH={f:{ch:MI(`<path d='M49 28Q38 25 29 31Q30 44 40 47Q48 47 49 41Z' />`),sh:MI(`<path d='M30 24Q20 24 18 36Q21 42 28 40Q31 32 31 24Z' />`),bi:MI(`<path d='M18 39Q14 47 16 55L23 56Q25 47 24 41Z' />`),fa:MI(`<path d='M16 58L12 76L19 77L23 59Z' />`),ab:MI(`<path d='M49 49H43L43 73H49Z' />`),ob:MI(`<path d='M41 50L33 50L35 71L41 73Z' />`),qd:MI(`<path d='M31 79L48 79L46 112L38 112L33 100Z' />`)},
b:{tp:MI(`<path d='M49 19L38 27L42 40L49 52Z' />`),rd:MI(`<path d='M30 24Q20 24 18 36Q21 42 28 40Q31 32 31 24Z' />`),tr:MI(`<path d='M18 39Q14 47 16 55L23 56Q25 47 24 41Z' />`),la:MI(`<path d='M41 41L31 36L33 58L44 64L48 54Z' />`),lb:MI(`<path d='M49 62H43V74H49Z' />`),gl:MI(`<path d='M49 77Q38 75 31 81Q32 92 46 92Q49 90 49 82Z' />`),ha:MI(`<path d='M32 94L47 94L46 114L38 114Z' />`),ca:MI(`<path d='M37 117L46 117L46 133L39 133Z' />`)}};
const SIL=`<g fill='#9aa3c0' stroke='#23233a' stroke-width='1.2' stroke-linejoin='round'><circle cx=50 cy=9 r=7.5 /><rect x=46 y=15 width=8 height=7 />${MI(`<path d='M49 22H31Q22 24 21 34L25 62L30 76H49Z' />`)+MI(`<path d='M21 32Q14 36 14 52L22 54Q24 42 27 34Z' />`)+MI(`<path d='M14 52L11 76L19 77L22 54Z' />`)+MI(`<path d='M30 76H49L47 134H37L32 100Z' />`)}</g>`;
const drawF=(c,v,vb)=>`<svg viewBox='${vb||'0 0 100 140'}' style='width:100%;display:block'>${SIL}${Object.entries(MSH[v]).map(([k,g])=>{const on=c.includes(k);return `<g fill='${on?'#e11d2e':'#8790b0'}' stroke='#23233a' stroke-width='.8' style='${on?'filter:drop-shadow(0 0 3px #e11d2e)':''}'>${g}</g>`}).join('')}</svg>`;
function musSvg(c){const bk=c.some(k=>['tp','rd','tr','la','lb','gl','ha','ca'].includes(k)),fr=c.some(k=>['ch','sh','bi','fa','ab','ob','qd'].includes(k));return `<div style="display:flex;gap:8px;background:#ffffff0d;border:1px solid #ffffff22;border-radius:14px;padding:8px;margin:8px 0;justify-content:center">`+[['f',R('أمامي','Front'),fr||!bk],['b',R('خلفي','Back'),bk]].filter(z=>z[2]).map(z=>`<div style="flex:1;max-width:210px;text-align:center">${drawF(c,z[0])}<span class=note>${z[1]}</span></div>`).join('')+`</div><p class=note style="text-align:center;margin:0 0 6px">🔴 ${R('العضلة المستهدفة','Target muscle')}</p>`}
const MGRID=[['صدر','f',['ch'],'6 16 88 66'],['ظهر','b',['tp','la','lb','rd'],'6 16 88 66'],['كتف','f',['sh'],'6 16 88 50'],['بايسبس','f',['bi'],'0 24 100 50'],['ترايسبس','b',['tr'],'0 24 100 50'],['ساعد','f',['fa'],'0 40 100 46'],['بطن','f',['ab','ob'],'14 40 72 40'],['أرجل','f',['qd'],'10 74 80 64']];
const MIMG={'forearm':'img/0785283e65.webp','chest': 'img/f7618f0ba9.webp', 'shoulder': 'img/292699af0e.webp', 'abs': 'img/9aa6d75a1e.webp', 'legs': 'img/1e2094dd90.webp', 'tri': 'img/6df48f7558.webp', 'bi': 'img/c06323bd9e.webp', 'back': 'img/f387dc6b3a.webp'};
const GIMG={'صدر':'chest','ظهر':'back','كتف':'shoulder','بايسبس':'bi','ترايسبس':'tri','بطن':'abs','أرجل':'legs','ساعد':'forearm'},CIMG={ch:'chest',sh:'shoulder',bi:'bi',tr:'tri',ab:'abs',ob:'abs',qd:'legs',la:'back',tp:'back',lb:'back',rd:'back',fa:'forearm'};
const mimg=k=>`<div style="background:#ffffff10;border:1px solid #ffffff22;border-radius:14px;padding:8px;margin:8px 0;text-align:center"><img loading="lazy" decoding="async" src="${MIMG[k]}" style="max-width:100%;max-height:240px"></div><p class=note style="text-align:center;margin:0 0 6px">🔴 ${R('العضلة المستهدفة','Target muscle')}</p>`;
function mus(c){return CIMG[c[0]]?mimg(CIMG[c[0]]):musSvg(c)}
/* ===== أجزاء العضلة داخل تاب التمارين ===== */
const EXPH_ICO=String(SYS_ICO.dum).replace("<svg","<svg width=\"17\" height=\"17\"");
const EX_PARTS={
 'صدر':[['صدر علوي',['بنش مائل بار','بنش مائل دامبل','فلاي مائل دامبل']],
        ['صدر وسطي',['بنش برس بار','بنش برس دامبل','بنش برس سميث','فلاي دامبل','فلاي كابل','بك ديك','ضغط ماكينة صدر','ضغط (Push-up)','ديبس صدر']],
        ['صدر سفلي',['بنش منحدر بار','بنش منحدر دامبل','كروس أوفر كابل سفلي','بولوفر دامبل']]],
 'ظهر':[['ظهر عريض',['عقلة واسعة','سحب أمامي واسع','بولوفر كابل','سحب كابل ذراع مستقيم','سحب أرضي كابل']],
        ['ظهر أوسط',['تجديف بار','تجديف دامبل','تي بار','تجديف ماكينة','تجديف سميث','تجديف جالس قبضة واسعة','شراجز دامبل','عقلة قبضة ضيقة','سحب أمامي ضيق']],
        ['ظهر أسفل',['ديدلفت','باك إكستنشن']]],
 'كتف':[['كتف أمامي',['ضغط كتف دامبل','ضغط كتف بار','ضغط أرنولد','ضغط كتف ماكينة','ضغط كتف سميث','رفرفة أمامي']],
        ['كتف جانبي',['رفرفة جانبي دامبل','رفرفة جانبي كابل','رفرفة جانبي ماكينة']],
        ['كتف خلفي',['رفرفة خلفي دامبل','رفرفة خلفي ماكينة','فيس بول','أب رايت رو']]],
 'بايسبس':[['رأس طويل',['بايسبس بار واقف','بريتشر كيرل','كيرل كابل','كونسنتريشن كيرل','كابل بينش كيرل']],
        ['رأس قصير',['بايسبس دامبل تبادل','سايد كيرل','هامر كيرل','ريفرس كيرل']]],
 'ترايسبس':[['رأس طويل',['تمديد ترايسبس فوق الراس دامبل','فرنش برس','كيك باك','سكل كراشر دامبل']],
        ['رأس جانبي',['بوش داون كابل','سحب ضيق','ضغطة ترايسبس','ترايسبس دامبل يد واحدة','ديبس بنش','ترايسبس بوش اب','سحب عكسي دامبل']]],
 'أرجل':[['كواد',['سكوات بار','فرونت سكوات','سكوات سميث','ليج برس','هاك سكوات','ليج اكستنشن','لانجز','بلغاري سبليت سكوات','ستيب أب','جوبلت سكوات']],
        ['هامسترينغ',['ليج كيرل ممدد','ليج كيرل جالس','رومانيان ديدلفت']],
        ['جلوت',['هيب ثراست','جلوت كيك باك كابل','سومو ديدلفت','ابدكتور','ادكتور']],
        ['سمانة',['سمانة واقف','سمانة جالس']]],
 'بطن':[['بطن علوي',['كرانش','كرانش كابل','كرانش ماكينة']],
        ['بطن سفلي',['رفع أرجل','رفع أرجل معلق']],
        ['بطن جانبي',['روسيان تويست','سايد بلانك']],
        ['كور عميق',['بلانك','عجلة البطن','ماونتن كلايمر']]],
 'ساعد':[['رسغ',['ريست كيرل','ريفرس ريست كيرل']],
        ['قبضة',['فارمر ووك','قبضة هامر']]]
};
function mgrid(){const hm=xm=='home',cnt=g=>hm?HOME.filter(h=>h[0]==g).length:EX.filter(e=>e.g==g).length;return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">`+MGRID.map(m=>`<button class=card style="padding:8px;margin:0;color:inherit;text-align:center" onclick="fg='${m[0]}';render()"><div style="border-radius:10px;overflow:hidden;background:#ffffff10">${GIMG[m[0]]?`<img loading="lazy" decoding="async" src="${MIMG[GIMG[m[0]]]}" style="width:100%;height:150px;object-fit:contain;display:block">`:drawF(m[2],m[1],m[3])}</div><b style="display:block;margin-top:6px">${gn(m[0])}</b><span class=note>${cnt(m[0])} ${R('تمرين','exercises')}</span></button>`).join('')+`<button class=card style="padding:8px;margin:0;color:inherit;text-align:center;grid-column:span 2" onclick="fg='كارديو';render()"><div style="font-size:54px">❤️‍🔥</div><b>${gn('كارديو')}</b><span class=note> ${cnt('كارديو')} ${R('تمرين','exercises')}</span></button></div>`}
const MC={};'bp:ch.sh.tr,ip:ch.sh.tr,dp:ch.tr,fly:ch,cfly:ch,pu:ch.sh.tr.ab,dips:ch.tr,pulldb:ch.la,pullup:la.bi,pulldown:la.bi,row:la.tp.rd.bi,bbrow:la.tp.rd.bi.lb,dbrow:la.bi,deadlift:lb.gl.ha.tp,backext:lb.gl,cpull:la,shrug:tp,ohp:sh.tr,arnold:sh,lat:sh,front:sh,rear:rd.tp,facepull:rd.tp,upright:sh.tp,curl:bi,hammer:bi.fa,preach:bi,rcurl:fa.bi,wrist:fa,farmer:fa.tp,hgrip:fa,pushdown:tr,french:tr,cgbp:tr.ch,bdips:tr,kick:tr,overhead:tr,squat:qd.gl,hack:qd.gl,legpress:qd.gl,legext:qd,legcurl:ha,rdl:ha.gl.lb,lunge:qd.gl,bulg:qd.gl,stepup:qd.gl,hipthrust:gl.ha,glutekick:gl,abd:gl,calf:ca,crunch:ab,legraise:ab,plank:ab.ob.lb,rtwist:ob.ab,abwheel:ab,mclimb:ab.sh,run:qd.ha.ca,cycle:qd.ha,rope:ca.sh,stair:qd.gl,rowmach:la.qd,hiit:qd.ab.sh'.split(',').forEach(z=>{const[k,v]=z.split(':');MC[k]=v.split('.')});
/* ===== صور التمارين: رسومات من صور العميل + رسومات مولّدة بنفس الستايل للباقي ===== */
const EIMG={"x000": "img/6ad4bef4dd.webp", "x001": "img/624ad4a697.webp", "x002": "img/377c87bd9c.webp", "x003": "img/45fe5ea1d1.webp", "x004": "img/1a63a4691b.webp", "x005": "img/f106d2643d.webp", "x006": "img/44018e62a2.webp", "x007": "img/cc375b1c9c.webp", "x008": "img/31e88f3551.webp", "x009": "img/5d6e6580db.webp", "x010": "img/843d5ab5b8.webp", "x011": "img/a6671378f7.webp", "x012": "img/a88a6e9e8d.webp", "x013": "img/7e7f8c6f57.webp", "x014": "img/b31c4fe37e.webp", "x015": "img/e37ce25798.webp", "x016": "img/6d1db75d08.webp", "x017": "img/c7dc84d481.webp", "x018": "img/950401461e.webp", "x019": "img/67ce348d2a.webp", "x020": "img/8b2c427843.webp", "x021": "img/2eccd57e64.webp", "x022": "img/d403c66f64.webp", "x023": "img/4fd2d27423.webp", "x024": "img/179e20a977.webp", "x025": "img/ee4d59cd26.webp", "x026": "img/2671949dbc.webp", "x027": "img/8bb5b940ca.webp", "x028": "img/0c5691f860.webp", "x029": "img/acf199392f.webp", "x030": "img/ebab232630.webp", "x031": "img/f6752037e9.webp", "x032": "img/585fec80c9.webp", "x033": "img/f7e87f08d0.webp", "x034": "img/99f85724c4.webp", "x035": "img/d0c447dd97.webp", "x036": "img/f4c49ceb88.webp", "x037": "img/e13416d7a9.webp", "x038": "img/3ad0d8b30d.webp", "x039": "img/4ea591e89f.webp", "x040": "img/3e1e8a6cb9.webp", "x041": "img/ba036ebced.webp", "x042": "img/40f93da224.webp", "x043": "img/206147feed.webp", "x044": "img/c93206d352.webp", "x045": "img/e8c7c45179.webp", "x046": "img/c26dfe2ecc.webp", "x047": "img/455a5453f8.webp", "x048": "img/29e3abdf58.webp", "x049": "img/3a705f5424.webp", "x050": "img/524bebf383.webp", "x051": "img/a524844c03.webp", "x052": "img/041a8b4299.webp", "x053": "img/78618968c9.webp", "x054": "img/a068d9ecb3.webp", "x055": "img/5796f25f81.webp", "x056": "img/fabfc1cf29.webp", "x057": "img/74af275cd3.webp", "x058": "img/75eadd7826.webp", "x059": "img/4de199954f.webp", "x060": "img/a0a7ed2cdf.webp", "x061": "img/7e0655b11e.webp", "x062": "img/0351a32632.webp", "x063": "img/5391d9a282.webp", "x064": "img/3780a3d41d.webp", "x065": "img/17b22a476d.webp", "x066": "img/11b737d753.webp", "x067": "img/55f3ba7b2d.webp", "x068": "img/2eae6b20c1.webp", "x069": "img/cd8f99f091.webp", "x070": "img/6b74cf0a83.webp", "x071": "img/bb393e1dfc.webp", "x072": "img/261883307d.webp", "x073": "img/0b8cc80af9.webp", "x074": "img/090831e75d.webp", "x075": "img/c3ceea7455.webp", "x076": "img/a949d4efd1.webp", "x077": "img/2cd9588833.webp", "x078": "img/3c5c3be75b.webp", "x079": "img/8e8ab3e3ec.webp", "x080": "img/1a00276cfc.webp", "x081": "img/34f33e9eec.webp", "x082": "img/19ef1d2b7e.webp", "x083": "img/431be40e42.webp", "x084": "img/d2c12e074b.webp", "x085": "img/64a3514671.webp", "x086": "img/71c8b958fd.webp", "x087": "img/185acb4039.webp", "x088": "img/30df1bc815.webp", "x089": "img/05ad7a1b06.webp", "x090": "img/45b0af6ad4.webp", "x091": "img/0961cd6ec4.webp", "x092": "img/99d8b7e84f.webp", "x093": "img/20b449c4c3.webp", "x094": "img/527e163a08.webp", "x095": "img/62614d9505.webp", "x096": "img/95586ee2f2.webp", "x097": "img/54eb645054.webp", "x098": "img/d9d5acc2c6.webp", "x099": "img/ef37066447.webp", "x100": "img/fa03ee5691.webp", "x101": "img/b8d240fa5c.webp", "x102": "img/00efd22d2f.webp", "x103": "img/4961361bf0.webp", "x104": "img/636770c204.webp", "x105": "img/6c1f83f9a2.webp"},RIM={"سكوات بار": "x000", "فرونت سكوات": "x001", "سكوات سميث": "x002", "ليج برس": "x003", "هاك سكوات": "x004", "ليج اكستنشن": "x005", "ليج كيرل ممدد": "x006", "ليج كيرل جالس": "x007", "رومانيان ديدلفت": "x008", "لانجز": "x009", "بلغاري سبليت سكوات": "x010", "ستيب أب": "x011", "جوبلت سكوات": "x012", "سومو ديدلفت": "x013", "هيب ثراست": "x014", "جلوت كيك باك كابل": "x015", "ابدكتور": "x016", "ادكتور": "x017", "سمانة واقف": "x018", "سمانة جالس": "x019", "كرانش": "x020", "رفع أرجل": "x021", "رفع أرجل معلق": "x022", "بلانك": "x023", "سايد بلانك": "x024", "كرانش كابل": "x025", "روسيان تويست": "x026", "عجلة البطن": "x027", "ماونتن كلايمر": "x028", "كرانش ماكينة": "x029", "عقلة واسعة": "x030", "عقلة قبضة ضيقة": "x031", "سحب أمامي واسع": "x032", "سحب أمامي ضيق": "x033", "سحب أرضي كابل": "x034", "تجديف بار": "x035", "تجديف دامبل": "x036", "تي بار": "x037", "تجديف ماكينة": "x038", "تجديف سميث": "x039", "ديدلفت": "x040", "باك إكستنشن": "x041", "بولوفر كابل": "x042", "سحب كابل ذراع مستقيم": "x043", "تجديف جالس قبضة واسعة": "x044", "شراجز دامبل": "x045", "ريست كيرل": "x046", "ريفرس ريست كيرل": "x047", "فارمر ووك": "x048", "قبضة هامر": "x049", "ضغط كتف دامبل": "x050", "ضغط كتف بار": "x051", "ضغط أرنولد": "x052", "ضغط كتف ماكينة": "x053", "ضغط كتف سميث": "x054", "رفرفة جانبي دامبل": "x055", "رفرفة جانبي كابل": "x056", "رفرفة جانبي ماكينة": "x057", "رفرفة أمامي": "x058", "رفرفة خلفي دامبل": "x059", "رفرفة خلفي ماكينة": "x060", "فيس بول": "x061", "أب رايت رو": "x062", "إليبتيكال": "x063", "دراجة": "x064", "جري": "x065", "مشي على السير": "x066", "نط الحبل": "x067", "جهاز السلم": "x068", "جهاز التجديف": "x069", "HIIT": "x070", "بنش برس بار": "x071", "بنش برس دامبل": "x072", "بنش مائل بار": "x073", "بنش مائل دامبل": "x074", "بنش منحدر بار": "x075", "بنش منحدر دامبل": "x076", "بنش برس سميث": "x077", "فلاي دامبل": "x078", "فلاي مائل دامبل": "x079", "فلاي كابل": "x080", "كروس أوفر كابل سفلي": "x081", "بك ديك": "x082", "ضغط ماكينة صدر": "x083", "ضغط (Push-up)": "x084", "ديبس صدر": "x085", "بولوفر دامبل": "x086", "بايسبس دامبل تبادل": "x087", "بايسبس بار واقف": "x088", "بريتشر كيرل": "x089", "هامر كيرل": "x090", "كونسنتريشن كيرل": "x091", "كيرل كابل": "x092", "سايد كيرل": "x093", "كابل بينش كيرل": "x094", "فرنش برس": "x095", "ترايسبس دامبل يد واحدة": "x096", "بوش داون كابل": "x097", "كيك باك": "x098", "ترايسبس بوش اب": "x099", "ديبس بنش": "x100", "سحب عكسي دامبل": "x101", "تمديد ترايسبس فوق الراس دامبل": "x102", "ضغطة ترايسبس": "x104", "سكل كراشر دامبل": "x105", "سحب ضيق": "x103", "ريفرس كيرل": "x088"};
const J=s=>{const o={};s.replace(/([A-Z]{1,2}):(-?\d+),(-?\d+)/g,(m,k,a,b)=>{o[k]=[+a,+b]});return o};
const sd=(s,ex)=>{const o=J(s),a=(p,x,y)=>[p[0]+x,p[1]+y];return Object.assign({H:o.H,SL:o.S,SR:a(o.S,4,-2),EL:o.E,ER:a(o.E,4,-2),WL:o.W,WR:a(o.W,4,-2),P:o.P,KL:o.K,KR:a(o.K,6,-2),FL:o.F,FR:a(o.F,6,-2),v:'s'},J(ex||''))};
const fr=s=>Object.assign(J(s),{v:'f'});
const FB='H:120,24 SL:92,52 SR:148,52 P:120,112 KL:106,160 KR:134,160 FL:104,208 FR:136,208 ';
const PO={stand:fr(FB+'EL:84,82 ER:156,82 WL:82,110 WR:158,110'),curl:fr(FB+'EL:86,84 ER:154,84 WL:96,54 WR:144,54'),lat:fr(FB+'EL:62,52 ER:178,52 WL:34,50 WR:206,50'),upr:fr(FB+'EL:66,60 ER:174,60 WL:104,70 WR:136,70'),push:fr(FB+'EL:88,84 ER:152,84 WL:104,104 WR:136,104'),ovx:fr(FB+'EL:98,20 ER:142,20 WL:112,4 WR:128,4'),cfly:fr(FB+'EL:76,84 ER:164,84 WL:100,96 WR:140,96'),rope:fr(FB+'EL:82,84 ER:158,84 WL:82,104 WR:158,104'),
squat:fr('H:120,34 SL:92,62 SR:148,62 EL:84,82 ER:156,82 WL:90,60 WR:150,60 P:120,126 KL:92,158 KR:148,158 FL:84,208 FR:156,208'),
abd:fr('H:120,40 SL:94,68 SR:146,68 EL:78,96 ER:162,96 WL:72,120 WR:168,120 P:120,128 KL:84,140 KR:156,140 FL:70,182 FR:170,182'),
hang:fr('H:120,56 SL:100,70 SR:140,70 EL:96,40 ER:144,40 WL:92,12 WR:148,12 P:120,130 KL:122,168 KR:118,168 FL:120,206 FR:122,206'),
flat:sd('H:46,124 S:70,132 E:72,92 W:72,52 P:136,134 K:174,112 F:170,190'),inc:sd('H:66,88 S:84,104 E:104,86 W:108,48 P:130,148 K:176,130 F:172,196'),pu:sd('H:44,96 S:66,110 E:68,142 W:68,176 P:130,138 K:166,152 F:200,170'),pl:sd('H:46,110 S:68,120 E:68,160 W:92,162 P:132,140 K:168,152 F:200,168'),dips:sd('H:118,36 S:118,60 E:100,92 W:98,118 P:118,120 K:132,150 F:112,176'),
sp:sd('H:96,46 S:96,70 E:122,62 W:116,24 P:96,128 K:150,128 F:152,194'),pd:sd('H:100,50 S:100,74 E:118,52 W:112,12 P:100,132 K:150,126 F:150,194'),sr:sd('H:90,52 S:90,76 E:118,98 W:148,92 P:90,134 K:140,126 F:152,180'),bent:sd('H:70,66 S:86,80 E:112,106 W:108,134 P:142,112 K:146,156 F:140,204'),dead:sd('H:72,70 S:90,86 E:112,120 W:116,150 P:140,112 K:146,156 F:138,204'),
le:sd('H:92,46 S:92,70 E:112,110 W:128,126 P:92,128 K:140,128 F:174,176'),lcs:sd('H:92,46 S:92,70 E:112,110 W:128,126 P:92,128 K:140,128 F:122,186'),lcl:sd('H:50,128 S:72,130 E:68,150 W:86,152 P:140,132 K:182,134 F:172,96'),lp:sd('H:50,136 S:66,148 E:90,152 W:104,144 P:104,152 K:150,112 F:190,76'),
lunge:sd('H:112,40 S:112,62 E:104,88 W:104,114 P:112,114 K:150,138 F:156,196','KR:82,162 FR:56,198'),ht:sd('H:46,112 S:68,118 E:84,134 W:112,114 P:130,100 K:168,114 F:172,172'),cr:sd('H:72,102 S:88,120 E:64,100 W:74,92 P:134,140 K:172,106 F:186,148'),tw:sd('H:92,46 S:96,72 E:132,104 W:150,98 P:110,138 K:166,110 F:194,142'),run:sd('H:112,30 S:112,56 E:134,80 W:152,66 P:108,108 K:138,130 F:118,170','KR:84,140 FR:62,172 ER:92,80 WR:80,62'),bike:sd('H:100,36 S:104,60 E:134,86 W:150,84 P:96,104 K:130,118 F:118,150')};
const DC={flat:[[44,146,176,146,10],[60,152,60,198,6],[158,152,158,198,6]],inc:[[56,108,124,152,10],[120,160,160,160,9],[140,164,140,198,6],[70,130,70,198,6]],sp:[[82,50,82,136,12],[80,140,132,140,9],[100,146,100,198,6]],pd:[[86,52,86,138,12],[84,142,132,142,9],[130,104,130,126,10]],sr:[[70,140,130,140,9],[152,150,152,194,6],[76,146,76,196,6]],le:[[78,50,78,136,12],[76,140,128,140,9]],lcs:[[78,50,78,136,12],[76,140,128,140,9]],lcl:[[54,146,196,146,10],[70,152,70,198,6],[176,152,176,198,6]],lp:[[40,152,104,170,12],[196,44,212,118,10]],ht:[[38,128,92,128,10],[50,134,50,198,6]],dips:[[84,116,122,116,7],[84,116,84,200,5]],hang:[[60,10,180,10,6]],run:[[30,184,200,184,8]]};
function tpl(x){const k=x.k,m=x.e=='ماكينة',n=x.n;const t=({bp:m?'sp':'flat',ip:'inc',dp:'flat',fly:'flat',cfly:'cfly',pu:'pu',dips:'dips',pulldb:'flat',pullup:'hang',pulldown:'pd',row:'sr',bbrow:'bent',dbrow:'bent',deadlift:'dead',backext:'bent',cpull:'pd',shrug:'stand',ohp:'sp',arnold:'sp',lat:'lat',front:'curl',rear:'lat',facepull:'lat',upright:'upr',curl:'curl',hammer:'curl',preach:'curl',rcurl:'curl',wrist:'curl',farmer:'stand',hgrip:'stand',pushdown:'push',french:'flat',cgbp:'flat',bdips:'dips',kick:'bent',overhead:'ovx',squat:'squat',hack:'lp',legpress:'lp',legext:'le',legcurl:/ممدد/.test(n)?'lcl':'lcs',rdl:'dead',lunge:'lunge',bulg:'lunge',stepup:'lunge',hipthrust:'ht',glutekick:'bent',abd:'abd',calf:'stand',crunch:'cr',legraise:'cr',plank:'pl',rtwist:'tw',abwheel:'pl',mclimb:'pu',run:'run',cycle:/دراجة/.test(n)?'bike':'run',rope:'rope',stair:'run',rowmach:'sr',hiit:'run'})[k]||'stand';return [PO[t],DC[t]||[],t]}
function exSvg(x){const [p,dec,t]=tpl(x),e=({'بار':'b','دامبل':'d','كابل':'c','ماكينة':'m','سميث':'s'})[x.e],M=MC[x.k]||[],S=p.v=='s',O='#222',G='#9ca3af',OR='#f26a1b';
const ln=(a,b,w,c='#fff')=>`<path d="M${a} L${b}" stroke="${O}" stroke-width="${w+3}" stroke-linecap="round"/><path d="M${a} L${b}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const mid=(a,b,r=.5)=>[a[0]+(b[0]-a[0])*r,a[1]+(b[1]-a[1])*r];
const mb=(a,b,r,rx,ry)=>{const c=mid(a,b,r),g=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;return `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${rx}" ry="${ry}" transform="rotate(${g} ${c[0]} ${c[1]})" fill="${OR}" stroke="#c2410c" stroke-width="1.3"/>`};
const N=mid(p.SL,p.SR),P=p.P,lw=S?22:19,aw=12;
let o=`<rect width="240" height="220" rx="12" fill="#fff"/><path d="M12,212 H228" stroke="#d1d5db" stroke-width="3"/>`;
dec.forEach(d=>o+=ln([d[0],d[1]],[d[2],d[3]],d[4],G));
if(t=='bike')o+=`<circle cx="56" cy="160" r="34" fill="none" stroke="#444" stroke-width="5"/><circle cx="176" cy="160" r="34" fill="none" stroke="#444" stroke-width="5"/><path d="M56,160 L100,112 L176,160 M100,112 L130,160 M96,104 L150,84" stroke="#6b7280" stroke-width="5" fill="none"/>`;
o+=ln(P,p.KR,lw)+ln(p.KR,p.FR,lw*.8)+ln(P,p.KL,lw)+ln(p.KL,p.FL,lw*.8);
[p.FL,p.FR].forEach(f=>o+=`<ellipse cx="${f[0]+(S?8:0)}" cy="${f[1]+3}" rx="12" ry="5.5" fill="#4b5563" stroke="#111" stroke-width="2"/>`);
if(S)o+=ln(p.SL,P,32)+`<path d="M${P} L${mid(P,p.KL,.3)}" stroke="#222" stroke-width="30" stroke-linecap="round"/>`;
else o+=`<path d="M${p.SL} L${p.SR} L${P[0]+22},${P[1]} L${P[0]-22},${P[1]} Z" fill="#fff" stroke="#222" stroke-width="3" stroke-linejoin="round"/><path d="M${P[0]-23},${P[1]-12} H${P[0]+23} L${P[0]+27},${P[1]+26} H${P[0]-27} Z" fill="#222" stroke="#222" stroke-width="3" stroke-linejoin="round"/>`;
o+=ln(p.SR,p.ER,aw)+ln(p.ER,p.WR,aw*.9)+ln(p.SL,p.EL,aw)+ln(p.EL,p.WL,aw*.9)+ln(N,p.H,10)+`<ellipse cx="${p.H[0]}" cy="${p.H[1]}" rx="12" ry="15" fill="#fff" stroke="#222" stroke-width="3"/>`;
let m='';M.forEach(c=>{if(c=='ch')m+=S?mb(p.SL,P,.18,14,10):mb([p.SL[0]+12,p.SL[1]+12],[N[0]-4,N[1]+12],.5,13,10)+mb([p.SR[0]-12,p.SR[1]+12],[N[0]+4,N[1]+12],.5,13,10);
else if(c=='sh')m+=[p.SL,p.SR].map(s=>`<ellipse cx="${s[0]}" cy="${s[1]}" rx="9" ry="8" fill="${OR}" stroke="#c2410c" stroke-width="1.3"/>`).join('');
else if(c=='bi'||c=='tr')m+=mb(p.SL,p.EL,.5,13,6)+mb(p.SR,p.ER,.5,13,6);
else if(c=='fa')m+=mb(p.EL,p.WL,.45,12,5)+mb(p.ER,p.WR,.45,12,5);
else if(c=='la')m+=S?mb(p.SL,P,.45,22,12):mb(p.SL,P,.45,22,7)+mb(p.SR,P,.45,22,7);
else if(c=='tp')m+=S?mb(p.SL,P,.1,12,8):mb(p.SL,p.SR,.5,20,6);
else if(c=='rd')m+=S?mb(p.SL,P,.14,10,8):mb(p.SL,p.EL,.2,9,7)+mb(p.SR,p.ER,.2,9,7);
else if(c=='lb')m+=S?mb(p.SL,P,.8,14,10):mb(N,P,.8,14,8);
else if(c=='gl')m+=`<ellipse cx="${P[0]}" cy="${P[1]}" rx="${S?12:20}" ry="10" fill="${OR}" stroke="#c2410c" stroke-width="1.3"/>`;
else if(c=='ha'||c=='qd')m+=mb(P,p.KL,.5,22,8)+mb(P,p.KR,.5,22,8);
else if(c=='ca')m+=mb(p.KL,p.FL,.4,15,6)+mb(p.KR,p.FR,.4,15,6);
else if(c=='ab')m+=S?mb(p.SL,P,.55,16,9):mb(N,P,.55,9,16);
else if(c=='ob')m+=mb([N[0]-14,N[1]],[P[0]-14,P[1]],.6,9,14)+mb([N[0]+14,N[1]],[P[0]+14,P[1]],.6,9,14)});
o+=m;
const hs=S?[p.WL]:[p.WL,p.WR],pl=(c,r)=>`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="#4b5563" stroke="#111" stroke-width="2"/><circle cx="${c[0]}" cy="${c[1]}" r="${r/4}" fill="#d1d5db"/>`;
if(e=='b'||e=='s'){if(S){o+=pl(p.WL,17);if(e=='s')o+=`<path d="M${p.WL[0]},4 V200" stroke="#6b7280" stroke-width="3"/>`}else{const y=(p.WL[1]+p.WR[1])/2,a=Math.min(p.WL[0],p.WR[0])-26,b=Math.max(p.WL[0],p.WR[0])+26;o+=`<path d="M${a},${y} H${b}" stroke="#111" stroke-width="4"/>`+[a+4,b-4].map(v=>`<rect x="${v-4}" y="${y-22}" width="8" height="44" rx="2" fill="#4b5563" stroke="#111" stroke-width="2"/>`).join('');if(e=='s')o+=`<path d="M${a},4 V200 M${b},4 V200" stroke="#6b7280" stroke-width="3"/>`}}
if(e=='d')hs.forEach(w=>{o+=S?pl(w,10):`<path d="M${w[0]-14},${w[1]} h28" stroke="#111" stroke-width="4"/><rect x="${w[0]-19}" y="${w[1]-11}" width="7" height="22" rx="2" fill="#4b5563" stroke="#111" stroke-width="2"/><rect x="${w[0]+12}" y="${w[1]-11}" width="7" height="22" rx="2" fill="#4b5563" stroke="#111" stroke-width="2"/>`});
if(e=='c')hs.forEach((w,i)=>{const tx=t=='cfly'?(i?222:18):w[0];o+=`<path d="M${w[0]},${w[1]} L${tx},2" stroke="#6b7280" stroke-width="2"/><circle cx="${tx}" cy="4" r="5" fill="${G}" stroke="#111"/><circle cx="${w[0]}" cy="${w[1]}" r="4" fill="#111"/>`});
if(e=='m'&&x.g!='كارديو')o+=`<rect x="206" y="60" width="24" height="130" rx="3" fill="#cbd5e1" stroke="#111" stroke-width="2"/>`+[78,94,110,126,142,158].map(y=>`<path d="M208,${y} H228" stroke="#64748b"/>`).join('');
if(t=='rope')o+=`<path d="M82,104 C30,236 210,236 158,104" fill="none" stroke="#b45309" stroke-width="3" stroke-dasharray="6 4"/>`;
return `<svg viewBox="0 0 240 220" style="width:100%;max-width:300px;max-height:250px">${o}</svg>`}
function exImg(x){const k=RIM[x.n];return `<div style="background:#fff;border-radius:14px;padding:8px;margin:8px 0;text-align:center">${k?`<img loading="lazy" decoding="async" src="${EIMG[k]}" style="max-width:100%;max-height:260px;display:block;margin:auto">`:exSvg(x)}</div>`}


/* ===== تمارين البيت ===== */
const HOME=('صدر|ضغط عادي|Push-up|ch.sh.tr|3×10-15|إيدك أوسع من كتفك والجسم خط مستقيم، انزل لحد ما صدرك يقرب من الأرض وادفع.\n'+
'صدر|ضغط بالرجلين مرتفعة|Decline Push-up|ch.sh|3×8-12|رجلك على كرسي ثابت، بيركز على الصدر العلوي.\n'+
'صدر|ضغط بالإيدين مرتفعة|Incline Push-up|ch.tr|3×10-15|إيدك على حافة سرير أو ترابيزة، أسهل للمبتدئين.\n'+
'صدر|ضغط ماسة|Diamond Push-up|tr.ch|3×8-12|إيدك تحت الصدر قريبين من بعض والكوع قريب من الجسم.\n'+
'صدر|بنش أرضي بدمبل|Floor Press|ch.tr|3×10-12|نام على الأرض وادفع دمبل (أو زجاجات مياه) لفوق، والكوع يلمس الأرض في النزول.\n'+
'ظهر|سوبرمان|Superman|lb.gl|3×12-15|نام على بطنك وارفع دراعك ورجلك مع بعض وثبّت ثانيتين.\n'+
'ظهر|تجديف بدمبل أو شنطة|Dumbbell Row|la.tp.bi|3×10-12|ميّل بضهر مستقيم واسحب الوزن ناحية الحوض وعصر لوحي الكتف.\n'+
'ظهر|تجديف عكسي تحت ترابيزة|Inverted Row|la.tp.rd.bi|3×8-12|نام تحت ترابيزة تقيلة ثابتة، امسك الحافة واسحب صدرك لفوق بجسم مستقيم.\n'+
'ظهر|عقلة (لو عندك بار)|Pull-up|la.bi|3×5-10|اسحب كتفك لتحت الأول وبعدين صدرك ناحية البار وانزل ببطء.\n'+
'كتف|ضغط بايك|Pike Push-up|sh.tr|3×8-12|وضع V مقلوب، انزل براسك ناحية الأرض بين إيديك وادفع.\n'+
'كتف|رفرفة جانبي|Lateral Raise|sh|3×12-15|دمبل أو زجاجات مياه، ارفع على الجنب لمستوى الكتف بس.\n'+
'كتف|رفرفة خلفي منحني|Rear Delt Raise|rd.tp|3×12-15|ميّل بضهر مستقيم وافتح دراعك للجانبين.\n'+
'كتف|ضغط كتف جالس بدمبل|Seated DB Press|sh.tr|3×10-12|اجلس على كرسي بضهر مسنود وادفع الدمبل لفوق من غير تقوس.\n'+
'بايسبس|كيرل دمبل|Dumbbell Curl|bi|3×10-12|كوع ثابت جنب جسمك، اثني لفوق وعصر وانزل ببطء.\n'+
'بايسبس|كيرل هامر|Hammer Curl|bi.fa|3×10-12|كف إيدك ناحية الجسم طول الحركة.\n'+
'ترايسبس|ديبس على كرسي|Bench Dips|tr|3×10-15|إيدك على حافة الكرسي والحوض قريب منه، انزل لحد 90° وارجع.\n'+
'ترايسبس|تمديد ترايسبس فوق الراس|Overhead Extension|tr|3×10-12|دمبل بالإيدين فوق راسك، انزله ورا راسك بكوع ثابت وافرد.\n'+
'ترايسبس|كيك باك|Kickback|tr|3×12|ميّل بضهر مستقيم، كوعك ملزوق بجسمك وافرد الدراع للخلف.\n'+
'أرجل|سكوات وزن الجسم|Bodyweight Squat|qd.gl|3×15-20|رجلك بعرض الكتف، انزل بالحوض للخلف وتحت وادفع بكامل القدم.\n'+
'أرجل|سكوات سومو|Sumo Squat|qd.gl|3×12-15|رجلك أوسع من الكتف وصوابعك للخارج وانزل بضهر مستقيم.\n'+
'أرجل|لانجز|Lunges|qd.gl|3×10 لكل رجل|خطوة كبيرة لقدام وانزل لحد 90° وادفع بالقدم الأمامية.\n'+
'أرجل|بلغاري سبليت سكوات|Bulgarian Split Squat|qd.gl|3×8-12|رجلك الخلفية على كرسي وانزل بتحكم.\n'+
'أرجل|جلوت بريدج|Glute Bridge|gl.ha|3×15|نام على ضهرك والركب مثنية، ارفع الحوض وعصر الأرداف.\n'+
'أرجل|رومانيان ديدلفت بدمبل|Dumbbell RDL|ha.gl.lb|3×10-12|ركبة مثنية بسيط، ادفع الحوض للخلف بضهر مستقيم لحد ما تحس بتمدد الخلفي.\n'+
'أرجل|ستيب أب|Step-up|qd.gl|3×10 لكل رجل|اطلع على كرسي ثابت بقدم واحدة وادفع بالكعب.\n'+
'أرجل|جلوس على الحيطة|Wall Sit|qd|3×30-45 ث|ضهرك على الحيطة والركبة 90° وثبّت.\n'+
'أرجل|سمانة واقف|Calf Raise|ca|3×15-20|ارفع كعبك لأقصى ما تقدر وانزل لتمدد كامل (ممكن على درجة سلم).\n'+
'بطن|كرانش|Crunch|ab|3×15-20|لف العمود الفقري وقرّب القفص الصدري من الحوض مع زفير.\n'+
'بطن|رفع الأرجل|Leg Raise|ab|3×12-15|نام وارفع رجلك مفرودة وأسفل ضهرك ملزوق بالأرض.\n'+
'بطن|بلانك|Plank|ab.ob.lb|3×30-60 ث|على الساعدين والجسم خط مستقيم وشد البطن.\n'+
'بطن|بلانك جانبي|Side Plank|ob|3×20-40 ث لكل جنب|ارفع الحوض لحد ما الجسم يبقى مستقيم.\n'+
'بطن|روسيان تويست|Russian Twist|ob.ab|3×20|اجلس بميل للخلف ولف الجذع لكل جانب بتحكم.\n'+
'بطن|ماونتن كلايمر|Mountain Climber|ab.sh|3×30 ث|من وضع البلانك العالي اسحب ركبة بعد التانية لصدرك.\n'+
'ساعد|مشي الشنطة (فارمر ووك)|Bag Farmer Walk|fa.tp|3×30-40 ث|شنطتين تقال وامشي بضهر مستقيم وكتف للخلف.\n'+
'ساعد|ريست كيرل بزجاجة|Wrist Curl|fa|3×15-20|اسند ساعدك على فخدك وحرّك الرسغ لفوق ببطء.\n'+
'كارديو|جامبينج جاك|Jumping Jacks|qd.ca.sh|3×40 ث|نطات مع فتح وقفل الدراع والرجل بإيقاع ثابت.\n'+
'كارديو|نط الحبل|Jump Rope|ca.sh|5×1 دقيقة|نطات صغيرة على مشط القدم والرسغ هو اللي بيلف الحبل.\n'+
'كارديو|بيربي|Burpee|ch.qd.sh|3×8-10|انزل ضغط، ارجع بالرجل وانط لفوق.\n'+
'كارديو|ركب عالية|High Knees|qd.ab|3×30 ث|جري في المكان برفع الركبة لمستوى الحوض.').split('\n').map(l=>{const a=l.split('|');return[a[0],a[1],a[2],a[3],a[4],a[5]]});
function lstH(ql){const l=HOME.map((h,i)=>({h,i})).filter(o=>(fg=='الكل'||o.h[0]==fg)&&(o.h[1].includes(q)||o.h[2].toLowerCase().includes(ql)));$('#lst').innerHTML=l.map(o=>`<button class=ex onclick="hinfo(${o.i})"><span>${LG=='en'?o.h[2]:o.h[1]}</span><span><span class=tag>${o.h[4]}</span><span class=tag>${gn(o.h[0])}</span></span></button>`).join('')||`<p class=note>${t('nores')}</p>`}
function hinfo(i){const h=HOME[i],s=$('#sh');s.className='sheet show';s.innerHTML=`<h2>${LG=='en'?h[2]:h[1]}</h2>${mus(h[3].split('.'))}<div class=ai><p><b>🔢 ${R('المجموعات والعدات','Sets × reps')}:</b> ${h[4]}</p><p><b>📋 ${R('الأداء','How')}:</b> ${h[5]}</p></div><button class="btn s" onclick="$('#sh').className='sheet'">${t('close')}</button>`}

/* ===== الرئيسية ===== */
const HOME_TIPS=['وزّع البروتين على وجباتك طول اليوم بدل وجبة واحدة كبيرة.','النوم من 7 إلى 9 ساعات بيأثر على التعافي والجوع أكتر مما تتخيل.','زوّد الوزن أو التكرارات شوية كل أسبوع، ده أساس التقدم.','الفورم الصح أهم من الوزن التقيل.','الإحماء من 5 إلى 10 دقايق بيجهز جسمك ويقلل الإصابات.','الخضار والبقوليات فيها ألياف بتساعدك تشبع.','الراحة جزء من التمرين، العضلة بتتعافى وإنت بتريح.','الثبات أهم من الكمال، يوم متعثر مش آخر الدنيا.','قيس وزنك في نفس الوقت وبنفس الظروف عشان الرقم يبقى مقارن.','وجبة فيها كارب قبل التمرين بساعة أو اتنين بتدّيك طاقة.','سجّل أوزانك في كل تمرين، اللي بتقيسه بيتحسن.','ابدأ بالتمارين المركبة زي السكوات والضغط قبل تمارين العزل.','المياه مهمة للأداء والتركيز، وكوب زيادة النهاردة بيفرق.','هدف النهاردة: خلّص مهام يومك كلها وزوّد السلسلة.'];
HOME_TIPS.push('اشرب كوب مياه أول ما تصحى، جسمك بيبقى محتاجه بعد ساعات النوم.','ماتسيبش الإحماء، 5 دقايق بس بيفرقوا في الأداء وبيحموك من الإصابة.','ركّز على إحساس العضلة وهي بتشتغل مش بس على رقم الوزن.','البروتين في كل وجبة أحسن من وجبة واحدة كبيرة آخر اليوم.','نام بدري النهاردة، العضلة بتتبني وإنت نايم مش وإنت في الجيم.','زوّد وزن بسيط كل أسبوع، التدرّج هو سر التقدم.','مدّ جسمك بعد التمرين دقيقتين، بيساعد على الاسترخاء والتعافي.','البيض والفول والعدس والفراخ مصادر بروتين رخيصة وممتازة.','ماتقارنش نفسك بغيرك، قارن نفسك بنفسك من شهر فات.','سجّل تمرينك، اللي بتتابعه بيتحسن أسرع.','العضلة الكبيرة (رجل، ضهر، صدر) أولاً وبعدها الصغيرة (ذراع، كتف).','الراحة بين المجموعات من دقيقة لدقيقتين للتمارين الخفيفة، وأكتر للتقيلة.','قلّل السكر المضاف وهتحس بفرق في طاقتك وشكل جسمك.','تنفّس صح: شهيق وإنت نازل وزفير وإنت بتدفع.','وزن نفسك في نفس الوقت كل مرة، الصبح بعد الحمّام أفضل.','الألياف (خضار، شوفان، فاكهة) بتخلّيك شبعان أطول.','ماتتمرنش على معدة فاضية تمامًا ولا على معدة مليانة.','التزامك 6 أيام ناقصة أحسن من خطة مثالية ما بتبدأش.','ارفع بتحكم، النزول البطيء بيبني عضلة أكتر من الرمي.','الكارديو الخفيف بعد الحديد بيساعد على الحرق من غير ما يضر العضلة.','الكرياتين من أكتر المكملات اللي عليها أبحاث، بس الأساس أكلك ونومك.','استهدف 7 إلى 9 ساعات نوم، النوم القليل بيزوّد الجوع.','لو وقفت عند وزن معين، غيّر التمرين أو التكرارات بدل ما تزوّد وزن بالغصب.','ماتحطش الموبايل في إيدك بين المجموعات كتير، ركّز في الجلسة.','اتغدّى قبل التمرين بساعتين أو خد سناك خفيف قبله بساعة.','بعد التمرين وجبة فيها بروتين وكارب تعوّض اللي اتصرف.','الحركة اليومية (مشي 6 إلى 8 آلاف خطوة) بتفرق مع الحرق.','ماتنساش الضهر والأرجل، شكل الجسم المتوازن بيبدأ منهم.','تمرين العضلة مرتين في الأسبوع غالبًا أفضل من مرة واحدة.','الفورم الصح قبل الوزن، الإصابة بتوقفك أسابيع.','قلّل المشروبات الغازية والعصاير الجاهزة واشرب مياه أو شاي من غير سكر.','جهّز أكلك مقدمًا، الأكل المجهّز بيمنعك تاكل أي حاجة.','اتحرك لما تقعد كتير، قوم كل ساعة وامشي دقيقتين.','الكافيين قبل التمرين بنص ساعة ممكن يديك تركيز، بس ماتزودش.','اللحمة الحمرا مرتين أو تلاتة في الأسبوع كفاية، نوّع بالفراخ والسمك.','السمك مرتين في الأسبوع مفيد للقلب والتعافي.','صوّر وجباتك في فورمة وشوف أرقامك الحقيقية بدل التخمين.','المكسرات مفيدة بس سعراتها عالية، حفنة صغيرة كفاية.','خلّي هدفك الأسبوع الجاي واضح: كام تمرين وكام وجبة صح.','التقدم مش خط مستقيم، أيام هتحس فيها بضعف وده طبيعي.','اسحب كتفك لورا وإنت بتمشي وبتقعد، وضعية جسمك بتأثر على ضهرك.','الإحماء بأوزان خفيفة من نفس التمرين أحسن من الكارديو الطويل.','الشبع بيجي بعد 15 إلى 20 دقيقة، كُل ببطء.','الدهون الصحية (زيت زيتون، مكسرات، أفوكادو) مهمة للهرمونات.','سخّن الأكل الصح: المشوي والمسلوق أخف من المقلي.','عدّ خطواتك النهاردة، وحاول تزوّد عن امبارح ولو شوية.','يوم الراحة جزء من الخطة مش كسل.','اشرب مياه على مدار اليوم، مش كله مرة واحدة.','ثبّت وقت تمرينك، العادة بتتكوّن لما تبقى في نفس الميعاد.','احتفل بإنجازاتك الصغيرة، كل أسبوع التزمت فيه مكسب.','قبل ما تزوّد السعرات أو تقللها، اتأكد إنك بتسجّل أكلك فعلاً.','التمرين المركّب (سكوات، ضغط، سحب) بيبني أكتر من تمارين العزل.','ماتفوّتش الوجبة الأولى لو بتحس بإرهاق، بس لو مرتاح ممكن تأخّرها.','النوم على ضهرك أو جنبك أفضل لضهرك من وضعيات غريبة.','قلّل الملح وكُل بوتاسيوم (موز، بطاطس، خضار) لضغط أفضل.','لما تحس بألم حاد وقف التمرين، الألم الحاد مش زي حرقان العضلة.','النهاردة اعمل حاجة واحدة صح: مياه، بروتين، أو تمرين.');
function hRing(p,col,val,lab,sub){const o=(213.6*(1-Math.max(0,Math.min(1,p)))).toFixed(1);return `<div class="hr"><div class="hw"><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="34" class="rb"/><circle cx="42" cy="42" r="34" class="rg" stroke="${col}" style="stroke-dashoffset:${o}"/></svg><div class="hv"><b>${val}</b><span>${lab}</span></div></div><small>${sub}</small></div>`}
const CHAMP_HOME_IMAGES={cbum:'img/champ-strip-cbum.webp',ronnie:'img/champ-strip-ronnie.webp',sam:'img/champ-strip-sam.webp',ramy:'img/champ-strip-ramy.webp'};
function hmStreakCard(){return `<button class="hm-streak" onclick="go('streak')"><span class="hm-fl">🔥</span><span><b>الالتزام اليومي</b><small>مهامك وستريك وإنجازاتك في صفحة مستقلة</small></span><i>‹</i></button>`}
function hmQuizCard(){return `<a class="hm-quiz" href="./quiz.html" onclick="return openQuiz(event)"><span class="qz-art"><b>🏆</b></span><span class="qz-body"><b class="qz-t">لعبة فورمة — طريق المليون</b><span class="qz-foot"><span class="qz-bars"><i style="height:9px"></i><i style="height:15px"></i><i style="height:22px"></i><i style="height:30px"></i><i style="height:38px;background:linear-gradient(180deg,#ffe9a8,#ffb01f)"></i></span><span class="qz-cta">العب دلوقتي ‹</span></span></span></a>`}
function hmStats(){let tot={k:0,p:0},c={k:0,pr:0,bmi:0};try{tot=labTotals();c=calc(P)}catch(e){}
 const h=new Date().getHours(),sc=stScore(),sk=stStreak(),b=+c.bmi,cat=b<18.5?'نحافة':b<25?'وزن طبيعي':b<30?'وزن زائد':'سمنة';
 const date=new Date().toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
 return `<section class="card hm-greet"><h2>${h<12?'صباح الخير ☀️':h<18?'نهارك سعيد 🌤️':'مساء الخير 🌙'}</h2><p class="note">${date}</p><div class="hm-st"><div><b>${sk}</b><span>🔥 أيام متتالية</span></div><div><b>${sc}</b><span>⭐ نقاطك</span></div><div><b style="color:#3b82f6">${isFinite(b)?b:'—'}</b><span>${cat}</span></div></div></section>`}
function hmChamps(){const I=CHAMP_HOME_IMAGES;return `<section class="hm-champs"><div class="hm-strip">${['cbum','ronnie','sam','ramy'].map(k=>`<i style="background-image:url('${I[k]}')"></i>`).join('')}</div><div class="hm-crown">👑</div><h2>تمارين الأبطال</h2><p>اتدرّب على خطى نجوم كمال الأجسام</p><button class="btn" onclick="champSelected='';go('champions')">← استعرض برامج الأبطال</button></section>`}
function hmGoal(){let t={k:0,p:0},c={k:0,pr:0},ms=[],tk={};try{t=dayIntake(labToday());c=calc(P);ms=nfDayMeals(P,c,nfDayInfo().d);tk=formaTicks[labToday()]||{}}catch(e){}
 const g=wTarget(),w=dget(dk()).w,has=labMeals().length>0||Object.keys(tk).length>0,over=c.k&&t.k>c.k,diff=Math.round(t.k-c.k);
 const meals=ms.map((e,s)=>e?`<button class="hm-ml ${tk[s]?'on':''}" onclick="hmTick(${s})"><i>${tk[s]?'✓':''}</i><span>${NF_SLOTE[s]} ${NF_SLOTN[s]}</span><small>${Math.round(e.k)} سعرة</small></button>`:'').join('');
 return `<section class="card"><h2>🎯 هدف النهاردة</h2>${over?`<div class="hm-warn">⚠️ السعرات زايدة النهاردة (+${diff} سعرة عن هدفك) — ده خطأ، قلّل في باقي اليوم.</div>`:''}<div class="hrs">${hRing(t.k/(c.k||1),over?'#ff3b30':'#e11d2e',Math.round(t.k),'سعرة','من '+c.k)}${hRing(t.p/(c.pr||1),'#3b82f6',Math.round(t.p)+'g','بروتين','من '+c.pr+'g')}${hRing(w/(g||1),'#22c1ee',w,'كوب مياه','من '+g)}</div>${meals?`<p class="note" style="margin:14px 0 6px">🍽️ وجبات النهاردة — علّم اللي أكلته</p><div class="hm-meals">${meals}</div>`:''}${has?'':'<p class="note" style="margin:12px 0">لسه ما سجلتش أكل النهاردة. علّم وجباتك أو صوّر وجبتك من تحليل الأكل.</p>'}<div class="g2" style="margin-top:10px"><button class="btn" onclick="go('lab')">📷 حلّل وجبة</button><button class="btn s" onclick="go('streak')">🔥 مهامي</button></div></section>`}
function hmTick(s){nfTick(s)}
function hmWeek(){let c={k:0};try{c=calc(P)}catch(e){}const goal=c.k||1,D=['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'],today=new Date(),bars=[];
 for(let i=6;i>=0;i--){const d=new Date(today.getFullYear(),today.getMonth(),today.getDate()-i),key=d.toLocaleDateString('en-CA'),k=dayIntake(key).k;bars.push(`<div class="hm-col"><div class="hm-bw"><i class="${i==0?'td':''}" style="height:${Math.max(3,Math.min(100,k/goal*100))}%"></i></div><span>${D[d.getDay()]}</span></div>`)}
 return `<section class="card"><h2>📊 سعراتك آخر 7 أيام</h2><div class="hm-chart"><div class="hm-tl"></div>${bars.join('')}</div><p class="note">الخط المتقطع هدفك (${c.k} سعرة)</p></section>`}
function hmAch(){let t={p:0},c={pr:1};try{t=dayIntake(labToday());c=calc(P)}catch(e){}
 const sc=stScore(),bs=stBest(),sk=stStreak(),best=Math.max(bs,sk),nMeals=formaMeals.length+Object.values(formaTicks).reduce((a,d)=>a+Object.keys(d).length,0);
 const A=[['🍽️','أول وجبة',nMeals>=1],['📝','10 وجبات',nMeals>=10],['🥩','بروتين النهاردة',t.p>=c.pr&&c.pr>0],['⭐','100 نقطة',sc>=100],['🔥','3 أيام',best>=3],['🏆','7 أيام',best>=7],['💎','30 يوم',best>=30],['🚀','500 نقطة',sc>=500]];
 return `<section class="card"><div class="hm-ah"><h2>🏅 إنجازاتك</h2><span class="tag">${A.filter(a=>a[2]).length}/8</span></div><div class="hm-ach">${A.map(a=>`<div class="${a[2]?'on':''}"><span>${a[0]}</span><small>${a[1]}</small></div>`).join('')}</div></section>`}
function hmTip(){const n=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/864e5);return `<section class="card"><h2>💡 نصيحة اليوم</h2><p class="note" style="font-size:14px;color:var(--tx)">${HOME_TIPS[n%HOME_TIPS.length]}</p><div style="margin-top:6px"><button class="btn s" style="width:100%" onclick="go('ex')">💪 التمارين</button></div></section>`}
function homeHtml(){
 const date=new Date().toLocaleDateString(LG=='en'?'en-US':'ar-EG',{weekday:'long',day:'numeric',month:'long'});
 return `<section class="home-hero forma-brand-hero" style="padding:0;overflow:hidden;border:1px solid #e11d2e88;box-shadow:0 0 22px #e11d2e33,0 0 22px #2b6bff33"><img loading="eager" fetchpriority="high" decoding="async" src="img/hero-logo.webp" alt="فورمة مش كلام… فورمة فعل" style="display:block;width:100%;height:auto;max-height:310px;object-fit:cover;object-position:center 48%"><div class="home-hero-copy" style="padding:12px 16px;text-align:center"><div class="home-kicker">🏆 FORMA DAILY PERFORMANCE</div><p style="margin:0">${date}</p></div></section>

 ${hmStreakCard()}${hmQuizCard()}${hmStats()}
 <div class="home-launch" aria-label="اختصارات فورمة">
  
  <button onclick="go('inbody')"><span><img class="ti" src="img/nav-t-body.svg" alt=""></span><b>تحليل الجسم</b><small>قياساتك وتطورك</small></button>
  <button onclick="go('food')"><span><img class="ti" src="img/nav-t-apple.svg" alt=""></span><b>التغذية</b><small>سعراتك ووجباتك</small></button>
  <button onclick="go('wk')"><span><img class="ti" src="img/nav-t-timer.svg" alt=""></span><b>تمرين ذكي</b><small>سجّل مجموعاتك</small></button>
  <button onclick="go('progress')"><span><img class="ti" src="img/nav-t-chart.svg" alt=""></span><b>تطورك</b><small>تابع تقدمك</small></button>
  <button onclick="go('lab')"><span><img class="ti" src="img/nav-t-plate.svg" alt=""></span><b>تحليل الأكل</b><small>تقدير من الصورة</small></button>
  <button onclick="go('foods')"><span><img class="ti" src="img/nav-t-books.svg" alt=""></span><b>موسوعة الأكل</b><small>ابحث عن أي طعام</small></button>
 </div>
 ${hmSysSafe()}${hmChamps()}${hmGoal()}${hmWeek()}${hmAch()}${hmTip()}
 <div class="card"><h2>🚀 اختصارات فورمة</h2><div class="g2">
  <button class="btn" onclick="go('lab')">🍽️ تحليل الأكل</button>
  <button class="btn s" onclick="go('wk')">⏱️ تمرين ذكي</button>
  <button class="btn s" onclick="go('progress')">📈 سجل تطورك</button>
  <button class="btn s" onclick="go('inbody')">🧬 تحليل الجسم</button>
 </div></div>`;
}
/* ===== تقييم الوجبة + توأم الوجبة + التعرف التلقائي ===== */
const LAB_TWIN=[['بيتزا عجينة رقيقة بخضار',210,9,27,7],['بيتزا دجاج عجينة رقيقة',220,13,25,7],['بيتزا خضار عجينة رقيقة وجبنة خفيفة',190,9,25,6],['برجر مشوي بنص عيش',190,17,10,9],['ساندوتش دجاج مشوي',170,18,16,4],['شاورما فراخ بدون عيش مع سلطة',130,16,6,5],['شاورما فراخ بدون عيش مع سلطة',130,16,6,5],['ساندوتش صدر فراخ',180,14,20,5],['بطاطس مشوية بالفرن',140,3,25,3],['فراخ مشوية بالفرن',190,27,0,8],['صدر فراخ مشوي',165,31,0,3.6],['ستيك لحمة قليلة الدهن',190,29,0,8],['جمبري مشوي',110,22,1,1.5],['مكرونة قمح كامل بصلصة خفيفة',130,5,25,1.5],['مكرونة بصلصة وفراخ مشوية',150,12,17,3.5],['كشري بتقلية أقل وصلصة خفيفة',125,5.5,24,1],['فول بليمون وزيت قليل',115,7,16,2.5],['طعمية مشوية بالفرن في عيش بلدي',200,9,30,5],['فطيرة رقيقة بجبنة قريش',270,10,32,11],['سلطة بروتين (تونة أو فراخ)',90,10,5,3.5],['بان كيك شوفان بزبادي',170,8,22,5],['كوكيز شوفان صغيرة',190,4,38,3],['كيك شوفان بالزبادي',210,7,32,6],['زبادي مثلج',110,4,20,1.5],['موزة مع ملعقة زبدة فول سوداني',190,4,28,8]];/* ===== قاعدة الأكل العربي: 108 طبق ===== */
const LAB_ARAB=[
['ملوخية بالفراخ','🍲',90,7,5,5,'طبق',300,'eg'],
['محشي ورق عنب','🍃',160,4,22,6,'قطعة',25,'eg'],
['بامية باللحمة','🥘',110,8,7,5,'طبق',300,'eg'],
['مسقعة','🍆',130,4,10,8,'طبق',250,'eg'],
['حواوشي','🥙',280,15,24,14,'رغيف',150,'eg'],
['كبدة إسكندراني','🍖',220,20,6,13,'طبق',200,'eg'],
['سجق مقلي','🌭',320,16,6,26,'طبق',150,'eg'],
['رز معمر','🍚',210,6,26,9,'طبق',300,'eg'],
['رز بلبن','🍮',130,3,22,3.5,'كوباية',200,'eg'],
['أم علي','🍮',250,5,30,12,'طبق',200,'eg'],
['بسبوسة','🍰',400,5,55,18,'قطعة',60,'eg'],
['كنافة بالكريمة','🍮',380,6,48,18,'قطعة',120,'eg'],
['قطايف بالجوز','🥟',300,6,40,13,'قطعة',70,'eg'],
['فتة باللحمة','🍲',180,9,18,8,'طبق',350,'eg'],
['حمام محشي','🍗',190,18,8,10,'قطعة',250,'eg'],
['سمك بوري مشوي','🐟',140,20,0,6,'قطعة',200,'eg'],
['رنجة','🐟',170,22,0,9,'قطعة',100,'eg'],
['فسيخ','🐟',200,24,0,12,'قطعة',100,'eg'],
['شكشوكة بالبيض','🍳',110,6,6,7,'طبق',250,'eg'],
['بيض بالبسطرمة','🍳',180,12,2,14,'طبق',150,'eg'],
['جبنة بالطماطم','🧀',180,11,4,13,'طبق',120,'eg'],
['عيش بلدي','🫓',265,9,53,1.5,'رغيف',90,'eg'],
['عيش فينو','🥖',275,9,55,2,'رغيف',70,'eg'],
['كبدة مشوية','🍢',190,22,3,10,'سيخ',60,'eg'],
['ممبار','🥘',250,15,20,12,'قطعة',80,'eg'],
['بليلة','🥣',140,5,26,2.5,'كوباية',250,'eg'],
['عدس بجبة','🍲',116,9,20,0.4,'طبق',250,'eg'],
['رز بالشعرية','🍚',160,4,30,3,'طبق',250,'eg'],
['صيادية سمك','🐟',150,12,20,3,'طبق',350,'eg'],
['جمبري جاري','🍤',130,12,18,2.5,'طبق',350,'eg'],
['كباب حلة','🍖',200,20,5,11,'طبق',250,'eg'],
['عصير قصب','🥤',60,0,15,0,'كوباية',250,'eg'],
['سحلب','🥛',120,3,22,2.5,'كوباية',200,'eg'],
['تمر هندي','🥤',55,0.4,14,0.1,'كوباية',250,'eg'],
['كركديه','🍷',20,0,5,0,'كوباية',250,'eg'],
['خشاف','🍹',80,0.5,20,0.2,'كوباية',250,'eg'],
['لقمة القاضي','🍩',320,4,45,14,'قطعة',20,'eg'],
['بلح الشام','🍮',330,5,45,15,'قطعة',25,'eg'],
['زلابية','🍩',350,4,48,16,'قطعة',30,'eg'],
['كبسة دجاج','🍛',180,11,22,5,'طبق',400,'gulf'],
['كبسة لحم','🍛',200,12,21,8,'طبق',400,'gulf'],
['مندي دجاج','🍗',185,12,22,5.5,'طبق',400,'gulf'],
['مظبي لحم','🍖',210,14,15,11,'طبق',350,'gulf'],
['حنيذ','🍖',195,13,18,8,'طبق',350,'gulf'],
['جريش','🥣',130,4,22,3,'طبق',300,'gulf'],
['مرقوق','🥘',150,8,18,5,'طبق',300,'gulf'],
['مطازيز','🥟',145,5,20,4.5,'طبق',300,'gulf'],
['سليق','🍚',160,11,18,5,'طبق',300,'gulf'],
['معصوب','🍌',230,4,40,7,'طبق',250,'gulf'],
['تميس','🫓',270,9,54,2,'رغيف',80,'gulf'],
['خبز أحمر','🫓',265,9,53,2,'رغيف',80,'gulf'],
['لقيمات','🍩',340,3,50,14,'قطعة',15,'gulf'],
['كليجا','🍪',380,5,60,14,'قطعة',40,'gulf'],
['معمول بالتمر','🍪',360,4,55,14,'قطعة',30,'gulf'],
['مصابيب','🥞',220,6,38,5,'قطعة',80,'gulf'],
['هريس','🥣',150,5,22,4.5,'طبق',300,'gulf'],
['ثريد','🍲',140,6,17,5,'طبق',350,'gulf'],
['مجبوس دجاج','🍛',185,11,23,5,'طبق',400,'gulf'],
['برياني دجاج','🍛',190,11,24,5.5,'طبق',400,'gulf'],
['قوزي','🍖',220,15,16,11,'طبق',350,'gulf'],
['شاورما دجاج صحن','🍗',165,15,8,8,'طبق',250,'gulf'],
['شاي كرك','🥛',70,2,11,2,'كوباية',200,'gulf'],
['قهوة عربية','☕',2,0,0.3,0,'فنجان',60,'gulf'],
['تمر','🍯',280,2.5,75,0.4,'حبة',20,'gulf'],
['رز بخاري','🍚',160,3,32,2,'طبق',300,'gulf'],
['منسف','🍲',190,13,18,7,'طبق',400,'lev'],
['مقلوبة','🍚',170,8,22,6,'طبق',350,'lev'],
['شيش طاووق','🍢',190,24,3,9,'سيخ',100,'lev'],
['كبة مقلية','🥟',280,12,20,17,'قطعة',60,'lev'],
['فتوش','🥗',90,2,10,5,'طبق',200,'lev'],
['تبولة','🥗',110,2,12,6,'طبق',200,'lev'],
['حمص بطحينة','🥣',170,7,14,10,'طبق',150,'lev'],
['متبل','🍆',150,3,8,12,'طبق',150,'lev'],
['مجدرة','🍚',150,5,25,4,'طبق',300,'lev'],
['مسخن','🍗',175,12,16,7,'طبق',350,'lev'],
['مناقيش زعتر','🫓',300,7,40,12,'قطعة',120,'lev'],
['مناقيش جبنة','🫓',330,12,38,14,'قطعة',130,'lev'],
['صحن فلافل','🧆',330,13,32,17,'صحن',150,'lev'],
['كنافة نابلسية','🍮',400,7,48,20,'قطعة',120,'lev'],
['عوامة','🍩',350,3,50,16,'قطعة',25,'lev'],
['حلاوة بالجبن','🍮',380,8,55,15,'قطعة',60,'lev'],
['كباب حلبي','🍢',250,21,2,18,'سيخ',100,'lev'],
['كفتة مشوية','🍢',235,18,4,17,'سيخ',100,'lev'],
['فتة حمص','🍲',160,6,18,7,'طبق',300,'lev'],
['لبنة بالزيت','🧀',210,9,5,17,'طبق',100,'lev'],
['زعتر بالزيت','🌿',300,5,20,22,'ملعقة',20,'lev'],
['بقلاوة','🍯',420,6,45,25,'قطعة',40,'lev'],
['كسكسي بالخضار','🍲',130,4,22,3,'طبق',350,'mag'],
['كسكسي باللحم','🍲',160,8,20,5,'طبق',350,'mag'],
['طاجين دجاج','🍗',140,10,9,7,'طبق',350,'mag'],
['حريرة','🥣',90,4,14,2,'طبق',300,'mag'],
['مسمن','🫓',330,6,40,16,'قطعة',80,'mag'],
['بريوات باللوز','🥟',400,6,45,22,'قطعة',30,'mag'],
['رفيسة','🍲',180,6,28,5,'طبق',300,'mag'],
['بسطيلة دجاج','🥧',230,11,20,12,'قطعة',200,'mag'],
['سلو','🍯',450,8,50,25,'ملعقة',20,'mag'],
['حرشة','🍞',300,5,42,12,'قطعة',70,'mag'],
['شاي بالنعناع','🍵',40,0,10,0,'كوباية',200,'mag'],
['مروزية','🍖',220,14,14,12,'طبق',300,'mag'],
['شكشوكة مغربية','🍳',110,6,7,6,'طبق',250,'mag'],
['دولمة','🍲',130,6,14,5,'طبق',350,'iq'],
['مسقوف','🐟',170,14,12,7,'طبق',300,'iq'],
['كباب عراقي','🍢',260,20,3,19,'سيخ',100,'iq'],
['تشريب','🍲',160,9,18,6,'طبق',350,'iq'],
['لبلبي','🥣',170,8,26,4,'طبق',250,'iq'],
['كاهي','🥮',250,6,30,12,'قطعة',100,'iq'],
['شربت زبيب','🥤',120,0,30,0,'كوباية',250,'iq'],
['قيمة','🍲',150,9,12,7,'طبق',300,'iq']
];

const LAB_CN=LAB_MEALS.map(()=>'');
LAB_ARAB.forEach(a=>{LAB_CN.push(a[8]);LAB_MEALS.push([a[1],a[0],a[2],a[3],a[4],a[5],a[6],a[7]]);LAB_TWIN.push([a[0]+' بنسخة أخف',Math.round(a[2]*.8),+(a[3]*1.05).toFixed(1),+(a[4]*.9).toFixed(1),+(a[5]*.6).toFixed(1)])});
const LAB_X2=[
['🥬','محشي كرنب',130,6,15,5,'حبة',60],
['🥒','محشي كوسة وباذنجان',120,5,14,5,'حبة',70],
['🫑','محشي فلفل',140,6,17,5,'حبة',120],
['🍲','كوارع',180,18,1,12,'طبق',250],
['🥘','طاجن لحمة بالبصل',190,14,6,12,'طبق',300],
['🍲','كفتة داود باشا',170,12,6,11,'طبق',300],
['🍚','رز بالخلطة',210,9,28,7,'طبق',250],
['🍢','كباب مشوي',230,18,2,17,'سيخ',120],
['🍖','ريش ضاني',290,20,0,23,'طبق',250],
['🥟','سمبوسة',300,8,28,17,'حبة',50],
['🍲','فريكة بالدجاج',150,10,20,3,'طبق',300],
['🍲','شوربة عدس',80,5,12,2,'طبق',300],
['🍲','شوربة خضار',70,2,10,2,'طبق',300],
['🍲','شوربة فراخ',60,5,5,2,'طبق',300],
['🍲','كوسة بالبشاميل',140,7,9,8,'طبق',300],
['🍗','بطاطس بالفراخ في الفرن',160,12,14,6,'طبق',350],
['🍗','فراخ بانيه',270,17,15,16,'قطعة',120],
['🥣','طحينة',590,17,22,49,'ملعقة',15],
['🧀','جبنة رومي',380,24,2,31,'شريحة',30],
['🥛','زبادي',60,3.5,5,3,'علبة',150],
['🍯','عسل',300,0,80,0,'ملعقة',21],
['🥚','بيض مسلوق',155,13,1,11,'حبة',50],
['🍳','أومليت',154,11,1,12,'طبق',120],
['🫓','عيش شامي',270,9,55,1,'رغيف',60],
['🥞','كريب',200,6,27,8,'حبة',100],
['🧇','وافل',290,8,37,12,'حبة',75],
['🥐','كرواسون',406,8,46,21,'حبة',60],
['🍝','لازانيا',135,8,13,6,'قطعة',250],
['🍝','سباغيتي بولونيز',150,8,18,5,'طبق',300],
['🍝','فيتوتشيني ألفريدو',190,7,20,9,'طبق',300],
['🍚','ريزوتو',130,4,20,4,'طبق',300],
['🍔','تشيز برجر',300,15,25,15,'ساندوتش',200],
['🍗','ناجتس دجاج',290,15,17,18,'قطعة',20],
['🥔','بطاطس مهروسة',110,2,17,4,'طبق',200],
['🥔','بطاطس بالفرن',93,2.5,21,0.1,'طبق',200],
['🐟','ستيك سلمون',208,20,0,13,'قطعة',180],
['🍣','سوشي',150,5,28,2,'قطعة',30],
['🍣','ساشيمي',140,22,0,5,'قطعة',25],
['🍜','رامن',100,5,12,3,'طبق',500],
['🍜','باد تاي',150,6,22,4,'طبق',350],
['🍚','رز مقلي بالخضار',163,6,24,5,'طبق',300],
['🥟','ديم سم',200,8,20,9,'قطعة',25],
['🥟','سبرينج رول',250,5,27,13,'قطعة',60],
['🍛','كاري دجاج',140,10,8,8,'طبق',350],
['🍛','تيكا ماسالا',150,11,8,8,'طبق',350],
['🫓','نان',290,9,50,5,'رغيف',90],
['🍜','بيبمباب',140,6,20,4,'طبق',400],
['🍗','دجاج كوري مقرمش',260,16,14,15,'قطعة',40],
['🌮','تاكو',226,9,20,12,'حبة',80],
['🌯','بوريتو',190,8,24,7,'حبة',250],
['🧀','ناتشوز',300,8,30,17,'طبق',150],
['🍖','ريش باربكيو',250,20,10,15,'طبق',300],
['🍖','ستيك ريب آي',271,25,0,19,'قطعة',250],
['🥗','سلطة سيزر',120,6,7,8,'طبق',250],
['🥗','سلطة يونانية',100,3,6,7,'طبق',250],
['🥪','ساندوتش كلوب',230,13,22,10,'ساندوتش',250],
['🥪','ساندوتش تونة',210,14,20,8,'ساندوتش',180],
['🥣','شوفان',70,2.5,12,1.5,'طبق',250],
['🥣','كورن فليكس بالحليب',110,3.5,20,2,'طبق',250],
['🍫','براونيز',466,6,55,26,'قطعة',60],
['🍪','كوكيز',480,5,65,22,'حبة',30],
['🧁','كب كيك',390,4,55,18,'حبة',70],
['🍰','تشيز كيك',321,6,26,22,'قطعة',120],
['🍮','كريم كراميل',130,4,20,4,'حبة',120],
['🍨','جيلاتي',200,3.5,24,10,'كوب',100],
['🍇','فاكهة مشكلة',55,0.7,14,0.3,'طبق',250],
['🍌','موز',89,1.1,23,0.3,'حبة',120],
['🍎','تفاح',52,0.3,14,0.2,'حبة',180],
['🍊','برتقال',47,0.9,12,0.1,'حبة',150],
['🍉','بطيخ',30,0.6,8,0.2,'شريحة',300],
['🥤','عصير برتقال',45,0.7,10,0.2,'كوب',250],
['🥤','مانجو عصير',60,0.5,15,0.2,'كوب',250],
['☕','كابتشينو',50,2.5,5,2.5,'كوب',240],
['🍵','شاي',2,0,0.5,0,'كوب',240],
['🥛','ميلك شيك',110,3.5,17,3.5,'كوب',350],
];
LAB_X2.forEach(m=>{LAB_CN.push('');LAB_MEALS.push(m);LAB_TWIN.push([m[1]+' بنسخة أخف',Math.round(m[2]*.8),+(m[3]*1.05).toFixed(1),+(m[4]*.9).toFixed(1),+(m[5]*.6).toFixed(1)])});
let labCn='all',labCnSet=false,labQ='';
function labCnInit(){try{const c=cnCode();labCn=(c=='eg')?'eg':(CN_GRP.GULF.includes(c)?'gulf':(CN_GRP.LEV.includes(c)?'lev':(CN_GRP.MAG.includes(c)?'mag':(c=='iq'?'iq':'all'))))}catch(e){labCn='all'}labCnSet=true}
function labCuisineCount(cn){return LAB_CN.filter(x=>x==cn).length}

function labScore(m){const pr=m[3]*4/m[2],fr=m[5]*9/m[2];let s=5,w=[];if(pr>=.25){s+=3;w.push('غنية بالبروتين')}else if(pr>=.15){s+=1.5;w.push('بروتين معقول')}else w.push('بروتين قليل');if(fr>.45){s-=2;w.push('دهون عالية')}else if(fr>.3){s-=1;w.push('دهون متوسطة')}if(m[2]>=400){s-=1.5;w.push('سعراتها مركزة')}else if(m[2]<=150){s+=1;w.push('خفيفة السعرات')}s=Math.max(1,Math.min(10,Math.round(s)));return{s,t:s>=8?'ممتازة':s>=6?'كويسة':s>=4?'عادية':'تقيلة',c:s>=8?'#22c55e':s>=6?'#84cc16':s>=4?'#ffb020':'#e11d2e',why:w.join(' • ')}}
function labExtra(r,m){const sc=labScore(m),tw=LAB_TWIN[L.d];let o=`<div style="display:flex;align-items:center;gap:10px;margin:10px 0"><div style="min-width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;border:3px solid ${sc.c}">${sc.s}/10</div><div><b>تقييم الوجبة: ${sc.t}</b><div class="note">${sc.why}</div></div></div>`;
if(tw){const z=r.g/100,ek=Math.round(r.k-tw[1]*z),ep=Math.round(tw[2]*z-r.p);o+=`<div style="background:#0b0b12;border:1px solid #ffffff22;border-radius:12px;padding:10px;margin:0 0 4px"><b>👯 توأم الوجبة: ${tw[0]}</b><div class="note">${ek>0?'بتوفر حوالي '+ek+' سعرة':ek<0?'بتزيد حوالي '+(-ek)+' سعرة':'نفس السعرات تقريبًا'}${ep>=2?' • +'+ep+' جم بروتين':ep<=-2?' • '+(-ep)+' جم بروتين أقل':''}</div></div>`}return o}
const LAB_IMNET=[[/pizza/i,0],[/cheeseburger|hamburger/i,3],[/hotdog|hot dog/i,7],[/burrito/i,5],[/carbonara/i,13],[/ice cream|icecream/i,23],[/trifle/i,22],[/chocolate sauce/i,24]];
let labNet=null;
function labLoadNet(){if(labNet)return labNet;const ld=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('load'));document.head.appendChild(s)});labNet=ld('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js').then(()=>ld('https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js')).then(()=>mobilenet.load({version:2,alpha:1})).catch(e=>{labNet=null;throw e});return labNet}
function labSig(src){return new Promise(res=>{try{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.drawImage(im,0,0,32,32);const d=x.getImageData(0,0,32,32).data;const v=new Array(3072);let k=0;for(let p=0;p<d.length;p+=4){v[k++]=d[p];v[k++]=d[p+1];v[k++]=d[p+2]}res(v)}catch(e){res(null)}};im.onerror=()=>res(null);im.src=src}catch(e){res(null)}})}
function labSim(a,b){if(!a||!b||a.length!==b.length)return 0;let ma=0,mb=0;for(let i=0;i<a.length;i++){ma+=a[i];mb+=b[i]}ma/=a.length;mb/=b.length;let num=0,da=0,db=0;for(let i=0;i<a.length;i++){const x=a[i]-ma,y=b[i]-mb;num+=x*y;da+=x*x;db+=y*y}return(da>0&&db>0)?num/Math.sqrt(da*db):0}
async function labMemLoad(){try{const r=await labCacheGet('labmem1');return Array.isArray(r)?r:[]}catch(e){return[]}}
async function labMemAdd(sg,idx){try{if(!sg)return;const mem=await labMemLoad();for(const e of mem){if(e.i===idx&&labSim(sg,e.s)>0.99)return}mem.unshift({s:sg,i:idx});while(mem.length>200)mem.pop();await labCachePut('labmem1',mem)}catch(e){}}
async function labMemFind(sg){try{if(!sg)return null;const mem=await labMemLoad();let bi=-1,bs=0;for(const e of mem){const v=labSim(sg,e.s);if(v>bs){bs=v;bi=e.i}}return(bi>=0&&bs>0.96)?{i:bi,p:bs}:null}catch(e){return null}}
let food101Pipe=null,food101Load=null;
async function labFood101(src){
  if(!food101Load){
    food101Load=(async()=>{
      let mod;
      try{mod=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2')}
      catch(e){mod=await import('https://esm.sh/@huggingface/transformers@3.7.2')}
      try{mod.env.allowLocalModels=false;mod.env.useBrowserCache=true}catch(e){}
      food101Pipe=await mod.pipeline('image-classification','onnx-community/swin-finetuned-food101-ONNX',{dtype:'q4'});
      return food101Pipe;
    })().catch(e=>{food101Load=null;food101Pipe=null;throw e});
  }
  const pipe=await food101Load;
  return await pipe(src,{top_k:5});
}
const LAB_FOOD101_MAP={
  baklava:'بقلاوة',beignets:'لقمة القاضي',chicken_wings:'فراخ مقلية',donuts:'دونات',
  falafel:'صحن فلافل',filet_mignon:'ستيك لحمة مشوي',french_fries:'بطاطس مقلية',
  grilled_salmon:'سمك مشوي',hamburger:'برجر لحمة',hot_dog:'هوت دوج',
  ice_cream:'آيس كريم',lasagna:'مكرونة بشاميل',omelette:'شكشوكة بالبيض',
  pancakes:'بان كيك',pizza:'بيتزا جبنة'
};
function labFood101Candidates(out){
  const x=(out||[])[0];if(!x)return [];
  const slug=String(x.label||'').toLowerCase().trim().replace(/\s+/g,'_');
  const ar=LAB_FOOD101_MAP[slug];if(!ar)return [];
  const i=LAB_MEALS.findIndex(m=>m[1]===ar);if(i<0)return [];
  return [{i,p:+(x.score||0)}];
}

/* ===== Gemini free vision (primary), on-device models = fallback ===== */
function gemKey(){return ''}
function gemSaveKey(){const v=(document.getElementById('gk')||{}).value||'';if(v.trim().length<20){toast('المفتاح قصير، انسخه كامل');return}try{localStorage.setItem('forma_gem',v.trim())}catch(e){}render()}
function gemDelKey(){try{localStorage.removeItem('forma_gem')}catch(e){}render()}
function gemKeyBox(){return '';}
function gemKeyBoxOld(){
  if(gemKey())return `<div class="card" style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px"><span style="font-weight:800;font-size:14px">✅ التعرف بـ Gemini شغّال (مجاني)</span><button class="btn s" style="width:auto;padding:8px 14px;min-height:0" onclick="gemDelKey()">تغيير المفتاح</button></div>`;
  return `<div class="card"><h2>🤖 تعرّف أقوى على كل أكل العالم (مجاني)</h2><p class="note">خد مفتاح Gemini مجاني من جوجل (دقيقة واحدة، من غير فيزا)، والصق هنا مرة واحدة. بعدها أي صورة أكل بتتعرف بالاسم والسعرات والماكروز.</p><a class="btn s" style="display:block;text-align:center;text-decoration:none;margin:8px 0" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">١) افتح صفحة المفتاح المجاني</a><input id="gk" dir="ltr" placeholder="AIza..." autocomplete="off" style="margin-bottom:8px"><button class="btn" onclick="gemSaveKey()">٢) احفظ المفتاح</button></div>`}
async function gemCall(model,key,b64,mime){
  const prompt='You are a food and nutrition expert. Identify every distinct food or drink in this photo (Egyptian, Arab, Mediterranean, Asian, Western, any cuisine worldwide). For each item estimate the visible portion in grams and its nutrition for that portion. Reply ONLY with JSON: {"name_ar":"short Arabic name of the whole meal","name_en":"short English name","confidence":0-1,"items":[{"name_ar":"","name_en":"","grams":0,"kcal":0,"protein":0,"carbs":0,"fat":0}]}. If the photo has no food, return {"items":[]}.';
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent?key='+encodeURIComponent(key),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt},{inline_data:{mime_type:mime,data:b64}}]}],generationConfig:{temperature:.2,responseMimeType:'application/json'}})});
  if(!r.ok){const t=await r.text().catch(()=>'');const e=new Error('gem '+r.status+' '+t.slice(0,120));e.code=r.status;throw e}
  const j=await r.json();const tx=((((j.candidates||[])[0]||{}).content||{}).parts||[]).map(p=>p.text||'').join('');
  const m=tx.match(/\{[\s\S]*\}/);if(!m)throw new Error('gem bad json');return JSON.parse(m[0]);
}
async function gemAnalyze(dataUrl){
  const key=gemKey(),mm=/^data:([^;]+);base64,(.*)$/.exec(dataUrl);if(!key||!mm)return null;
  let last=null;
  for(const model of ['gemini-2.5-flash','gemini-2.0-flash','gemini-flash-latest']){
    try{const o=await gemCall(model,key,mm[2],mm[1]);const it=(o.items||[]).filter(x=>x&&+x.kcal>=0&&x.name_ar||x.name_en);if(!it.length){return{none:true,items:[],name:'',k:0,p:0,c:0,f:0,g:0}}
      const T=it.reduce((a,x)=>({g:a.g+(+x.grams||0),k:a.k+(+x.kcal||0),p:a.p+(+x.protein||0),c:a.c+(+x.carbs||0),f:a.f+(+x.fat||0)}),{g:0,k:0,p:0,c:0,f:0});
      return Object.assign({items:it,name:o.name_ar||o.name_en||it[0].name_ar||it[0].name_en,en:o.name_en||'',conf:+o.confidence||0,mult:1},T)}
    catch(e){last=e;if(e.code===400||e.code===403||e.code===401){throw new Error(e.code===429?'quota':'المفتاح غير صحيح أو مش مفعّل ('+e.code+')')}if(e.code===429)throw new Error('وصلت للحد المجاني لدقايق، جرّب بعد شوية')}
  }
  throw last||new Error('gem fail');
}
function gemSet(v){if(L.gem){L.gem.mult=v;render()}}
function labGemHtml(){
  const g=L.gem,mu=g.mult||1;
  if(g.none)return `<div style="margin-top:12px"><h2 style="font-size:20px">مش شايف أكل في الصورة</h2><button class="btn s" onclick="L.gem=null;L.ok=true;render()">هختار بنفسي</button></div>`;
  const R=x=>Math.round(x*mu);
  const rows=g.items.map(x=>`<div style="display:flex;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid #ffffff14;font-size:14px"><span>${esc(x.name_ar||x.name_en||'')}</span><span style="opacity:.7;white-space:nowrap">${R(+x.grams||0)} جم • ${R(+x.kcal||0)} سعرة</span></div>`).join('');
  const SZ=[['صغير',.75],['وسط',1],['كبير',1.3]];
  return `<div id="lab-res" style="margin-top:12px"><h2 style="font-size:20px">🤖 ${esc(g.name)}</h2>${g.en?`<p class="note" dir="ltr" style="text-align:right">${esc(g.en)}</p>`:''}<div class="m"><div><b style="font-size:17px;color:#22c55e">${R(g.p)}</b><span>بروتين (جم)</span></div><div><b style="font-size:15px">${R(g.k)}</b><span>سعرة</span></div><div><b style="font-size:15px">${R(g.c)}</b><span>كارب (جم)</span></div><div><b style="font-size:15px">${R(g.f)}</b><span>دهون (جم)</span></div></div>${rows}<label>الكمية</label><div class="chips">${SZ.map(x=>`<button class="chip ${mu==x[1]?'on':''}" onclick="gemSet(${x[1]})">${x[0]}</button>`).join('')}</div><p class="note">الأرقام تقدير من الصورة. عدّل الكمية لو الطبق مختلف.</p><button class="btn" onclick="gemAdd()">${L.added?'✅ اتضافت ليوميات النهاردة':'➕ ضيفها ليوميات الأكل'}</button><button class="btn s" style="margin-top:8px" onclick="L.gem=null;L.ok=true;render()">غلط؟ هختار بنفسي</button></div>`}
function gemAdd(){const g=L.gem;if(!g||L.added)return;const mu=g.mult||1;formaMeals.unshift({id:Date.now(),day:labToday(),name:g.name,g:Math.round(g.g*mu),k:+(g.k*mu).toFixed(1),p:+(g.p*mu).toFixed(1),c:+(g.c*mu).toFixed(1),f:+(g.f*mu).toFixed(1)});labSave();L.added=true;render()}
function labHtml(){return gemKeyBox()+(L.gemErr&&mealPhotoData&&!L.gem&&!L.busy?`<div class="card" style="border-color:#ff163b88"><p class="note" style="margin:0">Gemini: ${esc(L.gemErr)}. استخدمت الموديل اللي على الجهاز بدله.</p></div>`:'')+labHtml0()}
async function labDetect(){
  const st=mealPhotoData;L.mem=false;
  if(gemKey()){try{const g=await gemAnalyze(st);if(st!==mealPhotoData)return;if(g){L.gem=g;L.busy=false;L.ok=true;render();return}}catch(e){L.gemErr=String(e&&e.message||e).slice(0,160)}}
  try{const cr=await Promise.race([labCen(st),new Promise((_,no)=>setTimeout(()=>no(new Error('t')),120000))]);if(st!==mealPhotoData)return;if(cr&&cr.length&&cr[0].cos>=.70){L.clip=cr;L.sug={i:cr[0].i,p:cr[0].p};L.busy=false;render();return}}catch(e){}
  try{const sg=await labSig(st);if(st!==mealPhotoData)return;const hit=await labMemFind(sg);if(hit){L.sug={i:hit.i,p:hit.p};L.clip=[];L.mem=true;L.busy=false;render();return}}catch(e){}
  try{
    const foodOut=await Promise.race([labFood101(st),new Promise((_,no)=>setTimeout(()=>no(new Error('food101-timeout')),90000))]);
    if(st!==mealPhotoData)return;
    const foodHits=labFood101Candidates(foodOut);
    if(foodHits.length&&foodHits[0].p>=.18){L.clip=foodHits;L.sug={i:foodHits[0].i,p:foodHits[0].p};L.busy=false;render();return}
  }catch(e){}
  if(st!==mealPhotoData)return;
  try{
    const res=await Promise.race([labClip(st),new Promise((_,no)=>setTimeout(()=>no(new Error('t')),120000))]);
    if(st!==mealPhotoData)return;
    if(res&&res.length){L.clip=res;L.sug={i:res[0].i,p:res[0].p};L.busy=false;render();return}
  }catch(e){}
  if(st!==mealPhotoData)return;
  try{const net=await Promise.race([labLoadNet(),new Promise((_,no)=>setTimeout(()=>no(new Error('t')),30000))]);if(st!==mealPhotoData)return;const im=new Image();im.src=st;await im.decode();const pr=await net.classify(im,5);for(const p of pr){if(p.probability<.25)continue;const hit=LAB_IMNET.find(x=>x[0].test(p.className));if(hit){L.sug={i:hit[1],p:p.probability};break}}}catch(e){}
  if(st!==mealPhotoData)return;
  L.busy=false;if(!L.sug)L.ok=true;render();
}
const LAB_EN=['a slice of cheese pizza','a pepperoni pizza','a vegetable pizza','a beef hamburger','a crispy chicken sandwich','a chicken shawarma wrap','a beef shawarma wrap','a hot dog','french fries','fried chicken pieces','grilled chicken','a grilled beef steak','grilled fish','pasta with tomato sauce','baked pasta with bechamel','a bowl of koshary, Egyptian rice with lentils, macaroni and tomato sauce','a bowl of ful medames, Egyptian fava beans with olive oil','a falafel sandwich','Egyptian layered fatiir pastry','a green salad bowl','a stack of pancakes','a donut','a slice of cake','ice cream','a chocolate bar'];

/* LAB_CEN_B64 moved to cen.js (loaded on demand) */
let cenPipe=null,cenLoad=null,cenM=null;
let cenDataP=null;
function cenDataLoad(){if(cenDataP)return cenDataP;cenDataP=new Promise(function(res,rej){var s=document.createElement('script');s.src='cen.js?v=fast-2026-12-22';s.onload=function(){res()};s.onerror=function(){cenDataP=null;rej(new Error('cen.js'))};document.head.appendChild(s)});return cenDataP}
function cenGet(){if(!cenM){const bin=atob(window.LAB_CEN_B64||''),n=bin.length,u=new Int8Array(n);for(let i=0;i<n;i++)u[i]=bin.charCodeAt(i)<<24>>24;cenM=u}return cenM}
function cenPrime(){if(!cenLoad){cenLoad=(async()=>{let mod;try{mod=await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2')}catch(e){mod=await import('https://esm.sh/@xenova/transformers@2.17.2')}
try{mod.env.allowLocalModels=false;mod.env.useBrowserCache=true;mod.env.useCustomCache=true;mod.env.customCache=labCache}catch(e){}
cenPipe=await mod.pipeline('image-feature-extraction','Xenova/clip-vit-base-patch32',{quantized:true});return cenPipe})().catch(e=>{cenLoad=null;throw e})}return cenLoad}
/* cenPrime moved to on-demand (runs when food analysis is opened) */
async function labCen(src){if(!cenPipe)await cenPrime();const o=await cenPipe(src);const d=Array.from(o.data).slice(0,512);const nn=Math.hypot(...d);if(!cenM){try{await cenDataLoad()}catch(e){}}const M=cenGet(),N=M.length/512;const sc=[];
for(let c=0;c<N;c++){let s=0;for(let k=0;k<512;k++)s+=d[k]/nn*M[c*512+k]/127;sc.push(s)}
const mx=Math.max(...sc);const ex=sc.map(x=>Math.exp((x-mx)/.02));const z=ex.reduce((a,b)=>a+b,0);
const top=sc.map((x,i)=>({i,p:ex[i]/z,cos:x})).sort((a,b)=>b.p-a.p).slice(0,3);return top}
let clipPipe=null,clipLoad=null;
function labIDB(){return new Promise((res,no)=>{try{const r=indexedDB.open('forma-ml',1);r.onupgradeneeded=()=>{try{r.result.createObjectStore('kv')}catch(e){}};r.onsuccess=()=>res(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}})}
async function labCacheGet(k){try{const db=await labIDB();return await new Promise(res=>{try{const t=db.transaction('kv','readonly').objectStore('kv').get(k);t.onsuccess=()=>res(t.result||null);t.onerror=()=>res(null)}catch(e){res(null)}})}catch(e){return null}}
async function labCachePut(k,v){try{const db=await labIDB();await new Promise(res=>{try{const t=db.transaction('kv','readwrite').objectStore('kv').put(v,k);t.onsuccess=()=>res();t.onerror=()=>res()}catch(e){res()}})}catch(e){}}
const labCache={
  async match(req){try{const u=typeof req==='string'?req:(req&&req.url);if(!u)return;const rec=await labCacheGet(u);if(!rec||!rec.body)return;return new Response(rec.body,{status:200,statusText:'OK',headers:rec.headers||{}})}catch(e){}},
  async put(req,res){try{const u=typeof req==='string'?req:(req&&req.url);if(!u||!res)return;const buf=await res.arrayBuffer();const h={};try{res.headers.forEach((v,k)=>{h[k]=v})}catch(e){}await labCachePut(u,{body:buf,headers:h})}catch(e){}}
};
try{
  const _of=window.fetch.bind(window);
  window.fetch=async function(input,init){
    try{
      const u=typeof input==='string'?input:(input&&input.url);
      const m=(init&&init.method)||'GET';
      if(u&&m==='GET'&&/huggingface\.co|hf\.co|cdn\.jsdelivr\.net|esm\.sh/.test(u)){
        const rec=await labCacheGet(u);
        if(rec&&rec.body&&rec.body.byteLength)return new Response(rec.body,{status:200,statusText:'OK',headers:rec.headers||{}});
        const res=await _of(input,init);
        try{if(res&&res.ok){const cl=+(res.headers.get('content-length')||0);if(!cl||cl<250*1024*1024){const buf=await res.clone().arrayBuffer();const h={};res.headers.forEach((v,k)=>{h[k]=v});if(buf.byteLength)await labCachePut(u,{body:buf,headers:h})}}}catch(e){}
        return res;
      }
    }catch(e){}
    return _of(input,init);
  };
}catch(e){}
function labPrime(){
  if(!clipLoad){
    clipLoad=(async()=>{
      let mod;
      try{mod=await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2')}
      catch(e){mod=await import('https://esm.sh/@xenova/transformers@2.17.2')}
      try{mod.env.allowLocalModels=false;mod.env.useBrowserCache=true;mod.env.useCustomCache=true;mod.env.customCache=labCache}catch(e){}
      clipPipe=await mod.pipeline('zero-shot-image-classification','Xenova/clip-vit-base-patch32',{quantized:true});
      return clipPipe
    })().catch(e=>{clipLoad=null;throw e});
  }
  return clipLoad;
}
const LAB_EN2={"ملوخية بالفراخ":"molokhia with chicken","محشي ورق عنب":"stuffed grape vine leaves","بامية باللحمة":"okra stew with beef","مسقعة":"Egyptian moussaka with fried eggplant","حواوشي":"hawawshi, Egyptian spiced minced beef stuffed in bread","كبدة إسكندراني":"Alexandrian liver sandwich","سجق مقلي":"fried Egyptian beef sausage","رز معمر":"rice baked with milk and butter","رز بلبن":"rice pudding","أم علي":"om ali, Egyptian bread pudding with milk and nuts","بسبوسة":"basbousa semolina cake","كنافة بالكريمة":"kunafa with cream","قطايف بالجوز":"qatayef stuffed with walnuts","فتة باللحمة":"fatta with beef, rice and crispy bread","حمام محشي":"stuffed pigeon","سمك بوري مشوي":"grilled grey mullet fish","رنجة":"smoked herring fish","فسيخ":"salted fermented fish","شكشوكة بالبيض":"shakshuka with eggs and tomato","بيض بالبسطرمة":"eggs with pastirma","جبنة بالطماطم":"white cheese with tomato","عيش بلدي":"Egyptian baladi flatbread","عيش فينو":"fino bread roll","كبدة مشوية":"grilled liver","ممبار":"mombar, Egyptian stuffed sausage of rice and herbs","بليلة":"balila, boiled wheat with milk","عدس بجبة":"yellow lentil soup","رز بالشعرية":"rice with vermicelli","صيادية سمك":"sayadiya fish with spiced rice","جمبري جاري":"shrimp with rice","كباب حلة":"beef stew with rice","عصير قصب":"sugarcane juice","سحلب":"sahlab hot milk drink","تمر هندي":"tamarind drink","كركديه":"hibiscus tea","خشاف":"dried fruit compote drink","لقمة القاضي":"luqmat al qadi, fried dough balls in syrup","بلح الشام":"balah el sham, fried pastry in syrup","زلابية":"zalabia fried dough in syrup","كبسة دجاج":"chicken kabsa spiced rice","كبسة لحم":"lamb kabsa spiced rice","مندي دجاج":"chicken mandi rice","مظبي لحم":"lamb madbi grilled meat with rice","حنيذ":"haneeth slow roasted lamb with rice","جريش":"jareesh crushed wheat porridge","مرقوق":"margoog meat and vegetable stew with dough","مطازيز":"mataziz dumpling stew","سليق":"saleeg rice cooked with milk","معصوب":"masoub banana with bread dessert","تميس":"tamees bread","خبز أحمر":"red flatbread","لقيمات":"luqaimat sweet fried dumplings","كليجا":"kleija date filled cookie","معمول بالتمر":"maamoul cookies with dates","مصابيب":"masabib sweet pancakes","هريس":"harees wheat and meat porridge","ثريد":"thareed bread with meat stew","مجبوس دجاج":"chicken machboos rice","برياني دجاج":"chicken biryani rice","قوزي":"quzi roasted lamb over rice","شاورما دجاج صحن":"chicken shawarma plate","شاي كرك":"karak tea with milk","قهوة عربية":"Arabic coffee","تمر":"dates fruit","رز بخاري":"bukhari rice","منسف":"mansaf lamb cooked with yogurt over rice","مقلوبة":"maqluba upside down rice with vegetables","شيش طاووق":"shish tawook grilled chicken skewers","كبة مقلية":"fried kibbeh","فتوش":"fattoush salad","تبولة":"tabbouleh parsley salad","حمص بطحينة":"hummus with tahini","متبل":"mutabbal eggplant dip","مجدرة":"mujadara lentils with rice","مسخن":"musakhan chicken with sumac and bread","مناقيش زعتر":"zaatar manakish flatbread","مناقيش جبنة":"cheese manakish flatbread","صحن فلافل":"falafel plate","كنافة نابلسية":"Nabulsi kunafa","عوامة":"awameh fried dough in syrup","حلاوة بالجبن":"halawa sweet with cheese","كباب حلبي":"Aleppo kebab","كفتة مشوية":"grilled kofta minced meat","فتة حمص":"fatta with chickpeas","لبنة بالزيت":"labneh with olive oil","زعتر بالزيت":"zaatar with olive oil","بقلاوة":"baklava","كسكسي بالخضار":"couscous with vegetables","كسكسي باللحم":"couscous with meat","طاجين دجاج":"chicken tagine","حريرة":"harira soup","مسمن":"msemen flatbread","بريوات باللوز":"almond briouat pastry","رفيسة":"rfissa chicken with lentils","بسطيلة دجاج":"chicken pastilla pie","سلو":"sellou almond and sesame sweet","حرشة":"harcha semolina bread","شاي بالنعناع":"mint tea","مروزية":"marouzia lamb with sweet sauce","شكشوكة مغربية":"Moroccan shakshuka","دولمة":"dolma stuffed vegetables","مسقوف":"masgouf grilled fish","كباب عراقي":"Iraqi kebab","تشريب":"tashreeb bread soaked in meat broth","لبلبي":"lablabi chickpea soup","كاهي":"kahi pastry with cream","شربت زبيب":"raisin sherbet drink","قيمة":"qeema minced meat stew"};
function labLabels(){return LAB_MEALS.map((m,i)=>{let e='';
 try{if(typeof TRX!=='undefined'&&TRX[m[1]])e=TRX[m[1]]}catch(_){}
 if(!e||!/[a-zA-Z]/.test(e))e=LAB_EN2[m[1]]||LAB_EN[i]||'';
 return 'a photo of '+(e||m[1])})}
async function labClip(src){
  if(!clipPipe){
    await labPrime();
  }
  const labels=labLabels();
  const out=await clipPipe(src,labels,{hypothesis_template:'this is a photo of {}'});
  return out.slice(0,3).map(o=>({i:labels.indexOf(o.label),p:o.score})).filter(x=>x.i>=0);
}
function labSugHtml(){
  if(L.busy)return `<p class="note" style="margin:12px 0 0;text-align:center">⏳ بشوف الصورة…</p>`;
  const m=LAB_MEALS[L.sug.i];
  const alts=(L.clip||[]).slice(0,3).map(c=>{const x=LAB_MEALS[c.i];return `<button class="chip ${L.d==c.i?'on':''}" onclick="L.d=${c.i};L.ok=true;render()">${x[0]} ${x[1]} • ${Math.round(c.p*100)}%</button>`}).join('');
  return `<div style="margin-top:12px"><h2 style="font-size:20px">${L.mem?'✅ عرفتها من قبل':'🤖 تقصد'} ${m[0]} ${esc(m[1])}${L.mem?'':'؟'}</h2>${alts?`<div class="chips">${alts}</div>`:''}<div class="qa"><button class="btn" onclick="L.d=${L.sug.i};L.ok=true;render()">أيوه، هو ده</button><button class="btn s" onclick="L.ok=true;render()">لأ، هختار بنفسي</button></div></div>`
}

function wkBeep(){try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.value=.15;o.start();o.stop(a.currentTime+.25)}catch(e){}}
function wkPaint(){const c=document.getElementById('wk-cd'),b=document.getElementById('wk-bar');if(c)c.textContent=W.left>0?W.left:'يلا! 💪';if(b)b.style.width=(W.tot?Math.max(0,W.left)/W.tot*100:0)+'%'}
function wkStart(n){clearInterval(wkT);W.left=W.tot=n;wkPaint();wkT=setInterval(()=>{W.left--;wkPaint();if(W.left<=0){clearInterval(wkT);wkT=null;if(navigator.vibrate)navigator.vibrate([200,100,200]);wkBeep()}},1000)}
function wkSkip(){clearInterval(wkT);wkT=null;W.left=0;wkPaint()}
function wkLog(){const w=+W.w,r=+W.r;if(!(r>0)){alert('اكتب عدد التكرارات');return}W.sets.push({i:W.i,w:w>0?w:0,r});W.done=null;render();wkStart(W.rest)}
function wkFinish(){if(!W.sets.length){alert('سجّل مجموعة واحدة على الأقل');return}wkSkip();const by={};W.sets.forEach(s=>{(by[s.i]=by[s.i]||[]).push(s)});let vol=0,prs=[];
for(const i in by){const h=HOME[i],ss=by[i],mw=Math.max(...ss.map(s=>s.w)),v=ss.reduce((a,s)=>a+s.w*s.r,0);vol+=v;const prev=formaWorkout.filter(x=>x.name==h[1]).reduce((a,x)=>Math.max(a,+x.weight||0),0);if(prev>0&&mw>prev)prs.push(h[1]+' '+mw+' كجم');formaWorkout.unshift({id:Date.now()+(+i),day:labToday(),name:h[1],sets:ss.length,reps:Math.round(ss.reduce((a,s)=>a+s.r,0)/ss.length),weight:mw,vol:v,codes:h[3]})}
labSave();W.done={n:W.sets.length,ex:Object.keys(by).length,vol:Math.round(vol),prs};W.sets=[];render()}
function wkHtml(){const h=HOME[W.i],last=formaWorkout.find(x=>x.name==h[1]),w7=dAdd(dk(),-6),codes=[...new Set(formaWorkout.filter(x=>x.codes&&x.day>=w7).flatMap(x=>x.codes.split('.')))],
G=[['صدر',['ch']],['ظهر',['la','tp','rd']],['كتف',['sh']],['بايسبس',['bi']],['ترايسبس',['tr']],['أرجل',['qd','ha','gl','ca']],['بطن',['ab','ob']]],miss=G.filter(g=>!g[1].some(c=>codes.includes(c))).map(g=>g[0]);
const done=W.done?`<div class="card" style="background:linear-gradient(120deg,#22c55e33,#2b6bff33),#12121d"><h2>🏁 ملخص تمرينك</h2><div class="m m3"><div><b>${W.done.n}</b><span>مجموعات</span></div><div><b>${W.done.ex}</b><span>تمارين</span></div><div><b>${W.done.vol}</b><span>كجم إجمالي</span></div></div>${W.done.prs.length?`<p style="margin:10px 0 0"><b>🏆 رقم قياسي جديد:</b><br>${W.done.prs.map(esc).join('<br>')}</p>`:'<p class="note">اتسجّل التمرين في سجلك. حاول تكسر رقمك في المرة الجاية.</p>'}</div>`:'';
return `<div class="card"><h2><img loading="lazy" decoding="async" class=hi src="${ICO.dumb}" alt="">تمرين ذكي</h2><label><img loading="lazy" decoding="async" class=hi src="${ICO.fig}" alt="">التمرين</label><select onchange="W.i=+this.value;render()">${HOME.map((x,i)=>`<option value="${i}" ${W.i==i?'selected':''}>${x[0]} - ${x[1]}</option>`).join('')}</select>${last?`<p class="note">آخر مرة: ${last.weight?last.weight+' كجم • ':''}${last.sets} مجموعات</p>`:''}
<div class="g2"><div><label><img loading="lazy" decoding="async" class=hi src="${ICO.wt}" alt="">الوزن (كجم)</label><input type="number" inputmode="decimal" min="0" step=".5" value="${esc(W.w)}" placeholder="${last&&last.weight?last.weight:'0'}" oninput="W.w=this.value"></div><div><label>التكرارات</label><input type="number" inputmode="numeric" min="1" value="${esc(W.r)}" oninput="W.r=this.value"></div></div>
<label>الراحة بين المجموعات</label><div class="chips">${[60,90,120,150].map(n=>`<button class="chip ${W.rest==n?'on':''}" onclick="W.rest=${n};render()">${n} ث</button>`).join('')}</div>
<div id="wk-cd" style="font-family:Lalezar,Cairo;font-size:54px;text-align:center;line-height:1.2">${W.left>0?W.left:'—'}</div><div class="pbar"><i id="wk-bar" style="width:${W.tot?Math.max(0,W.left)/W.tot*100:0}%"></i></div>
<button class="btn" onclick="wkLog()">✅ سجّل المجموعة وابدأ الراحة</button><div class="qa" style="margin-top:8px"><button class="btn s" onclick="wkSkip()"><img loading="lazy" decoding="async" class=hi src="${ICO.skip}" alt="">تخطي الراحة</button><button class="btn s" onclick="W.sets.pop();render()"><img loading="lazy" decoding="async" class=hi src="${ICO.undo}" alt="">تراجع</button></div>
${W.sets.length?`<div style="margin-top:10px">${W.sets.map((s,j)=>`<div class="task"><span>${j+1}. ${HOME[s.i][1]}</span><b>${s.w?s.w+' كجم × ':''}${s.r}</b></div>`).join('')}</div><button class="btn" style="background:#22c55e" onclick="wkFinish()">🏁 إنهاء التمرين</button>`:''}</div>
${done}<div class="card"><h2>🗺️ خريطة عضلاتك آخر 7 أيام</h2>${codes.length?musSvg(codes):'<p class="note">لسه ما سجلتش تمرين الأسبوع ده. سجّل تمرين وهتلاقي العضلات اللي اشتغلت بتنوّر هنا.</p>'}${codes.length&&miss.length?`<p class="note">عضلات منسية الأسبوع ده:</p><div class="chips">${miss.map(x=>`<span class="chip on">${x}</span>`).join('')}</div>`:codes.length?'<p class="note">ما فيش عضلة رئيسية منسية الأسبوع ده 👏</p>':''}</div>`}


const CHAMP_DATA={
 cbum:{name:'Chris Bumstead',ar:'كريس بامستيد',sub:'Classic Physique',muscle:'صدر',days:[
  ['اليوم 1 — صدر وكتف أمامي وترايسبس',[['ضغط صدر دمبل مائل','3 × 8–12'],['ضغط صدر ماكينة','3 × 10–12'],['تفتيح كيبل','2 × 12–15'],['رفرفة جانبي','3 × 12–15'],['دفع ترايسبس بالحبل','2 × 10–15']]],
  ['اليوم 2 — ظهر وبايسبس',[['سحب أمامي','3 × 8–12'],['تجديف كيبل جالس','3 × 10–12'],['سحب ذراع مستقيم','2 × 12–15'],['بايسبس دمبل','2 × 10–12']]],
  ['اليوم 3 — أرجل',[['سكوات أو هاك سكوات','3 × 8–12'],['ضغط أرجل','3 × 10–12'],['ثني خلفي','3 × 10–15'],['رفع سمانة','3 × 12–15']]],
  ['اليوم 4 — راحة أو حركة خفيفة',[]],
  ['اليوم 5 — أكتاف وذراع',[['ضغط كتف ماكينة','3 × 8–12'],['رفرفة جانبي','3 × 12–15'],['رفرفة خلفي','2 × 12–15'],['بايسبس كيبل','2 × 10–15'],['ترايسبس كيبل','2 × 10–15']]],
  ['اليوم 6 — أرجل وتركيز خلفي',[['رفعة رومانية خفيفة بتكنيك مضبوط','3 × 8–10'],['ثني خلفي','3 × 10–15'],['اندفاع ثابت','2 × 10 لكل رجل'],['سمانة','3 × 12–15']]],['اليوم 7 — راحة',[]]
 ]},
 ronnie:{name:'Ronnie Coleman',ar:'روني كولمان',sub:'8x Mr. Olympia',muscle:'ظهر',days:[
  ['اليوم 1 — ظهر وبايسبس',[['سحب أمامي','3 × 8–12'],['تجديف مدعوم الصدر','3 × 8–12'],['سحب كيبل','2 × 10–12'],['بايسبس دمبل','2 × 10–12']]],
  ['اليوم 2 — صدر وترايسبس',[['ضغط صدر ماكينة','3 × 8–12'],['ضغط مائل دمبل','3 × 8–12'],['تفتيح صدر','2 × 12–15'],['ترايسبس حبل','2 × 10–15']]],
  ['اليوم 3 — أرجل',[['ضغط أرجل','3 × 10–12'],['سكوات صندوق حسب القدرة','3 × 8–10'],['ثني خلفي','3 × 10–15'],['سمانة','3 × 12–15']]],
  ['اليوم 4 — راحة',[]],
  ['اليوم 5 — أكتاف وذراع',[['ضغط كتف','3 × 8–12'],['رفرفة جانبي','3 × 12–15'],['بايسبس كيبل','2 × 10–12'],['ترايسبس كيبل','2 × 10–12']]],
  ['اليوم 6 — جسم كامل خفيف وتقنية',[['سحب أمامي خفيف','2 × 12'],['ضغط صدر خفيف','2 × 12'],['ضغط أرجل خفيف','2 × 12'],['تمارين جذع','2 جولات']]],['اليوم 7 — راحة',[]]
 ]},
 sam:{name:'Sam Sulek',ar:'سام سوليك',sub:'Bodybuilding Training Style',muscle:'كتف',days:[
  ['اليوم 1 — صدر',[['ضغط صدر مائل','3 × 8–12'],['ضغط صدر ماكينة','3 × 10–12'],['تفتيح كيبل','2 × 12–15']]],
  ['اليوم 2 — ظهر',[['سحب أمامي','3 × 8–12'],['تجديف مدعوم','3 × 10–12'],['سحب كيبل','2 × 12']]],
  ['اليوم 3 — أكتاف وذراع',[['ضغط كتف','3 × 8–12'],['رفرفة جانبي','3 × 12–15'],['بايسبس','2 × 10–12'],['ترايسبس','2 × 10–12']]],
  ['اليوم 4 — راحة',[]],
  ['اليوم 5 — أرجل',[['ضغط أرجل','3 × 10–12'],['ثني خلفي','3 × 10–15'],['تمديد أمامي','2 × 12–15'],['سمانة','3 × 12–15']]],['اليوم 6 — نقاط ضعف / حركة خفيفة',[['تمارين اختيارية خفيفة حسب التعافي','2 × 12']]],['اليوم 7 — راحة',[]]
 ]},
 ramy:{name:'Big Ramy',ar:'بيج رامي',sub:'Mr. Olympia 2020 & 2021',muscle:'أرجل',days:[
  ['اليوم 1 — صدر',[['ضغط صدر مائل دمبل','3 × 8–12'],['ضغط صدر ماكينة','3 × 10–12'],['تفتيح كيبل','2 × 12–15']]],
  ['اليوم 2 — ظهر',[['سحب أمامي','3 × 8–12'],['تجديف كيبل','3 × 10–12'],['سحب ذراع مستقيم','2 × 12–15']]],
  ['اليوم 3 — أكتاف',[['ضغط كتف ماكينة','3 × 8–12'],['رفرفة جانبي','3 × 12–15'],['رفرفة خلفي','2 × 12–15']]],
  ['اليوم 4 — راحة',[]],
  ['اليوم 5 — أرجل',[['ضغط أرجل','3 × 10–12'],['سكوات مناسب للمستوى','3 × 8–10'],['ثني خلفي','3 × 10–15'],['تمديد أمامي','2 × 12–15'],['سمانة','3 × 12–15']]],
  ['اليوم 6 — ذراع وبطن',[['بايسبس دمبل','2 × 10–12'],['ترايسبس حبل','2 × 10–12'],['تمرين جذع','2 جولات']]],['اليوم 7 — راحة',[]]
 ]},
 arnold:{name:'Arnold Schwarzenegger',ar:'أرنولد شوارزنيجر',sub:'7x Mr. Olympia • Classic High-Volume Style',muscle:'صدر',days:[
  ['اليوم 1 — صدر وظهر',[['ضغط صدر مائل دمبل','2 × 8–12'],['ضغط صدر ماكينة','2 × 10–12'],['سحب أمامي','2 × 8–12'],['تجديف مدعوم الصدر','2 × 10–12']]],
  ['اليوم 2 — أكتاف وذراع',[['ضغط كتف ماكينة','2 × 8–12'],['رفرفة جانبي','2 × 12–15'],['بايسبس دمبل','2 × 10–12'],['دفع ترايسبس بالحبل','2 × 10–12']]],
  ['اليوم 3 — أرجل وجذع',[['ضغط أرجل','2 × 10–12'],['ثني خلفي','2 × 10–15'],['تمديد أمامي','2 × 10–15'],['تمارين جذع','2 جولات']]],
  ['اليوم 4 — راحة أو حركة خفيفة',[]],
  ['اليوم 5 — جزء علوي خفيف',[['ضغط صدر ماكينة','2 × 10–12'],['سحب كيبل','2 × 10–12'],['رفرفة جانبي','2 × 12–15']]],
  ['اليوم 6 — حركة خفيفة حسب الاستشفاء',[['مشي مريح أو دراجة','10–20 دقيقة']]],
  ['اليوم 7 — راحة',[]]
 ]},
 mentzer:{name:'Mike Mentzer',ar:'مايك منتزر',sub:'Heavy Duty • Low-Volume Style',muscle:'تركيز',days:[
  ['اليوم 1 — جسم كامل بحجم قليل',[['ضغط صدر ماكينة','2 × 8–12'],['سحب أمامي','2 × 8–12'],['ضغط أرجل','2 × 10–12'],['رفرفة جانبي','1–2 × 12–15']]],
  ['اليوم 2 — راحة واستشفاء',[]],
  ['اليوم 3 — جسم كامل مع تنويع',[['ضغط صدر مائل دمبل','2 × 8–12'],['تجديف مدعوم الصدر','2 × 8–12'],['ثني خلفي','2 × 10–15'],['بايسبس دمبل','1–2 × 10–12']]],
  ['اليوم 4 — راحة واستشفاء',[]],
  ['اليوم 5 — جسم كامل خفيف ومنضبط',[['ضغط كتف ماكينة','2 × 8–12'],['سحب أمامي','2 × 10–12'],['ضغط أرجل','2 × 10–12'],['دفع ترايسبس بالحبل','1–2 × 10–12']]],
  ['اليوم 6 — راحة',[]],
  ['اليوم 7 — راحة',[]]
 ]}
};
const CHAMP_IMGS={'cbum':'img/e0ea22ec97.webp', 'ronnie':'img/c2d0482c05.webp', 'sam':'img/98885b3a42.webp', 'ramy':'img/44f2a99ce7.webp','arnold':'img/0199d48f0a.webp','mentzer':'img/21304f1637.webp',}
const CHAMP_BIG_IMAGES={'cbum':'img/champ-card-cbum.webp','ronnie':'img/champ-card-ronnie.webp','sam':'img/champ-card-sam.webp','ramy':'img/champ-card-ramy.webp','arnold':'img/champ-card-arnold.webp','mentzer':'img/champ-card-mentzer.webp',};
let champSelected='';
function champOpen(k){champSelected=k;tab='champions';nav();render();scrollTo(0,0)}
function champBack(){champSelected='';render();scrollTo(0,0)}
const CHAMP_EX_MAP={"ضغط صدر دمبل مائل": "بنش مائل دامبل", "ضغط صدر مائل دمبل": "بنش مائل دامبل", "ضغط مائل دمبل": "بنش مائل دامبل", "ضغط صدر مائل": "بنش مائل دامبل", "ضغط صدر ماكينة": "ضغط ماكينة صدر", "ضغط صدر خفيف": "ضغط ماكينة صدر", "تفتيح كيبل": "فلاي كابل", "تفتيح صدر": "بك ديك", "رفرفة جانبي": "رفرفة جانبي دامبل", "رفرفة خلفي": "رفرفة خلفي دامبل", "دفع ترايسبس بالحبل": "بوش داون كابل", "ترايسبس حبل": "بوش داون كابل", "ترايسبس كيبل": "بوش داون كابل", "ترايسبس": "بوش داون كابل", "سحب أمامي": "سحب أمامي واسع", "سحب أمامي خفيف": "سحب أمامي واسع", "تجديف كيبل جالس": "سحب أرضي كابل", "تجديف كيبل": "سحب أرضي كابل", "سحب كيبل": "سحب أرضي كابل", "تجديف مدعوم الصدر": "تجديف ماكينة", "تجديف مدعوم": "تجديف ماكينة", "سحب ذراع مستقيم": "سحب كابل ذراع مستقيم", "بايسبس دمبل": "بايسبس دامبل تبادل", "بايسبس كيبل": "كيرل كابل", "بايسبس": "بايسبس بار واقف", "سكوات أو هاك سكوات": "هاك سكوات", "سكوات صندوق حسب القدرة": "سكوات بار", "سكوات مناسب للمستوى": "سكوات بار", "ضغط أرجل": "ليج برس", "ضغط أرجل خفيف": "ليج برس", "ثني خلفي": "ليج كيرل ممدد", "رفع سمانة": "سمانة واقف", "سمانة": "سمانة واقف", "ضغط كتف": "ضغط كتف دامبل", "رفعة رومانية خفيفة بتكنيك مضبوط": "رومانيان ديدلفت", "اندفاع ثابت": "لانجز", "تمديد أمامي": "ليج اكستنشن"};const CHAMP_EX_GROUP={"تمارين جذع": "بطن", "تمرين جذع": "بطن", "تمارين اختيارية خفيفة حسب التعافي": "كارديو"};
function champFindEx(n){const k=String(n).trim();let x=EX.find(z=>z.n==k||String(z.en||'').toLowerCase()==k.toLowerCase());if(!x&&CHAMP_EX_MAP[k])x=EX.find(z=>z.n==CHAMP_EX_MAP[k]);return x}
function champGoExercise(n,m){const x=champFindEx(n);if(x){info(x.n,x.e);return}
 const sh=$('#sh');sh.className='sheet show';sh.innerHTML=`<h2>${esc(n)}</h2><p class="note">تفاصيل الشرح التفصيلي للتمرين ده مش متاحة حاليًا. ابحث عنه من قسم التمارين.</p><button class="btn s" onclick="$('#sh').className='sheet'">إغلاق</button>`}
function champDetailHtml(k){const a=CHAMP_DATA[k];if(!a)return championsHtml();return `<button class="btn s" onclick="champBack()">← رجوع للأبطال</button>
 <section class="card"><div class="champ-detail-top"><img loading="lazy" decoding="async" src="${CHAMP_BIG_IMAGES[k]||CHAMP_IMGS[k]||CHAMP_HOME_IMAGES[k]||''}" alt="${a.ar}"><div><span class="tag">برنامج تعليمي مستوحى</span><h2 style="margin:6px 0">${a.ar}</h2><p class="note">${a.sub}</p></div></div>
 <p class="champ-note">ده نموذج تقسيمة تدريبية للتعلّم مستوحى من أسلوب لاعب كمال الأجسام، مش جدول اللاعب الرسمي أو تأكيد لروتينه الشخصي. اختار الأوزان اللي تقدر تتحكم فيها، وسيب تكرارات احتياطية، واطلب إشراف مدرب مؤهل.</p></section>
 <div class="card"><h2>📅 تقسيمة الأسبوع</h2>${a.days.map((d,i)=>`<section class="champ-day"><h3>${d[0]}</h3>${d[1].length?d[1].map(x=>`<button class="champ-ex champ-ex-link" onclick="champGoExercise(${JSON.stringify(x[0]).replace(/"/g,'&quot;')},${JSON.stringify(a.muscle).replace(/"/g,'&quot;')})"><span>💪 ${x[0]}</span><small>${x[1]} <b>‹</b></small></button>`).join(''):'<p class="note" style="margin:0">استشفاء ونوم وحركة خفيفة حسب راحتك.</p>'}</section>`).join('')}</div>`}
function championsHtml(){
 const items=[
  ['Ronnie Coleman','8x Mr. Olympia','ronnie','ظهر'],
  ['Chris Bumstead','Classic Physique','cbum','صدر'],
  ['Big Ramy','Mr. Olympia 2021','ramy','أرجل'],
  ['Sam Sulek','Natural Bodybuilding','sam','كتف'],
  ['Arnold Schwarzenegger','7x Mr. Olympia','arnold','صدر'],
  ['Mike Mentzer','Heavy Duty • Low-Volume Style','mentzer','تركيز']
 ];
 const imgs=CHAMP_IMGS;
 return `<div class="champ-heading"><span>🏆</span><h2>أبطال كمال الأجسام</h2><span>🏆</span></div>
 <div class="champ-grid">${items.map(([name,sub,key,muscle],i)=>`<article class="champ-card champ-${i}">
  <img loading="lazy" decoding="async" src="${imgs[key]}" alt="${name}">
  <div class="champ-info"><h3>${name}</h3><p>${sub}</p>
   <button class="btn s" onclick="champOpen('${key}')">› عرض البرنامج</button>
  </div></article>`).join('')}</div>
 <div class="card champ-foot"><h2>💪 الإلهام يبدأ بالالتزام</h2><p class="note">اتعلم من أبطال اللعبة، وخلّي هدفك التقدم خطوة بخطوة بأسلوب آمن يناسب مستواك.</p></div>`;
}

/* ===== نار متحركة ===== */
/* نار متحركة — بس لو العنصر ظاهر فعلاً على الشاشة.
   الستايل بيخفي #fire (display:none)، فالكود القديم كان بيرسم ١٦٦ جراديانت كل فريم
   على كانفس مخفي وبياخد المعالج كله، فالموقع مكانش بيفتح عند ناس. */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const c=document.createElement('canvas');c.id='fire';document.body.prepend(c);
 if(getComputedStyle(c).display!=='none'){
 const x=c.getContext('2d');let W,H,ps=[];const rs=()=>{W=c.width=innerWidth;H=c.height=Math.round(innerHeight*.42)};rs();addEventListener('resize',rs);
 let last=0;
 (function lp(ts){if(document.hidden||getComputedStyle(c).display==='none')return;if(ts&&ts-last<32){requestAnimationFrame(lp);return}last=ts||0;
  x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';for(let i=0;i<2;i++)ps.push({x:Math.random()*W,y:H+10,r:22+Math.random()*34,v:1+Math.random()*2,d:(Math.random()-.5)*.8,l:1});ps=ps.filter(p=>p.l>0);for(const p of ps){p.y-=p.v;p.x+=p.d+Math.sin(p.y/25)*.5;p.l-=.012;p.r*=.992;const g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,`rgba(255,${120+p.l*100|0},40,${p.l*.33})`);g.addColorStop(1,'rgba(225,29,46,0)');x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}requestAnimationFrame(lp)})(0)
 }
}
/* عدّاد الزوار (خدمة خارجية مجانية، من غير سيرفر) */
const VNS='saidmessi-forma',VB='https://abacus.jasoncameron.dev/';
const visCall=(m,k)=>fetch(VB+m+'/'+VNS+'/'+k,{cache:'no-store'}).then(r=>r.ok?r.json():{value:0}).then(j=>+j.value||0).catch(()=>null);
function visTrack(){try{if(AUTH&&AUTH.dev)return;if(!LS.g('forma_vu',0)){LS.s('forma_vu',1);visCall('hit','visitors')}if(!sessionStorage.getItem('forma_vs')){sessionStorage.setItem('forma_vs','1');visCall('hit','visits')}}catch(e){}}
async function visLoad(){const[a,b]=await Promise.all([visCall('get','visitors'),visCall('get','visits')]);const f=(id,v)=>{const e=$('#'+id);if(e)e.textContent=v==null?'—':v.toLocaleString(LG=='en'?'en-GB':'ar-EG')};f('vu',a);f('vv',b)}
visTrack();
plansLoad();
/* ===== طبقة الترجمة الكاملة للإنجليزي ===== */
const TRX=Object.assign({},{"تحليل الجسم": "Body analysis", "قياساتك وتطورك": "Your measurements and progress", "التغذية": "Nutrition", "سعراتك ووجباتك": "Your calories and meals", "التمارين": "Workouts", "سجّل مجموعاتك": "Log your sets", "تطورك": "Your progress", "تابع تقدمك": "Track your progress", "تحليل الأكل": "Food analysis", "تقدير من الصورة": "Estimate from a photo", "موسوعة الأكل": "Food encyclopedia", "ابحث عن أي طعام": "Search any food", "تمارين الأبطال": "Champions' workouts", "اختار بطلك": "Pick your champion", "موسوعة التغذية": "Nutrition encyclopedia", "ابحث عن الأطعمة واعرف قيمها الغذائية": "Search foods and see their nutrition facts", "أضف صور التقدم وسجّل قياساتك": "Add progress photos and log your measurements", "الالتزام اليومي": "Daily consistency", "مهامك وستريك وإنجازاتك في صفحة مستقلة": "Your tasks, streak and achievements on a separate page", "اختصارات فورمة": "Forma shortcuts", "تمرين ذكي": "Smart workout", "سجل تطورك": "Progress log", "التحليل": "Analysis", "الرئيسية": "Home", "احترافي": "Pro", "المحتوى محمي": "Content protected", "فورمة": "Forma", "فورمة مش كلام… فورمة فعل": "Forma isn't talk... Forma is action", "خطة متوازنة": "Balanced plan", "خطة اقتصادية": "Budget plan", "خطة بريميوم": "Premium plan", "ميزانية ذكية": "Smart budget", "توازن وجودة": "Balance and quality", "أعلى جودة": "Top quality", "فطار": "Breakfast", "غداء": "Lunch", "سناك": "Snack", "عشاء": "Dinner", "وجبة": "Meal", "السكر الأبيض والعسل والتمر والزبيب والحلويات والعصائر، والنشويات الكتير في الوجبة الواحدة": "White sugar, honey, dates, raisins, sweets and juices, and too many starches in a single meal", "المخللات والجبنة المملحة والزيتون والبسطرمة والسجق والمعلبات المالحة (والملح متخفض للنص في كل وصفاتك)": "Pickles, salty cheese, olives, pastrami, sausages and salty canned food (and salt is halved in all your recipes)", "موسوعة فورمة الغذائية": "Forma food encyclopedia", "كل أكلك… أرقامه قدامك": "All your food... its numbers in front of you", "ابحث عن أي طعام واعرف السعرات والبروتين والكارب والدهون لكل 100 جرام، مع إمكانية حساب الكمية اللي بتاكلها.": "Search any food and see calories, protein, carbs and fat per 100 g, and calculate the amount you eat.", "الكل": "All", "بيض": "Eggs", "ألبان": "Dairy", "حبوب": "Grains", "مخبوزات": "Bakery", "نشويات": "Starches", "بقوليات": "Legumes", "مكسرات": "Nuts", "بذور": "Seeds", "لحوم": "Meat", "أسماك": "Fish", "فاكهة": "Fruit", "خضار": "Vegetables", "زيوت": "Oils", "إضافات": "Extras", "حلويات": "Sweets", "أكلات مصرية": "Egyptian dishes", "مشروبات": "Drinks", "مكملات غذائية": "Supplements", "نتائج البحث": "Search results", "صنف غذائي": "food items", "بروتين": "protein", "كارب": "carbs", "دهون": "fat", "سعرة": "kcal", "القيم الغذائية تقديرية وقد تختلف حسب النوع وطريقة التحضير. إجمالي قاعدة البيانات:": "Nutrition values are estimates and may vary by type and preparation. Total database:", "الصنف المختار": "Selected food", "اختار حجم الحصة": "Choose a serving size", "أو أدخل الكمية بالجرام": "Or enter the amount in grams", "لكل": "per", "ابحث بسهولة عن أي طعام...": "Easily search any food...", "اكتب الكمية بالجرام": "Enter the amount in grams", "محلي • خاص بجهازك": "Local • private to your device", "تسجيلات": "Entries", "وزن آخر تسجيل كجم": "Last logged weight (kg)", "ساعات نوم": "Sleep hours", "طاقة / 5": "Energy / 5", "منحنى وزنك": "Your weight curve", "سجّل وزنك في أكتر من تسجيل وهيظهر لك منحنى تطورك هنا.": "Log your weight in more than one entry and your progress curve will show here.", "تسجيل جديد": "New entry", "التاريخ": "Date", "الوزن (اختياري، كجم)": "Weight (optional, kg)", "النوم (ساعات)": "Sleep (hours)", "مستوى الطاقة من 1 إلى 5": "Energy level from 1 to 5", "اختر": "Choose", "أفضل أداء تمرين (اختياري)": "Best exercise performance (optional)", "الوزن المستخدم (كجم)": "Weight used (kg)", "عدد التكرارات": "Number of reps", "عدد أيام التمرين هذا الأسبوع": "Workout days this week", "ملاحظات اختيارية": "Optional notes", "حفظ التسجيل": "Save entry", "لسه مفيش تسجيلات. ابدأ بأول تسجيل عشان تشوف تاريخ تقدمك.": "No entries yet. Start with your first entry to see your progress history.", "تصدير سجلي كملف JSON": "Export my log as a JSON file", "مسح سجل التطور": "Clear progress log", "مؤقت الراحة": "Rest timer", "مؤقت بسيط يعمل داخل الصفحة دون اتصال.": "A simple timer that works inside the page, offline.", "ثانية": "sec", "إيقاف": "Stop", "مثال": "Example", "ضغط صدر": "Chest press", "التزمت بالتمرين وكان نومي أفضل": "I stuck to my workout and slept better", "حساب مجاني محلي": "Free local account", "ارفع الصور الأربع، ثم أدخل محيط الخصر بالسنتيمتر. قسم FORMA INBODY متاح للاستخدام من أي عمر. أدخل محيط الخصر، ثم اضغط التحليل لتحديث كل النتائج بناءً على بياناتك.": "Upload the four photos, then enter your waist circumference in centimeters. The FORMA INBODY section is available at any age. Enter your waist, then tap Analyze to update all results based on your data.", "معرض صور التقدم": "Progress photo gallery", "صورة أمامية": "Front photo", "لم تتم إضافة صورة": "No photo added", "صورة خلفية": "Back photo", "جانب اليمين": "Right side", "جانب الشمال": "Left side", "اضغط «اختيار ملف» ثم اختر الصور من معرض الصور على جهازك. الصور تبقى على هذا الجهاز والمتصفح فقط.": "Tap \"Choose file\" and pick photos from your device gallery. Photos stay on this device and browser only.", "قياسات إضافية": "Extra measurements", "محيط الخصر (سم)": "Waist circumference (cm)", "قِس حول منتصف المسافة بين أسفل الضلوع وأعلى عظمة الحوض، من غير شد شريط القياس.": "Measure around the midpoint between the bottom of the ribs and the top of the hip bone, without pulling the tape tight.", "اختيار صورة من المعرض": "Choose a photo from the gallery", "صوّر الأكل": "Photograph your food", "من الاستوديو": "From the gallery", "أبطال كمال الأجسام": "Bodybuilding champions", "عرض البرنامج": "View program", "الإلهام يبدأ بالالتزام": "Inspiration starts with commitment", "اتعلم من أبطال اللعبة، وخلّي هدفك التقدم خطوة بخطوة بأسلوب آمن يناسب مستواك.": "Learn from the sport's champions, and make your goal step-by-step progress in a safe way that fits your level.", "التمرين": "Exercise", "الوزن (كجم)": "Weight (kg)", "التكرارات": "Reps", "الراحة بين المجموعات": "Rest between sets", "ث": "s", "سجّل المجموعة وابدأ الراحة": "Log the set and start rest", "تخطي الراحة": "Skip rest", "تراجع": "Undo", "خريطة عضلاتك آخر 7 أيام": "Your muscle map, last 7 days", "لسه ما سجلتش تمرين الأسبوع ده. سجّل تمرين وهتلاقي العضلات اللي اشتغلت بتنوّر هنا.": "You haven't logged a workout this week yet. Log one and the muscles you worked will light up here.", "إلغاء": "Cancel", "إلغاء وإغلاق النافذة": "Cancel and close the window", "رجوع للأبطال": "Back to champions", "رجوع": "Back", "برنامج تعليمي مستوحى": "Inspired educational program", "تقسيمة الأسبوع": "Weekly split", "المطور": "Developer", "تسجيل الدخول": "Sign in", "اسم المستخدم": "Username", "الباسورد": "Password", "دخول للموقع": "Enter the site", "كود جهازك (ابعته للمطور مع طلب الاشتراك):": "Your device code (send it to the developer with your subscription request):", "نسخ": "Copy", "اشترك الآن": "Subscribe now", "الباقات والأسعار": "Plans and prices", "شهر": "1 month", "3 شهور": "3 months", "سنة": "1 year", "جنيه": "EGP", "انتهى الاشتراك": "Subscription ended", "انتهى اشتراكك، تواصل مع المطور للتجديد.": "Your subscription has ended. Contact the developer to renew.", "التواصل مع المطور": "Contact the developer", "الموقع مقفول لحدوث صيانة": "The site is closed for maintenance", "هنرجع بأسرع وقت، ارجع بعد شوية": "We'll be back as soon as possible, check back shortly", "دخول المطور": "Developer login", "الاسم": "Name", "دخول": "Enter", "اختصارات": "Shortcuts", "إيدك أوسع من كتفك والجسم خط مستقيم، انزل لحد ما صدرك يقرب من الأرض وادفع.": "Hands wider than your shoulders, body in a straight line; lower until your chest nears the floor, then push.", "رجلك على كرسي ثابت، بيركز على الصدر العلوي.": "Feet on a stable chair; it targets the upper chest.", "إيدك على حافة سرير أو ترابيزة، أسهل للمبتدئين.": "Hands on the edge of a bed or table; easier for beginners.", "إيدك تحت الصدر قريبين من بعض والكوع قريب من الجسم.": "Hands under your chest close together, elbows close to your body.", "نام على الأرض وادفع دمبل (أو زجاجات مياه) لفوق، والكوع يلمس الأرض في النزول.": "Lie on the floor and press a dumbbell (or water bottles) up; your elbow touches the floor on the way down.", "نام على بطنك وارفع دراعك ورجلك مع بعض وثبّت ثانيتين.": "Lie on your stomach, lift your arms and legs together and hold for two seconds.", "ميّل بضهر مستقيم واسحب الوزن ناحية الحوض وعصر لوحي الكتف.": "Hinge with a straight back, pull the weight toward your hip and squeeze your shoulder blades.", "نام تحت ترابيزة تقيلة ثابتة، امسك الحافة واسحب صدرك لفوق بجسم مستقيم.": "Lie under a sturdy heavy table, grip the edge and pull your chest up with a straight body.", "اسحب كتفك لتحت الأول وبعدين صدرك ناحية البار وانزل ببطء.": "Pull your shoulders down first, then your chest toward the bar, and lower slowly.", "وضع V مقلوب، انزل براسك ناحية الأرض بين إيديك وادفع.": "Inverted-V position; lower your head toward the floor between your hands and push.", "دمبل أو زجاجات مياه، ارفع على الجنب لمستوى الكتف بس.": "Dumbbells or water bottles; raise out to the side to shoulder level only.", "ميّل بضهر مستقيم وافتح دراعك للجانبين.": "Hinge with a straight back and open your arms out to the sides.", "اجلس على كرسي بضهر مسنود وادفع الدمبل لفوق من غير تقوس.": "Sit on a chair with back support and press the dumbbells up without arching.", "كوع ثابت جنب جسمك، اثني لفوق وعصر وانزل ببطء.": "Elbows fixed at your sides; curl up, squeeze and lower slowly.", "كف إيدك ناحية الجسم طول الحركة.": "Palms face your body throughout the movement.", "إيدك على حافة الكرسي والحوض قريب منه، انزل لحد 90° وارجع.": "Hands on the chair edge, hips close to it; lower to 90° and come back up.", "دمبل بالإيدين فوق راسك، انزله ورا راسك بكوع ثابت وافرد.": "Hold a dumbbell with both hands overhead, lower it behind your head with fixed elbows and extend.", "ميّل بضهر مستقيم، كوعك ملزوق بجسمك وافرد الدراع للخلف.": "Hinge with a straight back, elbow tucked to your body, and extend your arm backward.", "رجلك بعرض الكتف، انزل بالحوض للخلف وتحت وادفع بكامل القدم.": "Feet shoulder-width apart; sit your hips back and down and push through your whole foot.", "رجلك أوسع من الكتف وصوابعك للخارج وانزل بضهر مستقيم.": "Feet wider than your shoulders, toes out; lower with a straight back.", "خطوة كبيرة لقدام وانزل لحد 90° وادفع بالقدم الأمامية.": "Take a big step forward, lower to 90° and push through the front foot.", "رجلك الخلفية على كرسي وانزل بتحكم.": "Back foot on a chair; lower with control.", "نام على ضهرك والركب مثنية، ارفع الحوض وعصر الأرداف.": "Lie on your back with knees bent, lift your hips and squeeze your glutes.", "ركبة مثنية بسيط، ادفع الحوض للخلف بضهر مستقيم لحد ما تحس بتمدد الخلفي.": "Slightly bent knees; push your hips back with a straight back until you feel a hamstring stretch.", "اطلع على كرسي ثابت بقدم واحدة وادفع بالكعب.": "Step onto a stable chair with one foot and drive through the heel.", "ضهرك على الحيطة والركبة 90° وثبّت.": "Back against the wall, knees at 90°, and hold.", "ارفع كعبك لأقصى ما تقدر وانزل لتمدد كامل (ممكن على درجة سلم).": "Raise your heels as high as you can and lower to a full stretch (you can use a stair step).", "لف العمود الفقري وقرّب القفص الصدري من الحوض مع زفير.": "Curl your spine and bring your ribcage toward your hips as you exhale.", "نام وارفع رجلك مفرودة وأسفل ضهرك ملزوق بالأرض.": "Lie down and raise your straight legs with your lower back pressed to the floor.", "على الساعدين والجسم خط مستقيم وشد البطن.": "On your forearms, body in a straight line, abs tight.", "ارفع الحوض لحد ما الجسم يبقى مستقيم.": "Lift your hips until your body is in a straight line.", "اجلس بميل للخلف ولف الجذع لكل جانب بتحكم.": "Sit leaning back and rotate your torso to each side with control.", "من وضع البلانك العالي اسحب ركبة بعد التانية لصدرك.": "From a high plank, drive one knee after the other toward your chest.", "شنطتين تقال وامشي بضهر مستقيم وكتف للخلف.": "Hold two heavy bags and walk with a straight back and shoulders back.", "اسند ساعدك على فخدك وحرّك الرسغ لفوق ببطء.": "Rest your forearm on your thigh and move your wrist up slowly.", "نطات مع فتح وقفل الدراع والرجل بإيقاع ثابت.": "Jumps opening and closing your arms and legs in a steady rhythm.", "نطات صغيرة على مشط القدم والرسغ هو اللي بيلف الحبل.": "Small jumps on the balls of your feet; your wrists turn the rope.", "انزل ضغط، ارجع بالرجل وانط لفوق.": "Drop into a push-up, kick your feet back in and jump up.", "جري في المكان برفع الركبة لمستوى الحوض.": "Run in place, lifting your knees to hip level.", "وزّع البروتين على وجباتك طول اليوم بدل وجبة واحدة كبيرة.": "Spread your protein across your meals through the day instead of one big meal.", "النوم من 7 إلى 9 ساعات بيأثر على التعافي والجوع أكتر مما تتخيل.": "Sleeping 7 to 9 hours affects recovery and hunger more than you think.", "زوّد الوزن أو التكرارات شوية كل أسبوع، ده أساس التقدم.": "Add a little weight or reps each week; that's the basis of progress.", "الفورم الصح أهم من الوزن التقيل.": "Good form matters more than heavy weight.", "الإحماء من 5 إلى 10 دقايق بيجهز جسمك ويقلل الإصابات.": "A 5 to 10 minute warm-up prepares your body and reduces injuries.", "الخضار والبقوليات فيها ألياف بتساعدك تشبع.": "Vegetables and legumes have fiber that helps you feel full.", "الراحة جزء من التمرين، العضلة بتتعافى وإنت بتريح.": "Rest is part of training; muscles recover while you rest.", "الثبات أهم من الكمال، يوم متعثر مش آخر الدنيا.": "Consistency beats perfection; one bad day isn't the end of the world.", "قيس وزنك في نفس الوقت وبنفس الظروف عشان الرقم يبقى مقارن.": "Weigh yourself at the same time and under the same conditions so the numbers are comparable.", "وجبة فيها كارب قبل التمرين بساعة أو اتنين بتدّيك طاقة.": "A meal with carbs one or two hours before training gives you energy.", "سجّل أوزانك في كل تمرين، اللي بتقيسه بيتحسن.": "Log your weights every workout; what you measure improves.", "ابدأ بالتمارين المركبة زي السكوات والضغط قبل تمارين العزل.": "Start with compound lifts like squats and presses before isolation exercises.", "المياه مهمة للأداء والتركيز، وكوب زيادة النهاردة بيفرق.": "Water matters for performance and focus, and one extra glass today makes a difference.", "هدف النهاردة: خلّص مهام يومك كلها وزوّد السلسلة.": "Today's goal: finish all your daily tasks and extend your streak.", "بيضة صغيرة": "Small egg", "بيضة متوسطة": "Medium egg", "بيضة كبيرة": "Large egg", "بيضتان متوسطتان": "Two medium eggs", "بياض بيضة": "One egg white", "بياض بيضتين": "Two egg whites", "بياض 3 بيضات": "Three egg whites", "صفار بيضة": "One egg yolk", "صفار بيضتين": "Two egg yolks", "نصف كوب": "Half a cup", "كوب": "Cup", "مج": "Mug", "علبة صغيرة": "Small tub", "علبة متوسطة": "Medium tub", "علبة": "Tub", "3 ملاعق كبيرة": "3 tablespoons", "قطعة صغيرة": "Small piece", "شريحة": "Slice", "قطعة متوسطة": "Medium piece", "طبق صغير": "Small plate", "طبق متوسط": "Medium plate", "ربع كوب": "Quarter cup", "ربع رغيف": "Quarter loaf", "نصف رغيف": "Half loaf", "رغيف متوسط": "Medium loaf", "رغيف كبير": "Large loaf", "رغيف": "Loaf", "شريحتان": "Two slices", "نصف كوب حبوب": "Half cup of grains", "كوز متوسط بدون قلب": "Medium cob, no core", "حبة صغيرة": "Small piece (one)", "حبة متوسطة": "Medium piece (one)", "حبة كبيرة": "Large piece (one)", "طبق شوربة متوسط": "Medium soup bowl", "4 ملاعق كبيرة": "4 tablespoons", "قرص صغير": "Small disc", "قرص متوسط": "Medium disc", "3 أقراص متوسطة": "3 medium discs", "ملعقة كبيرة": "Tablespoon", "قبضة يد صغيرة": "Small handful", "10 حبات": "10 pieces", "20 حبة": "20 pieces", "قبضة صغيرة": "Small fistful", "قطعة كبيرة": "Large piece", "كف اليد تقريبًا": "About a palm", "ورك متوسط بدون عظم": "Medium boneless thigh", "وركان متوسطان": "Two medium thighs", "نصف علبة مصفاة": "Half a drained can", "علبة صغيرة مصفاة": "Small drained can", "علبة متوسطة مصفاة": "Medium drained can", "سمكة صغيرة صافي لحم": "Small fish, flesh only", "سمكة متوسطة صافي لحم": "Medium fish, flesh only", "سمكة كبيرة صافي لحم": "Large fish, flesh only", "10 حبات متوسطة": "10 medium pieces", "15 حبة متوسطة": "15 medium pieces", "نصف موزة": "Half a banana", "موزة صغيرة": "Small banana", "موزة متوسطة": "Medium banana", "موزة كبيرة": "Large banana", "تفاحة صغيرة": "Small apple", "تفاحة متوسطة": "Medium apple", "تفاحة كبيرة": "Large apple", "برتقالة صغيرة": "Small orange", "برتقالة متوسطة": "Medium orange", "برتقالة كبيرة": "Large orange", "نصف ثمرة متوسطة": "Half a medium fruit", "كوب مكعبات": "Cup of cubes", "ثمرة متوسطة صافي": "Medium fruit, flesh only", "تمرة صغيرة": "Small date", "تمرة مجدول كبيرة": "Large medjool date", "3 تمرات صغيرة": "3 small dates", "حبة": "One piece", "5 حبات": "5 pieces", "ثمرة صغيرة": "Small fruit", "ثمرة متوسطة": "Medium fruit", "شريحة متوسطة": "Medium slice", "ثمرة كبيرة": "Large fruit", "ملعقة صغيرة": "Teaspoon", "كوب صغير": "Small cup", "طبق كبير": "Large plate", "5 صوابع متوسطة": "5 medium fingers", "10 صوابع": "10 fingers", "3 حبات": "3 pieces", "ساندوتش صغير": "Small sandwich", "ساندوتش متوسط": "Medium sandwich", "طبق بدون عيش": "Plate without bread", "قطعة": "Piece", "قطعتان": "Two pieces", "كوب متوسط": "Medium cup", "سكوب": "Scoop", "حصة كاملة": "Full serving", "نصف حصة": "Half serving", "بيتزا جبنة": "Cheese pizza", "بيتزا لحوم/بيبروني": "Meat/pepperoni pizza", "بيتزا خضار": "Veggie pizza", "برجر لحمة": "Beef burger", "ساندوتش": "Sandwich", "ساندوتش كريسبي": "Crispy chicken sandwich", "شاورما فراخ": "Chicken shawarma", "شاورما لحمة": "Beef shawarma", "هوت دوج": "Hot dog", "بطاطس مقلية": "French fries", "فراخ مقلية": "Fried chicken", "فراخ مشوية": "Grilled chicken", "ستيك لحمة مشوي": "Grilled beef steak", "سمك مشوي": "Grilled fish", "مكرونة بالصلصة": "Pasta with sauce", "طبق": "Plate", "مكرونة بشاميل": "Béchamel pasta", "كشري": "Koshari", "فول بالزيت": "Fava beans with oil", "طعمية في عيش": "Falafel sandwich", "فطير مشلتت": "Mesheltet flaky pastry", "فطيرة": "Pie", "سلطة": "Salad", "بان كيك": "Pancakes", "دونات": "Donut", "كيك/حلويات": "Cake/sweets", "آيس كريم": "Ice cream", "شوكولاتة": "Chocolate", "لوح": "Bar", "بيتزا عجينة رقيقة بخضار": "Thin-crust veggie pizza", "بيتزا دجاج عجينة رقيقة": "Thin-crust chicken pizza", "بيتزا خضار عجينة رقيقة وجبنة خفيفة": "Thin-crust veggie pizza with light cheese", "برجر مشوي بنص عيش": "Grilled burger with half a bun", "ساندوتش دجاج مشوي": "Grilled chicken sandwich", "شاورما فراخ بدون عيش مع سلطة": "Chicken shawarma without bread, with salad", "ساندوتش صدر فراخ": "Chicken breast sandwich", "بطاطس مشوية بالفرن": "Oven-baked potatoes", "فراخ مشوية بالفرن": "Oven-roasted chicken", "صدر فراخ مشوي": "Grilled chicken breast", "ستيك لحمة قليلة الدهن": "Lean beef steak", "جمبري مشوي": "Grilled shrimp", "مكرونة قمح كامل بصلصة خفيفة": "Whole-wheat pasta with light sauce", "مكرونة بصلصة وفراخ مشوية": "Pasta with sauce and grilled chicken", "كشري بتقلية أقل وصلصة خفيفة": "Koshari with less frying and light sauce", "فول بليمون وزيت قليل": "Fava beans with lemon and little oil", "طعمية مشوية بالفرن في عيش بلدي": "Oven-baked falafel in baladi bread", "فطيرة رقيقة بجبنة قريش": "Thin pie with cottage cheese", "سلطة بروتين (تونة أو فراخ)": "Protein salad (tuna or chicken)", "بان كيك شوفان بزبادي": "Oat pancakes with yogurt", "كوكيز شوفان صغيرة": "Small oat cookies", "كيك شوفان بالزبادي": "Oat and yogurt cake", "زبادي مثلج": "Frozen yogurt", "موزة مع ملعقة زبدة فول سوداني": "Banana with a spoon of peanut butter", "غنية بالبروتين": "High in protein", "بروتين معقول": "Decent protein", "بروتين قليل": "Low in protein", "دهون عالية": "High in fat", "دهون متوسطة": "Moderate fat", "سعراتها مركزة": "Calorie-dense", "خفيفة السعرات": "Light in calories", "ممتازة": "Excellent", "كويسة": "Good", "عادية": "Average", "تقيلة": "Heavy", "تقييم الوجبة:": "Meal rating:", "توأم الوجبة:": "Meal twin:", "بتوفر حوالي": "saves about", "بتزيد حوالي": "adds about", "نفس السعرات تقريبًا": "about the same calories", "جم بروتين": "g protein", "جم بروتين أقل": "g less protein", "كريس بامستيد": "Chris Bumstead", "روني كولمان": "Ronnie Coleman", "بيج رامي": "Big Ramy", "سام سوليك": "Sam Sulek", "صدر وكتف أمامي وترايسبس": "Chest, front delts and triceps", "ضغط صدر دمبل مائل": "Incline dumbbell chest press", "ضغط صدر ماكينة": "Machine chest press", "تفتيح كيبل": "Cable fly", "رفرفة جانبي": "Lateral raise", "دفع ترايسبس بالحبل": "Rope triceps pushdown", "ظهر وبايسبس": "Back and biceps", "سحب أمامي": "Lat pulldown", "تجديف كيبل جالس": "Seated cable row", "سحب ذراع مستقيم": "Straight-arm pulldown", "بايسبس دمبل": "Dumbbell biceps curl", "سكوات أو هاك سكوات": "Squat or hack squat", "ضغط أرجل": "Leg press", "ثني خلفي": "Hamstring curl", "رفع سمانة": "Calf raise", "راحة أو حركة خفيفة": "Rest or light movement", "استشفاء ونوم وحركة خفيفة حسب راحتك.": "Recovery, sleep and light movement as you feel comfortable.", "أكتاف وذراع": "Shoulders and arms", "ضغط كتف ماكينة": "Machine shoulder press", "رفرفة خلفي": "Rear delt fly", "بايسبس كيبل": "Cable biceps curl", "ترايسبس كيبل": "Cable triceps", "أرجل وتركيز خلفي": "Legs with a posterior focus", "رفعة رومانية خفيفة بتكنيك مضبوط": "Light Romanian deadlift with strict technique", "اندفاع ثابت": "Static lunge", "لكل رجل": "per leg", "سمانة": "Calves", "راحة": "Rest", "تجديف مدعوم الصدر": "Chest-supported row", "سحب كيبل": "Cable pull", "صدر وترايسبس": "Chest and triceps", "ضغط مائل دمبل": "Incline dumbbell press", "تفتيح صدر": "Chest fly", "ترايسبس حبل": "Rope triceps", "سكوات صندوق حسب القدرة": "Box squat within your ability", "ضغط كتف": "Shoulder press", "جسم كامل خفيف وتقنية": "Light full body and technique", "سحب أمامي خفيف": "Light lat pulldown", "ضغط صدر خفيف": "Light chest press", "ضغط أرجل خفيف": "Light leg press", "تمارين جذع": "Core exercises", "جولات": "rounds", "ضغط صدر مائل": "Incline chest press", "تجديف مدعوم": "Supported row", "تمديد أمامي": "Front extension", "نقاط ضعف / حركة خفيفة": "Weak points / light movement", "تمارين اختيارية خفيفة حسب التعافي": "Optional light exercises depending on recovery", "ضغط صدر مائل دمبل": "Incline dumbbell chest press", "تجديف كيبل": "Cable row", "سكوات مناسب للمستوى": "Squat suited to your level", "ذراع وبطن": "Arms and abs", "تمرين جذع": "Core exercise", "مفيش وصفة مناسبة لحالتك في الخانة دي — استشر أخصائي تغذية": "No suitable recipe for your condition in this slot — consult a nutritionist", "سكر (السكري)": "Diabetes", "ضغط مرتفع": "High blood pressure", "القلب والكوليسترول": "Heart / cholesterol", "المقليات والسمنة والكبدة والأحشاء واللحوم المصنعة والجبن الدسمة والقشطة": "Fried food, ghee, liver, organ meats, processed meats, fatty cheese and cream", "الكلى": "Kidney disease", "الأكل المالح والمصنع والكبدة والأكلات الغنية بالبوتاسيوم (موز، بطاطس، صلصة طماطم كتير، أفوكادو، تمر، سبانخ) — اتبع تعليمات دكتور الكلى": "Salty and processed food, liver and potassium-rich foods (bananas, potatoes, lots of tomato sauce, avocado, dates, spinach) — follow your kidney doctor's instructions", "النقرس (حمض يوريك)": "Gout (uric acid)", "الكبدة والأحشاء والسردين والماكريل والجمبري والمأكولات البحرية": "Liver, organ meats, sardines, mackerel, shrimp and seafood", "كبد دهني": "Fatty liver", "المقليات والسكريات والسمنة والدهون المشبعة واللحوم المصنعة": "Fried food, sugars, ghee, saturated fats and processed meats", "قولون عصبي": "IBS", "البقوليات (فول/عدس/حمص) والكرنب والقرنبيط والبصل بكمية كبيرة والمقليات والحار": "Legumes (fava/lentils/chickpeas), cabbage, cauliflower, large amounts of onion, fried and spicy food", "حموضة / ارتجاع": "Acid reflux", "المقليات والحار والطماطم والبصل بكمية والحمضيات والدهون العالية": "Fried and spicy food, tomatoes, onions in quantity, citrus and high-fat food", "حساسية اللاكتوز": "Lactose intolerance", "اللبن والزبادي والجبن والقشطة والزبدة": "Milk, yogurt, cheese, cream and butter", "حساسية الجلوتين (سيلياك)": "Celiac / gluten", "القمح والعيش والمكرونة والشوفان والفريك والبرغل والشعرية": "Wheat, bread, pasta, oats, freekeh, bulgur and vermicelli", "أنيميا الفول": "Favism", "الفول والطعمية والبيصارة وأي أكل فيه فول": "Fava beans, falafel, bessara and any food containing fava beans", "أنيميا نقص حديد": "Iron-deficiency anemia", "(مفيش ممنوعات — بنقدملك وجبات أغنى بالحديد: كبدة، لحمة، عدس، ملوخية، سبانخ)": "(No restrictions — we give you iron-richer meals: liver, meat, lentils, molokhia, spinach)", "مفيش ممنوعات — بنقدملك وجبات أغنى بالحديد: كبدة، لحمة، عدس، ملوخية، سبانخ": "No restrictions — we give you iron-richer meals: liver, meat, lentils, molokhia, spinach", "حساسية مكسرات وفول سوداني": "Nut allergy", "الفول السوداني واللوز والجوز والكاجو والفستق": "Peanuts, almonds, walnuts, cashews and pistachios", "حساسية البيض": "Egg allergy", "البيض بكل أشكاله": "Eggs in all forms", "حساسية سمك وبحريات": "Fish / seafood allergy", "الأسماك والجمبري والكاليماري": "Fish, shrimp and calamari", "حساسية سمسم وطحينة": "Sesame allergy", "الطحينة والحمص بالطحينة وبابا غنوج": "Tahini, hummus with tahini and baba ghanoush", "حالة صحية أو حساسية؟": "Health condition or allergy?", "اختياري": "optional", "اختار اللي ينطبق عليك (ممكن أكتر من واحدة). هنشيل من خطتك أي أكل ممنوع عليك وهنظبط السكر والملح.": "Pick whatever applies. Restricted foods are removed from your plan and sugar/salt are tuned.", "حدودك اليومية للصحة الكاملة": "Your daily limits for complete health", "سكر مضاف": "Added sugar", "ألياف": "Fiber", "الملح": "Salt", "صوديوم": "sodium", "مجم": "mg", "الملح في كل وصفاتك متخفض للنص": "Salt is halved in all your recipes", "وصفاتك بملح خفيف": "Your recipes use light salt", "جم سكر": "g sugar", "جم ملح": "g salt", "جم ألياف": "g fiber", "اتشال من خطتك": "Removed from your plan", "التطبيق إرشادي ومش بديل عن الطبيب أو أخصائي التغذية": "The app is guidance only, not a substitute for your doctor or nutritionist", "تفاصيل التغذية": "Nutrition details", "خطتك اليومية وأرقامك الغذائية": "Your daily plan and numbers", "سعرات": "Calories", "احتياج المياه التقديري": "Estimated water needs", "لتر يوميًا": "liters daily", "وجباتك": "Your meals", "إجمالي اليوم": "Day total", "الوجبات بتتغير كل يوم وكل أسبوع، وبتتظبط على سعراتك وحالتك": "Meals change every day and every week, tuned to your calories and condition", "غيّر أي وجبة": "Swap any meal", "جدول أسبوع كامل": "Full weekly plan", "مكتبة الوصفات": "Recipe library", "مناسبين لك": "suitable for you", "افتح موسوعة فورمة الغذائية": "Open the Forma food encyclopedia", "وصفات طبقتك": "Recipes for your plan", "مقاسة على سعراتك وحالتك": "sized for your calories and condition", "مفيش وصفات مناسبة لحالتك هنا": "No suitable recipes for your condition here", "رجوع للتغذية": "Back to nutrition", "حد السكر المضاف": "Added sugar limit", "جم والملح": "g and salt", "جم يوميًا": "g daily", "شرح التمارين: العضلات": "Exercise guide: muscles", "طريقة الأداء": "How to perform", "الأخطاء الشائعة": "Common mistakes", "خضروات": "Vegetables", "فواكه": "Fruits", "حسابات": "Calculations", "تنشيف": "Cutting", "تضخيم": "Bulking", "ثبات": "Maintenance", "محدودة": "Limited", "متوسطة": "Medium", "مرتفعة": "High", "مبتدئ": "Beginner", "متوسط": "Intermediate", "متقدم": "Advanced", "ذكر": "Male", "أنثى": "Female", "السبت": "Saturday", "الأحد": "Sunday", "الإثنين": "Monday", "الثلاثاء": "Tuesday", "الأربعاء": "Wednesday", "الخميس": "Thursday", "الجمعة": "Friday", "استوديو تطور فورمة: سجل محلي بدون تخمين نسب الدهون أو العضلات": "Forma progress studio: a local log without guessing body-fat or muscle percentages", "معرض صور التقدم - أربع زوايا، تخزين محلي بعد تصغير الصورة": "Progress photo gallery - four angles, stored locally after resizing", "حذف الصورة": "Delete photo", "اختار صورة فقط": "Pick an image only", "مساحة التخزين غير كافية. احذف صورة قديمة وجرب صورة أصغر.": "Not enough storage. Delete an old photo and try a smaller one.", "ارفع الصور الأربع الأول:": "Upload the four photos first:", "احفظ بيانات العميل الأول من صفحة الملف الشخصي.": "Save your profile data first from the profile page.", "اكتب محيط الخصر بالسنتيمتر (من": "Enter your waist circumference in cm (from", "إلى": "to", "راجع السن والطول والوزن في الملف الشخصي.": "Check your age, height and weight in your profile.", "تقدير حسابي تجريبي يعتمد على الطول ومحيط الخصر والنوع. المعادلة ليست معتمدة لتقييم الأطفال، ولا تمثل قياس جهاز": "An experimental calculated estimate based on height, waist and sex. The formula is not validated for assessing children and is not a device measurement", "تقرير": "Report", "الصور المستلمة": "Photos received", "العمر": "Age", "الطول (سم)": "Height (cm)", "النوع:": "Sex:", "محيط الخصر:": "Waist:", "سم": "cm", "مؤشر كتلة الجسم": "Body mass index", "مؤشر حسابي من الطول والوزن، وليس قياسًا مباشرًا للدهون.": "A calculated index from height and weight, not a direct fat measurement.", "نسبة الخصر إلى الطول": "Waist-to-height ratio", "مؤشر حسابي يتغير مباشرةً مع تغيير محيط الخصر أو الطول.": "A calculated index that changes directly with waist or height.", "نسبة الدهون التقديرية": "Estimated body-fat percentage", "كتلة الدهون التقديرية:": "Estimated fat mass:", "كجم": "kg", "الكتلة الخالية من الدهون": "Lean mass", "تقدير حسابي يشمل العضلات والماء والعظام والأعضاء.": "A calculated estimate including muscle, water, bone and organs.", "نسبة العضلات التقديرية": "Estimated muscle percentage", "كتلة عضلية تقريبية:": "Approximate muscle mass:", "كجم. مؤشر حسابي تقريبي وليس قياسًا مباشرًا للعضلات.": "kg. An approximate calculated index, not a direct muscle measurement.", "نسبة الماء التقديرية": "Estimated water percentage", "كمية ماء تقديرية:": "Estimated water amount:", "كجم. لا تمثل قياسًا مباشرًا لماء الجسم.": "kg. Not a direct measurement of body water.", "طريقة تقدير الدهون:": "Fat estimation method:", "تنبيه: كل النسب أرقام تقديرية تجريبية وليست قياس": "Notice: all percentages are experimental estimates, not a measurement", "أو تشخيصًا طبيًا. معادلة الخصر والطول غير معتمدة لتقييم الأطفال، كما أن نسب العضلات والماء مشتقة حسابيًا وليست قياسات مباشرة. لا تستخدم النتائج لاتخاذ قرارات صحية للأطفال أو المراهقين.": "or a medical diagnosis. The waist-to-height formula is not validated for children, and muscle and water percentages are derived by calculation, not measured directly. Do not use the results for health decisions for children or teenagers.", "طباعة التقرير / حفظ": "Print report / Save", "ارفع الصور الأربع، ثم أدخل محيط الخصر بالسنتيمتر. قسم": "Upload the four photos, then enter your waist circumference in centimeters. The", "متاح للاستخدام من أي عمر. أدخل محيط الخصر، ثم اضغط التحليل لتحديث كل النتائج بناءً على بيانات الملف الشخصي والقياسات.": "section is available at any age. Enter your waist, then tap Analyze to update all results based on your profile data and measurements.", "سجّلت وزن واحد. سجّل وزنك مرة تانية عشان يظهر المنحنى.": "You logged one weight. Log your weight again so the curve appears.", "وزنك ثابت من أول تسجيل": "Your weight is unchanged since the first entry", "نزلت": "You lost", "زودت": "You gained", "كجم من أول تسجيل": "kg since the first entry", "شارة: بداية نزول": "Badge: weight-loss start", "شارة: بداية تضخيم": "Badge: bulking start", "شارة: ثبات": "Badge: steady", "الخط المتقطع هو وزنك في أول تسجيل.": "The dashed line is your weight at the first entry.", "محلي": "Local", "خاص بجهازك": "private to your device", "طاقة": "Energy", "مستوى الطاقة من": "Energy level from", "الوزن:": "Weight:", "النوم:": "Sleep:", "ساعة": "h", "الطاقة:": "Energy:", "التمرين:": "Workout:", "تكرار": "reps", "تصدير سجلي كملف": "Export my log as a file", "اختار التاريخ الأول": "Pick the date first", "مساحة التخزين على الجهاز ممتلئة. صدّر سجلك وامسح بعض التسجيلات.": "Device storage is full. Export your log and delete some entries.", "متأكد إنك عايز تمسح سجل التطور من الجهاز؟": "Are you sure you want to clear your progress log from this device?", "استوديو فورمة: تحليل الوجبات": "Forma studio: meal analysis", "يوميات الأكل": "Food diary", "سجل التمرين": "Workout log", "اكتب اسم التمرين الأول": "Enter the exercise name first", "اختار صورة بصيغة صورة عادية": "Pick a regular image format", "مش قادر أفتح الصورة": "Can't open the image", "تحليل الأكل التقديري: محلي بالكامل، من غير ذكاء اصطناعي": "Estimated food analysis: fully local, no AI", "إيموجي": "Emoji", "وحدة الحصة": "Serving unit", "وزن الوحدة بالجرام": "Unit weight in grams", "قيم تقريبية": "Approximate values", "صغير": "Small", "وسط": "Medium", "كبير": "Large", "خفيف": "Light", "عادي": "Regular", "دسم": "Rich", "تحليل الصورة (تقديري)": "Photo analysis (estimated)", "بروتين (جم)": "Protein (g)", "كارب (جم)": "Carbs (g)", "دهون (جم)": "Fat (g)", "اتضافت ليوميات النهاردة": "Added to today's diary", "ضيفها ليوميات الأكل": "Add to food diary", "اختار الصنف والكمية": "Choose the item and amount", "الكمية": "Amount", "الحجم": "Size", "الدسامة": "Richness", "صورة الوجبة": "Meal photo", "الجيم": "Gym", "البيت": "Home", "اختار العضلة اللي عايز تتمرن عليها": "Pick the muscle you want to train", "كل العضلات": "All muscles", "تقييم الوجبة": "Meal rating", "توأم الوجبة": "Meal twin", "التعرف التلقائي": "Auto-detect", "بحاول أتعرف على الأكل من الصورة...": "Trying to recognize the food from the photo...", "تقصد": "Do you mean", "؟": "?", "أيوه، هو ده": "Yes, that's it", "لأ، هختار بنفسي": "No, I'll choose myself", "خريطة العضلات الأسبوعية": "Weekly muscle map", "يلا!": "Let's go!", "اكتب عدد التكرارات": "Enter the number of reps", "سجّل مجموعة واحدة على الأقل": "Log at least one set", "ملخص تمرينك": "Your workout summary", "كجم إجمالي": "kg total", "رقم قياسي جديد:": "New record:", "اتسجّل التمرين في سجلك. حاول تكسر رقمك في المرة الجاية.": "Your workout was logged. Try to beat your number next time.", "آخر مرة:": "Last time:", "إنهاء التمرين": "Finish workout", "خريطة عضلاتك آخر": "Your muscle map, last", "عضلات منسية الأسبوع ده:": "Forgotten muscles this week:", "ما فيش عضلة رئيسية منسية الأسبوع ده": "No major muscle forgotten this week", "ده نموذج تقسيمة تدريبية للتعلّم مستوحى من أسلوب لاعب كمال الأجسام، مش جدول اللاعب الرسمي أو تأكيد لروتينه الشخصي. اختار الأوزان اللي تقدر تتحكم فيها، وسيب تكرارات احتياطية، واطلب إشراف مدرب مؤهل.": "This is an educational training split inspired by the bodybuilder's style, not the athlete's official schedule or a confirmation of his personal routine. Choose weights you can control, leave reps in reserve, and ask a qualified coach to supervise.", "تمارين البيت": "Home workouts", "المجموعات والعدات": "Sets and reps", "الأداء": "Form", "خريطة العضلة المستهدفة": "Target muscle map", "العضلة المستهدفة": "Target muscle", "أمامي": "Anterior", "دقيقة": "min", "ساعات": "hours", "مهام النهاردة": "Today's tasks", "المياه": "Water", "حذف": "Delete", "كلمة المرور": "Password", "بيانات الدخول بتوصلك من بوت تليجرام بعد ما الأدمن يوافق على اشتراكك.": "Your login details arrive from the Telegram bot after the admin approves your subscription.", "اشتراكك انتهى. هنحوّلك لبوت تليجرام للتجديد...": "Your subscription has ended. We'll take you to the Telegram bot to renew...", "اسم المستخدم أو كلمة المرور غلط": "Wrong username or password", "مفيش اتصال بالسيرفر، جرب تاني": "No connection to the server, try again", "سجّل دخولك من جديد": "Sign in again", "انتهت الجلسة أو تم الدخول من جهاز تاني": "The session ended or you signed in from another device", "الحساب ده موقوف، تواصل مع المطور": "This account is suspended, contact the developer", "جاري التحقق...": "Verifying...", "محاولات كتير، استنى شوية وجرب تاني": "Too many attempts, wait a bit and try again", "تسجيل الخروج": "Sign out", "تواصل مع المطور": "Contact the developer", "اشتراكك ينتهي:": "Your subscription ends:", "الباسورد ده قديم، استخدم الباسورد الجديد": "This password is old, use the new one", "خطأ في اسم المستخدم أو الباسورد": "Wrong username or password", "جاري تحميل التطبيق ...": "Loading the app ...", "يوم": "day", "أيام": "days", "مرات في الأسبوع": "times a week", "اشتراكاتي": "My subscriptions", "الوقت المتبقي": "Time remaining", "ينتهي في:": "Ends on:", "أكتاف": "Shoulders"});
const TRP=[
[/(\d[\d.,]*)\s*جم/g,'$1 g'],[/(\d[\d.,]*)\s*سعرة/g,'$1 kcal'],[/(\d[\d.,]*)\s*ثانية/g,'$1 sec'],[/(\d[\d.,]*)\s*كجم/g,'$1 kg'],[/(\d[\d.,]*)\s*سم/g,'$1 cm'],[/اليوم\s*(\d+)/g,'Day $1'],[/(\d+)\s*يوم/g,'$1 days'],[/(\d+)\s*تمرين/g,'$1 exercises'],[/(\d+)\s*مجموعات?/g,'$1 sets'],[/(\d+)\s*مرات?/g,'$1 times'],[/(\d+)\s*دقيقة/g,'$1 min'],[/(\d+)\s*ساعات?/g,'$1 h'],[/(\d+)\s*أسابيع|(\d+)\s*اسبوع/g,'$1 weeks'],[/(\d+)\s*صنف/g,'$1 items'],[/(\d+)\s*لتر/g,'$1 L'],[/(\d+)\s*كوب/g,'$1 cups']
];
let TRRX=null;
const AR_RX=/[؀-ۿ]/,AR_ESC=k=>k.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&');
function trBuild(){const ks=Object.keys(TRX).filter(k=>k.trim()).sort((a,b)=>b.length-a.length);TRRX=ks.length?new RegExp('(^|[^\\u0621-\\u065F\\u0670-\\u06D3])('+ks.map(AR_ESC).join('|')+')(?![\\u0621-\\u065F\\u0670-\\u06D3])','g'):null}
function trStr(s){s=String(s);if(!AR_RX.test(s))return s;let o=s;for(const [r,x] of TRP)o=o.replace(r,x);if(TRRX&&AR_RX.test(o))o=o.replace(TRRX,(m,p,k)=>p+TRX[k]);return o}
function trNode(n){const v=n.nodeValue;if(!v||!AR_RX.test(v))return;const o=trStr(v);if(o!==v){if(n.__ar===undefined)n.__ar=v;n.nodeValue=o}}
const TR_ATTR=['placeholder','title','aria-label','alt'];
function trAttrs(e){if(!e.getAttribute)return;for(const a of TR_ATTR){const v=e.getAttribute(a);if(v&&AR_RX.test(v)){const o=trStr(v);if(o!==v){(e.__atr=e.__atr||{})[a]=v;e.setAttribute(a,o)}}}}
function trTree(root){if(root.nodeType==3){trNode(root);return}if(root.nodeType!=1&&root.nodeType!=9&&root.nodeType!=11)return;if(root.nodeType==1&&/^(SCRIPT|STYLE)$/.test(root.nodeName))return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const a=[];while(n=w.nextNode()){const pn=n.parentNode;if(pn&&/^(SCRIPT|STYLE)$/.test(pn.nodeName))continue;a.push(n)}a.forEach(trNode);if(root.nodeType==1)trAttrs(root);if(root.querySelectorAll)root.querySelectorAll('[placeholder],[title],[aria-label],[alt]').forEach(trAttrs)}
function trRestore(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.__ar!==undefined){n.nodeValue=n.__ar;delete n.__ar}}document.querySelectorAll('*').forEach(e=>{if(e.__atr){for(const a in e.__atr)e.setAttribute(a,e.__atr[a]);delete e.__atr}})}
const TR_TITLE=document.title;
function trApply(){if(LG=='en'){trTree(document.body);document.title=trStr(TR_TITLE)}else{trRestore();document.title=TR_TITLE}}
const trMO=new MutationObserver(ms=>{if(LG!=='en')return;trMO.disconnect();try{for(const m of ms){if(m.type=='characterData')trNode(m.target);else m.addedNodes.forEach(x=>trTree(x))}}catch(e){}finally{trMO.observe(document.body,{childList:true,subtree:true,characterData:true})}});
trMO.observe(document.body,{childList:true,subtree:true,characterData:true});
(()=>{const _a=window.alert,_c=window.confirm;window.alert=m=>_a.call(window,LG=='en'?trStr(m):m);window.confirm=m=>_c.call(window,LG=='en'?trStr(m):m)})();

let TR_AUTO=false;
function trAuto(){if(TR_AUTO)return;TR_AUTO=true;try{
 for(const k in GN)TRX[k]=GN[k];for(const k in EQ)TRX[k]=EQ[k];for(const k in SPN)TRX[k]=SPN[k];for(const k in DN)TRX[k]=DN[k];
 EX.forEach(x=>{TRX[x.n]=x.en});HOME.forEach(h=>{TRX[h[1]]=h[2]});
 for(const k in NF_DIS){const d=NF_DIS[k];if(d.ar&&d.en)TRX[d.ar]=d.en}
 }catch(e){console.warn(e)}}

cnApply();trApply();
applyLg();nav();
(function(){
 var cached=null;try{cached=JSON.parse(localStorage.getItem('forma_cfg')||'null')}catch(e){}
 if(cached){LOGIN_ON=!!cached.login;SITE_OFF=!!cached.off;try{boot()}catch(e){}}
 Promise.race([cfgLoad(),new Promise(r=>setTimeout(r,2500))]).then(function(){
   try{localStorage.setItem('forma_cfg',JSON.stringify({login:!!LOGIN_ON,off:!!SITE_OFF}))}catch(e){}
   if(!cached||!!cached.login!==!!LOGIN_ON||!!cached.off!==!!SITE_OFF){try{boot()}catch(e){}}
 });
})();

// أضف زر «إلغاء» تلقائياً لكل نافذة تفاصيل/إعدادات، ويغلق النافذة دون حذف البيانات.
(function(){
 const sh=document.getElementById('sh'); if(!sh)return;
 const ensureCancel=()=>{
   if(!sh.classList.contains('show'))return;
   if(sh.querySelector('.sheet-cancel'))return;
   const b=document.createElement('button');
   b.type='button'; b.className='sheet-cancel'; b.textContent='✕ إلغاء';
   b.setAttribute('aria-label','إلغاء وإغلاق النافذة');
   b.addEventListener('click',()=>{sh.className='sheet';});
   sh.insertBefore(b,sh.firstChild);
 };
 new MutationObserver(ensureCancel).observe(sh,{attributes:true,attributeFilter:['class'],childList:true});
 ensureCancel();
})();

/* labPrime moved to on-demand (runs when a photo is analysed) */

/* ===== تحميل مسبق هادئ لصور الأقسام (بعد ما الموقع يخلص تحميل) =====
   بيمشي في وقت الفراغ، ٣ صور كل مرة، وبسقف حجم، وبيسيب الاتصال البطيء وحفظ البيانات. */
(function(){
  try{
    var c=navigator.connection||{};
    if(c.saveData) return;
    if(/(^|-)2g$/.test(c.effectiveType||'')) return;
    var list=[];
    function add(m){ try{ if(!m)return; for(var k in m){ var v=m[k]; if(typeof v==='string'&&v.slice(0,4)==='img/') list.push(v); } }catch(e){} }
    try{add(ICO)}catch(e){} try{add(NAVIC)}catch(e){} try{add(MIMG)}catch(e){} try{add(EIMG)}catch(e){}
    list=list.filter(function(v,i){ return list.indexOf(v)===i; });
    var BUDGET=350*1024, used=0, i=0;
    var ric=window.requestIdleCallback||function(f){ return setTimeout(function(){ f({timeRemaining:function(){return 8}}) },1500); };
    function step(){
      var n=0;
      while(i<list.length && n<3 && used<BUDGET){ var src=list[i++]; var im=new Image(); im.decoding='async'; im.src=src; used+=12000; n++; }
      if(i<list.length && used<BUDGET) ric(step,{timeout:4000});
    }
    window.addEventListener('load',function(){ setTimeout(function(){ ric(step,{timeout:4000}); },1500); });
  }catch(e){}
})();
