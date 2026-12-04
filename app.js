/* The Open Notebook — دفتر باز
   Static article site. All data lives in localStorage.
   GitHub sync uses a token the user pastes in Settings; it is stored
   ONLY in the browser (localStorage) and never in any file. */
'use strict';

var LS_ARTICLES = 'ton_articles_v1';
var LS_SETTINGS = 'ton_settings_v1';
var LS_COMMENTS = 'ton_comments_v1';
var LS_LIKES = 'ton_likes_v1';
var LS_BOOKMARKS = 'ton_bookmarks_v1';
var LS_HISTORY = 'ton_history_v1';
var LS_THEME = 'ton_theme_v1';

var COVERS = [
  {id:'violet', css:'linear-gradient(135deg,#7c3aed,#db2777)', emoji:'📖'},
  {id:'ocean', css:'linear-gradient(135deg,#06b6d4,#2563eb)', emoji:'🌊'},
  {id:'forest', css:'linear-gradient(135deg,#22c55e,#0d9488)', emoji:'🌿'},
  {id:'sunset', css:'linear-gradient(135deg,#f59e0b,#ef4444)', emoji:'🌇'},
  {id:'night', css:'linear-gradient(135deg,#0f172a,#475569)', emoji:'🌙'},
  {id:'fire', css:'linear-gradient(135deg,#dc2626,#f97316)', emoji:'🔥'}
];

var CATEGORIES = ['برنامه‌نویسی','هوش مصنوعی','بازی','تکنولوژی','اهواز','زندگی'];

function coverById(id){ for(var i=0;i<COVERS.length;i++) if(COVERS[i].id===id) return COVERS[i]; return COVERS[0]; }
function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function slugify(s){ return String(s).trim().toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g,'-').replace(/^-+|-+$/g,'') || ('article-'+Date.now()); }
function words(s){ return String(s||'').trim().split(/\s+/).filter(Boolean).length; }
function readMinutes(a){ var w = words(a.content) + words(a.excerpt); return Math.max(1, Math.round(w/180)); }
function faNum(n){ return String(n).replace(/\d/g, function(d){ return '۰۱۲۳۴۵۶۷۸۹'[+d]; }); }
function todayFa(){ try { return new Date().toLocaleDateString('fa-IR'); } catch(e){ return new Date().toISOString().slice(0,10); } }

