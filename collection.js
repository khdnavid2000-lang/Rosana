// Resolve paths from this script so the site works in any GitHub Pages project.
const siteRoot = new URL('./', document.currentScript.src)
const filePreview = siteRoot.protocol === 'file:'
const sitePage = (part = '') => new URL(part + (filePreview ? 'index.html' : ''), siteRoot).href
const galleryUrl = sitePage('library/')
const faDigits=value=>String(value).replace(/[0-9]/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])
const serviceNames={"Extension":"افزایش زیربنا","Kitchen":"آشپزخانه","Loft":"زیرشیروانی","Basement":"زیرزمین","Bathroom":"حمام","Full refurb":"بازسازی کامل"}
const types=Object.keys(serviceNames)
const projects=[
{
  "id": "ealing",
  "slug": "ealing-rear-extension",
  "areaKey": "Ealing",
  "typeKeys": [
    "Extension"
  ],
  "weeks": 16,
  "area": "ایلینگ",
  "title": "گسترش خانه به سمت حیاط در ایلینگ",
  "date": "در حال اجرا",
  "intro": "فضایی برای دورهمی‌های خانوادگی، با دو نورگیر سقفی و درهایی که رو به حیاط پشتی باز می‌شوند.",
  "body": "آجرچینی جدید را در امتداد خطوط نمای قدیمی خانه اجرا کردیم. دو نورگیر سقفی، نور روز را به بخش میانی خانه می‌رسانند. در این عکس‌ها مراحل کار را تا گچ‌کاری و نصب اولیهٔ درها می‌بینید.",
  "labels": [
    "بخش جدید خانه با نمای سفید و درهای تاشو",
    "دیوار پشتی در حال ساخت",
    "آجرکاری تازه زیر پنجرهٔ پیش‌آمده",
    "نمای آجری و درهای شیشه‌ای دولنگه",
    "قاب فولادی ورودی حیاط",
    "آشپزخانهٔ باز زیر دو نورگیر سقفی"
  ],
  "english": [
    "Rear extension, Ealing",
    "White rear extension with folding doors",
    "Rear wall under construction",
    "New brickwork below the bay",
    "Brick extension and French doors",
    "Steel opening for garden doors",
    "Open-plan kitchen under two rooflights"
  ]
},
{
  "id": "wandsworth",
  "slug": "wandsworth-refurbishment",
  "areaKey": "Wandsworth",
  "typeKeys": [
    "Full refurb"
  ],
  "weeks": 38,
  "area": "واندزورث",
  "title": "بازسازی کامل خانه در واندزورث",
  "date": "اوت ۲۰۲۶",
  "intro": "خانه‌ای آجری و قدیمی که آن را تا رسیدن به سازهٔ اصلی باز کردیم. شومینه‌ها، پلکان و کف چوبی قدیمی خانه را در طراحی جدید حفظ کردیم.",
  "body": "بعد از برداشتن کف و گچ دیوارها، ابتدا سازه را مقاوم و تأسیسات را نوسازی کردیم. هنگام بازسازی هر اتاق، رنگ و بافت چوب‌های قدیمی و سنگ تیرهٔ شومینه راهنمای ما در انتخاب مصالح بود.",
  "labels": [
    "خانهٔ آجری با درِ ورودی قرمز",
    "نشیمن با شومینهٔ مرمری و مبل‌های سفید",
    "کف‌پله‌های چوب بلوط",
    "پلکان چوبی بالای فضای غذاخوری",
    "پارکت با چیدمان جناغی",
    "اتاق پس از تخریب با شمع‌های فولادی موقت",
    "اجرای تأسیسات در راهروی باریک",
    "تابش نور عصر از درهای شیشه‌ای دولنگه"
  ],
  "english": [
    "Whole-house refurbishment, Wandsworth",
    "Brick townhouse with a red front door",
    "Living room with a marble fireplace and white armchairs",
    "Solid oak stair treads",
    "Timber staircase above the dining room",
    "Herringbone parquet flooring",
    "Stripped-out room with steel props",
    "First fix in a narrow hallway",
    "French doors and afternoon light"
  ]
},
{
  "id": "hackney",
  "slug": "hackney-kitchen-extension",
  "areaKey": "Hackney",
  "typeKeys": [
    "Extension",
    "Kitchen"
  ],
  "weeks": 14,
  "area": "هکنی",
  "title": "گسترش آشپزخانه در هکنی",
  "date": "ژوئن ۲۰۲۶",
  "intro": "آشپزخانه و غذاخوری را در فضایی تازه رو به حیاط کنار هم قرار دادیم.",
  "body": "کابینت‌ها را در امتداد یک دیوار چیدیم و میز غذاخوری را نزدیک اجاق گذاشتیم. نور سقف روی سطح کار می‌تابد و درهای عریض حیاط، رفت‌وآمد بین میز و تراس را آسان می‌کنند.",
  "labels": [
    "آشپزخانهٔ باز با جزیرهٔ چوبی و چراغ آویز",
    "کابینت‌های آبی و صفحهٔ کار چوبی",
    "میز غذاخوری کنار پنجرهٔ پیش‌آمده",
    "نیمکت توکار کنار میز صبحانه",
    "آشپزخانهٔ سفید با کمد بلوطی و نورگیر سقفی",
    "درهای رو به حیاط در زمان ساخت",
    "نورگیرهای سقفی بالای آشپزخانهٔ باز"
  ],
  "english": [
    "Kitchen extension, Hackney",
    "Open-plan kitchen with timber island and pendant",
    "Blue kitchen cabinets and wooden worktop",
    "Dining table by the bay",
    "Built-in breakfast bench",
    "White kitchen with oak pantry and skylights",
    "Garden doors during the build",
    "Rooflights above the open-plan kitchen"
  ]
},
{
  "id": "clapham",
  "slug": "clapham-side-return",
  "areaKey": "Clapham",
  "typeKeys": [
    "Extension",
    "Kitchen"
  ],
  "weeks": 18,
  "area": "کلپم",
  "title": "گسترش آشپزخانه با درهای فولادی در کلپم",
  "date": "مارس ۲۰۲۶",
  "intro": "راهروی باریک کنار خانه به آشپزخانه اضافه شد. از میان قاب‌های باریک و مشکی درهای شیشه‌ای، اتاق‌های مجاور همچنان پیداست.",
  "body": "با بیشتر شدن عرض آشپزخانه، جای کافی برای کار و نگهداری وسایل فراهم شد. تناسب قاب‌های فولادی را از پنجره‌های قدیمی گرفتیم تا حتی وقتی درها بسته‌اند، نور بین اتاق‌ها جریان داشته باشد.",
  "labels": [
    "دستگیرهٔ مشکی درِ کریتال",
    "درهای فولادی مشکی با شیشهٔ شیاردار",
    "طاق ورودی با درهای قاب‌فولادی",
    "جداکنندهٔ شیشه‌ای کریتال در آشپزخانه",
    "درهای دولنگهٔ فولادی رو به راهرو",
    "آشپزخانهٔ باز با صفحهٔ کار مرمری"
  ],
  "english": [
    "Side return with steel doors, Clapham",
    "Black Crittall door handle",
    "Fluted glass and black steel doors",
    "Arched opening with steel framed doors",
    "Crittall partition in kitchen",
    "Steel double doors to hall",
    "Open-plan kitchen and marble worktop"
  ]
},
{
  "id": "chiswick",
  "slug": "chiswick-bathrooms",
  "areaKey": "Chiswick",
  "typeKeys": [
    "Bathroom"
  ],
  "weeks": 9,
  "area": "چیزیک",
  "title": "بازسازی حمام‌ها در چیزیک",
  "date": "ژانویهٔ ۲۰۲۶",
  "intro": "یک حمام خانوادگی و یک دوش‌خانهٔ کوچک‌تر، هر کدام با رنگ، نور و شیرآلاتی متناسب با فضا.",
  "body": "جای پنجره‌ها و شیب سقف، چیدمان حمام را تعیین کرد. وان را زیر پنجره گذاشتیم و بندهای کاشی را با لبهٔ تجهیزات هم‌راستا کردیم. طاقچه‌های توکار هم سطح روشویی را خلوت نگه می‌دارند.",
  "labels": [
    "وان سبز پایه‌دار کنار دیوار زرد",
    "وان مستقل زیر نورگیر سقفی",
    "روشویی سفید با شیر برنجی",
    "وان سفید با لبهٔ برگشته",
    "روشویی کاشی‌کاری‌شده و تیرهای چوبی",
    "وان سنگی با شیرآلات دیواری",
    "حمام سبز تیره در نور پنجره"
  ],
  "english": [
    "Bathrooms, Chiswick",
    "Green clawfoot bath and yellow wall",
    "Freestanding bath under a skylight",
    "White basin with brass tap",
    "White roll-top bath",
    "Tiled vanity and timber beams",
    "Stone bath with wall-mounted taps",
    "Deep green bathroom in window light"
  ]
},
{
  "id": "highgate",
  "slug": "highgate-glass-extension",
  "areaKey": "Highgate",
  "typeKeys": [
    "Extension"
  ],
  "weeks": 20,
  "area": "هایگیت",
  "title": "اتاق شیشه‌ای رو به باغ در هایگیت",
  "date": "نوامبر ۲۰۲۵",
  "intro": "با ساخت اتاقی شیشه‌ای، فضای نشیمن خانه را تا میان درختان باغ گسترش دادیم.",
  "body": "اتاق جدید را نزدیک دیوار باغ ساختیم. قاب‌های باریک اجازه می‌دهند از داخل خانه هم درختان و گیاهان دیده شوند. کف اتاق و تراس را هم‌سطح اجرا کردیم تا عبور از یکی به دیگری آسان باشد.",
  "labels": [
    "اتاق شیشه‌ای میان بوته‌ها",
    "بازتاب باغ روی نمای شیشه‌ای",
    "اتاق شیشه‌ای با سقف شیروانی",
    "تابش نور از سقف شیشه‌ای",
    "نورگیر میان دیوارهای آجری",
    "درهای تاشو رو به تراس"
  ],
  "english": [
    "Glass garden room, Highgate",
    "Glass garden room among shrubs",
    "Reflective pavilion",
    "Gabled glasshouse",
    "Light through a glazed roof",
    "Rooflight between brick walls",
    "Folding doors open to the terrace"
  ]
},
{
  "id": "stoke",
  "slug": "stoke-newington-loft",
  "areaKey": "Stoke Newington",
  "typeKeys": [
    "Loft"
  ],
  "weeks": 12,
  "area": "استوک نیوینگتون",
  "title": "زیرشیروانی چوبی در استوک نیوینگتون",
  "date": "سپتامبر ۲۰۲۵",
  "intro": "در زیرشیروانی، اتاق‌خوابی آرام و فضایی برای کار کنار پنجره‌های سقفی ساختیم و تیرهای چوبی قدیمی را نمایان گذاشتیم.",
  "body": "با افزودن یک پنجرهٔ پیش‌آمده در پشت بام، ارتفاع لازم برای اتاق‌خواب فراهم شد. زیر شیب سقف کمد ساختیم و میز کار کوچکی زیر نورگیرها گذاشتیم. چوب به هر دو بخش اتاق جلوه‌ای یکپارچه می‌دهد.",
  "labels": [
    "اتاق کار زیرشیروانی با تیرهای چوبی و نورگیر سقفی",
    "اتاق‌خواب با خرپاهای چوبی نمایان",
    "نورگیرهای سقفی در زیرشیروانی چوبی",
    "میز کار زیر پنجره‌های سقف شیب‌دار",
    "اتاق‌خواب با پنجرهٔ پیش‌آمدهٔ بام",
    "اتاق‌خواب زیر شیب سقف",
    "چراغ‌های کنار تخت مقابل پنجرهٔ عریض"
  ],
  "english": [
    "Timber loft, Stoke Newington",
    "Loft study with timber and skylights",
    "Bedroom with exposed roof trusses",
    "Skylights over an open timber loft",
    "Desk under pitched roof windows",
    "Bedroom with a dormer window",
    "Attic bedroom beneath the eaves",
    "Bedside lamps by the dormer"
  ]
},
{
  "id": "islington",
  "slug": "islington-basement",
  "areaKey": "Islington",
  "typeKeys": [
    "Basement"
  ],
  "weeks": 30,
  "area": "ایزلینگتون",
  "title": "ساخت زیرزمین در ایزلینگتون",
  "date": "مهٔ ۲۰۲۵",
  "intro": "یک طبقهٔ تازه زیر خانه برای کار، تماشای فیلم و پذیرایی از مهمان‌ها.",
  "body": "از راه‌پلهٔ باز، نور روز به اتاق کار می‌رسد. هرچه از پله‌ها دورتر می‌شویم، اتاق‌ها آرام‌تر و کم‌نورتر می‌شوند. برای سینمای خانگی، دنج‌ترین بخش زیرزمین را انتخاب کردیم.",
  "labels": [
    "پلکان سفید با نردهٔ شیشه‌ای",
    "اتاق کار با کمدهای توکار و کف بلوطی",
    "سینمای خانگی به رنگ آبی تیره",
    "آشپزخانهٔ کوچک زیرزمین",
    "اتاق مهمان با دیوارهای سنگی",
    "نشیمن خانوادگی با کاناپهٔ خاکستری"
  ],
  "english": [
    "Basement dig-out, Islington",
    "White stairs with a glass balustrade",
    "Study with fitted cupboards and oak floor",
    "Dark blue home cinema",
    "Compact basement kitchen",
    "Guest bedroom with stone walls",
    "Family room with grey sofa"
  ]
}
].map(p=>{
 const type=p.typeKeys.map(k=>serviceNames[k]).join(' و ')
 return {...p,type,url:sitePage('projects/'+p.slug+'/'),meta:type+' · '+faDigits(p.weeks)+' هفته'}
})
const credits=`Brett Jordan|SV_9qWNh0Es
Brett Jordan|Hd_NktxSWSY
Brett Jordan|ILvV4_ax8ts
Annie Spratt|cFh2vmAEfos
Brett Jordan|YYOuMH0ilqQ
Brett Jordan|xw11yNLHa04
Bogdan C Rogulin|XS5A8idgP9o
Clay Banks|XV04geaAL1o
Alex Shu|WzRAL_jsb2k
Clay Banks|YbFD5x3hIKo
Alex Cooper|Kq8uV6tZM20
Stefan Lehner|biRt6RXejuk
Jessica Hearn|ut6gWxh3oqQ
Barney Goodman|5pM6fWttKSw
Sosey Interiors|YABErdnJPGc
Annie Trevaskis|C2hQHuQ9Evw
Dex Ezekiel|w_ixTnTRbfc
Mitchell Henderson|mEzzJOcxbNM
Clay Banks|XU_ODlSO9ac
Brett Jordan|FvGlITC4xkk
Brett Jordan|KHHPipRLfRU
Lisa Anna|ecWUXJVIH5s
Lisa Anna|VOaTpI30zfM
Rui Alves|nvpQJngpFaA
Alexandra Gornago|LrrADFcX80w
Lisa Anna|vMcMT49gCzA
Ambitious Studio* · Rick Barrett|kDm04owPPEY
Erik Mclean|dNjW6UWwLHA
Rumman Amin|yhcekxcqasI
Andrea Davis|UrTKHAjfPV8
rü|wP6PrNpzrwQ
Erik Mclean|hT7YoRc49pg
Ela De Pure|JGfXR2a8RNg
Alex Beauchamp|ntkKYgsWe4s
Laura Cleffmann|orr4H2wRL60
Ray Freimanis|qA5TaEQMqHI
ooneiroslyl|Dfe2Aq3CE70
Pascal Meier|QLnXzgPmfns
Tai Bui|SlpQKsocJ3w
MBOR MC|ckSnDzU_xOg
Toa Heftiba|WqE24tdeRMU
Im3rd Media|hGaKGdK1qIk
Andrea Davis|ZsJJKe5RcTo
Alisha Hieb|qly35FEQwA4
Kirsten Miles|NhNccu6YZAE
Clay Banks|QB5IPPxIOyY
Clay Banks|SEnVV0000Z8
Point3D Commercial Imaging Ltd.|Tb4bUf6z9gI
Point3D Commercial Imaging Ltd.|JZOlqbEKV3A
Smart Renovations|YBxrveqHAFU
Alex Tyson|gs26ux9wFCk
Adam Winger|Z8juMgV5FBE
aes|LTMPLbMfs08`.split('\n')
const photos=projects.flatMap(p=>p.images=p.labels.map((alt,i)=>({p,alt,key:`${p.id}-${i+1}`})))
photos.forEach((x,i)=>[x.author,x.source]=credits[i].split('|'))
const items=projects.flatMap(p=>[{p,project:true,key:p.images[0].key,alt:p.title},...p.images])
const areas=projects.slice().sort((a,b)=>a.area.localeCompare(b.area,'fa'))
const get=k=>photos.find(x=>x.key===k)