var DEFAULT_ARTICLES = [
{
  id:'a-welcome', slug:'welcome', title:'به دفتر باز خوش آمدید 📖', excerpt:'اینجا دفتر من است؛ جایی برای نوشتن درباره برنامه‌نویسی، هوش مصنوعی، بازی و زندگی در اهواز. این مقاله را بخوان تا بدانی دفتر باز چیست و چطور کار می‌کند.',
  category:'زندگی', tags:['دفتر باز','معرفی','نوشتن'], cover:'violet', date:'۱۴۰۴/۰۹/۱۳', author:'امیرعلی هزباوی', status:'published', views:128, likes:24,
  content:'## دفتر باز چیست؟\n\nدفتر باز یک مجله شخصی و آزاد است. اسمش را از دفترهای قدیمی گرفته‌ام؛ همان دفترهایی که آدم توی آن‌ها فکرهایش را می‌نوشت، بدون اینکه کسی قضاوتش کند. فرق این دفتر با دفترهای کاغذی این است که آنلاین است، همه می‌توانند آن را بخوانند، و هر مقاله‌اش در گیت‌هاب هم ذخیره می‌شود.\n\n## اینجا چه چیزی پیدا می‌کنی؟\n\n- مقاله‌های برنامه‌نویسی؛ از اولین خط کد تا ساختن یک سایت کامل\n- نوشته‌هایی درباره هوش مصنوعی؛ ساده، بدون پیچیدگی بی‌خود\n- نقد و تجربه بازی‌ها؛ از GTA و الدن رینگ تا دارک سولز\n- تکنولوژی؛ گوشی، کنسول و انتخاب‌های درست\n- اهواز؛ شهری که در آن زندگی می‌کنم و دوستش دارم\n\n## چرا می‌نویسم؟\n\nنوشتن بهترین راه یاد گرفتن است. وقتی چیزی را می‌نویسی، مجبور می‌شوی آن را واقعاً بفهمی. من چهارده سالم است، کلاس هشتم هستم و عاشق برنامه‌نویسی‌ام. خیلی وقت‌ها یک چیزی را یاد می‌گیرم، بعد می‌نویسم تا هم خودم یادم بماند و هم بقیه استفاده کنند.\n\n> اگر یک چیز را نمی‌توانی ساده توضیح بدهی، یعنی هنوز خوب یادش نگرفته‌ای.\n\n## تو هم می‌توانی بنویسی\n\nدکمه «نوشتن مقاله» بالای صفحه را بزن. عنوان، دسته، برچسب و متن را بنویس، پیش‌نمایش زنده را ببین و منتشر کن. مقاله‌ات در مرورگرت ذخیره می‌شود و می‌توانی آن را به‌صورت JSON یا Markdown خروجی بگیری.\n\nخوشحالم که اینجا هستی. ورق بزن و بخوان. 📖'
},
{
  id:'a-code14', slug:'shoru-barname-nevisi', title:'چرا برنامه‌نویسی را از ۱۴ سالگی شروع کنیم؟', excerpt:'شروع کردن سخت‌ترین قسمت است. این مقاله قدم‌به‌قدم می‌گوید از کجا شروع کنی، چه زبانی یاد بگیری و چطور اولین پروژه‌ات را بسازی.',
  category:'برنامه‌نویسی', tags:['برنامه‌نویسی','پایتون','شروع'], cover:'ocean', date:'۱۴۰۴/۰۹/۱۲', author:'امیرعلی هزباوی', status:'published', views:342, likes:61,
  content:'## شروع کردن از سن کم یک مزیت است، نه محدودیت\n\nخیلی‌ها فکر می‌کنند برنامه‌نویسی فقط برای بزرگ‌ترهاست. اما واقعیت این است که مغز نوجوان سریع‌تر الگوها را یاد می‌گیرد و از اشتباه کردن نمی‌ترسد. وقتی ۱۴ سالت است، وقت داری، کنجکاوی داری و هنوز فکر نمی‌کنی «دیر شده». همین سه چیز کافی است.\n\n## از کدام زبان شروع کنم؟\n\nاگر تازه شروع می‌کنی، این ترتیب را پیشنهاد می‌کنم:\n\n- **پایتون:** ساده‌ترین زبان برای شروع؛ مثل نوشتن جمله انگلیسی است\n- **HTML و CSS:** برای ساختن سایت؛ نتیجه‌اش را همان لحظه می‌بینی\n- **جاوااسکریپت:** برای اینکه سایتت زنده و تعاملی شود\n\nمهم نیست کدام را اول انتخاب می‌کنی. مهم این است که یکی را انتخاب کنی و تا آخر یک پروژه کوچک با آن پیش بروی.\n\n## قانون طلایی: پروژه بساز، فقط آموزش نبین\n\nدیدن ویدیو آموزشی بدون تمرین مثل تماشای فوتبال است؛ فوتبال یاد نمی‌گیری. برای هر چیزی که یاد می‌گیری، یک پروژه کوچک بساز:\n\n- ماشین‌حساب با پایتون\n- یک صفحه شخصی با HTML و CSS\n- یک بازی حدس عدد با جاوااسکریپت\n\n## اشتباه کردن یعنی یاد گرفتن\n\nاولین کدهای من پر از خطا بود. هنوز هم هست. تفاوت برنامه‌نویس خوب با بقیه این نیست که خطا نمی‌کند؛ این است که وقتی خطا می‌بیند، می‌خواندش، می‌فهمدش و درستش می‌کند. خطا دشمن تو نیست؛ معلم توست.\n\n> هر برنامه‌نویسی که امروز می‌بینی، یک روزی اولین خط کدش را نوشته و نفهمیده چرا کار نمی‌کند.\n\n## یک برنامه هفتگی ساده\n\n- سه روز در هفته، هر روز ۴۵ دقیقه کد بزن\n- یک پروژه کوچک در هفته تمام کن\n- هر هفته یک چیز را که یاد گرفتی برای کسی توضیح بده\n\nهمین. نه بیشتر. استمرار کوچک، از انگیزه بزرگ بهتر است.'
},
{
  id:'a-ai', slug:'hush-masnoei', title:'هوش مصنوعی چطور کار می‌کند؟ توضیح ساده برای همه', excerpt:'هوش مصنوعی جادو نیست؛ الگو یاد می‌گیرد. در این مقاله با مثال‌های ساده می‌فهمیم مدل‌های زبانی، یادگیری ماشین و شبکه‌های عصبی چه هستند.',
  category:'هوش مصنوعی', tags:['هوش مصنوعی','یادگیری ماشین','AI'], cover:'forest', date:'۱۴۰۴/۰۹/۱۱', author:'امیرعلی هزباوی', status:'published', views:521, likes:89,
  content:'## هوش مصنوعی جادو نیست\n\nوقتی به یک چت‌بات پیام می‌دهی و جواب هوشمندانه می‌گیری، ممکن است فکر کنی طرف مقابل واقعاً «می‌فهمد». اما پشت صحنه یک اتفاق ساده‌تر می‌افتد: مدل، از میلیون‌ها متن یاد گرفته که بعد از هر کلمه، معمولاً چه کلمه‌ای می‌آید.\n\n## یادگیری ماشین یعنی یاد گرفتن الگو\n\nفرض کن به یک بچه صدها عکس گربه نشان بدهی. بعد از مدتی، بچه گربه را از سگ تشخیص می‌دهد؛ بدون اینکه کسی فرمولی به او داده باشد. یادگیری ماشین هم همین است: به کامپیوتر داده‌های زیادی نشان می‌دهیم و او الگوها را پیدا می‌کند.\n\n## شبکه عصبی چیست؟\n\nشبکه عصبی از مغز انسان الهام گرفته است. لایه‌هایی از واحدهای کوچک که هرکدام یک محاسبه ساده انجام می‌دهند و نتیجه را به لایه بعد می‌فرستند. وقتی این لایه‌ها زیاد شوند، مدل می‌تواند الگوهای پیچیده را یاد بگیرد؛ مثلاً تفاوت لحن شوخی و لحن جدی در یک جمله.\n\n## مدل‌های زبانی چه می‌کنند؟\n\nمدل زبانی یک کار اصلی دارد: حدس زدن کلمه بعدی. وقتی می‌نویسی «پایتخت ایران...»، مدل با احتمال زیاد «تهران» را حدس می‌زند؛ چون در داده‌هایش هزاران بار این ترکیب را دیده است. از همین حدس ساده، جمله‌های کامل، کد و حتی شعر بیرون می‌آید.\n\n## هوش مصنوعی چه کارهایی نمی‌تواند بکند؟\n\n- نمی‌فهمد؛ فقط الگو را تکرار می‌کند\n- گاهی با اعتمادبه‌نفس کامل، چیز اشتباه می‌گوید\n- جای خلاقیت و تجربه انسانی را نمی‌گیرد\n\n## چطور از آن درست استفاده کنیم؟\n\nهوش مصنوعی بهترین همکار برای یاد گرفتن است، نه جایگزین فکر کردن. از آن بپرس، جوابش را بررسی کن، منبعش را چک کن و بعد خودت تصمیم بگیر. کسی که فقط کپی می‌کند، چیزی یاد نمی‌گیرد؛ کسی که می‌پرسد و می‌فهمد، جلو می‌رود.\n\n> هوش مصنوعی مثل یک ماشین‌حساب قدرتمند است؛ جواب می‌دهد، اما مسئله را تو باید بفهمی.'
},
{
  id:'a-gta', slug:'gta-vi', title:'GTA VI و بازگشت به وایس سیتی؛ چرا همه منتظرش هستند؟', excerpt:'بعد از سال‌ها انتظار، GTA VI به وایس سیتی برمی‌گردد. در این مقاله می‌بینیم چه چیزی این بازی را خاص کرده و چرا این‌قدر درباره‌اش حرف می‌زنند.',
  category:'بازی', tags:['GTA','بازی','راکستار'], cover:'sunset', date:'۱۴۰۴/۰۹/۱۰', author:'امیرعلی هزباوی', status:'published', views:764, likes:132,
  content:'## وایس سیتی برگشته است\n\nوایس سیتی فقط یک نقشه نیست؛ یک حس است. نور نئون، ساحل، موسیقی دهه هشتاد و شهری که همیشه زنده است. GTA Vice City برای خیلی‌ها خاطره است و حالا GTA VI همان شهر را با گرافیک نسل نهم برمی‌گرداند.\n\n## چرا GTA این‌قدر بزرگ است؟\n\nراکستار در GTA فقط یک بازی نمی‌سازد؛ یک شهر می‌سازد. در این شهر مردم زندگی می‌کنند، ترافیک هست، آب‌وهوا عوض می‌شود و هر گوشه‌اش یک داستان کوچک دارد. تو می‌توانی ماموریت بروی، یا فقط در شهر بچرخی و از جزئیات لذت ببری.\n\n## دو شخصیت اصلی\n\nبرای اولین بار در سری GTA، دو شخصیت اصلی داریم که داستانشان به هم گره خورده است. این یعنی روایت عمیق‌تر، انتخاب‌های بیشتر و شهری که از دو زاویه دیده می‌شود.\n\n## نسل نهم یعنی چه؟\n\nکنسول‌های نسل نهم مثل PS5 و Xbox Series X حافظه SSD سریع، نورپردازی واقعی‌تر و دنیای بزرگ‌تری دارند. یعنی شهر سریع‌تر لود می‌شود، جزئیات بیشتر است و حس «واقعی بودن» بیشتر می‌شود.\n\n## انتظارات و واقعیت\n\nهایپ زیاد است و این طبیعی است. اما یادمان باشد: هیچ بازی‌ای کامل نیست. بهترین کار این است که بازی را برای تجربه‌اش دوست داشته باشیم، نه برای اینکه همه درباره‌اش حرف می‌زنند.\n\n> GTA موفق است چون شهرش را باور می‌کنی؛ نه فقط بازی‌اش می‌کنی.'
}
];
DEFAULT_ARTICLES.push(
{
  id:'a-elden', slug:'elden-ring', title:'چرا الدن رینگ سخت‌ترین و بهترین بازی دنیاست؟', excerpt:'الدن رینگ تو را تنبیه نمی‌کند؛ به تو یاد می‌دهد. این مقاله درباره دنیای باز، باس‌ها و لذت پیروزی بعد از صد بار باختن است.',
  category:'بازی', tags:['Elden Ring','سولزلایک','بازی'], cover:'night', date:'۱۴۰۴/۰۹/۰۹', author:'امیرعلی هزباوی', status:'published', views:689, likes:118,
  content:'## سختی، هدف نیست؛ ابزار است\n\nخیلی‌ها فکر می‌کنند الدن رینگ فقط سخت است. اما سختی این بازی بی‌دلیل نیست. هر بار که می‌بازی، یک چیز یاد می‌گیری: الگوی حمله باس، زمان درست جاخالی، یا اینکه هنوز برای آن منطقه آماده نیستی.\n\n## دنیای باز واقعی\n\nدر الدن رینگ هیچ علامتی به تو نمی‌گوید کجا بروی. خودت کشف می‌کنی. یک غار پنهان، یک باس مخفی، یک سلاح که کل بازی‌ات را عوض می‌کند. همین آزادی است که بازی را خاص می‌کند.\n\n## باس‌ها مثل یک امتحان‌اند\n\nاولین باس‌ها تو را می‌کشند. دومی هم. سومی هم. اما بار دهم، دستت می‌آید. وقتی بالاخره باس را می‌زنی، حس پیروزی‌اش با هیچ بازی دیگری قابل مقایسه نیست؛ چون واقعاً به دستش آورده‌ای.\n\n## چند نکته برای تازه‌کارها\n\n- از باختن نترس؛ هر مرگ یک درس است\n- اگر یک باس سخت است، برو جای دیگر و قوی‌تر برگرد\n- جاخالی زدن مهم‌تر از حمله کردن است\n- از راهنما کمک بگیر؛ این تقلب نیست، هوشمندانه بازی کردن است\n\n## چرا این بازی مهم است؟\n\nالدن رینگ ثابت کرد بازی می‌تواند هم سخت باشد، هم محترمانه. به بازیکن اعتماد می‌کند، دستش را نمی‌گیرد و اجازه می‌دهد خودش یاد بگیرد. همین احترام به بازیکن است که آن را به یکی از بهترین بازی‌های تاریخ تبدیل کرده است.\n\n> در الدن رینگ، پیروزی را نمی‌خری؛ به دستش می‌آوری.'
},
{
  id:'a-souls', slug:'dark-souls', title:'درس‌های دارک سولز برای زندگی واقعی', excerpt:'دارک سولز فقط یک بازی نیست؛ یک فلسفه است. صبر، مشاهده، یاد گرفتن از شکست و ادامه دادن — چیزهایی که بیرون از بازی هم به درد می‌خورند.',
  category:'بازی', tags:['Dark Souls','زندگی','بازی'], cover:'fire', date:'۱۴۰۴/۰۹/۰۸', author:'امیرعلی هزباوی', status:'published', views:431, likes:77,
  content:'## شکست، پایان نیست\n\nدر دارک سولز می‌میری. زیاد هم می‌میری. اما بازی هر بار تو را برمی‌گرداند و می‌گوید: دوباره تلاش کن. زندگی هم همین‌طور است. امتحان را خراب می‌کنی، کدت خطا می‌دهد، یک پروژه شکست می‌خورد؛ هیچ‌کدام پایان دنیا نیستند.\n\n## صبر، قوی‌ترین سلاح است\n\nبازیکن عجول در دارک سولز زود می‌میرد. کسی که صبر می‌کند، دشمن را نگاه می‌کند، الگو را یاد می‌گیرد و بعد حمله می‌کند، جلو می‌رود. در درس خواندن و برنامه‌نویسی هم همین است: عجله، دشمن یاد گرفتن است.\n\n## مشاهده قبل از عمل\n\nقبل از اینکه وارد یک منطقه جدید شوی، نگاه کن. دشمن کجاست؟ تله کجاست؟ راه فرار کدام است؟ این عادت — اول فهمیدن، بعد عمل کردن — در زندگی واقعی از هر مهارت دیگری مهم‌تر است.\n\n## کمک گرفتن اشکالی ندارد\n\nدر دارک سولز می‌توانی بازیکن‌های دیگر را صدا بزنی تا کمکت کنند. در زندگی هم همین‌طور است: از معلم بپرس، از دوستت کمک بگیر، از اینترنت یاد بگیر. قوی بودن یعنی اینکه بدانی کی به کمک نیاز داری.\n\n## ادامه دادن، خودش یک مهارت است\n\nخیلی‌ها دارک سولز را نیمه‌کاره رها می‌کنند. آن‌هایی که تمامش می‌کنند، لزوماً بااستعدادترین‌ها نیستند؛ سرسخت‌ترین‌ها هستند. در برنامه‌نویسی، درس و زندگی، برنده کسی است که ادامه می‌دهد.\n\n> «تو نمی‌میری؛ فقط یاد می‌گیری.» — این جمله دارک سولز نیست، اما خلاصه دارک سولز است.'
},
{
  id:'a-ahvaz', slug:'ahvaz', title:'اهواز؛ شهر گرما، کارون و نخل‌ها', excerpt:'اهواز فقط گرما نیست. کارون، پل‌هایش، نخل‌ها، بازار و آدم‌های خونگرمش شهری ساخته‌اند که دوست داشتنش آسان است.',
  category:'اهواز', tags:['اهواز','کارون','ایران'], cover:'sunset', date:'۱۴۰۴/۰۹/۰۷', author:'امیرعلی هزباوی', status:'published', views:298, likes:52,
  content:'## اهواز را فقط با گرما نشناس\n\nوقتی اسم اهواز می‌آید، خیلی‌ها فقط یاد گرمایش می‌افتند. اما اهواز خیلی بیشتر از گرما است: رود کارون که از وسط شهر می‌گذرد، پل‌های زیبا، نخل‌هایی که سایه می‌دهند و غروب‌هایی که رنگ آسمان را عوض می‌کنند.\n\n## کارون، قلب شهر\n\nکارون پرآب‌ترین رود ایران است و اهواز بدون آن، اهواز نیست. کنار کارون قدم زدن، مخصوصاً عصرها وقتی هوا خنک‌تر می‌شود، یکی از بهترین تفریح‌های شهر است. پل سفید و پل هاشمی از معروف‌ترین پل‌های شهرند.\n\n## مردم اهواز\n\nمردم اهواز خونگرم و مهمان‌نوازند. لهجه شیرین، غذاهای محلی مثل قلیه ماهی و فلافل، و بازاری که همیشه زنده است. در اهواز غریب نمی‌مانی؛ زود با همه آشنا می‌شوی.\n\n## تابستان و زمستان اهواز\n\nتابستان اهواز واقعاً گرم است؛ گاهی بالای ۵۰ درجه. اما زمستانش عالی است: هوا معتدل، آسمان آبی و بهترین وقت برای بیرون رفتن. اهوازی‌ها یاد گرفته‌اند با گرما زندگی کنند و از فصل‌های خوبش لذت ببرند.\n\n## چرا اهواز را دوست دارم؟\n\nچون خانه من است. چون کارون را دیده‌ام، زیر پل هاشمی موتورسواری کرده‌ام و می‌دانم غروب اهواز چه رنگی است. هر شهری زیبایی خودش را دارد؛ زیبایی اهواز را باید زندگی کنی تا بفهمی.\n\n> اهواز شهر گرما است، اما گرمای آدم‌هایش از گرمای هوا بیشتر است.'
},
{
  id:'a-tech', slug:'entekhab-goshi-console', title:'گوشی و کنسول؛ چطور بهترین انتخاب را داشته باشیم؟', excerpt:'قبل از خرید گوشی یا کنسول، این مقاله را بخوان: بودجه، نیاز واقعی، قیمت بازی‌ها و اشتباه‌هایی که خیلی‌ها می‌کنند.',
  category:'تکنولوژی', tags:['گوشی','کنسول','خرید'], cover:'ocean', date:'۱۴۰۴/۰۹/۰۶', author:'امیرعلی هزباوی', status:'published', views:377, likes:64,
  content:'## اول نیازت را مشخص کن، بعد خرید کن\n\nقبل از اینکه دنبال مدل و قیمت بروی، از خودت بپرس: واقعاً به چه چیزی نیاز دارم؟ گوشی برای درس و برنامه‌نویسی؟ کنسول برای بازی؟ اگر جواب این سوال را ندانی، فروشنده برایت تصمیم می‌گیرد و معمولاً گران‌ترین گزینه را به تو می‌دهد.\n\n## قانون بودجه\n\nیک قانون ساده: چیزی بخر که اگر فردا خراب شد، زندگی‌ات مختل نشود. فروختن گوشی برای خرید کنسول، یا فروختن کنسول برای خرید گوشی، معمولاً اشتباه است؛ چون یک نیاز را با یک نیاز دیگر عوض می‌کنی.\n\n## قیمت دستگاه فقط اول ماجراست\n\nوقتی کنسول می‌خری، قیمت بازی‌ها را هم حساب کن. بازی‌های پلی‌استیشن معمولاً گران‌اند. اشتراک‌ها، دسته اضافه و حافظه را هم به بودجه‌ات اضافه کن. یک کنسول ارزان با بازی‌های گران، در نهایت گران تمام می‌شود.\n\n## گوشی: به این سه چیز دقت کن\n\n- **باتری و شارژ:** مهم‌تر از مگاپیکسل دوربین است\n- **حافظه:** حداقل ۱۲۸ گیگابایت؛ ۶۴ گیگ خیلی زود پر می‌شود\n- **به‌روزرسانی:** گوشی‌ای بخر که حداقل دو سال به‌روزرسانی بگیرد\n\n## کنسول: نسل نهم چه فرقی دارد؟\n\nکنسول‌های نسل نهم مثل PS5 و Xbox Series S/X حافظه SSD سریع دارند؛ یعنی بازی‌ها خیلی سریع‌تر لود می‌شوند. گرافیک بهتر، نورپردازی واقعی‌تر و نرخ فریم بالاتر هم دارند. اگر بودجه‌ات محدود است، Xbox Series S انتخاب اقتصادی خوبی است.\n\n## چند اشتباه رایج\n\n- خرید فقط به‌خاطر تبلیغات\n- نادیده گرفتن قیمت بازی و اشتراک\n- فروختن وسیله‌ای که به آن نیاز داری برای خرید وسیله دیگر\n- عجله کردن؛ قیمت‌ها بالا و پایین می‌شوند، صبر کن\n\n> بهترین خرید، گران‌ترین خرید نیست؛ مناسب‌ترین خرید برای نیاز توست.'
}
);

/* ---------- storage ---------- */
function loadJSON(key, fallback){ try{ var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }catch(e){ return fallback; } }
function saveJSON(key, val){ try{ localStorage.setItem(key, JSON.stringify(val)); }catch(e){ toast('حافظه مرورگر پر است یا در دسترس نیست.'); } }
function getArticles(){ var a = loadJSON(LS_ARTICLES, null); if(!a){ a = JSON.parse(JSON.stringify(DEFAULT_ARTICLES)); saveJSON(LS_ARTICLES, a); } return a; }
function saveArticles(a){ saveJSON(LS_ARTICLES, a); }
function getSettings(){ return loadJSON(LS_SETTINGS, {owner:'Noxborne-confing', repo:'The-open-notebook-', branch:'main', token:'', siteUrl:'https://noxborne-confing.github.io/The-open-notebook-/'}); }
function saveSettings(s){ saveJSON(LS_SETTINGS, s); }
function getComments(){ return loadJSON(LS_COMMENTS, {}); }
function getLikes(){ return loadJSON(LS_LIKES, {}); }
function getBookmarks(){ return loadJSON(LS_BOOKMARKS, []); }
function getHistory(){ return loadJSON(LS_HISTORY, []); }

function toast(msg){ var t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(function(){ t.classList.remove('show'); }, 2600); }
function download(filename, text, type){ var blob=new Blob([text],{type:type||'text/plain;charset=utf-8'}); var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=filename; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500); }

/* ---------- markdown-lite ---------- */
function md(src){
  var lines = String(src||'').split('\n'), html='', inList=false, inOl=false, inCode=false;
  function inline(s){
    s = esc(s);
    s = s.replace(/`([^`]+)`/g,'<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
    s = s.replace(/\*([^*]+)\*/g,'<em>$1</em>');
    s = s.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
    return s;
  }
  function closeLists(){ if(inList){ html+='</ul>'; inList=false; } if(inOl){ html+='</ol>'; inOl=false; } }
  for(var i=0;i<lines.length;i++){
    var line=lines[i];
    if(line.trim().startsWith('```')){ if(inCode){ html+='</code></pre>'; inCode=false; } else { closeLists(); html+='<pre><code>'; inCode=true; } continue; }
    if(inCode){ html+=esc(line)+'\n'; continue; }
    if(line.startsWith('## ')){ closeLists(); html+='<h2>'+inline(line.slice(3))+'</h2>'; continue; }
    if(line.startsWith('### ')){ closeLists(); html+='<h3>'+inline(line.slice(4))+'</h3>'; continue; }
    if(line.startsWith('&gt; ') || line.startsWith('> ')){ closeLists(); html+='<blockquote>'+inline(line.replace(/^&gt; |^> /,''))+'</blockquote>'; continue; }
    if(/^\s*-\s+/.test(line)){ if(!inList){ closeLists(); html+='<ul>'; inList=true; } html+='<li>'+inline(line.replace(/^\s*-\s+/,''))+'</li>'; continue; }
    if(/^\s*\d+\.\s+/.test(line)){ if(!inOl){ closeLists(); html+='<ol>'; inOl=true; } html+='<li>'+inline(line.replace(/^\s*\d+\.\s+/,''))+'</li>'; continue; }
    if(!line.trim()){ closeLists(); continue; }
    closeLists(); html+='<p>'+inline(line)+'</p>';
  }
  closeLists(); if(inCode) html+='</code></pre>';
  return html;
}
function articleToMarkdown(a){
  return ['---','title: '+a.title,'slug: '+a.slug,'date: '+a.date,'category: '+a.category,'tags: '+(a.tags||[]).join(', '),'author: '+a.author,'---','',a.excerpt,'',a.content,''].join('\n');
}
function b64(str){ return btoa(unescape(encodeURIComponent(str))); }

/* ---------- SEO ---------- */
function setSEO(title, desc, slug, article){
  document.title = title;
  var meta = document.querySelector('meta[name="description"]'); if(meta) meta.setAttribute('content', desc);
  var ogT = document.querySelector('meta[property="og:title"]'); if(ogT) ogT.setAttribute('content', title);
  var ogD = document.querySelector('meta[property="og:description"]'); if(ogD) ogD.setAttribute('content', desc);
  var twT = document.querySelector('meta[name="twitter:title"]'); if(twT) twT.setAttribute('content', title);
  var canon = document.querySelector('link[rel="canonical"]'); if(canon) canon.setAttribute('href', 'https://noxborne-confing.github.io/The-open-notebook-/' + (slug ? '#/article/'+slug : ''));
  var old = document.getElementById('jsonld-article'); if(old) old.remove();
  var data = article
    ? {"@context":"https://schema.org","@type":"Article","headline":article.title,"description":article.excerpt,"author":{"@type":"Person","name":article.author},"datePublished":article.date,"articleBody":article.content.slice(0,500),"inLanguage":"fa","mainEntityOfPage":"https://noxborne-confing.github.io/The-open-notebook-/#/article/"+article.slug}
    : {"@context":"https://schema.org","@type":"Blog","name":"The Open Notebook — دفتر باز","url":"https://noxborne-confing.github.io/The-open-notebook-/","inLanguage":"fa"};
  var s = document.createElement('script'); s.type='application/ld+json'; s.id='jsonld-article'; s.textContent=JSON.stringify(data); document.head.appendChild(s);
}

/* ---------- app state / routing ---------- */
var app = document.getElementById('app');
var state = { q:'', cat:'همه', tag:'', sort:'newest' };

function published(a){ return a.filter(function(x){ return x.status==='published'; }); }
function sorted(list){
  var l = list.slice();
  if(state.sort==='most-read') l.sort(function(a,b){ return (b.views||0)-(a.views||0); });
  else if(state.sort==='most-liked') l.sort(function(a,b){ return (b.likes||0)-(a.likes||0); });
  else l.sort(function(a,b){ return String(b.date).localeCompare(String(a.date)); });
  return l;
}
function filtered(){
  var list = published(getArticles());
  if(state.cat!=='همه') list = list.filter(function(a){ return a.category===state.cat; });
  if(state.tag) list = list.filter(function(a){ return (a.tags||[]).indexOf(state.tag)>=0; });
  if(state.q){ var q=state.q.trim(); list = list.filter(function(a){ return (a.title+' '+a.excerpt+' '+a.content+' '+(a.tags||[]).join(' ')).indexOf(q)>=0; }); }
  return sorted(list);
}
function findArticle(slug){ var all=getArticles(); for(var i=0;i<all.length;i++) if(all[i].slug===slug) return all[i]; return null; }
function markNav(name){ document.querySelectorAll('[data-nav]').forEach(function(a){ a.classList.toggle('active', a.getAttribute('data-nav')===name); }); }
function addHistory(slug){ var h=getHistory().filter(function(s){ return s!==slug; }); h.unshift(slug); saveJSON(LS_HISTORY, h.slice(0,30)); }

function cardHTML(a){
  var c = coverById(a.cover), likes = getLikes(), bm = getBookmarks();
  var liked = !!likes[a.id];
  return '<article class="card article-card" onclick="location.hash=\'#/article/'+a.slug+'\'">'
    + '<div class="article-cover" style="background:'+c.css+'"><span>'+c.emoji+'</span></div>'
    + '<div class="article-body"><h3>'+esc(a.title)+'</h3><p>'+esc(a.excerpt)+'</p>'
    + '<div class="meta"><span>📂 '+esc(a.category)+'</span><span>🕐 '+faNum(readMinutes(a))+' دقیقه</span><span>👁️ '+faNum(a.views||0)+'</span><span>❤️ '+faNum((a.likes||0)+(liked?1:0))+'</span></div>'
    + '<div>'+ (a.tags||[]).map(function(t){ return '<span class="tag">#'+esc(t)+'</span>'; }).join(' ') +'</div>'
    + '<div class="card-actions"><button class="icon-btn" type="button" onclick="event.stopPropagation(); toggleLike(\''+a.id+'\')">'+(liked?'❤️':'🤍')+' پسند</button>'
    + '<button class="icon-btn'+(bm.indexOf(a.id)>=0?' on':'')+'" type="button" onclick="event.stopPropagation(); toggleBookmark(\''+a.id+'\')">🔖 ذخیره</button>'
    + '<span class="muted small">'+esc(a.date)+' · '+esc(a.author)+'</span></div>'
    + '</div></article>';
}

window.toggleLike = function(id){
  var likes=getLikes(); var all=getArticles(); var a=null;
  for(var i=0;i<all.length;i++) if(all[i].id===id) a=all[i];
  if(!a) return;
  if(likes[id]){ delete likes[id]; a.likes=Math.max(0,(a.likes||0)-1); }
  else { likes[id]=true; a.likes=(a.likes||0)+1; }
  saveJSON(LS_LIKES, likes); saveArticles(all); render();
};
window.toggleBookmark = function(id){
  var bm=getBookmarks(); var ix=bm.indexOf(id);
  if(ix>=0) bm.splice(ix,1); else bm.push(id);
  saveJSON(LS_BOOKMARKS, bm); toast(ix>=0?'از ذخیره‌ها حذف شد.':'ذخیره شد. 🔖'); render();
};

/* ---------- views ---------- */
function viewHome(){
  markNav('home');
  setSEO('دفتر باز | The Open Notebook — مقاله‌های برنامه‌نویسی، هوش مصنوعی و بازی', 'دفتر باز — مجله‌ای آزاد برای مقاله‌های برنامه‌نویسی، هوش مصنوعی، بازی، تکنولوژی و اهواز.', '');
  var all = getArticles(), pub = published(all);
  var totalViews = pub.reduce(function(s,a){ return s+(a.views||0); },0);
  var totalLikes = pub.reduce(function(s,a){ return s+(a.likes||0); },0);
  var list = filtered();
  var cats = ['همه'].concat(CATEGORIES);
  var allTags = []; pub.forEach(function(a){ (a.tags||[]).forEach(function(t){ if(allTags.indexOf(t)<0) allTags.push(t); }); });
  app.innerHTML =
    '<section class="hero"><h1>📖 دفتر باز</h1><p>مجله‌ای آزاد برای مقاله‌های برنامه‌نویسی، هوش مصنوعی، بازی، تکنولوژی و اهواز. بنویس، بخوان، ذخیره کن.</p>'
    + '<div class="hero-stats"><span>📝 '+faNum(pub.length)+' مقاله</span><span>👁️ '+faNum(totalViews)+' بازدید</span><span>❤️ '+faNum(totalLikes)+' پسند</span></div></section>'
    + '<div class="toolbar"><input id="q" type="search" placeholder="🔍 جستجو در مقاله‌ها..." value="'+esc(state.q)+'" aria-label="جستجو">'
    + '<select id="sort" aria-label="مرتب‌سازی"><option value="newest">جدیدترین</option><option value="most-read">پربازدیدترین</option><option value="most-liked">محبوب‌ترین</option></select></div>'
    + '<div class="chips">'+ cats.map(function(c){ return '<button type="button" class="chip'+(state.cat===c?' active':'')+'" data-cat="'+esc(c)+'">'+esc(c)+'</button>'; }).join('') +'</div>'
    + (state.tag ? '<p>برچسب: <span class="tag">#'+esc(state.tag)+'</span> <button class="btn small ghost" type="button" onclick="clearTag()">✕ حذف فیلتر</button></p>' : '')
    + '<div class="chips">'+ allTags.map(function(t){ return '<button type="button" class="chip'+(state.tag===t?' active':'')+'" data-tag="'+esc(t)+'">#'+esc(t)+'</button>'; }).join('') +'</div>'
    + (list.length ? '<div class="grid">'+ list.map(cardHTML).join('') +'</div>' : '<div class="card empty">مقاله‌ای پیدا نشد. 😔<br>جستجو یا فیلتر را عوض کن.</div>');
  document.getElementById('sort').value = state.sort;
  document.getElementById('q').addEventListener('input', function(e){ state.q = e.target.value; var pos = e.target.selectionStart; render(false); var q2=document.getElementById('q'); if(q2){ q2.focus(); q2.setSelectionRange(pos,pos); } });
  document.getElementById('sort').addEventListener('change', function(e){ state.sort=e.target.value; render(); });
  app.querySelectorAll('[data-cat]').forEach(function(b){ b.addEventListener('click', function(){ state.cat=b.getAttribute('data-cat'); render(); }); });
  app.querySelectorAll('[data-tag]').forEach(function(b){ b.addEventListener('click', function(){ state.tag = state.tag===b.getAttribute('data-tag')?'':b.getAttribute('data-tag'); render(); }); });
}
window.clearTag = function(){ state.tag=''; render(); };

function viewArticle(slug){
  var a = findArticle(slug);
  if(!a){ app.innerHTML='<div class="card empty">این مقاله پیدا نشد. 😔<br><a href="#/">برگرد به خانه</a></div>'; return; }
  markNav('home');
  setSEO(a.title+' | دفتر باز', a.excerpt, slug, a);
  var all=getArticles(); a.views=(a.views||0)+1; saveArticles(all); addHistory(slug);
  var c=coverById(a.cover), likes=getLikes(), bm=getBookmarks(), comments=getComments()[a.id]||[];
  app.innerHTML = '<div class="progress" id="progress"></div>'
    + '<article><div class="article-hero" style="background:'+c.css+'"><span>'+c.emoji+'</span></div>'
    + '<div class="card" style="margin-top:16px"><div class="meta"><span>📂 '+esc(a.category)+'</span><span>'+esc(a.date)+'</span><span>🕐 '+faNum(readMinutes(a))+' دقیقه مطالعه</span><span>👁️ '+faNum(a.views)+'</span></div>'
    + '<h1>'+esc(a.title)+'</h1><p class="muted">'+esc(a.excerpt)+'</p>'
    + '<div>'+(a.tags||[]).map(function(t){ return '<button type="button" class="tag" style="cursor:pointer" onclick="filterTag(\''+esc(t)+'\')">#'+esc(t)+'</button>'; }).join(' ')+'</div>'
    + '<div class="card-actions" style="margin-top:14px">'
    + '<button class="icon-btn" type="button" onclick="toggleLike(\''+a.id+'\')">'+(likes[a.id]?'❤️':'🤍')+' '+(likes[a.id]?'پسندیدی':'پسند')+' ('+faNum(a.likes||0)+')</button>'
    + '<button class="icon-btn'+(bm.indexOf(a.id)>=0?' on':'')+'" type="button" onclick="toggleBookmark(\''+a.id+'\')">🔖 ذخیره</button>'
    + '<button class="icon-btn" type="button" onclick="shareArticle(\''+a.slug+'\')">🔗 اشتراک‌گذاری</button>'
    + '<button class="icon-btn" type="button" onclick="exportArticleMd(\''+a.id+'\')">⬇️ Markdown</button>'
    + '<a class="btn small" href="#/write/'+a.id+'">✏️ ویرایش</a></div>'
    + '<div class="article-content">'+md(a.content)+'</div></div></article>'
    + '<section class="card" style="margin-top:16px"><h2>💬 دیدگاه‌ها ('+faNum(comments.length)+')</h2>'
    + (comments.length? comments.map(function(cm){ return '<div class="comment"><strong>'+esc(cm.name)+'</strong> <span class="muted small">'+esc(cm.date)+'</span><p>'+esc(cm.text)+'</p></div>'; }).join('') : '<p class="muted">هنوز دیدگاهی نیست؛ اولین نفر باش! 🗿</p>')
    + '<label for="cname">نام تو</label><input id="cname" placeholder="مثلاً امیرعلی">'
    + '<label for="ctext">دیدگاهت</label><textarea id="ctext" rows="3" style="min-height:90px" placeholder="نظرت درباره این مقاله چیست؟"></textarea>'
    + '<div style="margin-top:10px"><button class="btn primary" type="button" onclick="addComment(\''+a.id+'\')">ارسال دیدگاه</button></div></section>'
    + '<p style="margin-top:16px"><a href="#/">← برگرد به همه مقاله‌ها</a></p>';
  window.addEventListener('scroll', function(){
    var p=document.getElementById('progress'); if(!p) return;
    var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
    p.style.width = (max>0 ? (h.scrollTop/max*100) : 0)+'%';
  });
  window.scrollTo(0,0);
}
window.filterTag = function(t){ state.tag=t; state.cat='همه'; location.hash='#/'; };
window.shareArticle = function(slug){
  var url = location.origin + location.pathname + '#/article/'+slug;
  if(navigator.clipboard){ navigator.clipboard.writeText(url).then(function(){ toast('لینک مقاله کپی شد. 🔗'); }); }
  else { toast(url); }
};
window.exportArticleMd = function(id){
  var a=null; getArticles().forEach(function(x){ if(x.id===id) a=x; });
  if(a) download(a.slug+'.md', articleToMarkdown(a), 'text/markdown;charset=utf-8');
};
window.addComment = function(id){
  var name=document.getElementById('cname').value.trim()||'مهمان';
  var text=document.getElementById('ctext').value.trim();
  if(!text){ toast('اول دیدگاهت را بنویس.'); return; }
  var all=getComments(); (all[id]=all[id]||[]).push({name:name, text:text, date:todayFa()});
  saveJSON(LS_COMMENTS, all); toast('دیدگاهت ثبت شد. 💬'); render();
};

function viewWrite(id){
  markNav('');
  setSEO('نوشتن مقاله | دفتر باز', 'مقاله جدید بنویس، پیش‌نمایش زنده ببین و منتشر کن.', '');
  var editing=null;
  if(id){ getArticles().forEach(function(x){ if(x.id===id) editing=x; }); }
  var v = editing || {title:'', excerpt:'', category:CATEGORIES[0], tags:'', cover:'violet', content:'## عنوان بخش\n\nمتن مقاله را اینجا بنویس...', status:'published'};
  app.innerHTML = '<div class="card"><h1>'+(editing?'✏️ ویرایش مقاله':'✍️ نوشتن مقاله جدید')+'</h1>'
    + '<p class="muted">از نشانه‌های ساده استفاده کن: <code>## تیتر</code>، <code>**پررنگ**</code>، <code>*کج*</code>، <code>- لیست</code>، <code>&gt; نقل‌قول</code>، <code>`کد`</code></p>'
    + '<label for="f-title">عنوان</label><input id="f-title" value="'+esc(v.title)+'" placeholder="عنوان مقاله">'
    + '<label for="f-excerpt">خلاصه (برای سئو و کارت مقاله)</label><input id="f-excerpt" value="'+esc(v.excerpt)+'" placeholder="در یک یا دو جمله بگو مقاله درباره چیست">'
    + '<div class="editor-grid"><div><label for="f-cat">دسته</label><select id="f-cat">'+CATEGORIES.map(function(c){ return '<option'+(v.category===c?' selected':'')+'>'+c+'</option>'; }).join('')+'</select></div>'
    + '<div><label for="f-tags">برچسب‌ها (با ویرگول جدا کن)</label><input id="f-tags" value="'+esc((v.tags||[]).join('، '))+'" placeholder="مثلاً برنامه‌نویسی، پایتون"></div></div>'
    + '<label>رنگ جلد</label><div class="cover-picker">'+COVERS.map(function(c){ return '<div class="cover-opt'+(v.cover===c.id?' selected':'')+'" data-cover="'+c.id+'" style="background:'+c.css+'" title="'+c.id+'"></div>'; }).join('')+'</div>'
    + '<div class="editor-grid" style="margin-top:16px"><div><label for="f-content">متن مقاله</label><textarea id="f-content">'+esc(v.content)+'</textarea></div>'
    + '<div><label>پیش‌نمایش زنده</label><div class="card preview article-content" id="preview"></div></div></div>'
    + '<div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px">'
    + '<button class="btn primary" type="button" onclick="saveArticle(\''+(editing?editing.id:'')+'\', \'published\')">🚀 انتشار</button>'
    + '<button class="btn" type="button" onclick="saveArticle(\''+(editing?editing.id:'')+'\', \'draft\')">📝 ذخیره پیش‌نویس</button>'
    + '<a class="btn ghost" href="#/">انصراف</a></div></div>';
  var coverSel = v.cover;
  app.querySelectorAll('.cover-opt').forEach(function(el){ el.addEventListener('click', function(){ coverSel=el.getAttribute('data-cover'); app.querySelectorAll('.cover-opt').forEach(function(x){ x.classList.toggle('selected', x===el); }); }); });
  window._coverSel = function(){ return coverSel; };
  var ta=document.getElementById('f-content'), pv=document.getElementById('preview');
  function upd(){ pv.innerHTML = md(ta.value); }
  ta.addEventListener('input', upd); upd();
}
window.saveArticle = function(id, status){
  var title=document.getElementById('f-title').value.trim();
  if(!title){ toast('عنوان را بنویس.'); return; }
  var all=getArticles();
  var data={ title:title, excerpt:document.getElementById('f-excerpt').value.trim()||title,
    category:document.getElementById('f-cat').value,
    tags:document.getElementById('f-tags').value.split(/[,،]/).map(function(s){ return s.trim(); }).filter(Boolean),
    cover:window._coverSel?window._coverSel():'violet',
    content:document.getElementById('f-content').value, status:status };
  if(id){
    for(var i=0;i<all.length;i++) if(all[i].id===id){ Object.assign(all[i], data); }
    toast(status==='published'?'مقاله منتشر شد. 🚀':'پیش‌نویس ذخیره شد.');
  } else {
    all.unshift(Object.assign({id:'a-'+Date.now(), slug:slugify(title), date:todayFa(), author:'امیرعلی هزباوی', views:0, likes:0}, data));
    toast(status==='published'?'مقاله منتشر شد. 🚀':'پیش‌نویس ذخیره شد.');
  }
  saveArticles(all); location.hash='#/admin';
};

function viewBookmarks(){
  markNav('bookmarks'); setSEO('ذخیره‌ها | دفتر باز','مقاله‌های ذخیره‌شده تو.','');
  var bm=getBookmarks(), all=getArticles();
  var list=all.filter(function(a){ return bm.indexOf(a.id)>=0; });
  app.innerHTML='<h1>🔖 ذخیره‌ها</h1>'+(list.length?'<div class="grid">'+list.map(cardHTML).join('')+'</div>':'<div class="card empty">هنوز چیزی ذخیره نکرده‌ای.<br><a href="#/">برو سراغ مقاله‌ها</a></div>');
}
function viewHistory(){
  markNav('history'); setSEO('تاریخچه مطالعه | دفتر باز','مقاله‌هایی که خوانده‌ای.','');
  var h=getHistory(), all=getArticles();
  var list=h.map(function(s){ return findArticle(s); }).filter(Boolean);
  app.innerHTML='<h1>🕐 تاریخچه مطالعه</h1>'+(list.length?'<div class="grid">'+list.map(cardHTML).join('')+'</div>':'<div class="card empty">هنوز مقاله‌ای نخوانده‌ای.</div>')
    + (list.length?'<p style="margin-top:14px"><button class="btn danger" type="button" onclick="clearHistory()">پاک کردن تاریخچه</button></p>':'');
}
window.clearHistory = function(){ saveJSON(LS_HISTORY, []); render(); };

function viewAdmin(){
  markNav('admin'); setSEO('پنل نویسنده | دفتر باز','آمار و مدیریت مقاله‌ها.','');
  var all=getArticles(), pub=published(all), drafts=all.filter(function(a){ return a.status==='draft'; });
  var totalViews=pub.reduce(function(s,a){ return s+(a.views||0); },0);
  var totalLikes=pub.reduce(function(s,a){ return s+(a.likes||0); },0);
  var comments=getComments(), totalComments=Object.keys(comments).reduce(function(s,k){ return s+comments[k].length; },0);
  app.innerHTML='<h1>📊 پنل نویسنده</h1>'
    +'<div class="stat-grid"><div class="stat"><b>'+faNum(pub.length)+'</b>مقاله منتشرشده</div><div class="stat"><b>'+faNum(drafts.length)+'</b>پیش‌نویس</div><div class="stat"><b>'+faNum(totalViews)+'</b>بازدید</div><div class="stat"><b>'+faNum(totalLikes)+'</b>پسند</div><div class="stat"><b>'+faNum(totalComments)+'</b>دیدگاه</div></div>'
    +'<div style="display:flex; gap:10px; flex-wrap:wrap; margin:14px 0"><a class="btn primary" href="#/write">✍️ مقاله جدید</a>'
    +'<button class="btn" type="button" onclick="exportAll()">⬇️ خروجی JSON همه مقاله‌ها</button>'
    +'<button class="btn" type="button" onclick="document.getElementById(\'importFile\').click()">⬆️ وارد کردن JSON</button>'
    +'<input type="file" id="importFile" accept=".json,application/json" style="display:none"></div>'
    +'<div class="card" style="overflow:auto"><table><thead><tr><th>عنوان</th><th>دسته</th><th>وضعیت</th><th>بازدید</th><th>پسند</th><th>عملیات</th></tr></thead><tbody>'
    + all.map(function(a){ return '<tr><td><a href="#/article/'+a.slug+'">'+esc(a.title)+'</a></td><td>'+esc(a.category)+'</td><td><span class="badge '+(a.status==='published'?'pub':'draft')+'">'+(a.status==='published'?'منتشرشده':'پیش‌نویس')+'</span></td><td>'+faNum(a.views||0)+'</td><td>'+faNum(a.likes||0)+'</td>'
      +'<td style="white-space:nowrap"><a class="btn small" href="#/write/'+a.id+'">ویرایش</a> <button class="btn small" type="button" onclick="exportArticleMd(\''+a.id+'\')">Markdown</button> <button class="btn small danger" type="button" onclick="deleteArticle(\''+a.id+'\')">حذف</button></td></tr>'; }).join('')
    +'</tbody></table></div>';
  document.getElementById('importFile').addEventListener('change', function(e){
    var f=e.target.files[0]; if(!f) return;
    var r=new FileReader();
    r.onload=function(){ try{ var data=JSON.parse(r.result); if(!Array.isArray(data)) throw new Error('bad'); saveArticles(data); toast('وارد شد. ✅'); render(); }catch(err){ toast('فایل JSON معتبر نیست.'); } };
    r.readAsText(f);
  });
}
window.exportAll = function(){ download('the-open-notebook-backup.json', JSON.stringify(getArticles(), null, 2), 'application/json;charset=utf-8'); toast('پشتیبان دانلود شد. ⬇️'); };
window.deleteArticle = function(id){
  if(!confirm('این مقاله حذف شود؟')) return;
  saveArticles(getArticles().filter(function(a){ return a.id!==id; })); toast('حذف شد.'); render();
};

function viewSettings(){
  markNav('settings'); setSEO('تنظیمات | دفتر باز','تنظیمات همگام‌سازی با گیت‌هاب و پشتیبان.','');
  var s=getSettings();
  app.innerHTML='<h1>⚙️ تنظیمات</h1>'
    +'<div class="card"><h2>🐙 همگام‌سازی با گیت‌هاب</h2>'
    +'<p class="muted">توکن را اینجا وارد کن؛ فقط در مرورگر تو ذخیره می‌شود و هرگز در هیچ فایلی نوشته نمی‌شود. برای ساخت توکن: GitHub → Settings → Developer settings → Personal access tokens → <b>repo</b> را تیک بزن. توکن را با کسی به اشتراک نگذار و اینجا نفرست.</p>'
    +'<label for="gh-token">توکن گیت‌هاب (Personal Access Token)</label><input id="gh-token" type="password" value="'+esc(s.token)+'" placeholder="ghp_..." autocomplete="off">'
    +'<div class="editor-grid"><div><label for="gh-owner">نام کاربری / مالک ریپو</label><input id="gh-owner" value="'+esc(s.owner)+'"></div>'
    +'<div><label for="gh-repo">نام ریپو</label><input id="gh-repo" value="'+esc(s.repo)+'"></div></div>'
    +'<label for="gh-branch">شاخه (Branch)</label><input id="gh-branch" value="'+esc(s.branch)+'">'
    +'<div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:14px"><button class="btn primary" type="button" onclick="saveGhSettings()">💾 ذخیره تنظیمات</button>'
    +'<button class="btn" type="button" onclick="syncToGitHub()">🔄 همگام‌سازی همه مقاله‌ها با گیت‌هاب</button>'
    +'<button class="btn danger" type="button" onclick="clearGhToken()">🗑️ حذف توکن</button></div>'
    +'<p id="syncStatus" class="muted" style="margin-top:12px">وضعیت همگام‌سازی اینجا نشان داده می‌شود.</p></div>'
    +'<div class="card" style="margin-top:16px"><h2>💾 پشتیبان و بازیابی</h2><p class="muted">مقاله‌ها به‌صورت خودکار در حافظه مرورگر (localStorage) ذخیره می‌شوند. برای امنیت بیشتر، مرتب پشتیبان بگیر.</p>'
    +'<div style="display:flex; gap:10px; flex-wrap:wrap"><button class="btn" type="button" onclick="exportAll()">⬇️ دانلود پشتیبان JSON</button>'
    +'<button class="btn danger" type="button" onclick="resetAll()">بازنشانی به مقاله‌های پیش‌فرض</button></div></div>';
}
window.saveGhSettings = function(){
  var s={ owner:document.getElementById('gh-owner').value.trim()||'Noxborne-confing',
    repo:document.getElementById('gh-repo').value.trim()||'The-open-notebook-',
    branch:document.getElementById('gh-branch').value.trim()||'main',
    token:document.getElementById('gh-token').value.trim(), siteUrl:'https://noxborne-confing.github.io/The-open-notebook-/' };
  saveSettings(s); toast('تنظیمات ذخیره شد. ✅');
};
window.clearGhToken = function(){ var s=getSettings(); s.token=''; saveSettings(s); render(); toast('توکن حذف شد.'); };
window.resetAll = function(){ if(!confirm('همه مقاله‌ها به حالت پیش‌فرض برگردند؟')) return; localStorage.removeItem(LS_ARTICLES); location.hash='#/'; render(); };
window.syncToGitHub = async function(){
  var s=getSettings(), st=document.getElementById('syncStatus');
  if(!s.token){ if(st) st.textContent='اول توکن گیت‌هاب را وارد و ذخیره کن.'; toast('توکن وارد نشده است.'); return; }
  var list=published(getArticles()), ok=0, fail=0;
  if(st) st.textContent='در حال همگام‌سازی '+faNum(list.length)+' مقاله...';
  for(var i=0;i<list.length;i++){
    var a=list[i], path='articles/'+a.slug+'.md';
    try{
      var getRes = await fetch('https://api.github.com/repos/'+s.owner+'/'+s.repo+'/contents/'+path+'?ref='+encodeURIComponent(s.branch), {headers:{'Authorization':'Bearer '+s.token,'Accept':'application/vnd.github+json'}});
      var sha=null; if(getRes.ok){ var gj=await getRes.json(); sha=gj.sha; }
      var putRes = await fetch('https://api.github.com/repos/'+s.owner+'/'+s.repo+'/contents/'+path, {method:'PUT', headers:{'Authorization':'Bearer '+s.token,'Accept':'application/vnd.github+json','Content-Type':'application/json'},
        body: JSON.stringify({message:'Sync article: '+a.slug, content:b64(articleToMarkdown(a)), branch:s.branch, sha:sha})});
      if(putRes.ok) ok++; else fail++;
    }catch(e){ fail++; }
    if(st) st.textContent='همگام‌سازی... '+faNum(ok+fail)+' از '+faNum(list.length);
  }
  if(st) st.innerHTML = 'همگام‌سازی تمام شد: <span class="badge sync-ok">'+faNum(ok)+' موفق</span> ' + (fail?'<span class="badge sync-no">'+faNum(fail)+' ناموفق</span>':'');
  toast('همگام‌سازی تمام شد: '+ok+' موفق، '+fail+' ناموفق.');
};

/* ---------- router ---------- */
function render(keepScroll){
  var hash = location.hash || '#/';
  var parts = hash.replace(/^#\//,'').split('/');
  var keep = keepScroll !== false;
  var y = keep ? window.scrollY : 0;
  if(parts[0]==='' ) viewHome();
  else if(parts[0]==='article' && parts[1]) viewArticle(decodeURIComponent(parts[1]));
  else if(parts[0]==='write') viewWrite(parts[1]||null);
  else if(parts[0]==='bookmarks') viewBookmarks();
  else if(parts[0]==='history') viewHistory();
  else if(parts[0]==='admin') viewAdmin();
  else if(parts[0]==='settings') viewSettings();
  else viewHome();
  if(keep) window.scrollTo(0, y);
}
window.addEventListener('hashchange', function(){ render(false); });

/* theme */
function applyTheme(){
  var t = localStorage.getItem(LS_THEME) || 'light';
  document.documentElement.setAttribute('data-theme', t);
  var b=document.getElementById('themeBtn'); if(b) b.textContent = t==='dark' ? '☀️' : '🌙';
}
document.getElementById('themeBtn').addEventListener('click', function(){
  var t = localStorage.getItem(LS_THEME)==='dark' ? 'light' : 'dark';
  localStorage.setItem(LS_THEME, t); applyTheme();
});
applyTheme();
getArticles();
render(false);
