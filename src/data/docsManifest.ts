/**
 * AUTO-GENERATED FROM REPOSITORY DOCS
 * Count: 113 documents
 */

export interface DocHeading {
  id: string;
  text: string;
  level: number;
}

export interface DocEntry {
  id: string;
  slug: string;
  lang: 'fa' | 'en' | 'prs-af' | 'tg';
  category: 'getting-started' | 'tutorials' | 'guides' | 'api' | 'development';
  title: string;
  summary: string;
  content: string;
  headings: DocHeading[];
  counterpartSlug?: string;
  counterparts?: Partial<Record<'fa' | 'en' | 'prs-af' | 'tg', string>>;
  filePath: string;
}

export const ALL_DOCS: DocEntry[] = [
  {
    "id": "fa-api-cache",
    "slug": "api/cache",
    "lang": "fa",
    "category": "api",
    "title": "مرجع ماژول کش (parsikit.cache)",
    "summary": "زیرساخت کشینگ حافظه‌ای با کارایی بالا و ایمن در برابر چندریسمانی (Thread-safe) برای محاسبات پرهزینه عددی و زبانی.",
    "content": "# مرجع ماژول کش (`parsikit.cache`)\n\nزیرساخت کشینگ حافظه‌ای با کارایی بالا و ایمن در برابر چندریسمانی (Thread-safe) برای محاسبات پرهزینه عددی و زبانی.\n\n---\n\n## ۱. معرفی و کاربرد\n\nماژول `parsikit.cache` سازوکار کشینگ مبتنی بر الگوریتم شبه-LRU را فراهم می‌کند که به صورت داخلی در توابعی با بار پردازشی تکراری نظیر تبدیل اعداد بسیار بزرگ به حروف (`parsikit.number.number_to_words`) مورد استفاده قرار می‌گیرد.\n\n> **نکته درباره پایداری ماژول:** این ماژول در درجه اول یک ماژول زیرساختی (Internal Infrastructure) برای خود کتابخانه است. با این حال کلاس‌ها و دکوراتورهای آن پایدار و در پروژه‌های شما نیز به صورت مستقل قابل استفاده هستند.\n\n---\n\n## ۲. کلاس‌ها\n\n### `ThreadSafeLRUCache`\n\n```python\nclass ThreadSafeLRUCache:\n    def __init__(self, maxsize: int = 1024) -> None\n```\n\nکش سبک و محافظت‌شده با قفل بازگشتی `threading.RLock` در حافظه رم جهت جلوگیری از بن‌بست در فراخوانی‌های تو در تو و بازگشتی.\n\n#### اعتبارسنجی ظرفیت:\n- آرگومان `maxsize` باید عدد صحیح (`int`) باشد. مقادیر غیرصحیح خطای `TypeError` تولید می‌کنند.\n- مقدار `maxsize` باید بزرگتر یا مساوی صفر باشد (`maxsize >= 0`). اعداد منفی خطای `ValueError` ایجاد می‌کنند.\n- مقدار `maxsize = 0` به عنوان **حالت بدون ذخیره‌سازی (no-storage)** عمل کرده و هیچ مقداری را ذخیره نمی‌کند.\n\n#### متدها و ویژگی‌ها:\n- **`get(key: Any, default: Any = None) -> Any`**: مقدار کلید را بازمی‌گرداند و جایگاه کلید را در لیست دسترسی‌های اخیر به عنوان تازه‌ترین (MRU) به‌روزرسانی می‌کند. در صورت عدم وجود، مقدار `default` را می‌دهد.\n- **`set(key: Any, value: Any) -> None`**: مقدار را ذخیره یا به‌روزرسانی می‌کند. در صورتی که کلید از قبل موجود باشد، بدون حذف آیتم‌های دیگر، مقدار آن به‌روز شده و به تازه‌ترین جایگاه منتقل می‌شود. در صورت تکمیل ظرفیت، قدیمی‌ترین آیتم بدون استفاده (LRU) حذف می‌گردد.\n- **`clear() -> None`**: کل مقادیر کش را پاکسازی کرده و آمارهای Hit و Miss را صفر می‌کند.\n- **`pop(key: Any, default: Any = ...) -> Any`**: کلید مشخص‌شده را حذف و مقدار آن را برمی‌گرداند. در صورت عدم وجود کلید و عدم ارسال پیش‌فرض، `KeyError` صادر می‌کند.\n- **`keys_order`**: فهرستی از کلیدهای ذخیره‌شده را به ترتیب از قدیمی‌ترین (LRU) تا تازه‌ترین (MRU) برمی‌گرداند.\n- **`__len__()` و `__contains__(key)`**: پشتیبانی از پروتکل‌های استاندارد پایتونی نظیر `len(cache)` و `key in cache`.\n\n---\n\n## ۳. دکوراتورها\n\n### دکوراتور `@memoize`\n\n```python\nfrom parsikit.cache import memoize\n\n@memoize(maxsize=1024)\ndef my_func(a, b):\n    ...\n```\n\nدکوراتور پایتونی برای به خاطر سپردن (Memoization) خروجی توابع خالص به ازای ورودی‌های مشخص.\n\n#### قابلیت‌های کلیدی:\n1. **هماهنگی با پیکربندی سراسری:** وضعیت `parsikit.config.enable_cache` را بررسی می‌کند. اگر روی `False` باشد، کش را دور می‌زند و مستقیماً تابع اصلی را فراخوانی می‌کند.\n2. **ایمنی در محیط‌های چندنخی و توابع بازگشتی:** با استفاده از `threading.RLock` تضمین می‌کند که دسترسی‌های همزمان چند ریسمان و همچنین توابع بازگشتی بدون خطر بن‌بست (Deadlock) اجرا شوند.\n3. **تفکیک دقیق مقادیر None و مقادیر تهی:** با استفاده از نگه‌دارنده درونی (Sentinel)، تمایز کامل میان مقدار بازگشتی `None` یا مقادیر Falsey با خطای Cache Miss تضمین می‌شود.\n4. **رفتار هوشمند در برابر آرگومان‌های Unhashable:** چنانچه آرگومان‌های تابع شامل لیست، دیکشنری، مجموعه یا ساختارهای غیرقابل هش باشند، به جای ایجاد خطای `TypeError`، کش به صورت خودکار دور زده شده و تابع با موفقیت اجرا می‌شود.\n5. **حفظ هویت شیء (Object Identity):** اشیای کش‌شده بدون کپی عمیق غیرضروری و به صورت ارجاع بازگردانده می‌شوند.\n6. **ابزارهای بازرسی و مدیریت:** تابع دکوریت‌شده خصوصیات زیر را در اختیار برنامه‌نویس قرار می‌دهد:\n   - `func.cache`: ارجاع به نمونه `ThreadSafeLRUCache`.\n   - `func.cache_clear()`: پاکسازی کش و ریست کردن آمار.\n   - `func.cache_info()`: گزارش وضعیت شامل hits، misses، maxsize و currsize.\n\n#### مثال کاربردی:\n\n```python\nimport parsikit\nfrom parsikit.cache import memoize\n\n@memoize(maxsize=256)\ndef calculate_vat_report(invoice_id: int, rate: float = 0.10) -> dict:\n    # محاسبات سنگین دیتابیسی یا ریاضی\n    return {\"id\": invoice_id, \"tax\": 150000}\n\n# فراخوانی اول تابع را اجرا کرده و خروجی را کش می‌کند\nresult1 = calculate_vat_report(1024)\n\n# فراخوانی دوم بلافاصله از حافظه رم برگردانده می‌شود\nresult2 = calculate_vat_report(1024)\nassert result1 is result2\n\n# مشاهده آمار کش\ninfo = calculate_vat_report.cache_info()\nprint(f\"Hits: {info.hits}, Misses: {info.misses}\")\n\n# پاکسازی کش\ncalculate_vat_report.cache_clear()\n\n# خاموش کردن موقت کش\nparsikit.config.enable_cache = False\nresult3 = calculate_vat_report(1024)  # تابع مجدداً اجرا می‌شود\nparsikit.config.reset_defaults()\n```\n\n---\n\n## ۴. نکات و محدودیت‌ها\n\n- **آرگومان‌های غیرقابل هش (Unhashable):** ارسال لیست یا دیکشنری باعث پرتاب خطای `TypeError` نمی‌شود، بلکه تابع به صورت مستقیم اجرا شده و کش دور زده می‌شود.\n- **نتایج تغییرپذیر (Mutable):** از آنجا که اشیاء با ارجاع کش می‌شوند، تغییر در خروجی دریافتی (مانند تغییر مقدار درون دیکشنری بازگشتی) در نسخه‌های بعدی فراخوانی نیز منعکس می‌گردد مگر اینکه مصرف‌کننده از آن کپی تهیه کند.\n- **ایزولاسیون پردازه‌ها:** کش در سطح حافظه رم یک پردازه عمل می‌کند و در مدل چندپردازه‌ای (مانند چندین Worker در Gunicorn) هر پردازه کش مستقل خود را دارد.\n",
    "headings": [
      {
        "id": "مرجع-ماژول-کش-parsikit-cache",
        "text": "مرجع ماژول کش (parsikit.cache)",
        "level": 1
      },
      {
        "id": "۱-معرفی-و-کاربرد",
        "text": "۱. معرفی و کاربرد",
        "level": 2
      },
      {
        "id": "۲-کلاس-ها",
        "text": "۲. کلاس‌ها",
        "level": 2
      },
      {
        "id": "threadsafelrucache",
        "text": "ThreadSafeLRUCache",
        "level": 3
      },
      {
        "id": "۳-دکوراتورها",
        "text": "۳. دکوراتورها",
        "level": 2
      },
      {
        "id": "دکوراتور-memoize",
        "text": "دکوراتور @memoize",
        "level": 3
      },
      {
        "id": "۴-نکات-و-محدودیت-ها",
        "text": "۴. نکات و محدودیت‌ها",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/api/cache.md",
    "counterparts": {
      "en": "api/cache",
      "prs-af": "api/cache",
      "tg": "api/cache"
    },
    "counterpartSlug": "api/cache"
  },
  {
    "id": "fa-api-calendar",
    "slug": "api/calendar",
    "lang": "fa",
    "category": "api",
    "title": "parsikit.calendar — موتور تقویم ماژولار چندکشوری",
    "summary": "زیرسیستم parsikit.calendar در نسخه ParsiKit v3.3.3 معرفی شده است و یک زیرساخت خالص پایتونی بدون وابستگی خارجی برای تقویم‌های منطقه‌ای ارائه می‌دهد. این معماری محاسبات نجومی، پروفایل کشورها، قواعد تکرار رویدادها، اصلاحیه‌",
    "content": "# `parsikit.calendar` — موتور تقویم ماژولار چندکشوری\n\nزیرسیستم `parsikit.calendar` در نسخه **ParsiKit v3.3.3** معرفی شده است و یک زیرساخت خالص پایتونی بدون وابستگی خارجی برای تقویم‌های منطقه‌ای ارائه می‌دهد. این معماری محاسبات نجومی، پروفایل کشورها، قواعد تکرار رویدادها، اصلاحیه‌های رسمی سالانه، ایندکس با سرعت $O(1)$ و بومی‌سازی را کاملاً از هم جدا می‌کند.\n\n---\n\n## پروفایل‌های کشورها\n\n| کشور | کد ISO | تقویم رسمی | زبان پیش‌فرض | شروع هفته | تعطیلی آخر هفته |\n|---|---|---|---|---|---|\n| **ایران** | `IR` | `iranian_solar_hijri` | `fa-IR` | شنبه (`5`) | جمعه (`4`) |\n| **افغانستان** | `AF` | `afghan_solar_hijri` | `fa-AF` (پشتیبانی از `ps-AF`) | شنبه (`5`) | جمعه (`4`) |\n| **تاجیکستان** | `TJ` | `gregorian` | `tg-TJ` | دوشنبه (`0`) | شنبه و یکشنبه (`5, 6`) |\n\n---\n\n## ساخت و پیکربندی `CalendarEngine`\n\n```python\nfrom parsikit.calendar import CalendarEngine\n\nir = CalendarEngine(\"IR\")\naf_kabul = CalendarEngine(\"AF\", locale=\"ps-AF\", afghan_mode=\"kabul_astronomical\")\ntj = CalendarEngine(\"TJ\")\n```\n\n### پارامترهای سازنده\n- `country`: کد دوحرفی کشور (`\"IR\"`, `\"AF\"`, `\"TJ\"`). در صورت کد نامعتبر خطای `InvalidCountryError` صادر می‌شود.\n- `locale`: زبان خروجی (`\"en\"`, `\"fa-IR\"`, `\"fa-AF\"`, `\"ps-AF\"`, `\"tg-TJ\"`).\n- `afghan_mode`: حالت محاسبه سال تحویل برای افغانستان (`\"standard\"`، `\"kabul_astronomical\"` بر اساس نصف‌النهار کابل `69.1833° E`، یا `\"arithmetic_33\"`).\n- `lunar_method`: روش برآورد تقویم قمری (`\"tabular_civil\"` یا `\"tabular_kuwaiti\"`) که فقط برای رویدادهای فاقد اعلام رسمی به کار می‌رود.\n\n---\n\n## متدهای کلیدی\n\n- **تبدیل و اعتبارسنجی تاریخ:** `today()`، `to_gregorian()`، `from_gregorian()`، `convert_date()`، `is_valid_date()`، `is_leap_year()`\n- **فراداده و قالب‌بندی:** `get_weekday()`، `get_month_info()`، `get_year_info()`، `format_date()`\n- **جستجوی رویدادها و تعطیلات:** `get_day_summary(..., include_estimated=False)`، `get_events(..., include_estimated=False)`، `get_year_events()`، `get_holidays(..., include_estimated=False)`، `get_events_by_category()`\n- **روزهای کاری و جدول ماهانه:** `is_holiday(..., include_estimated=False)`، `is_non_working_day(..., include_estimated=False)`، `count_workdays(..., include_estimated=False)`، `get_upcoming_events(..., include_estimated=False)`، `get_month(..., include_estimated=False)`، `get_month_grid(..., include_estimated=False)`، `get_week(..., include_estimated=False)`\n- **اعتبارسنجی دیتاست:** `validate_datasets(raise_on_error=False)`\n\n---\n\n## دقت نجومی، سطح اطمینان، منطقه زمانی و اولویت قواعد\n\n1. **تشخیص منطقه زمانی در `today()`:** متد `CalendarEngine.today()` تاریخ روز را بر اساس منطقه زمانی رسمی کشور (`Asia/Tehran`، `Asia/Kabul`، `Asia/Dushanbe`) با جایگزین قطعی اختلاف ساعت از UTC محاسبه می‌کند و به ساعت محلی سیستم میزبان وابسته نیست.\n2. **پنجره دقت نجومی ایران و افغانستان:** تطبیق رسمی با مرکز تقویم دانشگاه تهران (`calendar.ut.ac.ir`) برای بازه `۱۳۰۰–۱۵۰۰ هجری شمسی` است. محاسبه مستقیم اعتدال بهاری میوس در نصف‌النهار ایران (`52.5° E`) در بازه `۱۲۵۰–۱۵۵۰` انجام می‌شود (با حساسیت `ΔT` در حوالی `۱۵۰۳`). در بازه‌های `۱۱۷۸–۱۲۴۹` و `۱۵۵۱–۱۶۳۳` از محاسبه بورکوفسکی (۱۹۹۶) استفاده می‌شود (نه انتگرال‌گیری مستقیم نجومی، با حساسیت `ΔT` در حوالی `۱۶۰۲`). در افغانستان حالت `standard` یک قرارداد فنی هم‌راستا با CLDR/ICU است، `kabul_astronomical` بر اساس نصف‌النهار کابل (`69.1833° E`) در سال‌هایی مانند `۱۳۷۵`، `۱۳۷۹` و `۱۴۰۸` یک روز تفاوت دارد و `arithmetic_33` چرخه ۳۳ساله از مبنای `۹۷۹` است (تفاوت با `standard` در `۱۵۰۳`).\n3. **تفکیک رویدادهای قطعی و برآوردی (`include_estimated`):** محاسبات ریاضی هجری قمری هرگز برچسب `official` نمی‌گیرند و با وضعیت `estimated` (یا `provisional`) ثبت می‌شوند. به‌صورت پیش‌فرض (`include_estimated=False`)، متدهای تشخیص تعطیلی و روز کاری (`is_holiday()`، `is_non_working_day()`، `count_workdays()`، `get_holidays()` و فیلترهای تعطیلات) تنها رویدادهای تأییدشده (`official` یا `calculated`) را تعطیلی می‌شمارند، در حالی که `get_events()` خام همچنان رویدادهای برآوردی را با وضعیت اصلی‌شان برمی‌گرداند.\n4. **اولویت روز کاری و سال شروع قانونی در تاجیکستان:** اولویت روز غیرکاری عبارت است از: (۱) لغو دستی روز کاری، (۲) تعطیل جایگزین/انتقالی، (۳) آخر هفته، (۴) تعطیلی غیرکاری تأییدشده، (۵) تعطیلی غیرکاری برآوردی در صورت `include_estimated=True`. در تاجیکستان، فیلد `effective_from` بیانگر **اولین سال وقوع قانونی** است نه سال تصویب قانون در مواردی که تاریخ مناسبت پیش از تصویب گذشته باشد (مانند ۱۱ ژانویه از `۲۰۲۶`، ۲۱ آوریل از `۲۰۲۶` و ۷ ژوئن روز امنیت غذایی از `۲۰۲۷`). انتقال روزهای کاری (`workdays.json`) و تفکیک `secondary_calendar_system=None` نیز بدون تغییر در `get_holidays()` اعمال می‌شود.\n",
    "headings": [
      {
        "id": "parsikit-calendar-موتور-تقویم-ماژولار-چندکشوری",
        "text": "parsikit.calendar — موتور تقویم ماژولار چندکشوری",
        "level": 1
      },
      {
        "id": "پروفایل-های-کشورها",
        "text": "پروفایل‌های کشورها",
        "level": 2
      },
      {
        "id": "ساخت-و-پیکربندی-calendarengine",
        "text": "ساخت و پیکربندی CalendarEngine",
        "level": 2
      },
      {
        "id": "پارامترهای-سازنده",
        "text": "پارامترهای سازنده",
        "level": 3
      },
      {
        "id": "متدهای-کلیدی",
        "text": "متدهای کلیدی",
        "level": 2
      },
      {
        "id": "دقت-نجومی،-سطح-اطمینان،-منطقه-زمانی-و-اولویت-قواعد",
        "text": "دقت نجومی، سطح اطمینان، منطقه زمانی و اولویت قواعد",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/api/calendar.md",
    "counterparts": {
      "en": "api/calendar",
      "prs-af": "api/calendar",
      "tg": "api/calendar"
    },
    "counterpartSlug": "api/calendar"
  },
  {
    "id": "fa-api-datetime",
    "slug": "api/datetime",
    "lang": "fa",
    "category": "api",
    "title": "مرجع توابع تاریخ جلالی و زمان نسبی (parsikit.datetime)",
    "summary": "ماژول parsikit.datetime ابزارهای دقیق محاسبات تقویم هجری شمسی (جلالی) و تبدیل آن به گاه‌شماری میلادی را بدون نیاز به وابستگی خارجی فراهم می‌سازد.",
    "content": "# مرجع توابع تاریخ جلالی و زمان نسبی (`parsikit.datetime`)\n\nماژول `parsikit.datetime` ابزارهای دقیق محاسبات تقویم هجری شمسی (جلالی) و تبدیل آن به گاه‌شماری میلادی را بدون نیاز به وابستگی خارجی فراهم می‌سازد.\n\n---\n\n## ۱. تبدیل تقویم‌ها\n\n### `gregorian_to_jalali(gy: int, gm: int, gd: int) -> tuple[int, int, int]`\nتاریخ میلادی (سال، ماه، روز) را با دقت بالا به تاریخ هجری شمسی (سال، ماه، روز) تبدیل می‌کند. ورودی‌های ماه (۱ تا ۱۲) و روز (۱ تا ۳۱) به طور دقیق اعتبارسنجی شده و در صورت خروج از محدوده، خطای `ValueError` صادر می‌شود.\n\n```python\nimport parsikit\n\njy, jm, jd = parsikit.gregorian_to_jalali(2026, 7, 6)\nprint(jy, jm, jd)  # (1405, 4, 15)\n```\n\n### `jalali_to_gregorian(jy: int, jm: int, jd: int) -> tuple[int, int, int]`\nتاریخ هجری شمسی را به تاریخ میلادی متناظر تبدیل می‌کند. در صورت مقادیر نامعتبر ماه یا روز خطای `ValueError` ایجاد می‌گردد.\n\n```python\ngy, gm, gd = parsikit.jalali_to_gregorian(1405, 4, 15)\nprint(gy, gm, gd)  # (2026, 7, 6)\n```\n\n---\n\n## ۲. بررسی سال کبیسه و اسامی ماه‌ها\n\n### `is_jalali_leap(jy: int) -> bool`\nبررسی می‌کند که آیا سال شمسی مشخص‌شده کبیسه (۳۶۶ روزه با ۳۰ روز در ماه اسفند) است یا خیر. محاسبات منطبق بر دوره‌های سال‌شماری خورشیدی است.\n\n```python\nprint(parsikit.is_jalali_leap(1399))  # True\nprint(parsikit.is_jalali_leap(1400))  # False\nprint(parsikit.is_jalali_leap(1403))  # True\n```\n\n### `get_jalali_month_name(month: int) -> str`\nنام فارسی ماه شمسی را برمی‌گرداند (۱: فروردین، ...، ۱۲: اسفند).\n\n### `format_jalali(jy: int, jm: int, jd: int, pattern: str = \"YYYY/MM/DD\", *, persian_digits: bool = False) -> str`\nتاریخ شمسی را در قالب رشته‌ای با الگوی مورد نظر فرمت می‌کند. با فعال‌سازی `persian_digits=True`، ارقام به صورت فارسی درج می‌شوند (مانند `'۱۴۰۵/۰۴/۱۵'`).\n\n---\n\n## ۳. نمایش زمان نسبی فارسی (`humanize_relative_time`)\n\n### `humanize_relative_time(dt_or_seconds, reference=None) -> str`\nیک شیء زمان (`datetime`) یا فاصله زمانی بر حسب ثانیه را به عبارت خوانا و محاوره‌ای فارسی تبدیل می‌کند (با اعداد فارسی):\n\n- `هم‌اکنون`\n- `۱۵ دقیقه پیش` / `در ۱۵ دقیقه آینده`\n- `۳ ساعت پیش` / `در ۳ ساعت آینده`\n- `دیروز` / `فردا`\n- `۵ روز پیش`\n- `۲ ماه پیش`\n- `۳ سال پیش`\n",
    "headings": [
      {
        "id": "مرجع-توابع-تاریخ-جلالی-و-زمان-نسبی-parsikit-datetime",
        "text": "مرجع توابع تاریخ جلالی و زمان نسبی (parsikit.datetime)",
        "level": 1
      },
      {
        "id": "۱-تبدیل-تقویم-ها",
        "text": "۱. تبدیل تقویم‌ها",
        "level": 2
      },
      {
        "id": "gregoriantojalali-gy-int-gm-int-gd-int-tuple-int-int-int",
        "text": "gregoriantojalali(gy: int, gm: int, gd: int) -> tuple[int, int, int]",
        "level": 3
      },
      {
        "id": "jalalitogregorian-jy-int-jm-int-jd-int-tuple-int-int-int",
        "text": "jalalitogregorian(jy: int, jm: int, jd: int) -> tuple[int, int, int]",
        "level": 3
      },
      {
        "id": "۲-بررسی-سال-کبیسه-و-اسامی-ماه-ها",
        "text": "۲. بررسی سال کبیسه و اسامی ماه‌ها",
        "level": 2
      },
      {
        "id": "isjalalileap-jy-int-bool",
        "text": "isjalalileap(jy: int) -> bool",
        "level": 3
      },
      {
        "id": "getjalalimonthname-month-int-str",
        "text": "getjalalimonthname(month: int) -> str",
        "level": 3
      },
      {
        "id": "formatjalali-jy-int-jm-int-jd-int-pattern-str-yyyy-mm-dd-persiandigits-bool-false-str",
        "text": "formatjalali(jy: int, jm: int, jd: int, pattern: str = \"YYYY/MM/DD\", , persiandigits: bool = False) -> str",
        "level": 3
      },
      {
        "id": "۳-نمایش-زمان-نسبی-فارسی-humanizerelativetime",
        "text": "۳. نمایش زمان نسبی فارسی (humanizerelativetime)",
        "level": 2
      },
      {
        "id": "humanizerelativetime-dtorseconds-reference-none-str",
        "text": "humanizerelativetime(dtorseconds, reference=None) -> str",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/fa/api/datetime.md",
    "counterparts": {
      "en": "api/datetime",
      "prs-af": "api/datetime",
      "tg": "api/datetime"
    },
    "counterpartSlug": "api/datetime"
  },
  {
    "id": "fa-api-dev_and_gui",
    "slug": "api/dev_and_gui",
    "lang": "fa",
    "category": "api",
    "title": "مرجع ابزارهای توسعه و گرافیک (parsikit.dev, parsikit.gui, parsikit.reshaper)",
    "summary": "ابزارهای ویژه برای عیب‌یابی متنی، هم‌ترازی بصری در جدول‌ها، لاگ‌گیری و نمایش صحیح متن فارسی در رابط‌های گرافیکی (GUI).",
    "content": "# مرجع ابزارهای توسعه و گرافیک (`parsikit.dev`, `parsikit.gui`, `parsikit.reshaper`)\n\nابزارهای ویژه برای عیب‌یابی متنی، هم‌ترازی بصری در جدول‌ها، لاگ‌گیری و نمایش صحیح متن فارسی در رابط‌های گرافیکی (GUI).\n\n---\n\n## ۱. قالب‌بندی بصری هم‌تراز (`pformat` و `persian_fstring`)\n\nکاراکترهای صفر-عرض مانند نیم‌فاصله (`\\u200C`) و اعراب‌ها طول کاراکتری دارند اما عرض نمایشی ندارند؛ توابع استاندارد پایتون در قالب‌بندی ستونی متون فارسی این تفاوت را لحاظ نکرده و جداول را کج می‌کنند.\n\n### `pformat(template: str, *args, **kwargs) -> str`\nمتن را با در نظر گرفتن عرض واقعی بصری (Visual Width) کاراکترها مرتب کرده و فاصله‌گذاری‌ها را هم‌تراز می‌کند. پشتیبانی از پیشوند `:fa` برای تبدیل هم‌زمان ارقام و ویرگول‌های هزارگان.\n\n```python\nfrom parsikit.dev import pformat\n\nline = pformat(\"{:15} | {:>10:fa}\", \"کتاب‌ها\", 15000)\nprint(line)  # 'کتاب‌ها         |     ۱۵،۰۰۰'\n```\n\n### `persian_fstring(template: str, **kwargs) -> str`\nمانند `pformat` برای عبارات الگویی با پشتیبانی از نام متغیرها.\n\n---\n\n## ۲. ابزارهای عیب‌یابی و آزمایش (`parsikit.dev`)\n\n### `inspect_text(text: str) -> dict`\nساختار متن را کالبدشکافی کرده و وضعیت نیم‌فاصله‌ها، ارقام، اعراب و نویسه‌های عربی را گزارش می‌دهد:\n```python\nfrom parsikit.dev import inspect_text\n\nreport = inspect_text(\"نمونه ۱۲۳\")\nprint(report)\n# {'length': ..., 'has_arabic_chars': False, 'has_zwnj': False, 'has_persian_digits': True, ...}\n```\n\n### `debug_text(text: str) -> None`\nگزارش رنگی خوانا و تشخیصی از ویژگی‌های متن را در ترمینال چاپ می‌کند. خروجی رنگی از استانداردهای مدرن `NO_COLOR`، `FORCE_COLOR`، ترمینال ویندوز (`WT_SESSION`) و ConEmu تبعیت می‌کند.\n\n### `validate_batch(items: list, model_class, silent: bool = False) -> dict`\nمجموعه‌ای از داده‌ها را به صورت دسته‌ای ارزیابی کرده و تعداد موارد معتبر و نامعتبر را به همراه خطاها تفکیک می‌کند.\n\n---\n\n## ۳. بازآرایی گرافیکی و اتصال به رابط کاربر (`parsikit.reshaper`, `parsikit.gui`)\n\n### `reshape_for_graphics(text: str, reverse: bool = True) -> str`\nمتن فارسی را برای موتورهای رندر فاقد موتور HarfBuzz (مانند Pygame، Pillow، OpenCV و ReportLab) شکل‌دهی و دوجهته‌سازی می‌کند.\n\n### `reshape_paragraph_for_graphics(text: str, max_chars_per_line: int, reverse: bool = True) -> str`\nپاراگراف چندخطی را شکسته و هر سطر را به صورت متصل و آینه‌ای آماده رسم می‌کند.\n\n### `bind_persian_input(widget, input_type: Literal[\"text\", \"national_code\", \"card_number\", \"postal_code\", \"sheba\"] = \"text\", *, digit_style: Literal[\"persian\", \"english\", \"native\", \"none\"] | None = None, smart_spacing: bool = False, snippets: dict[str, str] | None = None, enable_shortcuts: bool = False) -> None`\nویجت‌های ورودی متنی را در فریم‌ورک‌های گرافیکی به دستیار تایپ فارسی زنده و محافظ مکان‌نما مجهز می‌سازد:\n- **فریم‌ورک‌های پشتیبانی‌شده (وابستگی‌های اختیاری بیرونی)**:\n  - فریم‌ورک Tkinter: ویجت‌های `tk.Entry`، `ttk.Entry` و `tk.Text`\n  - فریم‌ورک CustomTkinter: ویجت‌های `ctk.CTkEntry` و `ctk.CTkTextbox`\n  - فریم‌ورک Qt: ویجت‌های `QLineEdit`، `QTextEdit` و `QPlainTextEdit` در نسخه‌های PyQt5، PyQt6، PySide2 و PySide6\n  - *نکته:* پارسی‌کیت فریم‌ورک‌های گرافیکی را همراه خود نصب نمی‌کند؛ ابزار مورد نیاز دسکتاپ را به‌صورت جداگانه نصب کنید.\n- **حفظ هوشمند مکان‌نما، انتخاب متن و هماهنگی با ابزارک‌ها**:\n  - از تطبیق توالی `SequenceMatcher` برای متن و ردیابی ارقام معنایی برای فیلدهای ساختاریافته استفاده می‌کند.\n  - در ویجت‌های Qt شاخص‌های UTF-16 را به کدپوینت‌های پایتون تبدیل می‌کند تا ایموجی‌ها باعث خطای آفست نشوند.\n  - رویدادهای موجود برنامه در Tkinter را با `add=\"+\"` حفظ می‌کند، کلیدهای ناوبری، میانبرهای `Ctrl+A/C/Z/Y`، ترکیب‌های `Alt` و کلیدهای تغییر زبان کیبورد را نادیده می‌گیرد (در حالی که `Shift`/`CapsLock`/`NumLock` فعال می‌مانند)، فاصله انتهایی حین تایپ در `smart_spacing=True` را حفظ می‌کند و تاریخچه Undo را با ویرایش کمینه نگه می‌دارد.\n- **پارامترها**:\n  - `input_type`: نوع ورودی شامل `\"text\"`، `\"national_code\"`، `\"card_number\"`، `\"postal_code\"` یا `\"sheba\"` (در غیر این صورت `ValueError`).\n  - `digit_style`: شیوه تبدیل ارقام (`None`، `\"persian\"`، `\"english\"`، `\"native\"` یا `\"none\"`).\n  - `smart_spacing`: فعال‌سازی اصلاح خودکار نیم‌فاصله‌ها حین تایپ (`می‌` و `‌ها`) با حفظ فاصله‌های در حال تایپ.\n  - `snippets`: دیکشنری جایگزینی میانبرهای متنی (مثلاً `{\"//salam\": \"سلام و درود\"}`).\n  - `enable_shortcuts`: پیش‌فرض `False`؛ در صورت `True` میانبر `Shift+Space` را برای درج نیم‌فاصله فعال می‌کند.\n\n### `unbind_persian_input(widget) -> None`\nاتصال رویدادها، میانبرها (از جمله جداسازی `QShortcut` در Qt) و سیگنال‌های مدیریت‌شده توسط پارسی‌کیت را بدون حذف هندلرهای اختصاصی برنامه و بدون خطا روی ویجت‌های تخریب‌شده قطع می‌نماید.\n",
    "headings": [
      {
        "id": "مرجع-ابزارهای-توسعه-و-گرافیک-parsikit-dev-parsikit-gui-parsikit-reshaper",
        "text": "مرجع ابزارهای توسعه و گرافیک (parsikit.dev, parsikit.gui, parsikit.reshaper)",
        "level": 1
      },
      {
        "id": "۱-قالب-بندی-بصری-هم-تراز-pformat-و-persianfstring",
        "text": "۱. قالب‌بندی بصری هم‌تراز (pformat و persianfstring)",
        "level": 2
      },
      {
        "id": "pformat-template-str-args-kwargs-str",
        "text": "pformat(template: str, args, kwargs) -> str",
        "level": 3
      },
      {
        "id": "persianfstring-template-str-kwargs-str",
        "text": "persianfstring(template: str, kwargs) -> str",
        "level": 3
      },
      {
        "id": "۲-ابزارهای-عیب-یابی-و-آزمایش-parsikit-dev",
        "text": "۲. ابزارهای عیب‌یابی و آزمایش (parsikit.dev)",
        "level": 2
      },
      {
        "id": "inspecttext-text-str-dict",
        "text": "inspecttext(text: str) -> dict",
        "level": 3
      },
      {
        "id": "debugtext-text-str-none",
        "text": "debugtext(text: str) -> None",
        "level": 3
      },
      {
        "id": "validatebatch-items-list-modelclass-silent-bool-false-dict",
        "text": "validatebatch(items: list, modelclass, silent: bool = False) -> dict",
        "level": 3
      },
      {
        "id": "۳-بازآرایی-گرافیکی-و-اتصال-به-رابط-کاربر-parsikit-reshaper-parsikit-gui",
        "text": "۳. بازآرایی گرافیکی و اتصال به رابط کاربر (parsikit.reshaper, parsikit.gui)",
        "level": 2
      },
      {
        "id": "reshapeforgraphics-text-str-reverse-bool-true-str",
        "text": "reshapeforgraphics(text: str, reverse: bool = True) -> str",
        "level": 3
      },
      {
        "id": "reshapeparagraphforgraphics-text-str-maxcharsperline-int-reverse-bool-true-str",
        "text": "reshapeparagraphforgraphics(text: str, maxcharsperline: int, reverse: bool = True) -> str",
        "level": 3
      },
      {
        "id": "bindpersianinput-widget-inputtype-literal-text-nationalcode-cardnumber-postalcode-sheba-text-digitstyle-literal-persian-english-native-none-none-none-smartspacing-bool-false-snippets-dict-str-str-none-none-enableshortcuts-bool-false-none",
        "text": "bindpersianinput(widget, inputtype: Literal[\"text\", \"nationalcode\", \"cardnumber\", \"postalcode\", \"sheba\"] = \"text\", , digitstyle: Literal[\"persian\", \"english\", \"native\", \"none\"] | None = None, smartspacing: bool = False, snippets: dict[str, str] | None = None, enableshortcuts: bool = False) -> None",
        "level": 3
      },
      {
        "id": "unbindpersianinput-widget-none",
        "text": "unbindpersianinput(widget) -> None",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/fa/api/dev_and_gui.md",
    "counterparts": {
      "en": "api/dev_and_gui",
      "prs-af": "api/dev_and_gui",
      "tg": "api/dev_and_gui"
    },
    "counterpartSlug": "api/dev_and_gui"
  },
  {
    "id": "fa-api-extraction",
    "slug": "api/extraction",
    "lang": "fa",
    "category": "api",
    "title": "parsikit.extraction — استخراج‌گر جامع داده‌های ایرانی",
    "summary": "ماژول parsikit.extraction متن‌های آزاد فارسی، عربی و انگلیسی را برای استخراج شناسه‌های ایرانی اسکن می‌کند و مستقیماً از توابع اعتبارسنجی parsikit.validators و ابزارهای ماسک‌گذاری parsikit.text استفاده می‌نماید.",
    "content": "# `parsikit.extraction` — استخراج‌گر جامع داده‌های ایرانی\n\nماژول `parsikit.extraction` متن‌های آزاد فارسی، عربی و انگلیسی را برای استخراج شناسه‌های ایرانی اسکن می‌کند و مستقیماً از توابع اعتبارسنجی `parsikit.validators` و ابزارهای ماسک‌گذاری `parsikit.text` استفاده می‌نماید.\n\n---\n\n## انواع داده‌های پشتیبانی‌شده (`IranianEntityType`)\n\n| نوع داده | توضیح | اعتبارسنجی استفاده‌شده |\n|---|---|---|\n| `\"mobile\"` | شماره موبایل ایرانی (`09...`, `+989...`, `00989...`) | `is_valid_mobile` |\n| `\"landline\"` | تلفن ثابت با پیش‌شماره استان (`021...`, `+9821...`) | `is_valid_landline` |\n| `\"national_code\"` | کد ملی ۱۰ رقمی | `is_valid_national_code` |\n| `\"corporate_id\"` | شناسه ملی ۱۱ رقمی اشخاص حقوقی | `is_valid_corporate_id` |\n| `\"bank_card\"` | شماره کارت ۱۶ رقمی بانکی با الگوریتم لان و تشخیص بانک | `is_valid_card_number` |\n| `\"sheba\"` | شماره شبا ۲۶ کاراکتری (`IR...`) با چک‌سام ISO 7064 | `is_valid_sheba` |\n| `\"postal_code\"` | کد پستی ۱۰ رقمی | `is_valid_postal_code` |\n| `\"vehicle_plate\"` | پلاک ملی خودرو | `parse_plate` |\n| `\"bill\"` | شناسه قبض و پرداخت (جفت یا برچسب‌دار) | `is_valid_bill_and_payment` |\n\n---\n\n## نحوه فراخوانی\n\n```python\nfrom parsikit.extraction import extract_iranian_data\n\nmatches = extract_iranian_data(\n    text,\n    types=None,            # لیست انواع دلخواه برای استخراج\n    include_invalid=False, # شامل شدن موارد دارای خطای چک‌سام\n    deduplicate=True,      # حذف موارد تکراری بر اساس (type, normalized_value)\n    mask=False,            # پر کردن فیلد masked_value\n)\n```\n\n---\n\n## ویژگی‌های خروجی `ExtractedMatch`\n\n- `type`: نوع شناسه استخراج‌شده\n- `raw_value`: متن دقیق اصلی مطابق با `text[start:end]`\n- `normalized_value`: مقدار استاندارد‌شده با ارقام انگلیسی\n- `start` و `end`: اندیس دقیق کاراکتر شروع و پایان در رشته ورودی اصلی\n- `is_valid`: نتیجه اعتبارسنجی ریاضی/ساختاری\n- `validation_errors`: لیست خطاها در صورت نامعتبر بودن\n- `masked_value`: مقدار ایمن‌سازی‌شده هنگام `mask=True`\n- `metadata`: جزئیات تکمیلی مانند نام بانک، اپراتور، استان یا مبلغ قبض\n\n---\n\n## تضمین‌های امنیتی و جلوگیری از هم‌پوشانی\n\n- **عدم ثبت خودکار در لاگ:** هیچ‌گونه اطلاعات حساس مالی یا هویتی به صورت خودکار در لاگ‌های پایتون ثبت نمی‌شود.\n- **ماسک‌گذاری محافظه‌کارانه (`mask=True`):** از قوانین امن `parsikit.text` پیروی می‌کند (ماسک کامل موبایل‌ها و کدهای ملی نامعتبر/کوتاه، نگه‌داشتن لبه‌های شبا فقط برای طول `>= 20` و تلفن ثابت فقط در فرمت دقیق ۱۱ رقمی، و پوشش چندرقمی برای شناسه‌های قبض ۶ رقمی). این قابلیت برای پنهان‌سازی در نمایش/لاگ است و جایگزین رمزنگاری نیست.\n- **جلوگیری از هم‌پوشانی:** ارقام میانی شبا یا کارت بانکی هرگز به اشتباه به عنوان کد ملی یا کد پستی استخراج نمی‌شوند.\n",
    "headings": [
      {
        "id": "parsikit-extraction-استخراج-گر-جامع-داده-های-ایرانی",
        "text": "parsikit.extraction — استخراج‌گر جامع داده‌های ایرانی",
        "level": 1
      },
      {
        "id": "انواع-داده-های-پشتیبانی-شده-iranianentitytype",
        "text": "انواع داده‌های پشتیبانی‌شده (IranianEntityType)",
        "level": 2
      },
      {
        "id": "نحوه-فراخوانی",
        "text": "نحوه فراخوانی",
        "level": 2
      },
      {
        "id": "ویژگی-های-خروجی-extractedmatch",
        "text": "ویژگی‌های خروجی ExtractedMatch",
        "level": 2
      },
      {
        "id": "تضمین-های-امنیتی-و-جلوگیری-از-هم-پوشانی",
        "text": "تضمین‌های امنیتی و جلوگیری از هم‌پوشانی",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/api/extraction.md",
    "counterparts": {
      "en": "api/extraction",
      "prs-af": "api/extraction",
      "tg": "api/extraction"
    },
    "counterpartSlug": "api/extraction"
  },
  {
    "id": "fa-api-index",
    "slug": "api/index",
    "lang": "fa",
    "category": "api",
    "title": "مرجع کامل توابع و ماژول‌های پارسی‌کیت (API Reference)",
    "summary": "کتابخانه پارسی‌کیت (ParsiKit v3.3.4) از ماژول‌های زیر تشکیل شده است:",
    "content": "# مرجع کامل توابع و ماژول‌های پارسی‌کیت (API Reference)\n\nکتابخانه **پارسی‌کیت (ParsiKit v3.3.4)** از ماژول‌های زیر تشکیل شده است:\n\n| ماژول | توضیح مختصر | مستندات تفصیلی |\n|---|---|---|\n| `parsikit.calendar` | موتور تقویم ماژولار چندکشوری (`IR`، `AF`، `TJ`)، رویدادها، تعطیلات و گرید ماهانه | [مستندات موتور تقویم](calendar.md) |\n| `parsikit.extraction` | استخراج‌گر جامع داده‌های ایرانی از متن آزاد با مختصات دقیق و ماسک‌گذاری | [مستندات استخراج داده‌ها](extraction.md) |\n| `parsikit.text` | استانداردسازی نویسه‌ها، اصلاح نیم‌فاصله‌ها، حذف اعراب، استخراج اطلاعات و ماسک‌گذاری | [مستندات متنی](text.md) |\n| `parsikit.validators` | اعتبارسنجی کد ملی، شماره موبایل، تلفن ثابت، شماره کارت، شبا، شناسه قبض و پلاک | [مستندات اعتبارسنجی](validators.md) |\n| `parsikit.models` | مدل‌های شیءگرای غنی برای داده‌های هویتی، مالی و متنی (پشتیبانی از Pydantic) | [مستندات مدل‌ها](models.md) |\n| `parsikit.datetime` | تبدیل تاریخ جلالی به میلادی و برعکس، محاسبه سال‌های کبیسه، اسامی ماه‌ها و زمان نسبی | [مستندات تاریخ و زمان](datetime.md) |\n| `parsikit.number` و `parsikit.currency` | تبدیل ارقام فارسی و انگلیسی، عدد به حروف، تبدیل ریال و تومان، ارزش افزوده و اقساط | [مستندات اعداد و ارز](number_and_currency.md) |\n| `parsikit.dev` و `parsikit.gui` | قالب‌بندی متنی هم‌تراز با فونت فارسی، عیب‌یابی متن و فرم‌های تعاملی گرافیکی | [مستندات ابزارهای توسعه و GUI](dev_and_gui.md) |\n| `parsikit.reshaper` | چسباندن حروف متصل فارسی و معکوس‌سازی جهت متن برای موتورهای گرافیکی | [مستندات بازآرایی گرافیکی](reshaper.md) |\n| `parsikit.cache` | زیرساخت کشینگ چندریسمانی با کارایی بالا در حافظه رم | [مستندات کشینگ](cache.md) |\n| `parsikit.config` و `parsikit.exceptions` | تنظیمات سراسری پکیج و درخت استثناهای ساختاریافته اعتبارسنجی | [توضیحات استثناها و تنظیمات](#تنظیمات-و-استثناها) |\n\n---\n\n## تنظیمات و استثناها\n\n### ۱. تنظیمات سراسری (`parsikit.config`)\n- `default_tax_rate`: نرخ پیش‌فرض مالیات بر ارزش افزوده (پیش‌فرض: `0.10`).\n- `default_currency`: واحد پول پیش‌فرض سیستم، `\"toman\"` یا `\"rial\"` (پیش‌فرض: `\"toman\"`).\n- `enable_cache`: فعال یا غیرفعال‌سازی کش پرسرعت برای تبدیل اعداد و کلمات (پیش‌فرض: `True`).\n\n### ۲. سلسله‌مراتب خطاهای اعتبارسنجی (`parsikit.exceptions`)\nتمام خطاهای پارسی‌کیت از `ParsiKitError` و `ValidationError` ارث‌بری می‌کنند:\n- `InvalidNationalCodeError`\n- `InvalidMobileError`\n- `InvalidCardNumberError`\n- `InvalidShebaError`\n- `InvalidPostalCodeError`\n- `InvalidPlateError`\n- `InvalidBillError`\n",
    "headings": [
      {
        "id": "مرجع-کامل-توابع-و-ماژول-های-پارسی-کیت-api-reference",
        "text": "مرجع کامل توابع و ماژول‌های پارسی‌کیت (API Reference)",
        "level": 1
      },
      {
        "id": "تنظیمات-و-استثناها",
        "text": "تنظیمات و استثناها",
        "level": 2
      },
      {
        "id": "۱-تنظیمات-سراسری-parsikit-config",
        "text": "۱. تنظیمات سراسری (parsikit.config)",
        "level": 3
      },
      {
        "id": "۲-سلسله-مراتب-خطاهای-اعتبارسنجی-parsikit-exceptions",
        "text": "۲. سلسله‌مراتب خطاهای اعتبارسنجی (parsikit.exceptions)",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/fa/api/index.md",
    "counterparts": {
      "en": "api/index",
      "prs-af": "api/index",
      "tg": "api/index"
    },
    "counterpartSlug": "api/index"
  },
  {
    "id": "fa-api-models",
    "slug": "api/models",
    "lang": "fa",
    "category": "api",
    "title": "مرجع مدل‌های شیءگرا (parsikit.models)",
    "summary": "ماژول parsikit.models اشیای دامنه (Domain Value Objects) را به روش شیءگرای ناب پیاده‌سازی می‌کند. تمام این مدل‌ها ویژگی‌های زیر را دارا هستند:",
    "content": "# مرجع مدل‌های شیءگرا (`parsikit.models`)\n\nماژول `parsikit.models` اشیای دامنه (Domain Value Objects) را به روش شیءگرای ناب پیاده‌سازی می‌کند. تمام این مدل‌ها ویژگی‌های زیر را دارا هستند:\n- اعتبارسنجی خودکار در هنگام ساخت شیء (Instant Validation).\n- پرتاب استثنای مشخص با ماسک محافظه‌کارانه داده‌های حساس در پیام خطا (نگه‌داشتن ابتدا و انتها فقط برای ورودی‌های استاندارد یا شبای با طول حداقل ۲۰ کاراکتر، و ماسک کامل برای ورودی‌های کوتاه، مخدوش، موبایل‌های ۱۰ رقمی نامعتبر و پلاک‌های نامعتبر).\n- پشتیبانی از عملگرهای مقایسه (`<`, `<=`, `>`, `>=`) و امکان مرتب‌سازی مستقیم با `sorted()`.\n- حالت منعطف `strict=False` با بازگشت امن مقادیر در ویژگی‌های `.formatted` و `.masked` بدون کرش و بدون نشت ارقام خام در ورودی‌های کوتاه یا مخدوش.\n- سازگاری کامل با Pydantic v2 و FastAPI جهت استفاده در فیلدهای Schema.\n- محافظت از اطلاعات حساس در لاگ‌ها با صفت `.masked` (توجه: مناسب برای پنهان‌کردن نمایشی/لاگی و نه جایگزین رمزنگاری).\n\n---\n\n## ۱. مدل `PersianText`\nمدل کپسوله‌کننده متن فارسی با عملگرهای پردازشی زنجیره‌ای:\n```python\nfrom parsikit import PersianText\n\ntext = PersianText(\"ي كافيه كتاب ها رو برداري\")\nclean = text.standardize().beautify()\nprint(clean.raw)            # 'ی کافیه کتاب‌ها رو برداری'\nprint(text.extract_mobiles())\n```\n\n---\n\n## ۲. مدل `NationalCode`\nمدل کپسوله‌کننده کد ملی ایران:\n```python\nfrom parsikit import NationalCode\n\nnc = NationalCode(\"0010123458\")\nprint(nc.formatted)         # '001-012345-8'\nprint(nc.masked)            # '001-****45-8' (ایمن برای لاگ‌ها)\nprint(nc.location)          # {'province': 'تهران', 'city': 'تهران مرکزی'}\nprint(nc.is_valid)          # True\n```\n\n---\n\n## ۳. مدل `MobileNumber`\nمدل شماره تلفن همراه ایران:\n```python\nfrom parsikit import MobileNumber\n\nm = MobileNumber(\"+989123456789\")\nprint(m.to_national())       # '09123456789'\nprint(m.to_international())  # '+989123456789'\nprint(m.masked)              # '0912***6789'\nprint(m.operator)            # 'MCI'\n```\n\n---\n\n## ۴. مدل `BankCard`\nمدل شماره کارت بانکی ۱۶ رقمی شتاب:\n```python\nfrom parsikit import BankCard\n\ncard = BankCard(\"6037991122334455\")\nprint(card.formatted)       # '6037-9911-2233-4455'\nprint(card.masked)          # '6037-99**-****-4455'\nprint(card.bank)            # {'name': 'بانک ملی ایران', 'code': 'melli'}\n```\n\n---\n\n## ۵. مدل `Sheba`\nمدل شماره شبای بانکی ایران:\n```python\nfrom parsikit import Sheba\n\ns = Sheba(\"IR050170000000123456789012\")\nprint(s.formatted)          # 'IR05 0170 0000 0012 3456 7890 12'\nprint(s.bank)               # {'name': 'بانک ملی ایران', 'code': 'melli'}\nprint(s.account_number)     # شماره حساب پالایش‌شده درونی\n```\n\n---\n\n## ۶. مدل `VehiclePlate`\nمدل پلاک خودروی ایرانی:\n```python\nfrom parsikit import VehiclePlate\n\np = VehiclePlate(\"۱۲ ب ۳۴۵ ایران ۶۸\")\nprint(p.formatted)          # '۱۲ ب ۳۴۵ - ایران ۶۸'\nprint(p.category)           # 'شخصی' (یا 'تاکسی', 'عمومی')\nprint(p.province)           # 'البرز'\nprint(p.details)            # اطلاعات تفکیک‌شده پلاک\n```\n\n---\n\n## ۷. مدل `FixedLine`\nمدل شماره تلفن ثابت ایران:\n```python\nfrom parsikit import FixedLine\n\nfl = FixedLine(\"02188888888\")\nprint(fl.to_national())      # '02188888888'\nprint(fl.to_international()) # '+982188888888'\nprint(fl.area_code)          # '021'\nprint(fl.province)           # 'تهران'\n```\n",
    "headings": [
      {
        "id": "مرجع-مدل-های-شیءگرا-parsikit-models",
        "text": "مرجع مدل‌های شیءگرا (parsikit.models)",
        "level": 1
      },
      {
        "id": "۱-مدل-persiantext",
        "text": "۱. مدل PersianText",
        "level": 2
      },
      {
        "id": "۲-مدل-nationalcode",
        "text": "۲. مدل NationalCode",
        "level": 2
      },
      {
        "id": "۳-مدل-mobilenumber",
        "text": "۳. مدل MobileNumber",
        "level": 2
      },
      {
        "id": "۴-مدل-bankcard",
        "text": "۴. مدل BankCard",
        "level": 2
      },
      {
        "id": "۵-مدل-sheba",
        "text": "۵. مدل Sheba",
        "level": 2
      },
      {
        "id": "۶-مدل-vehicleplate",
        "text": "۶. مدل VehiclePlate",
        "level": 2
      },
      {
        "id": "۷-مدل-fixedline",
        "text": "۷. مدل FixedLine",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/api/models.md",
    "counterparts": {
      "en": "api/models",
      "prs-af": "api/models",
      "tg": "api/models"
    },
    "counterpartSlug": "api/models"
  },
  {
    "id": "fa-api-number_and_currency",
    "slug": "api/number_and_currency",
    "lang": "fa",
    "category": "api",
    "title": "مرجع توابع اعداد و محاسبات ارزی (parsikit.number, parsikit.currency)",
    "summary": "این ماژول‌ها امکان تبدیل ارقام، نوشتن اعداد به حروف، تبدیل واحدهای ریال و تومان، مالیات ارزش افزوده و محاسبات بانکی را در اختیار قرار می‌دهند.",
    "content": "# مرجع توابع اعداد و محاسبات ارزی (`parsikit.number`, `parsikit.currency`)\n\nاین ماژول‌ها امکان تبدیل ارقام، نوشتن اعداد به حروف، تبدیل واحدهای ریال و تومان، مالیات ارزش افزوده و محاسبات بانکی را در اختیار قرار می‌دهند.\n\n---\n\n## ۱. تبدیل ارقام و عدد به حروف (`parsikit.number`)\n\n### `english_to_persian(text: str) -> str`\nتمامی ارقام انگلیسی موجود در متن (`0-9`) را به ارقام متناظر فارسی (`۰-۹`) تبدیل می‌کند.\n\n### `persian_to_english(text: str) -> str`\nارقام فارسی (`۰-۹`) و عربی (`٠-٩`) را به ارقام استاندارد انگلیسی (`0-9`) تبدیل می‌نماید.\n\n### `number_to_words(number: int | float) -> str`\nاعداد بزرگ (تا مقیاس سپتیلیون) را به نوشتار حروفی فارسی برمی‌گرداند. مجهز به سیستم کش LRU داخلی برای بیشترین کارایی.\n\n```python\nimport parsikit\n\nprint(parsikit.number_to_words(1250000))\n# 'یک میلیون و دویست و پنجاه هزار'\n```\n\n---\n\n## ۲. امور مالی و واحدهای پولی (`parsikit.currency`)\n\n### `rial_to_toman(amount: int | float) -> int | float`\nمبلغ را از ریال به تومان تقسیم بر ۱۰ تبدیل می‌کند.\n\n### `toman_to_rial(amount: int | float) -> int | float`\nمبلغ را از تومان به ریال ضربدر ۱۰ تبدیل می‌کند.\n\n### `format_currency(amount, currency=\"toman\", *, persian_digits=False) -> str`\nمبلغ را با جداساز سه‌رقمی هزارگان (با ویرگول فارسی یا انگلیسی) و پسوند واحد پولی قالب‌بندی می‌کند.\n\n```python\nprint(parsikit.format_currency(1500000, \"toman\", persian_digits=True))\n# '۱،۵۰۰،۰۰۰ تومان'\n```\n\n### `format_currency_to_words(amount, currency=\"toman\") -> str`\nمبلغ عددی را همراه با نام واحد پول به صورت حروفی کامل توصیف می‌کند.\n\n### `add_tax_and_toll(amount: int | str, tax_rate: float | None = None, *, breakdown: bool = False) -> int | dict[str, Any]`\nمبلغ کل شامل مالیات بر ارزش افزوده را محاسبه می‌کند. در صورت تنظیم `breakdown=True`، یک دیکشنری تفکیک‌شده شامل پایه، مالیات و جمع کل بازمی‌گرداند:\n```python\ninv = parsikit.add_tax_and_toll(10000000, breakdown=True)\nprint(inv)\n# {'total': 11000000, 'tax': 1000000, 'rate': 0.1, 'base': 10000000}\n```\n\n### `calculate_installments(principal, annual_interest_rate, months) -> dict`\nمحاسبه اقساط ماهانه تسهیلات بانکی، سود کل و مجموع بازپرداخت بر اساس فرمول بانک مرکزی.\n",
    "headings": [
      {
        "id": "مرجع-توابع-اعداد-و-محاسبات-ارزی-parsikit-number-parsikit-currency",
        "text": "مرجع توابع اعداد و محاسبات ارزی (parsikit.number, parsikit.currency)",
        "level": 1
      },
      {
        "id": "۱-تبدیل-ارقام-و-عدد-به-حروف-parsikit-number",
        "text": "۱. تبدیل ارقام و عدد به حروف (parsikit.number)",
        "level": 2
      },
      {
        "id": "englishtopersian-text-str-str",
        "text": "englishtopersian(text: str) -> str",
        "level": 3
      },
      {
        "id": "persiantoenglish-text-str-str",
        "text": "persiantoenglish(text: str) -> str",
        "level": 3
      },
      {
        "id": "numbertowords-number-int-float-str",
        "text": "numbertowords(number: int | float) -> str",
        "level": 3
      },
      {
        "id": "۲-امور-مالی-و-واحدهای-پولی-parsikit-currency",
        "text": "۲. امور مالی و واحدهای پولی (parsikit.currency)",
        "level": 2
      },
      {
        "id": "rialtotoman-amount-int-float-int-float",
        "text": "rialtotoman(amount: int | float) -> int | float",
        "level": 3
      },
      {
        "id": "tomantorial-amount-int-float-int-float",
        "text": "tomantorial(amount: int | float) -> int | float",
        "level": 3
      },
      {
        "id": "formatcurrency-amount-currency-toman-persiandigits-false-str",
        "text": "formatcurrency(amount, currency=\"toman\", , persiandigits=False) -> str",
        "level": 3
      },
      {
        "id": "formatcurrencytowords-amount-currency-toman-str",
        "text": "formatcurrencytowords(amount, currency=\"toman\") -> str",
        "level": 3
      },
      {
        "id": "addtaxandtoll-amount-int-str-taxrate-float-none-none-breakdown-bool-false-int-dict-str-any",
        "text": "addtaxandtoll(amount: int | str, taxrate: float | None = None, , breakdown: bool = False) -> int | dict[str, Any]",
        "level": 3
      },
      {
        "id": "calculateinstallments-principal-annualinterestrate-months-dict",
        "text": "calculateinstallments(principal, annualinterestrate, months) -> dict",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/fa/api/number_and_currency.md",
    "counterparts": {
      "en": "api/number_and_currency",
      "prs-af": "api/number_and_currency",
      "tg": "api/number_and_currency"
    },
    "counterpartSlug": "api/number_and_currency"
  },
  {
    "id": "fa-api-reshaper",
    "slug": "api/reshaper",
    "lang": "fa",
    "category": "api",
    "title": "مرجع ماژول بازآرایی گرافیکی (parsikit.reshaper)",
    "summary": "ابزار سبک و بدون وابستگی برای چسباندن حروف فارسی (Shaping) و معکوس‌سازی جهت متن (BiDi) جهت نمایش صحیح در موتورهای گرافیکی و بازی‌ها.",
    "content": "# مرجع ماژول بازآرایی گرافیکی (`parsikit.reshaper`)\n\nابزار سبک و بدون وابستگی برای چسباندن حروف فارسی (Shaping) و معکوس‌سازی جهت متن (BiDi) جهت نمایش صحیح در موتورهای گرافیکی و بازی‌ها.\n\n---\n\n## ۱. معرفی و کاربرد\n\nاکثر موتورهای گرافیکی در پایتون (نظیر Pygame ،OpenCV ،Pillow بدون libraqm، کتابخانه‌های ساخت PDF و موتورهای بازی‌سازی) متون را بر اساس الفبای چپ‌به‌راست لاتین چاپ می‌کنند. در نتیجه حروف فارسی به صورت ناپیوسته و وارونه (مثلاً `س ل ا م` به جای `سلام`) نمایش داده می‌شوند.\n\nماژول `parsikit.reshaper` با تبدیل حروف به فرم‌های متنی یونیکد (آغازی، میانی، پایانی و جدا) و بازآرایی بلوک‌های متنی، مشکل رسم فونت فارسی را بدون نیاز به هیچ کتابخانه جانبی حل می‌کند.\n\n---\n\n## ۲. توابع عمومی\n\n### تابع `reshape_for_graphics(text: str, reverse: bool = True) -> str`\n\nحروف فارسی را به یکدیگر می‌چسباند و در صورت نیاز جهت متن را برای موتورهای چپ‌به‌راست برعکس می‌کند.\n\n#### پارامترها:\n- **`text`** (`str`): متن فارسی یا متن دوزبانه (فارسی و انگلیسی) ورودی.\n- **`reverse`** (`bool`، پیش‌فرض `True`): در صورتی که `True` باشد، حروف فارسی را برای رسم چپ‌به‌راست معکوس می‌کند. کلمات و اعداد انگلیسی درون متن به درستی حفظ می‌شوند و برعکس نمی‌شوند.\n\n#### خروجی:\n- `str`: متن بازآرایی‌شده آماده ارسال به موتور گرافیکی یا ابزار ترسیم عکس.\n\n#### مفاهیم جهت و معکوس‌سازی (Direction & Reversal Semantics):\n- **`reverse=True` (پیش‌فرض):** ویژه موتورهای گرافیکی ساده (نظیر Pygame ،OpenCV ،Pillow پایه و Matplotlib) که حروف را صرفاً از چپ به راست رسم می‌کنند. ترتیب حروف فارسی معکوس می‌شود تا از راست به چپ خوانده شوند، در حالی که بلوک‌های چپ‌به‌راست (کلمات لاتین، نشانی‌های وب، ایمیل‌ها، تاریخ‌ها و اعداد) به درستی در جهت طبیعی حفظ می‌شوند.\n- **`reverse=False`:** ویژه موتورهایی که خود دارای مدیریت مکان‌نما و جریان دوجهته هستند، اما توانایی چسباندن فونت فارسی (اتصال حروف آغازی، میانی، پایانی و جدا) را ندارند. در این حالت تنها تبدیل حروف به اشکال متنی Presentation Forms انجام شده و ترتیب ترتیبی کاراکترها دست‌نخورده می‌ماند.\n\n#### قابلیت‌های فنی:\n- نگاشت کامل تمام حروف الفبای فارسی و کاراکترهای عربی متداول (از جمله `ۀ`، `ك`، `ي` و حرف «ە» کردی).\n- ترکیب خودکار حروف «لا» (Lam-Alef Ligature) در حالات چسبیده و جدا (`لا`، `لآ`، `لأ`، `لإ`).\n- نادیده‌گرفتن اعراب حین اتصال حروف و حفظ پیوستگی حرکات با کاراکتر پایه هنگام معکوس‌سازی جهت.\n- تفکیک هوشمند عبارات انگلیسی، لینک‌های اینترنتی، ایمیل‌ها و اعداد فارسی/لاتین برای جلوگیری از وارونه شدن ترتیب خوانش ارقام.\n\n#### محدودیت‌ها و دامنه عملکرد:\nماژول `parsikit.reshaper` یک ابزار سبک و بدون وابستگی جانبی برای رفع مشکلات متداول فونت است و ادعای پیاده‌سازی کامل الگوریتم استاندارد دوجهته یونیکد (Unicode Bidirectional Algorithm - UAX #9) را ندارد. این ماژول متون دوزبانه تک‌سطحی و بلوک‌های پیوسته را به خوبی تفکیک می‌کند؛ اما برای متون پیچیده با تودرتویی چندلایه دوجهته (مانند عبارت عربی داخل جمله انگلیسی درون پاراگراف فارسی با علائم خنثی متقاطع)، استفاده از موتورهای سطح سیستمی کامل نظیر HarfBuzz و Raqm/FriBidi توصیه می‌شود.\n\n#### مثال کاربردی:\n\n```python\nimport parsikit\n\nraw_text = \"سلام دنیا (نسخه 3.3.4)\"\n\n# آماده‌سازی جهت رندر روی Pygame یا OpenCV:\ndisplay_text = parsikit.reshape_for_graphics(raw_text)\n\n# فقط چسباندن حروف بدون وارونه‌سازی:\nconnected_only = parsikit.reshape_for_graphics(raw_text, reverse=False)\n```\n\n---\n\n### تابع `reshape_paragraph_for_graphics(text: str, max_chars_per_line: int, reverse: bool = True) -> list[str]`\n\nیک پاراگراف طولانی را بر اساس حداکثر طول هر سطر می‌شکند و تمام خطوط را برای چاپ گرافیکی بازآرایی می‌کند.\n\n#### پارامترها:\n- **`text`** (`str`): متن پاراگراف.\n- **`max_chars_per_line`** (`int`): حداکثر تعداد کاراکتر مجاز در هر خط.\n- **`reverse`** (`bool`، پیش‌فرض `True`): فعال بودن معکوس‌سازی جهت چاپ روی بوم چپ‌به‌راست.\n\n#### خروجی:\n- `list[str]`: آرایه‌ای از سطرهای بازآرایی‌شده.\n\n#### مثال کاربردی:\n\n```python\nimport parsikit\n\ntext = \"پارسی‌کیت ابزاری سریع و مستقل برای پردازش داده‌های فارسی در زبان پایتون است.\"\nlines = parsikit.reshape_paragraph_for_graphics(text, max_chars_per_line=30)\nfor line in lines:\n    print(line)\n```\n\n---\n\n## ۳. ارتباط با سایر ماژول‌ها\n\n- توصیه می‌شود قبل از ارسال متن به `reshape_for_graphics`، آن را با تابع `parsikit.text.standardize_persian` استاندارد کنید.\n- برای فرم‌های ورود اطلاعات زنده در فریم‌ورک‌های گرافیکی (`Tkinter`، `CustomTkinter`، `PyQt`/`PySide`) از `parsikit.gui.bind_persian_input` استفاده کنید.\n",
    "headings": [
      {
        "id": "مرجع-ماژول-بازآرایی-گرافیکی-parsikit-reshaper",
        "text": "مرجع ماژول بازآرایی گرافیکی (parsikit.reshaper)",
        "level": 1
      },
      {
        "id": "۱-معرفی-و-کاربرد",
        "text": "۱. معرفی و کاربرد",
        "level": 2
      },
      {
        "id": "۲-توابع-عمومی",
        "text": "۲. توابع عمومی",
        "level": 2
      },
      {
        "id": "تابع-reshapeforgraphics-text-str-reverse-bool-true-str",
        "text": "تابع reshapeforgraphics(text: str, reverse: bool = True) -> str",
        "level": 3
      },
      {
        "id": "تابع-reshapeparagraphforgraphics-text-str-maxcharsperline-int-reverse-bool-true-list-str",
        "text": "تابع reshapeparagraphforgraphics(text: str, maxcharsperline: int, reverse: bool = True) -> list[str]",
        "level": 3
      },
      {
        "id": "۳-ارتباط-با-سایر-ماژول-ها",
        "text": "۳. ارتباط با سایر ماژول‌ها",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/api/reshaper.md",
    "counterparts": {
      "en": "api/reshaper",
      "prs-af": "api/reshaper",
      "tg": "api/reshaper"
    },
    "counterpartSlug": "api/reshaper"
  },
  {
    "id": "fa-api-text",
    "slug": "api/text",
    "lang": "fa",
    "category": "api",
    "title": "مرجع توابع پردازش متن (parsikit.text)",
    "summary": "ماژول parsikit.text هسته اصلی ابزارهای استانداردسازی، پالایش، اصلاح نیم‌فاصله، تصحیح کیبورد و مرتب‌سازی متنی در پارسی‌کیت است.",
    "content": "# مرجع توابع پردازش متن (`parsikit.text`)\n\nماژول `parsikit.text` هسته اصلی ابزارهای استانداردسازی، پالایش، اصلاح نیم‌فاصله، تصحیح کیبورد و مرتب‌سازی متنی در پارسی‌کیت است.\n\n---\n\n## ۱. استانداردسازی و پالایش متنی\n\n### `standardize_persian(text: str, *, strip_diacritics_opt: bool = False, preserve_arabic: bool = False) -> str`\nمتن ورودی را بر اساس اصول استاندارد یونیکد و دستور خط فارسی یکسان‌سازی می‌کند:\n- **دامنه کاربرد و پشتیبانی چندزبانه:**\n  - در حالت پیش‌فرض (`preserve_arabic=False`)، متن در بافت رسم‌الخط فارسی استانداردسازی شده و نویسه‌های وامی عربی به معادل‌های فارسی تبدیل می‌شوند:\n    - تبدیل «ي» عربی (`\\u064A`) و «ى» مقصوره (`\\u0649`) به «ی» فارسی (`\\u06CC`).\n    - تبدیل «ك» عربی (`\\u0643`) به «ک» فارسی (`\\u06A9`).\n    - تبدیل «ة» عربی (`\\u0629`) در واژگان دخیل به «ه» فارسی (`\\u0647`) (مانند `دایرة المعارف` به `دایره المعارف`).\n    - تبدیل ارقام عربی (`٠١٢٣٤٥٦٧٨٩`) به ارقام فارسی (`۰۱۲۳۴۵۶۷۸۹`).\n    - تبدیل «ۀ» (`\\u06C0`) به ترکیب استاندارد «هٔ» (`\\u0647\\u0654`).\n  - در صورت تنظیم `preserve_arabic=True`، حروف ویژه زبان عربی (نظیر «ة» و «ي») بدون تغییر حفظ شده و متون عربی (مانند `\"هذه لغة عربية جميلة\"`) دستخوش دگرگونی ناخواسته نمی‌شوند.\n  - حروف ویژه کردی از جمله حرف «ە» کردی (`\\u06D5`) **هرگز** به «ه» تبدیل نشده و همواره دست‌نخورده باقی می‌مانند (مانند `\"لە کوردی\"`).\n  - واژگان انگلیسی و لاتین بدون کوچک‌ترین تغییری حفظ می‌شوند.\n- **نرمال‌سازی کانونی یونیکد (NFC):** تبدیل کاراکترهای ترکیبی شکسته (مانند «آ» به صورت ترکیب الف و مد کلاهی) به فرم‌های استاندارد و یکپارچه.\n- **موتور پردازش نیم‌فاصله (ZWNJ):**\n  - تنظیم خودکار نیم‌فاصله برای پیشوندهای «می»، «نمی» و «بی» و پسوندهای «ها»، «های»، «ترین»، «تر»، «ای» و ضمایر متصل.\n  - رعایت مرز واژگان مستقل: وجود فاصله در دو سوی نیم‌فاصله میان دو واژه مستقل (مانند `\"الف \\u200c ب\"`) به یک فاصله معمولی تبدیل شده (`\"الف ب\"`) و از ادغام اشتباهی کلمات مستقل جلوگیری می‌شود.\n  - پاکسازی فاصله‌های یک‌طرفه مجاور نیم‌فاصله (مانند تبدیل `\"دانش \\u200cآموز\"` به `\"دانش\\u200cآموز\"`).\n  - حذف نیم‌فاصله‌های زاید مجاور علائم نگارشی (مانند نقطه، ویرگول، پرانتز و گیومه).\n  - تجمیع نیم‌فاصله‌های متوالی تکراری (`\\u200C{2,}`) به یک نیم‌فاصله منفرد.\n  - پیراستن (Trim) نیم‌فاصله‌های ابتدا و انتهای خطوط.\n- **خاصیت تکرارپذیری (Idempotence):** اجرای مکرر تابع خروجی کاملاً پایدار تولید می‌کند: `standardize(standardize(x)) == standardize(x)`.\n- **حفظ شکستگی خطوط:** فاصله‌های اضافی پیوسته ادغام شده اما ساختار خطوط و پاراگراف‌ها حفظ می‌گردد.\n- **حذف اعراب:** در صورت تنظیم `strip_diacritics_opt=True`، تمامی حرکات و اعراب‌ها به صورت خودکار حذف می‌شوند.\n\n### `strip_diacritics(text: str) -> str`\nاعراب‌های زبان عربی و فارسی (حرکات مانند فَتحه، ضَمّه، کَسره، تنوین‌ها، تشدید و سکون) را با استفاده از الگوهای کامپایل‌شده سریع حذف می‌کند.\n\n### `is_persian(text: str) -> bool`\nبررسی می‌کند که آیا در رشته ارسالی کاراکترهای الفبای فارسی یا عربی وجود دارد یا خیر.\n\n### `clean_text(text: str, *, preserve_arabic: bool = False) -> str`\nپالایشگر جامع متنی چندخطی با حفاظت کامل از نشانه‌های فنی:\n1. **محافظت از توکن‌ها:** استخراج و ایمن‌سازی نشانی‌های وب (URLs)، ایمیل‌ها، شناسه‌های فنی و شماره نسخه‌ها در برابر تغییر ارقام یا دستکاری نشانه‌ها.\n2. **استانداردسازی رسم‌الخط:** استانداردسازی حروف و نیم‌فاصله‌ها با `standardize_persian(..., preserve_arabic=preserve_arabic)`.\n3. **تبدیل اعداد:** تبدیل اعداد درون متن‌های عادی به ارقام فارسی، در حالی که نشانی‌های وب، نسخه‌ها و شناسه‌های فنی با ارقام انگلیسی دست‌نخورده می‌مانند.\n4. **تنظیم فاصله‌گذاری:** زیباسازی فاصله‌گذاری پیرامون علائم نگارشی با `beautify_persian_spacing`.\n5. **حذف کاراکترهای نامرئی:** حذف نویسه‌های نامرئی کنترلی و دوجهته (`\\u200B`، `\\uFEFF`، `\\u200E-\\u200F`، `\\u202A-\\u202E`) با حفظ قطعی نیم‌فاصله (`\\u200C`).\n6. **اصلاح پاراگراف‌ها:** حذف شکستگی‌های مکرر خطوط (حداکثر ۱ خط خالی بین بندها) و پیراستن فاصله‌های ابتدا و انتهای هر سطر.\n7. **بازیابی توکن‌ها:** بازگرداندن داده‌های محافظت‌شده به شکل دقیق اولیه.\n\n### `normalize_whitespace(text: str, keep_paragraphs: bool = True) -> str`\nفاصله‌های نامتعارف یونیکد (تب‌ها، فاصله‌های نشکن `\\u00A0`، فاصله‌های باریک) را به فاصله استاندارد تبدیل می‌کند.\n- اگر `keep_paragraphs=True` باشد (پیش‌فرض)، ساختار پاراگراف‌ها حفظ شده و خطوط خالی اضافی حذف می‌شوند.\n- اگر `keep_paragraphs=False` باشد، متن در قالب یک خط ممتد و بدون شکستگی ادغام می‌گردد.\n\n### `beautify_persian_spacing(text: str) -> str`\nفاصله‌گذاری پیرامون علائم نگارشی فارسی و لاتین را با ایمنی داده‌ها تنظیم می‌کند:\n- اصلاح ویرگول فارسی («،») و نقطه-ویرگول فارسی («؛»).\n- حذف فاصله‌های اضافی قبل از نشانه‌ها (`.`، `،`، `؛`، `؟`، `!`، `:`، `)`).\n- ایجاد تک‌فاصله بعد از علائم نگارشی فارسی.\n- تنظیم هوشمند پرانتزها، قلاب‌ها و گیومه‌ها بدون ایجاد فاصله غیرمجاز پیش از علائم نگارشی انتهای جمله.\n- عدم تغییر ارقام عددی.\n- **محافظت هوشمند از ساختار داده‌ها:**\n  - **نشانی‌های وب (URLs):** حفظ کامل آدرس‌ها، پارامترهای کوئری (`?x=1&y=2`)، پورت‌ها (`:8080`)، قطعات (`#section`) و کاراکترهای درصد-کدگذاری شده (`%20`) بدون درج فاصله اضافی پس از علامت سوال یا دونقطه.\n  - **نشانه‌های نگارشی بعد از آدرس:** نقطه یا ویرگول فارسی پس از نشانی وب به درستی در متن قرار گرفته و جذب آدرس نمی‌شود.\n  - **ایمیل‌ها:** حفظ کامل آدرس‌های ایمیل (مانند `user.name+tag@example.co.uk`).\n  - **شناسه‌های فنی و نگارش‌ها:** حفظ عبارات کلید-مقدار (مانند `version=v2.0.1`)، نگارش نرم‌افزارها (مانند `Python 3.13.3`) و کدهای شناسایی (مانند `ID-2026-0042`).\n  - **اعداد اعشاری و زمان:** حفظ اعداد اعشاری (`3.14` و `۱۲.۵`) و فرمت ساعت (`12:30` و `۱۴:۴۵`).\n  - **نام فایل‌ها و کدها:** حفظ پسوندهای فایلی (مانند `test.py` و `script.min.js`).\n  - **سه‌نقطه پیوسته (`...`):** حفظ اتصال نقاط.\n\n### `smart_persian_spacing(text: str, preserve_urls: bool = True, preserve_quotes: bool = True) -> str`\nتنظیم هوشمند نیم‌فاصله‌ها و فواصل ساختاری پیرامون پیشوندهای فعلی (`می‌`، `نمی‌`، `بی‌`)، پسوندها (`‌ها`، `‌های`، `‌ترین`، `‌تر`، `‌ای`) و علائم نگارشی همراه با حفاظت کامل از پیوندها، ایمیل‌ها و عبارات داخل گیومه.\n\n---\n\n## ۲. چینش کیبورد و مرتب‌سازی فارسی\n\n### `correct_keyboard_layout(text: str, to: Literal[\"persian\", \"english\", \"auto\"] = \"persian\", preserve_mixed: bool = False) -> str`\nاصلاح دوطرفه متونی که اشتباهاً با چیدمان اشتباه کیبورد تایپ شده‌اند:\n- `to=\"persian\"`: تبدیل کلیدهای QWERTY انگلیسی به حروف فارسی (مثلاً `\"sghl\"` به `\"سلام\"`). عدم دستکاری متون فارسی که پیش‌تر صحیح نوشته شده‌اند.\n- `to=\"english\"`: تبدیل کلیدهای فارسی به معادل انگلیسی QWERTY (مثلاً `\"اثممخ\"` به `\"hello\"`).\n- `to=\"auto\"`: تشخیص خودکار رسم‌الخط غالب و تبدیل به طرف مقابل.\n- `preserve_mixed`: جلوگیری از تخریب شناسه‌های ترکیبی یا عبارات حاوی کدهای فنی.\n\n### `expand_snippets(text: str, snippets: dict[str, str], word_boundary: bool = True) -> str`\nجایگزینی هوشمند اختصارات متنی با عبارات کامل رسمی (مثلاً `{\"ق.ظ\": \"قبل از ظهر\", \"ب.ظ\": \"بعد از ظهر\"}`) با رعایت مرز کلمات.\n\n### `persian_sort_key(s: str) -> tuple[int, ...]`\nتولید کلید مرتب‌سازی تیوپل پرسرعت بر اساس ترتیب الفبای فارسی (`آابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی`) با نگاشت همسنگ حروف هم‌خانواده (`أ`, `إ`, `ٱ`, `ؤ`, `ئ`) و رعایت اولویت ارقام و نیم‌فاصله.\n\n### `persian_sorted(iterable: Iterable[T], *, reverse: bool = False) -> list[T]`\nلیستی از رشته‌ها را بر اساس الفبای استاندارد فارسی با کارایی بسیار بالا مرتب می‌کند.\n\n---\n\n## ۳. استخراج و تبدیل\n\n### `normalize_digits(text: str, to: Literal[\"persian\", \"english\", \"arabic\"] = \"persian\") -> str`\nیکسان‌سازی و تبدیل تمامی ارقام متن از خطوط گوناگون (لاتین، فارسی و عربی شرقی) به یک استاندارد مشخص: `\"persian\"` (`۰-۹`)، `\"english\"` (`0-9`)، یا `\"arabic\"` (`٠-٩`).\n\n### `words_to_number(text: str) -> int`\nتبدیل‌گر پرسرعت عبارات عددی حروفی فارسی به عدد صحیح (مثلاً `\"سی و دو هزار و پانصد\"` به `32500`). پشتیبانی از اعداد منفی، مقیاس‌های مرکب (مانند `\"هزار میلیارد\"` به `1000000000000`) و مقادیر بزرگ تا سپتیلیون.\n\n### `convert_numbers(text: str, to: Literal[\"persian\", \"english\"] = \"persian\") -> str`\nتبدیل ارقام داخل متن بین رسم‌الخط فارسی (`۰-۹`) و انگلیسی (`0-9`).\n\n### `slugify(text: str, separator: str = \"-\") -> str`\nتولید پیوند یکتای سئو-محور فینگلیش با پشتیبانی از کلمات رایج، حروف اضافه و واژگان فنی (`پایتون` → `python`، `وردپرس` → `wordpress`، `در` → `dar`).\n\n### `extract_mobiles(text: str) -> list[str]`\nاستخراج و اعتبارسنجی شماره‌های تلفن همراه معتبر ایرانی از متون خام.\n\n### `extract_national_codes(text: str) -> list[str]`\nاستخراج و اعتبارسنجی کدهای ملی ۱۰ رقمی با رعایت الگوریتم رسمی چک‌سام ثبت‌احوال.\n\n---\n\n## ۴. ماسک کردن اطلاعات حساس (`mask_*`)\n\nتمامی توابع ماسک‌سازی پارامتر `mask_char` را اعتبارسنجی می‌کنند (باید دقیقاً یک کاراکتر غیرعددی، غیرفاصله و غیرکنترلی باشد؛ در غیر این صورت `ValueError` رخ می‌دهد)، کاراکترهای کنترلی و قالب‌بندی یونیکد (مانند `\\n`، `\\r`، `\\x00`، `\\u200c`) را پیش از trim رد کرده و به‌صورت کامل ماسک می‌کنند و در ورودی‌های کوتاه یا معیوب از افشای ارقام جلوگیری می‌کنند.\n\n> **دامنه امنیتی:** ماسک‌سازی برای پنهان‌سازی نمایشی و ثبت ایمن در لاگ‌هاست و جایگزین رمزنگاری یا گمنام‌سازی غیرقابل بازگشت نیست.\n\n### `mask_mobile(phone: str, mask_char: str = \"*\") -> str`\nماسک کردن ارقام میانی شماره‌های موبایل معتبر مطابق `is_valid_mobile` (`09...`، `+989...`، `00989...`، `989...`؛ خروجی مانند `0912***6789`). تمام ورودی‌های کوتاه، طولانی، دارای کاراکتر کنترلی یا نامعتبر—از جمله موبایل ناقص ۱۰ رقمی `\"0912345678\"`—به‌صورت محافظه‌کارانه و کامل ماسک می‌شوند (`\"0912\"` → `\"****\"`، `\"0912345678\"` → `\"**********\"`).\n\n### `mask_card(card: str, mask_char: str = \"*\") -> str`\nماسک کردن ارقام میانی شماره کارت بانکی ۱۶ رقمی (مثال: `6037-99**-****-4455`). ساختار ۱۶ رقمی را بررسی می‌کند (نه چک‌سام Luhn)؛ ورودی‌های با طول دیگر، کاراکتر کنترلی یا کاراکترهای غیرمجاز به‌صورت کامل ماسک می‌شوند (`\"6037\"` → `\"****\"`).\n\n### `mask_national_code(code: str, mask_char: str = \"*\") -> str`\nماسک کردن ارقام میانی کد ملی ۸ تا ۱۰ رقمی با تکمیل صفر ابتدایی (مثال: `773-****45-2` و `001-****45-8`). ساختار ۸ تا ۱۰ رقمی را بررسی می‌کند (نه چک‌سام modulo-11)؛ ورودی‌های کوتاه‌تر، بلندتر یا دارای کاراکتر کنترلی به‌صورت کامل ماسک می‌شوند (`\"123456\"` → `\"******\"`).\n\n### `mask_email(email: str, mask_char: str = \"*\") -> str`\nماسک کردن کاراکترهای نام کاربری در ایمیل با ساختار معتبر همراه با حفظ زیردامنه‌ها و دامنه‌های یونیکد/IDN (مثال: `ka********e@gmail.com` و `\"عل***ی@مثال.ایران\"`). ساختار نام کاربری (`<= 64`) و برچسب‌های دامنه (`<= 253`، هر برچسب `1..63` بدون خط تیره در ابتدا/انتها یا نقطه متوالی، پسوند غیرعددی حداقل ۲ حرفی و تایید IDNA) را بررسی می‌کند—نه اعتبارسنجی کامل RFC 5322. آدرس‌های معیوب دارای `@` (مانند `\"user@\"`، `\"a@b@c.com\"`، `\"alice@bad..com\"`، `\"alice@bad!domain.com\"`، `\"alice@-bad.com\"`، `\"alice@bad-.com\"`، `\"alice@localhost\"` یا دارای کاراکتر کنترلی `\\n`/`\\x00`) به `\"***@***\"` ماسک می‌شوند. رشته‌های ساده فاقد `@` بدون کاراکتر کنترلی پس از حذف فاصله کناری برگردانده می‌شوند و رشته‌های دارای کاراکتر کنترلی به‌طور کامل ماسک می‌شوند.\n\n",
    "headings": [
      {
        "id": "مرجع-توابع-پردازش-متن-parsikit-text",
        "text": "مرجع توابع پردازش متن (parsikit.text)",
        "level": 1
      },
      {
        "id": "۱-استانداردسازی-و-پالایش-متنی",
        "text": "۱. استانداردسازی و پالایش متنی",
        "level": 2
      },
      {
        "id": "standardizepersian-text-str-stripdiacriticsopt-bool-false-preservearabic-bool-false-str",
        "text": "standardizepersian(text: str, , stripdiacriticsopt: bool = False, preservearabic: bool = False) -> str",
        "level": 3
      },
      {
        "id": "stripdiacritics-text-str-str",
        "text": "stripdiacritics(text: str) -> str",
        "level": 3
      },
      {
        "id": "ispersian-text-str-bool",
        "text": "ispersian(text: str) -> bool",
        "level": 3
      },
      {
        "id": "cleantext-text-str-preservearabic-bool-false-str",
        "text": "cleantext(text: str, , preservearabic: bool = False) -> str",
        "level": 3
      },
      {
        "id": "normalizewhitespace-text-str-keepparagraphs-bool-true-str",
        "text": "normalizewhitespace(text: str, keepparagraphs: bool = True) -> str",
        "level": 3
      },
      {
        "id": "beautifypersianspacing-text-str-str",
        "text": "beautifypersianspacing(text: str) -> str",
        "level": 3
      },
      {
        "id": "smartpersianspacing-text-str-preserveurls-bool-true-preservequotes-bool-true-str",
        "text": "smartpersianspacing(text: str, preserveurls: bool = True, preservequotes: bool = True) -> str",
        "level": 3
      },
      {
        "id": "۲-چینش-کیبورد-و-مرتب-سازی-فارسی",
        "text": "۲. چینش کیبورد و مرتب‌سازی فارسی",
        "level": 2
      },
      {
        "id": "correctkeyboardlayout-text-str-to-literal-persian-english-auto-persian-preservemixed-bool-false-str",
        "text": "correctkeyboardlayout(text: str, to: Literal[\"persian\", \"english\", \"auto\"] = \"persian\", preservemixed: bool = False) -> str",
        "level": 3
      },
      {
        "id": "expandsnippets-text-str-snippets-dict-str-str-wordboundary-bool-true-str",
        "text": "expandsnippets(text: str, snippets: dict[str, str], wordboundary: bool = True) -> str",
        "level": 3
      },
      {
        "id": "persiansortkey-s-str-tuple-int",
        "text": "persiansortkey(s: str) -> tuple[int, ...]",
        "level": 3
      },
      {
        "id": "persiansorted-iterable-iterable-t-reverse-bool-false-list-t",
        "text": "persiansorted(iterable: Iterable[T], , reverse: bool = False) -> list[T]",
        "level": 3
      },
      {
        "id": "۳-استخراج-و-تبدیل",
        "text": "۳. استخراج و تبدیل",
        "level": 2
      },
      {
        "id": "normalizedigits-text-str-to-literal-persian-english-arabic-persian-str",
        "text": "normalizedigits(text: str, to: Literal[\"persian\", \"english\", \"arabic\"] = \"persian\") -> str",
        "level": 3
      },
      {
        "id": "wordstonumber-text-str-int",
        "text": "wordstonumber(text: str) -> int",
        "level": 3
      },
      {
        "id": "convertnumbers-text-str-to-literal-persian-english-persian-str",
        "text": "convertnumbers(text: str, to: Literal[\"persian\", \"english\"] = \"persian\") -> str",
        "level": 3
      },
      {
        "id": "slugify-text-str-separator-str-str",
        "text": "slugify(text: str, separator: str = \"-\") -> str",
        "level": 3
      },
      {
        "id": "extractmobiles-text-str-list-str",
        "text": "extractmobiles(text: str) -> list[str]",
        "level": 3
      },
      {
        "id": "extractnationalcodes-text-str-list-str",
        "text": "extractnationalcodes(text: str) -> list[str]",
        "level": 3
      },
      {
        "id": "۴-ماسک-کردن-اطلاعات-حساس-mask",
        "text": "۴. ماسک کردن اطلاعات حساس (mask)",
        "level": 2
      },
      {
        "id": "maskmobile-phone-str-maskchar-str-str",
        "text": "maskmobile(phone: str, maskchar: str = \"\") -> str",
        "level": 3
      },
      {
        "id": "maskcard-card-str-maskchar-str-str",
        "text": "maskcard(card: str, maskchar: str = \"\") -> str",
        "level": 3
      },
      {
        "id": "masknationalcode-code-str-maskchar-str-str",
        "text": "masknationalcode(code: str, maskchar: str = \"\") -> str",
        "level": 3
      },
      {
        "id": "maskemail-email-str-maskchar-str-str",
        "text": "maskemail(email: str, maskchar: str = \"\") -> str",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/fa/api/text.md",
    "counterparts": {
      "en": "api/text",
      "prs-af": "api/text",
      "tg": "api/text"
    },
    "counterpartSlug": "api/text"
  },
  {
    "id": "fa-api-validators",
    "slug": "api/validators",
    "lang": "fa",
    "category": "api",
    "title": "مرجع توابع اعتبارسنجی و تطبیق الگو (parsikit.validators)",
    "summary": "ماژول parsikit.validators موتور اعتبارسنجی قوانین و استانداردهای هویتی، پستی، مخابراتی، بانکی و خودرویی کشور ایران است.",
    "content": "# مرجع توابع اعتبارسنجی و تطبیق الگو (`parsikit.validators`)\n\nماژول `parsikit.validators` موتور اعتبارسنجی قوانین و استانداردهای هویتی، پستی، مخابراتی، بانکی و خودرویی کشور ایران است.\n\n---\n\n## ۱. کد ملی (National Code)\n\n### `is_valid_national_code(code: str, strict: bool = True) -> bool`\nاعتبار کد ملی ۱۰ رقمی را با الگوریتم کنترل رقم پایانی (مبنای ۱۱) بررسی می‌کند. در حالت `strict=True`، کدهای با ده رقم یکسان نامعتبر تلقی می‌شوند. ارقام فارسی و عربی به صورت خودکار پشتیبانی می‌شوند.\n\n### `format_national_code(code: str) -> str`\nکد ملی را در قالب استاندارد ۳-۶-۱ با خط تیره مرتب می‌کند (مثال: `001-012345-8`).\n\n### `detect_national_code_location(code: str) -> dict | None`\nبر اساس ۳ رقم ابتدایی کد ملی، استان و شهر صادرکننده را به صورت دیکشنری `{\"province\": ..., \"city\": ...}` برمی‌گرداند.\n\n---\n\n## ۲. تلفن همراه و ثابت (Phone Numbers)\n\n### `is_valid_mobile(phone: str) -> bool`\nبررسی می‌کند که آیا شماره تلفن همراه ۱۱ رقمی با فرمت 09xx و متعلق به اپراتورهای فعال کشور است یا خیر.\n\n### `normalize_mobile(phone: str, prefix: str = \"0\") -> str`\nشماره همراه را در قالب استاندارد ملی (`0912...`) یا بین‌المللی (`+98912...`) یکدست می‌کند.\n\n### `detect_mobile_operator(phone: str) -> str | None`\nنام اپراتور سرویس‌دهنده (مانند همراه اول - `MCI`، ایرانسل - `MTN`، رایتل - `Rightel` و غیره) را شناسایی می‌کند.\n\n### `is_valid_landline(phone: str) -> bool`\nاعتبار شماره تلفن ثابت استانی با پیش‌شماره معتبر را بررسی می‌کند.\n\n### `detect_landline_province(phone: str) -> str | None`\nاستان مربوط به پیش‌شماره تلفن ثابت را تشخیص می‌دهد (مثلاً `021` تهران).\n\n---\n\n## ۳. کارت بانکی و شماره شبا (Banking)\n\n### `is_valid_card_number(card: str) -> bool`\nاعتبار ۱۶ رقم کارت بانکی عضو شتاب را با الگوریتم لان (Luhn) بررسی می‌کند.\n\n### `format_card_number(card: str, separator: str = \"-\") -> str`\nشماره کارت را در بلوک‌های ۴ رقمی گروه‌بندی می‌کند (`6037-9911-2233-4455`).\n\n### `detect_bank_from_card(card: str) -> str | None`\nنام بانک صادرکننده کارت شتاب را از روی ۶ رقم اول استخراج می‌کند.\n\n### `is_valid_sheba(sheba: str) -> bool`\nاعتبار ۲۴ یا ۲۶ نویسه شماره شبای بانکی ایران (IR) را بر اساس الگوریتم مود ۹۷ ایزو ۷۰۶۴ بررسی می‌کند.\n\n### `format_sheba(sheba: str, chunk_size: int = 4) -> str`\nشماره شبا را برای خوانایی به بلوک‌های ۴ کاراکتری با فاصله تقسیم می‌کند.\n\n### `detect_bank_from_sheba(sheba: str) -> str | None`\nنام بانک مرتبط با شناسه بانکی موجود در شماره شبا را مشخص می‌سازد.\n\n---\n\n## ۴. کد پستی، شناسه ملی حقوقی، قبوض و پلاک خودرو\n\n### `is_valid_postal_code(code: str) -> bool`\nاعتبار کد پستی ۱۰ رقمی ایران را بررسی می‌کند (شامل منع استفاده از اعداد ۵ و ۲ در موقعیت‌های خاص طبق ضوابط شرکت ملی پست).\n\n### `format_postal_code(code: str) -> str`\nکد پستی را به فرمت استاندارد ۵-۵ (`XXXXX-XXXXX`) با خط تیره قالب‌بندی می‌کند.\n\n### `is_valid_corporate_id(corp_id: str) -> bool`\nشناسه ملی ۱۱ رقمی اشخاص حقوقی و شرکت‌ها را با الگوریتم کنترلی رسمی شرکت‌ها ارزیابی می‌کند.\n\n### `is_valid_bill_and_payment(bill_id: str, pay_id: str) -> bool`\nصحت شناسه قبض و شناسه پرداخت سازمان‌های خدماتی (برق، آب، گاز و تلفن) را به همراه رقم کنترل بررسی می‌کند.\n\n### `extract_bill_details(bill_id: str, pay_id: str) -> dict`\nنوع قبض، مبلغ ریالی و دوره صدور را از روی شناسه‌های پرداخت استخراج می‌نماید.\n\n### `is_valid_plate(plate: str) -> bool`\nقالب پلاک ملی خودروهای سواری، عمومی، تاکسی، دولتی و معلولین را ارزیابی می‌کند.\n\n### `parse_plate(plate: str) -> dict`\nاجزای پلاک شامل عدد دو رقمی اول، حرف میانی، عدد سه رقمی و کد استان (ایران XX) را تفکیک می‌کند.\n\n### `detect(text: str) -> str | None`\nتشخیص خودکار نوع داده ورودی (کد ملی، موبایل، شبا، کارت، ایمیل، آدرس وب، یا آی‌پی).\n",
    "headings": [
      {
        "id": "مرجع-توابع-اعتبارسنجی-و-تطبیق-الگو-parsikit-validators",
        "text": "مرجع توابع اعتبارسنجی و تطبیق الگو (parsikit.validators)",
        "level": 1
      },
      {
        "id": "۱-کد-ملی-national-code",
        "text": "۱. کد ملی (National Code)",
        "level": 2
      },
      {
        "id": "isvalidnationalcode-code-str-strict-bool-true-bool",
        "text": "isvalidnationalcode(code: str, strict: bool = True) -> bool",
        "level": 3
      },
      {
        "id": "formatnationalcode-code-str-str",
        "text": "formatnationalcode(code: str) -> str",
        "level": 3
      },
      {
        "id": "detectnationalcodelocation-code-str-dict-none",
        "text": "detectnationalcodelocation(code: str) -> dict | None",
        "level": 3
      },
      {
        "id": "۲-تلفن-همراه-و-ثابت-phone-numbers",
        "text": "۲. تلفن همراه و ثابت (Phone Numbers)",
        "level": 2
      },
      {
        "id": "isvalidmobile-phone-str-bool",
        "text": "isvalidmobile(phone: str) -> bool",
        "level": 3
      },
      {
        "id": "normalizemobile-phone-str-prefix-str-0-str",
        "text": "normalizemobile(phone: str, prefix: str = \"0\") -> str",
        "level": 3
      },
      {
        "id": "detectmobileoperator-phone-str-str-none",
        "text": "detectmobileoperator(phone: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidlandline-phone-str-bool",
        "text": "isvalidlandline(phone: str) -> bool",
        "level": 3
      },
      {
        "id": "detectlandlineprovince-phone-str-str-none",
        "text": "detectlandlineprovince(phone: str) -> str | None",
        "level": 3
      },
      {
        "id": "۳-کارت-بانکی-و-شماره-شبا-banking",
        "text": "۳. کارت بانکی و شماره شبا (Banking)",
        "level": 2
      },
      {
        "id": "isvalidcardnumber-card-str-bool",
        "text": "isvalidcardnumber(card: str) -> bool",
        "level": 3
      },
      {
        "id": "formatcardnumber-card-str-separator-str-str",
        "text": "formatcardnumber(card: str, separator: str = \"-\") -> str",
        "level": 3
      },
      {
        "id": "detectbankfromcard-card-str-str-none",
        "text": "detectbankfromcard(card: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidsheba-sheba-str-bool",
        "text": "isvalidsheba(sheba: str) -> bool",
        "level": 3
      },
      {
        "id": "formatsheba-sheba-str-chunksize-int-4-str",
        "text": "formatsheba(sheba: str, chunksize: int = 4) -> str",
        "level": 3
      },
      {
        "id": "detectbankfromsheba-sheba-str-str-none",
        "text": "detectbankfromsheba(sheba: str) -> str | None",
        "level": 3
      },
      {
        "id": "۴-کد-پستی،-شناسه-ملی-حقوقی،-قبوض-و-پلاک-خودرو",
        "text": "۴. کد پستی، شناسه ملی حقوقی، قبوض و پلاک خودرو",
        "level": 2
      },
      {
        "id": "isvalidpostalcode-code-str-bool",
        "text": "isvalidpostalcode(code: str) -> bool",
        "level": 3
      },
      {
        "id": "formatpostalcode-code-str-str",
        "text": "formatpostalcode(code: str) -> str",
        "level": 3
      },
      {
        "id": "isvalidcorporateid-corpid-str-bool",
        "text": "isvalidcorporateid(corpid: str) -> bool",
        "level": 3
      },
      {
        "id": "isvalidbillandpayment-billid-str-payid-str-bool",
        "text": "isvalidbillandpayment(billid: str, payid: str) -> bool",
        "level": 3
      },
      {
        "id": "extractbilldetails-billid-str-payid-str-dict",
        "text": "extractbilldetails(billid: str, payid: str) -> dict",
        "level": 3
      },
      {
        "id": "isvalidplate-plate-str-bool",
        "text": "isvalidplate(plate: str) -> bool",
        "level": 3
      },
      {
        "id": "parseplate-plate-str-dict",
        "text": "parseplate(plate: str) -> dict",
        "level": 3
      },
      {
        "id": "detect-text-str-str-none",
        "text": "detect(text: str) -> str | None",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/fa/api/validators.md",
    "counterparts": {
      "en": "api/validators",
      "prs-af": "api/validators",
      "tg": "api/validators"
    },
    "counterpartSlug": "api/validators"
  },
  {
    "id": "fa-faq",
    "slug": "faq",
    "lang": "fa",
    "category": "getting-started",
    "title": "پرسش‌های متداول (FAQ) — پارسی‌کیت",
    "summary": "پاسخ به سوالات پرتکرار پیرامون کتابخانه پارسی‌کیت (ParsiKit).",
    "content": "# پرسش‌های متداول (FAQ) — پارسی‌کیت\n\nپاسخ به سوالات پرتکرار پیرامون کتابخانه **پارسی‌کیت (ParsiKit)**.\n\n---\n\n### ۱. پارسی‌کیت از چه نسخه‌هایی از پایتون پشتیبانی می‌کند؟\nپارسی‌کیت با پایتون **۳.۱۰ و بالاتر** سازگار است (شامل ۳.۱۰، ۳.۱۱، ۳.۱۲ و ۳.۱۳). تمامی آزمون‌ها در این نسخه‌ها به طور کامل اجرا و تایید شده‌اند.\n\n---\n\n### ۲. آیا پارسی‌کیت وابستگی خارجی (External Dependency) دارد؟\nخیر. پارسی‌کیت کاملاً **Pure Python** است و هیچ وابستگی اجباری اضافه مانند کتابخانه‌های کامپایل‌شده C، باینری یا پکیج‌های حجیم ندارد. این ویژگی باعث می‌شود نصب آن بسیار سریع باشد و در محیط‌های سبک مانند Docker و سرویس‌های ابری با کمترین حجم اجرا شود. قابلیت‌های اختیاری مانند `pydantic>=2.0` یا فریم‌ورک‌های گرافیکی (`tkinter`، `CustomTkinter`، `PyQt5/6`، `PySide2/6` برای `bind_persian_input`) تنها در صورت استفاده در برنامه شما لازم خواهند بود.\n\n---\n\n### ۳. تفاوت پارسی‌کیت با ابزارهایی مثل Hazm یا PersianJS چیست؟\n- **Hazm**: بیشتر بر روی پردازش زبان طبیعی (NLP)، ریشه‌یابی لغات (Stemming/Lemmatization)، تقطیع گرامری و تحلیل صرفی تمرکز دارد.\n- **ParsiKit**: یک زیرساخت نرم‌افزاری جامع (Data Infrastructure) برای سامانه‌های وب، حسابداری، بانکداری و فرم‌های ایرانی است. علاوه بر استانداردسازی متن و نیم‌فاصله‌ها، شامل اعتبارسنجی الگوریتم‌های رسمی بانکی و هویتی ایران، محاسبات مالی و مالیاتی، تقویم جلالی، مدل‌های شیءگرای سازگار با Pydantic و ابزارهای امنیتی ماسک‌گذاری داده‌ها است.\n\n---\n\n### ۴. آیا پارسی‌کیت متغیرهای حساس را لاگ می‌کند یا در خطاها نمایش می‌دهد؟\nخیر. پیام‌های خطای اعتبارسنجی (مانند `InvalidCardNumberError`، `InvalidNationalCodeError`، `InvalidMobileError`، `InvalidShebaError` و `InvalidPlateError`) داده‌های خام حساس را چاپ نمی‌کنند و از ماسک محافظه‌کارانه استفاده می‌کنند. همچنین مدل‌های دامنه ویژگی `.masked` را برای ثبت ایمن در لاگ‌ها و نمایشگرها ارائه می‌دهند. توجه داشته باشید که توابع ماسک‌گذاری (`mask_*`) برای پنهان‌کردن نمایشی/لاگی طراحی شده‌اند و جایگزین رمزنگاری نیستند.\n\n---\n\n### ۵. آیا توابع پارسی‌کیت Thread-Safe هستند؟\nبله. مدیریت تنظیمات سراسری (`parsikit.config`) و سیستم کش درونی (`parsikit.cache`) با استفاده از قفل‌های بازگشتی پایتون (`threading.RLock`) در محیط‌های چندنخی (مانند Gunicorn و Uvicorn با چندین worker یا thread) کاملاً امن و پایدار هستند.\n\n---\n\n### ۶. چطور می‌توانم در توسعه پارسی‌کیت مشارکت کنم؟\nبه فایل `docs/development/contributing.md` مراجعه کنید. تمامی پیشنهادات، گزارش باگ‌ها و پول‌ریکوئست‌ها با رعایت استانداردهای تست و مستندسازی با آغوش باز پذیرفته می‌شوند.\n\n---\n\n### ۷. مجوز استفاده از پارسی‌کیت چیست؟\nپارسی‌کیت تحت مجوز آزاد و متن‌باز **MIT License** منتشر شده است. شما می‌توانید آزادانه از آن در پروژه‌های تجاری، استارتاپی، پژوهشی و متن‌باز استفاده نمایید.\n",
    "headings": [
      {
        "id": "پرسش-های-متداول-faq-پارسی-کیت",
        "text": "پرسش‌های متداول (FAQ) — پارسی‌کیت",
        "level": 1
      },
      {
        "id": "۱-پارسی-کیت-از-چه-نسخه-هایی-از-پایتون-پشتیبانی-می-کند؟",
        "text": "۱. پارسی‌کیت از چه نسخه‌هایی از پایتون پشتیبانی می‌کند؟",
        "level": 3
      },
      {
        "id": "۲-آیا-پارسی-کیت-وابستگی-خارجی-external-dependency-دارد؟",
        "text": "۲. آیا پارسی‌کیت وابستگی خارجی (External Dependency) دارد؟",
        "level": 3
      },
      {
        "id": "۳-تفاوت-پارسی-کیت-با-ابزارهایی-مثل-hazm-یا-persianjs-چیست؟",
        "text": "۳. تفاوت پارسی‌کیت با ابزارهایی مثل Hazm یا PersianJS چیست؟",
        "level": 3
      },
      {
        "id": "۴-آیا-پارسی-کیت-متغیرهای-حساس-را-لاگ-می-کند-یا-در-خطاها-نمایش-می-دهد؟",
        "text": "۴. آیا پارسی‌کیت متغیرهای حساس را لاگ می‌کند یا در خطاها نمایش می‌دهد؟",
        "level": 3
      },
      {
        "id": "۵-آیا-توابع-پارسی-کیت-thread-safe-هستند؟",
        "text": "۵. آیا توابع پارسی‌کیت Thread-Safe هستند؟",
        "level": 3
      },
      {
        "id": "۶-چطور-می-توانم-در-توسعه-پارسی-کیت-مشارکت-کنم؟",
        "text": "۶. چطور می‌توانم در توسعه پارسی‌کیت مشارکت کنم؟",
        "level": 3
      },
      {
        "id": "۷-مجوز-استفاده-از-پارسی-کیت-چیست؟",
        "text": "۷. مجوز استفاده از پارسی‌کیت چیست؟",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/fa/faq.md",
    "counterparts": {
      "en": "faq",
      "prs-af": "faq",
      "tg": "faq"
    },
    "counterpartSlug": "faq"
  },
  {
    "id": "fa-guides-forms_and_security",
    "slug": "guides/forms_and_security",
    "lang": "fa",
    "category": "guides",
    "title": "راهنمای امنیت، حریم خصوصی و مدیریت داده‌های حساس",
    "summary": "هنگام کار با اطلاعات هویتی و مالی کاربران (کد ملی، شماره کارت، شماره شبا و شماره موبایل)، رعایت نکات امنیتی از نان شب واجب‌تر است!",
    "content": "# راهنمای امنیت، حریم خصوصی و مدیریت داده‌های حساس\n\nهنگام کار با اطلاعات هویتی و مالی کاربران (کد ملی، شماره کارت، شماره شبا و شماره موبایل)، رعایت نکات امنیتی از نان شب واجب‌تر است!\n\n---\n\n## ۱. تفاوت مهم: بررسی چک‌سام در مقابل استعلام مالکیت\n\nخیلی از توسعه‌دهندگان به اشتباه فکر می‌کنند تایید فرمت ورودی معادل احراز هویت است. باید مرزهای زیر را به درستی تفکیک کنید:\n\n| مفهوم | مسئولیت پارسی‌کیت | آیا هویت را تایید می‌کند؟ |\n|---|---|---|\n| **بررسی ساختار (Syntax)** | چک کردن طول ۱۰ رقم برای کد ملی یا ۱۶ رقم برای کارت بانکی | خیر |\n| **بررسی چک‌سام (Checksum)** | اجرای فرمول ریاضی Modulo 11 کد ملی یا الگوریتم Luhn کارت | خیر |\n| **استعلام هویت (Identity Verification)** | اتصال به سامانه شاهکار (تطابق کدملی و موبایل) یا ثبت احوال | **خیر - نیازمند وب‌سرویس دولتی است** |\n| **احراز مالکیت کارت (Banking Ownership)** | استعلام نام دارنده حساب یا کارت از سوئیچ بانکی (شاپرک) | **خیر - نیازمند درگاه بانکی است** |\n\n> **نتیجه:** هرگز تنها به دلیل اینکه تابع `is_valid_national_code` مقدار `True` برمی‌گرداند، فرض نکنید کاربر هویت واقعی خود را ارائه داده است.\n\n---\n\n## ۲. محافظت از داده‌ها در لاگ‌ها و پیام‌ها با ماسک کردن\n\nهرگز شماره کارت بانکی یا کد ملی کامل کاربر را در لاگ‌های سیستمی چاپ نکنید. پارسی‌کیت ابزارهای ماسک کردن استاندارد را در اختیارتان می‌گذارد:\n\n```python\nimport logging\nimport parsikit\n\ncard = parsikit.BankCard(\"6037991122334455\")\n\n# در لاگ‌ها از پروپرتی .masked استفاده کنید:\nlogging.info(f\"Payment received from card {card.masked}\")\n# نتیجه لاگ: Payment received from card 6037-99**-****-4455\n```\n\n---\n\n## ۳. پیام‌های خطای ایمن (Safe Exceptions)\n\nاستثناهایی مانند `InvalidCardNumberError`، `InvalidNationalCodeError`، `InvalidMobileError`، `InvalidShebaError` و `InvalidPlateError` به‌صورت پیش‌فرض مقدار نامعتبر را پنهان یا به‌طور کامل ماسک می‌کنند تا اطلاعات خام حساس در لاگ‌ها و ردگیری خطاها افشا نشود.\n\n> **محدوده امنیتی و اعتبارسنجی:** توابع `mask_*` و صفت `.masked` برای پنهان‌سازی در نمایش و لاگ طراحی شده‌اند و جایگزین رمزنگاری یا گمنام‌سازی نیستند. همچنین `mask_card()` ساختار ۱۶ رقمی (و نه چک‌سام Luhn)، `mask_national_code()` ساختار ۸ تا ۱۰ رقمی (و نه چک‌سام پودمان ۱۱) و `mask_email()` ساختار محلی/دامنه (و نه کل استاندارد RFC 5322) را بررسی می‌کنند و در دامنه‌های نامعتبر یا دارای کاراکتر کنترلی مقدار `\"***@***\"` برمی‌گردانند؛ برای اعتبارسنجی دقیق از مدل‌ها (`BankCard`، `NationalCode`) یا توابع `is_valid_*` استفاده کنید.\n",
    "headings": [
      {
        "id": "راهنمای-امنیت،-حریم-خصوصی-و-مدیریت-داده-های-حساس",
        "text": "راهنمای امنیت، حریم خصوصی و مدیریت داده‌های حساس",
        "level": 1
      },
      {
        "id": "۱-تفاوت-مهم-بررسی-چک-سام-در-مقابل-استعلام-مالکیت",
        "text": "۱. تفاوت مهم: بررسی چک‌سام در مقابل استعلام مالکیت",
        "level": 2
      },
      {
        "id": "۲-محافظت-از-داده-ها-در-لاگ-ها-و-پیام-ها-با-ماسک-کردن",
        "text": "۲. محافظت از داده‌ها در لاگ‌ها و پیام‌ها با ماسک کردن",
        "level": 2
      },
      {
        "id": "۳-پیام-های-خطای-ایمن-safe-exceptions",
        "text": "۳. پیام‌های خطای ایمن (Safe Exceptions)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/guides/forms_and_security.md",
    "counterparts": {
      "en": "guides/forms_and_security",
      "prs-af": "guides/forms_and_security",
      "tg": "guides/forms_and_security"
    },
    "counterpartSlug": "guides/forms_and_security"
  },
  {
    "id": "fa-guides-gui_integration",
    "slug": "guides/gui_integration",
    "lang": "fa",
    "category": "guides",
    "title": "راهنمای اتصال پارسی‌کیت به رابط‌های گرافیکی (GUI)",
    "summary": "پارسی‌کیت ماژول اختصاصی parsikit.gui را برای قالب‌بندی همزمان هنگام تایپ در فریم‌ورک‌های رابط کاربری دسکتاپ (مانند Tkinter، CustomTkinter، PyQt و PySide) ارائه می‌دهد.",
    "content": "# راهنمای اتصال پارسی‌کیت به رابط‌های گرافیکی (GUI)\n\nپارسی‌کیت ماژول اختصاصی `parsikit.gui` را برای قالب‌بندی همزمان هنگام تایپ در فریم‌ورک‌های رابط کاربری دسکتاپ (مانند Tkinter، CustomTkinter، PyQt و PySide) ارائه می‌دهد.\n\n---\n\n## ۱. استفاده در Tkinter و CustomTkinter\n\nتابع `bind_persian_input` به رویداد رها کردن کلید (`<KeyRelease>`) متصل شده و فرمت ورودی را بلادرنگ اصلاح می‌کند:\n\n```python\nimport tkinter as tk\nimport parsikit\n\nroot = tk.Tk()\nroot.title(\"سامانه فرمت‌بندی هوشمند\")\n\nlabel = tk.Label(root, text=\"کد ملی:\")\nlabel.pack()\n\nentry_national_code = tk.Entry(root)\nentry_national_code.pack()\n\n# اتصال فرمت خودکار کد ملی (XXX-XXXXXX-X)\nparsikit.bind_persian_input(entry_national_code, input_type=\"national_code\")\n\ncard_label = tk.Label(root, text=\"شماره کارت بانکی:\")\ncard_label.pack()\n\nentry_card = tk.Entry(root)\nentry_card.pack()\n\n# اتصال فرمت خودکار ۴ تکه شماره کارت (XXXX-XXXX-XXXX-XXXX)\nparsikit.bind_persian_input(entry_card, input_type=\"card_number\")\n\nroot.mainloop()\n```\n\n---\n\n## ۲. استفاده در PyQt / PySide\n\nبرای ویجت‌های `QLineEdit` در کیوت:\n\n```python\nfrom PyQt5.QtWidgets import QApplication, QLineEdit, QVBoxLayout, QWidget\nimport parsikit\n\napp = QApplication([])\nwindow = QWidget()\nlayout = QVBoxLayout()\n\ncard_input = QLineEdit()\ncard_input.setPlaceholderText(\"شماره کارت ۱۶ رقمی...\")\nparsikit.bind_persian_input(card_input, input_type=\"card_number\")\n\nlayout.addWidget(card_input)\nwindow.setLayout(layout)\nwindow.show()\napp.exec_()\n```\n\n---\n\n## ۳. قابلیت‌های پیشرفته تایپ هوشمند و حفظ نشانگر (Cursor Tracking)\n\nبا استفاده از الگوریتم حفظ مکان‌نما، تبدیل شاخص‌های UTF-16 در Qt و نگهداری رویدادهای موجود با `add=\"+\"` در Tkinter، نشانگر در زمان تایپ، حذف و جایگزینی در میانه متن پرش نمی‌کند.\n\n```python\n# فعال‌سازی میانبرهای متنی، اصلاح هوشمند نیم‌فاصله و ارقام فارسی\nparsikit.bind_persian_input(\n    entry,\n    input_type=\"text\",\n    digit_style=\"persian\",\n    smart_spacing=True,\n    snippets={\"ق.ظ\": \"قبل از ظهر\", \"ب.ظ\": \"بعد از ظهر\"},\n    enable_shortcuts=True\n)\n\n# آزادسازی و قطع اتصال ایمن تنها هندلرهای پارسی‌کیت\nparsikit.unbind_persian_input(entry)\n```\n\n---\n\n## انواع فیلدهای پشتیبانی شده در `bind_persian_input`:\n- `\"text\"`: زیباسازی و استانداردسازی حروف و فاصله‌های متن فارسی (برای `tk.Entry`، `tk.Text`، `ctk.CTkEntry`، `ctk.CTkTextbox`، `QLineEdit`، `QTextEdit` و `QPlainTextEdit`)\n- `\"national_code\"`: قالب ۳-۶-۱ کد ملی (`XXX-XXXXXX-X`)\n- `\"card_number\"`: قالب ۴ تکه‌ای شماره کارت بانکی (`XXXX-XXXX-XXXX-XXXX`)\n- `\"postal_code\"`: قالب ۵-۵ کد پستی (`XXXXX-XXXXX`)\n- `\"sheba\"`: قالب استاندارد شماره شبا با پیشوند `IR` و فواصل ۴ تایی\n\n> **وابستگی‌های اختیاری و محیط بدون نمایشگر:** پارسی‌کیت فریم‌ورک‌های گرافیکی را همراه خود نصب نمی‌کند؛ بسته مورد نیاز (`tkinter`، `customtkinter`، `PySide6`، `PyQt6`) را جداگانه نصب کنید و برای اجرای تست‌های Qt در سرورهای بدون نمایشگر مقدار `QT_QPA_PLATFORM=offscreen` را تنظیم نمایید.\n",
    "headings": [
      {
        "id": "راهنمای-اتصال-پارسی-کیت-به-رابط-های-گرافیکی-gui",
        "text": "راهنمای اتصال پارسی‌کیت به رابط‌های گرافیکی (GUI)",
        "level": 1
      },
      {
        "id": "۱-استفاده-در-tkinter-و-customtkinter",
        "text": "۱. استفاده در Tkinter و CustomTkinter",
        "level": 2
      },
      {
        "id": "۲-استفاده-در-pyqt-pyside",
        "text": "۲. استفاده در PyQt / PySide",
        "level": 2
      },
      {
        "id": "۳-قابلیت-های-پیشرفته-تایپ-هوشمند-و-حفظ-نشانگر-cursor-tracking",
        "text": "۳. قابلیت‌های پیشرفته تایپ هوشمند و حفظ نشانگر (Cursor Tracking)",
        "level": 2
      },
      {
        "id": "انواع-فیلدهای-پشتیبانی-شده-در-bindpersianinput",
        "text": "انواع فیلدهای پشتیبانی شده در bindpersianinput:",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/guides/gui_integration.md",
    "counterparts": {
      "en": "guides/gui_integration",
      "prs-af": "guides/gui_integration",
      "tg": "guides/gui_integration"
    },
    "counterpartSlug": "guides/gui_integration"
  },
  {
    "id": "fa-guides-web_backends",
    "slug": "guides/web_backends",
    "lang": "fa",
    "category": "guides",
    "title": "راهنمای استفاده از پارسی‌کیت در وب‌سرویس‌ها (FastAPI و Django)",
    "summary": "پارسی‌کیت به لطف قابلیت duck-typing و پشتیبانی بومی از Pydantic، بهترین گزینه برای تمیزکاری و اعتبارسنجی ورودی‌ها در APIهای پایتونی است.",
    "content": "# راهنمای استفاده از پارسی‌کیت در وب‌سرویس‌ها (FastAPI و Django)\n\nپارسی‌کیت به لطف قابلیت duck-typing و پشتیبانی بومی از Pydantic، بهترین گزینه برای تمیزکاری و اعتبارسنجی ورودی‌ها در APIهای پایتونی است.\n\n---\n\n## ۱. استفاده در FastAPI با Pydantic\n\nمدل‌های پارسی‌کیت مستقیماً به عنوان نوع داده در فیلدهای Pydantic کار می‌کنند:\n\n```python\nfrom fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel\nimport parsikit\n\napp = FastAPI(title=\"سامانه پرداخت ایرانی\")\n\nclass UserRegisterSchema(BaseModel):\n    name: str\n    national_code: parsikit.NationalCode\n    mobile: parsikit.MobileNumber\n    card: parsikit.BankCard\n\n@app.post(\"/register\")\ndef register_user(payload: UserRegisterSchema):\n    # تمام فیلدها در لحظه ورود اعتبارسنجی شده‌اند\n    return {\n        \"status\": \"success\",\n        \"clean_national_code\": payload.national_code.clean,\n        \"masked_card\": payload.card.masked,\n        \"bank_name\": payload.card.bank[\"name\"] if payload.card.bank else None,\n        \"mobile_international\": payload.mobile.to_international(),\n        \"operator\": payload.mobile.operator,\n    }\n```\n\nاگر کاربر کد ملی نامعتبر بفرستد، FastAPI خودکار خطای اعتبارسنجی HTTP 422 برمی‌گرداند.\n\n---\n\n## ۲. استفاده در جنگو (Django Forms & Serializers)\n\nدر فرم‌های جنگو می‌توانید در متدهای `clean_<field>` اعتبارسنجی را صدا بزنید:\n\n```python\nfrom django import forms\nfrom django.core.exceptions import ValidationError\nimport parsikit\n\nclass IranianUserProfileForm(forms.Form):\n    national_code = forms.CharField(max_length=10)\n    mobile = forms.CharField(max_length=15)\n\n    def clean_national_code(self):\n        code = self.cleaned_data[\"national_code\"]\n        if not parsikit.is_valid_national_code(code):\n            raise ValidationError(\"کد ملی وارد شده نامعتبر است.\")\n        return parsikit.NationalCode(code).clean\n\n    def clean_mobile(self):\n        phone = self.cleaned_data[\"mobile\"]\n        if not parsikit.is_valid_mobile(phone):\n            raise ValidationError(\"شماره موبایل نامعتبر است.\")\n        return parsikit.normalize_mobile(phone, prefix=\"0\")\n```\n\n---\n\n## ۳. تمیزکاری دیتای متنی قبل از ذخیره در دیتابیس\n\nقبل از ذخیره توضیحات، بیو یا نام کاربران، اجرای `clean_text` جستجوی دیتابیس را تضمین می‌کند:\n\n```python\ncleaned_title = parsikit.clean_text(user_input_title)\n```\nاین کار تمام حروف عربی «ي» و «ك» را پاکسازی کرده و نیم‌فاصله‌های استاندارد تولید می‌کند.\n",
    "headings": [
      {
        "id": "راهنمای-استفاده-از-پارسی-کیت-در-وب-سرویس-ها-fastapi-و-django",
        "text": "راهنمای استفاده از پارسی‌کیت در وب‌سرویس‌ها (FastAPI و Django)",
        "level": 1
      },
      {
        "id": "۱-استفاده-در-fastapi-با-pydantic",
        "text": "۱. استفاده در FastAPI با Pydantic",
        "level": 2
      },
      {
        "id": "۲-استفاده-در-جنگو-django-forms-serializers",
        "text": "۲. استفاده در جنگو (Django Forms & Serializers)",
        "level": 2
      },
      {
        "id": "۳-تمیزکاری-دیتای-متنی-قبل-از-ذخیره-در-دیتابیس",
        "text": "۳. تمیزکاری دیتای متنی قبل از ذخیره در دیتابیس",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/guides/web_backends.md",
    "counterparts": {
      "en": "guides/web_backends",
      "prs-af": "guides/web_backends",
      "tg": "guides/web_backends"
    },
    "counterpartSlug": "guides/web_backends"
  },
  {
    "id": "fa-index",
    "slug": "index",
    "lang": "fa",
    "category": "getting-started",
    "title": "مستندات رسمی پارسی‌کیت (ParsiKit) نسخه ۳.۳.۴",
    "summary": "سلام توسعه‌دهنده عزیز! به مستندات رسمی کتابخانه پارسی‌کیت (ParsiKit) خوش اومدی.",
    "content": "# مستندات رسمی پارسی‌کیت (ParsiKit) نسخه ۳.۳.۴\n\nسلام توسعه‌دهنده عزیز! به مستندات رسمی کتابخانه **پارسی‌کیت (ParsiKit)** خوش اومدی.  \nاین پروژه توسط **علی کامرانی (MRThugh)** با عشق به زبان فارسی و با هدف ساخت یک ابزار استاندارد، سریع، پایدار و بدون وابستگی اضافی برای پایتون توسعه داده شده.\n\n---\n\n## پارسی‌کیت دقیقاً چیه و به چه دردی می‌خوره؟\n\nاگه تا حالا توی پایتون با دیتای فارسی سر و کله زده باشی، حتماً با این درسرها روبه‌رو شدی:\n- کاربران حرف «ي» عربی یا «ك» عربی تایپ می‌کنن و سرچ دیتابیس قفل می‌کنه.\n- نیم‌فاصله‌ها ریخته به هم، پیشوندهای «می» و پسوندهای «ها» با فاصله معمولی نوشته شدن.\n- اعداد انگلیسی و فارسی با هم قاطی شدن (مثلاً توی فاکتور یکی زده `12000` یکی زده `۱۲۰۰۰`).\n- نیاز داری فرمت شماره کارت بانکی، کد ملی، شماره شبا یا پلاک خودرو رو چک کنی و پیش‌شماره‌ها رو بشناسی.\n- میخوای تاریخ میلادی رو با دقت نجومی به تاریخ شمسی تبدیل کنی و بدونی فلان سال کبیسه هست یا نه.\n- میخوای مبالغ رو به تومان و ریال نشون بدی، ارزش افزوده حساب کنی، یا اعداد رو به حروف بنویسی («سیصد و پنجاه هزار تومان»).\n\n**پارسی‌کیت** اومده تا همه این نیازها رو توی یک بسته سبک و خالص پایتونی (Pure Python) با صفر وابستگی خارجی حل کنه.\n\n---\n\n## پارسی‌کیت چه کارهایی انجام نمی‌ده؟\n\nخیلی مهمه که بدونی محدوده کار پارسی‌کیت کجاست:\n1. **بررسی صحت ساختار و چک‌سام است، نه استعلام هویت:**  \n   وقتی تابع `is_valid_national_code` می‌گه `True`، یعنی کد ملی از نظر طول و الگوریتم ریاضی مبنای ۱۱ ثبت احوال معتبره؛ اما پارسی‌کیت وصل به وب‌سرویس ثبت‌احوال نیست که بگه این کد ملی متعلق به چه شخصیه یا آیا صاحبش در قید حیاته یا نه.\n2. **بررسی شماره کارت بانکی بر اساس الگوریتم لان (Luhn) است:**  \n   پارسی‌کیت تایید می‌کنه شماره کارت ۱۶ رقمیه، الگوریتم لان رو پاس می‌کنه و بر اساس ۶ رقم اول تشخیص می‌ده متعلق به کدوم بانکه (مثلاً بانک ملی)؛ ولی اعتبار موجودی یا مسدود بودن کارت رو بررسی نمی‌کنه.\n\n---\n\n## مسیر یادگیری مستندات\n\n- 🚀 **[راهنمای نصب (Installation)](installation.md)** — روش‌های نصب با pip یا از روی سورس.\n- ⚡ **[شروع سریع (Quickstart)](quickstart.md)** — اولین کدهای کاربردی در کمتر از ۵ دقیقه.\n- 📚 **آموزش‌های گام‌به‌گام (Tutorials):**\n  - [موتور تقویم چندکشوری و استخراج داده‌ها](tutorials/calendar.md)\n  - [پردازش متن و نیم‌فاصله‌ها](tutorials/text_processing.md)\n  - [اعتبارسنجی کد ملی، موبایل، کارت و شبا](tutorials/validation.md)\n  - [کار با اعداد، مبالغ، تومان و ریال](tutorials/numbers_and_currency.md)\n  - [تاریخ شمسی، سال کبیسه و زمان نسبی](tutorials/datetime.md)\n  - [مدل‌های شیءگرا و کار با Pydantic](tutorials/models.md)\n- 🛠 **راهنماهای کاربردی (Guides):**\n  - [استفاده در بک‌اند وب (FastAPI و Django)](guides/web_backends.md)\n  - [امنیت فرم‌ها و ماسک کردن داده‌های حساس](guides/forms_and_security.md)\n  - [اتصال به رابط‌های گرافیکی (GUI)](guides/gui_integration.md)\n- 📖 **[مرجع کامل توابع (API Reference)](api/index.md)**\n- ❓ **[عیب‌یابی و سوالات متداول](faq.md)**\n",
    "headings": [
      {
        "id": "مستندات-رسمی-پارسی-کیت-parsikit-نسخه-۳-۳-۴",
        "text": "مستندات رسمی پارسی‌کیت (ParsiKit) نسخه ۳.۳.۴",
        "level": 1
      },
      {
        "id": "پارسی-کیت-دقیقاً-چیه-و-به-چه-دردی-می-خوره؟",
        "text": "پارسی‌کیت دقیقاً چیه و به چه دردی می‌خوره؟",
        "level": 2
      },
      {
        "id": "پارسی-کیت-چه-کارهایی-انجام-نمی-ده؟",
        "text": "پارسی‌کیت چه کارهایی انجام نمی‌ده؟",
        "level": 2
      },
      {
        "id": "مسیر-یادگیری-مستندات",
        "text": "مسیر یادگیری مستندات",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/index.md",
    "counterparts": {
      "en": "index",
      "prs-af": "index",
      "tg": "index"
    },
    "counterpartSlug": "index"
  },
  {
    "id": "fa-installation",
    "slug": "installation",
    "lang": "fa",
    "category": "getting-started",
    "title": "راهنمای نصب و راه‌اندازی پارسی‌کیت",
    "summary": "پارسی‌کیت کاملاً با زبان پایتون خالص (Pure Python) نوشته شده و هیچ وابستگی به کتابخانه‌های سنگین خارجی مانند C-extensions ندارد. بنابراین روی هر سیستم‌عاملی (لینوکس، ویندوز، مک‌او‌اس) به راحتی و در کسری از ثانیه نصب می‌ش",
    "content": "# راهنمای نصب و راه‌اندازی پارسی‌کیت\n\nپارسی‌کیت کاملاً با زبان پایتون خالص (Pure Python) نوشته شده و هیچ وابستگی به کتابخانه‌های سنگین خارجی مانند C-extensions ندارد. بنابراین روی هر سیستم‌عاملی (لینوکس، ویندوز، مک‌او‌اس) به راحتی و در کسری از ثانیه نصب می‌شود.\n\n---\n\n## نیازمندی‌های سیستم\n\n- پایتون **۳.۱۰** یا بالاتر (پشتیبانی رسمی از Python 3.10, 3.11, 3.12, 3.13)\n- بدون نیاز به کامپایلر C یا ابزارهای جانبی\n\n---\n\n## ۱. نصب مستقیم با pip\n\nساده‌ترین راه برای نصب آخرین نسخه پایدار از مخزن PyPI:\n\n```bash\npip install parsikit\n```\n\nیا اگر از ابزارهایی مثل Poetry یا uv استفاده می‌کنی:\n\n```bash\n# با استفاده از poetry\npoetry add parsikit\n\n# با استفاده از uv\nuv add parsikit\n```\n\n---\n\n## ۲. نصب از سورس پروژه (GitHub)\n\nاگر می‌خواهی آخرین تغییرات توسعه یا نسخه مخزن را نصب کنی:\n\n```bash\ngit clone https://github.com/MRThugh/ParsiKit.git\ncd ParsiKit\npip install .\n```\n\nبرای نصب در حالت توسعه و ادیت همزمان (Editable Mode):\n\n```bash\npip install -e .\n```\n\n---\n\n## ۳. وابستگی‌های اختیاری (Pydantic و ابزارهای GUI)\n\nهسته پارسی‌کیت بدون هیچ وابستگی اجباری کار می‌کند؛ اما در صورت استفاده از امکانات زیر می‌توانید پکیج‌های اختیاری را نصب کنید:\n- **سازگاری با Pydantic v2**: نصب با `pip install \"parsikit[pydantic]\"`\n- **اتصال به رابط گرافیکی (`parsikit.gui`)**: ابزارهای دسکتاپ (`tkinter`، `customtkinter`، `PySide6`، `PyQt6`، `PySide2`، `PyQt5`) وابستگی بیرونی و اختیاری هستند و تنها هنگام نیاز به فرم‌های دسکتاپ نصب می‌شوند.\n\n---\n\n## تست نصب در پایتون\n\nبرای اطمینان از اینکه پارسی‌کیت درست نصب شده، ترمینال یا محیط تعاملی پایتون را باز کنید و این دو خط را اجرا کنید:\n\n```python\nimport parsikit\n\nprint(parsikit.__version__)\n# خروجی باید 3.3.4 باشد\n```\n\nاگر بدون خطا نسخه چاپ شد، پارسی‌کیت آماده استفاده در پروژه‌های شماست.\nاکنون می‌توانید به سراغ [راهنمای شروع سریع (Quickstart)](quickstart.md) بروید.\n",
    "headings": [
      {
        "id": "راهنمای-نصب-و-راه-اندازی-پارسی-کیت",
        "text": "راهنمای نصب و راه‌اندازی پارسی‌کیت",
        "level": 1
      },
      {
        "id": "نیازمندی-های-سیستم",
        "text": "نیازمندی‌های سیستم",
        "level": 2
      },
      {
        "id": "۱-نصب-مستقیم-با-pip",
        "text": "۱. نصب مستقیم با pip",
        "level": 2
      },
      {
        "id": "۲-نصب-از-سورس-پروژه-github",
        "text": "۲. نصب از سورس پروژه (GitHub)",
        "level": 2
      },
      {
        "id": "۳-وابستگی-های-اختیاری-pydantic-و-ابزارهای-gui",
        "text": "۳. وابستگی‌های اختیاری (Pydantic و ابزارهای GUI)",
        "level": 2
      },
      {
        "id": "تست-نصب-در-پایتون",
        "text": "تست نصب در پایتون",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/installation.md",
    "counterparts": {
      "en": "installation",
      "prs-af": "installation",
      "tg": "installation"
    },
    "counterpartSlug": "installation"
  },
  {
    "id": "fa-quickstart",
    "slug": "quickstart",
    "lang": "fa",
    "category": "getting-started",
    "title": "شروع سریع با پارسی‌کیت (Quickstart)",
    "summary": "بیا با چند مثال ساده و پرکاربرد شروع کنیم تا ببینی پارسی‌کیت چقدر کارهای روزمره پایتون رو راحت‌تر می‌کنه!",
    "content": "# شروع سریع با پارسی‌کیت (Quickstart)\n\nبیا با چند مثال ساده و پرکاربرد شروع کنیم تا ببینی پارسی‌کیت چقدر کارهای روزمره پایتون رو راحت‌تر می‌کنه!\n\n---\n\n## ۱. تمیزکاری و استانداردسازی متن فارسی\n\nیکی از رایج‌ترین مشکلات، کاراکترهای عربی («ي» و «ك») و نبود نیم‌فاصله است:\n\n```python\nimport parsikit\n\ndirty_text = \"ي كافيه كتاب ها رو برداري و بيايي\"\nclean_text = parsikit.standardize_persian(dirty_text)\n\nprint(clean_text)\n# خروجی: ی کافیه کتاب‌ها رو برداری و بیایی\n```\n\nدیدید؟ هم حروف «ی» و «ک» استاندارد فارسی شدند و هم نیم‌فاصله‌های «کتاب‌ها» و «بیایی» به درستی اصلاح شدند!\n\n---\n\n## ۲. اعتبارسنجی و فرمت‌بندی کد ملی\n\nمی‌تونی از تابع سریع یا از کلاس شیءگرای `NationalCode` استفاده کنی:\n\n```python\nimport parsikit\n\n# روش تابعی:\nis_ok = parsikit.is_valid_national_code(\"7730123452\")\nprint(is_ok)  # True\n\n# روش شیءگرا:\nnc = parsikit.NationalCode(\"7730123452\")\nprint(nc.formatted)  # '773-012345-2'\nprint(nc.masked)     # '773-****45-2'\nprint(nc.clean)      # '7730123452'\n```\n\nحواست باشه اگه کد ملی نامعتبر باشه (مثلاً رقم کنترلیش نخونه یا ارقام تکراری باشه)، خطای `InvalidNationalCodeError` پرتاب می‌کنه.\n\n---\n\n## ۳. تبدیل عدد به حروف و نمایش مبالغ\n\nنمایش قیمت به تومان یا ریال با ارقام فارسی:\n\n```python\nimport parsikit\n\namount = 1250000  # تومان\n\n# تبدیل به حروف فارسی\nwords = parsikit.number_to_words(amount)\nprint(words)  # 'یک میلیون و دویست و پنجاه هزار'\n\n# فرمت مالی با ارقام فارسی\nformatted = parsikit.format_currency(amount, currency=\"toman\", persian_digits=True)\nprint(formatted)  # '۱،۲۵۰،۰۰۰ تومان'\n```\n\n---\n\n## ۴. تبدیل تاریخ میلادی به شمسی\n\n```python\nimport parsikit\n\n# تبدیل تاریخ ۶ ژوئیه ۲۰۲۶\njy, jm, jd = parsikit.gregorian_to_jalali(2026, 7, 6)\nprint(f\"{jy}/{jm}/{jd}\")  # 1405/4/15\n\n# نام ماه و سال کبیسه\nprint(parsikit.get_jalali_month_name(jm))  # 'تیر'\nprint(\"کبیسه است؟\", parsikit.is_jalali_leap(jy))  # False\n```\n\n---\n\n## ۵. زمان نسبی به زبان فارسی (Humanize)\n\n```python\nimport datetime\nimport parsikit\n\nnow = datetime.datetime.now()\npast_time = now - datetime.timedelta(minutes=5)\n\nprint(parsikit.humanize_relative_time(past_time, reference=now))\n# خروجی: '۵ دقیقه پیش'\n```\n\n---\n\n## گام بعدی چیه؟\n\nحالا که دست‌گرمی داشتی، می‌تونی آموزش‌های عمیق‌تر هر بخش رو بخونی:\n- [آموزش پردازش پیشرفته متن](tutorials/text_processing.md)\n- [آموزش کامل اعتبارسنجی‌ها (کارت بانکی، شبا، پلاک و...)](tutorials/validation.md)\n",
    "headings": [
      {
        "id": "شروع-سریع-با-پارسی-کیت-quickstart",
        "text": "شروع سریع با پارسی‌کیت (Quickstart)",
        "level": 1
      },
      {
        "id": "۱-تمیزکاری-و-استانداردسازی-متن-فارسی",
        "text": "۱. تمیزکاری و استانداردسازی متن فارسی",
        "level": 2
      },
      {
        "id": "۲-اعتبارسنجی-و-فرمت-بندی-کد-ملی",
        "text": "۲. اعتبارسنجی و فرمت‌بندی کد ملی",
        "level": 2
      },
      {
        "id": "۳-تبدیل-عدد-به-حروف-و-نمایش-مبالغ",
        "text": "۳. تبدیل عدد به حروف و نمایش مبالغ",
        "level": 2
      },
      {
        "id": "۴-تبدیل-تاریخ-میلادی-به-شمسی",
        "text": "۴. تبدیل تاریخ میلادی به شمسی",
        "level": 2
      },
      {
        "id": "۵-زمان-نسبی-به-زبان-فارسی-humanize",
        "text": "۵. زمان نسبی به زبان فارسی (Humanize)",
        "level": 2
      },
      {
        "id": "گام-بعدی-چیه؟",
        "text": "گام بعدی چیه؟",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/quickstart.md",
    "counterparts": {
      "en": "quickstart",
      "prs-af": "quickstart",
      "tg": "quickstart"
    },
    "counterpartSlug": "quickstart"
  },
  {
    "id": "fa-troubleshooting",
    "slug": "troubleshooting",
    "lang": "fa",
    "category": "getting-started",
    "title": "راهنمای عیب‌یابی (Troubleshooting) پارسی‌کیت",
    "summary": "این راهنما رایج‌ترین پرسش‌ها و خطاهایی که توسعه‌دهندگان ممکن است هنگام کار با کتابخانه پارسی‌کیت با آن‌ها مواجه شوند را به همراه راه‌حل‌های قطعی توضیح می‌دهد.",
    "content": "# راهنمای عیب‌یابی (Troubleshooting) پارسی‌کیت\n\nاین راهنما رایج‌ترین پرسش‌ها و خطاهایی که توسعه‌دهندگان ممکن است هنگام کار با کتابخانه پارسی‌کیت با آن‌ها مواجه شوند را به همراه راه‌حل‌های قطعی توضیح می‌دهد.\n\n---\n\n## ۱. خطای `SyntaxError` هنگام اجرا در پایتون ۳.۱۰ یا ۳.۱۱\n\n### علت\nدر نسخه‌های پایتون قبل از ۳.۱۲، استفاده از بک‌اسلش (`\\`) درون بخش عبارات f-string غیرمجاز بود (طبق مشخصه PEP 701 که در پایتون ۳.۱۲ اضافه شد). در نسخه v3.3.0 پارسی‌کیت یک مورد در `parsikit.dev.debug_text` وجود داشت که باعث می‌شد پایتون‌های ۳.۱۰ و ۳.۱۱ نتوانند پکیج را ایمپورت کنند.\n\n### راه‌حل\nاین مشکل از نسخه ۳.۳.۱ به بعد به طور کامل رفع شده است. برای حل مشکل، پارسی‌کیت را به آخرین نسخه ارتقا دهید:\n```bash\npip install --upgrade parsikit\n```\n\n---\n\n## ۲. اعداد در خروجی یا ترمینال به شکل علامت سوال یا کاراکترهای عجیب نمایش داده می‌شوند\n\n### علت\nترمینال یا شبیه‌ساز کنسول شما از کدگذاری UTF-8 پشتیبانی نمی‌کند یا متغیر محیطی `PYTHONIOENCODING` به صورت پیش‌فرض روی `ascii` تنظیم شده است (به‌خصوص در ویندوزهای قدیمی).\n\n### راه‌حل\nمتغیر محیطی UTF-8 را در ابتدای اجرای اسکریپت یا در تنظیمات محیط تنظیم کنید:\n\nدر لینوکس/مک:\n```bash\nexport PYTHONIOENCODING=utf-8\n```\n\nدر پاورشل ویندوز:\n```powershell\n$env:PYTHONIOENCODING=\"utf-8\"\n[Console]::OutputEncoding = [System.Text.Encoding]::UTF8\n```\n\nدر ابتدای کد پایتون:\n```python\nimport sys\nif sys.stdout.encoding != \"utf-8\":\n    import io\n    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding=\"utf-8\")\n```\n\n---\n\n## ۳. خطای `InvalidNationalCodeError` برای کدهایی که ۱۰ رقم دارند\n\n### علت\nصرف ۱۰ رقمی بودن برای معتبر بودن کد ملی کافی نیست. کدهای ملی ایران دارای شرایط زیر هستند:\n1. ارقام تکراری پشت سر هم نامعتبرند (مثل `1111111111` یا `0000000000`).\n2. رقم دهم باید با الگوریتم باقیمانده مجموع حاصل‌ضرب ضرایب ارقام بر ۱۱ (چک‌سام ثبت احوال) مطابقت داشته باشد.\n\n### مثال و بررسی\n```python\nimport parsikit\n\n# کد تستی با رقم کنترل نادرست خطا می‌دهد:\ntry:\n    nc = parsikit.NationalCode(\"0010123451\")\nexcept parsikit.InvalidNationalCodeError as e:\n    print(f\"کد نامعتبر است: {e}\")\n\n# اما اگر کد کنترل صحیح باشد (برای پیش‌شماره 001012345 رقم کنترل 8 است):\nnc = parsikit.NationalCode(\"0010123458\")\nprint(nc.is_valid)  # True\nprint(nc.location)  # {'province': 'تهران', 'city': 'تهران مرکزی'}\n```\n\n---\n\n## ۴. به‌هم‌ریختگی نیم‌فاصله‌ها در رندر گرافیکی (PIL / OpenCV / ReportLab / Matplotlib)\n\n### علت\nموتورهای گرافیکی پایتون به صورت پیش‌فرض از الگوریتم دوجهته یونیکد (BiDi) و شکل‌گیری حروف متصل عربی/فارسی پشتیبانی نمی‌کنند؛ در نتیجه حروف فارسی به صورت جدا از هم و از چپ به راست رسم می‌شوند.\n\n### راه‌حل\nاز ماژول بازآرایی (`parsikit.reshaper`) استفاده کنید:\n```python\nimport parsikit\n\nraw_text = \"پردازش متن فارسی\"\nreshaped_text = parsikit.reshape_for_graphics(raw_text)\n\n# اکنون متن آماده ارسال به موتور رسم تصویر یا PDF است:\n# draw.text((x, y), reshaped_text, font=font)\n```\n\nاگر متن شما چندخطی است، از `reshape_paragraph_for_graphics` با تعیین حداکثر طول سطر استفاده کنید.\n\n---\n\n## ۵. اختلاف یک روز در تاریخ اسفند یا سال‌های کبیسه جلالی\n\n### علت\nدر تقویم هجری شمسی، سال‌های کبیسه بر اساس دوره‌های نجومی ۳۳ ساله و ۲۸ ساله تعیین می‌شوند و سال ۳۶۶ روزه است (روز ۳۰ اسفند معتبر است). در نسخه‌های پیش از ۳.۳.۱ فرمول کبیسه در برخی سال‌ها جابه‌جا محاسبه می‌شد.\n\n### راه‌حل در نسخه ۳.۳.۱\nدر نسخه ۳.۳.۱ تابع `is_jalali_leap` با محاسبات تقویم نجومی و الگوریتم خورشیدی هماهنگ شده است:\n```python\nimport parsikit\n\nprint(parsikit.is_jalali_leap(1399))  # True (کبیسه)\nprint(parsikit.is_jalali_leap(1400))  # False (۳۶۵ روزه)\nprint(parsikit.is_jalali_leap(1403))  # True (کبیسه)\nprint(parsikit.is_jalali_leap(1404))  # False (۳۶۵ روزه)\n```\n\n---\n\n## ۶. ماسک کردن مقادیر بسیار کوتاه یا نامعتبر\n\n### سوال\nاگر رشته ورودی به توابع `mask_mobile`، `mask_card` یا `mask_email` کمتر از طول استاندارد یا دارای ساختار نامعتبر باشد، چه اتفاقی می‌افتد؟\n\n### پاسخ\nتوابع ماسک‌گذاری به‌صورت محافظه‌کارانه عمل می‌کنند؛ نمایش جزئی ابتدا و انتهای مقدار فقط زمانی انجام می‌شود که طول و ساختار ورودی معتبر باشد (مثلاً موبایل ۱۱ رقمی، کارت ۱۶ رقمی یا دامنه معتبر چندبخشی ایمیل بدون کاراکتر کنترلی). ورودی‌های کوتاه یا نامعتبر—از جمله موبایل ناقص ۱۰ رقمی مانند `\"0912345678\"` یا دامنه‌های نامعتبر ایمیل مانند `\"alice@localhost\"` و `\"alice@bad!domain.com\"`—به‌طور کامل ماسک می‌شوند تا هیچ داده حساسی در لاگ‌ها افشا نگردد:\n\n```python\nimport parsikit\n\nprint(parsikit.mask_mobile(\"0912\"))             # '****'\nprint(parsikit.mask_mobile(\"0912345678\"))       # '**********'\nprint(parsikit.mask_card(\"6037\"))               # '****'\nprint(parsikit.mask_email(\"alice@localhost\"))   # '***@***'\n```\n\n---\n\n## ۷. نبود ابزارهای گرافیکی یا اجرای تست GUI در محیط‌های بدون نمایشگر (Headless)\n\n### مشکل\nروی سرورهای لینوکسی و کانتینرهای CI بدون نمایشگر (`DISPLAY`) ممکن است کتابخانه‌های `tkinter` یا فریم‌ورک‌های Qt نصب نباشند یا نیاز به اجرا در حالت آف‌اسکرین داشته باشند.\n\n### راه‌حل\n- پارسی‌کیت فریم‌ورک‌های گرافیکی را به‌صورت پیش‌فرض نصب نمی‌کند؛ بسته مورد نیاز خود (`PySide6`، `PyQt6`، `customtkinter` یا `python3-tk`) را جداگانه نصب کنید.\n- برای اجرای تست‌های ویجت Qt با `bind_persian_input()` در محیط بدون نمایشگر، متغیر محیطی `QT_QPA_PLATFORM=offscreen` را تنظیم کنید.\n",
    "headings": [
      {
        "id": "راهنمای-عیب-یابی-troubleshooting-پارسی-کیت",
        "text": "راهنمای عیب‌یابی (Troubleshooting) پارسی‌کیت",
        "level": 1
      },
      {
        "id": "۱-خطای-syntaxerror-هنگام-اجرا-در-پایتون-۳-۱۰-یا-۳-۱۱",
        "text": "۱. خطای SyntaxError هنگام اجرا در پایتون ۳.۱۰ یا ۳.۱۱",
        "level": 2
      },
      {
        "id": "علت",
        "text": "علت",
        "level": 3
      },
      {
        "id": "راه-حل",
        "text": "راه‌حل",
        "level": 3
      },
      {
        "id": "۲-اعداد-در-خروجی-یا-ترمینال-به-شکل-علامت-سوال-یا-کاراکترهای-عجیب-نمایش-داده-می-شوند",
        "text": "۲. اعداد در خروجی یا ترمینال به شکل علامت سوال یا کاراکترهای عجیب نمایش داده می‌شوند",
        "level": 2
      },
      {
        "id": "علت-2",
        "text": "علت",
        "level": 3
      },
      {
        "id": "راه-حل-2",
        "text": "راه‌حل",
        "level": 3
      },
      {
        "id": "۳-خطای-invalidnationalcodeerror-برای-کدهایی-که-۱۰-رقم-دارند",
        "text": "۳. خطای InvalidNationalCodeError برای کدهایی که ۱۰ رقم دارند",
        "level": 2
      },
      {
        "id": "علت-3",
        "text": "علت",
        "level": 3
      },
      {
        "id": "مثال-و-بررسی",
        "text": "مثال و بررسی",
        "level": 3
      },
      {
        "id": "۴-به-هم-ریختگی-نیم-فاصله-ها-در-رندر-گرافیکی-pil-opencv-reportlab-matplotlib",
        "text": "۴. به‌هم‌ریختگی نیم‌فاصله‌ها در رندر گرافیکی (PIL / OpenCV / ReportLab / Matplotlib)",
        "level": 2
      },
      {
        "id": "علت-4",
        "text": "علت",
        "level": 3
      },
      {
        "id": "راه-حل-3",
        "text": "راه‌حل",
        "level": 3
      },
      {
        "id": "۵-اختلاف-یک-روز-در-تاریخ-اسفند-یا-سال-های-کبیسه-جلالی",
        "text": "۵. اختلاف یک روز در تاریخ اسفند یا سال‌های کبیسه جلالی",
        "level": 2
      },
      {
        "id": "علت-5",
        "text": "علت",
        "level": 3
      },
      {
        "id": "راه-حل-در-نسخه-۳-۳-۱",
        "text": "راه‌حل در نسخه ۳.۳.۱",
        "level": 3
      },
      {
        "id": "۶-ماسک-کردن-مقادیر-بسیار-کوتاه-یا-نامعتبر",
        "text": "۶. ماسک کردن مقادیر بسیار کوتاه یا نامعتبر",
        "level": 2
      },
      {
        "id": "سوال",
        "text": "سوال",
        "level": 3
      },
      {
        "id": "پاسخ",
        "text": "پاسخ",
        "level": 3
      },
      {
        "id": "۷-نبود-ابزارهای-گرافیکی-یا-اجرای-تست-gui-در-محیط-های-بدون-نمایشگر-headless",
        "text": "۷. نبود ابزارهای گرافیکی یا اجرای تست GUI در محیط‌های بدون نمایشگر (Headless)",
        "level": 2
      },
      {
        "id": "مشکل",
        "text": "مشکل",
        "level": 3
      },
      {
        "id": "راه-حل-4",
        "text": "راه‌حل",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/fa/troubleshooting.md",
    "counterparts": {
      "en": "troubleshooting",
      "prs-af": "troubleshooting",
      "tg": "troubleshooting"
    },
    "counterpartSlug": "troubleshooting"
  },
  {
    "id": "fa-tutorials-calendar",
    "slug": "tutorials/calendar",
    "lang": "fa",
    "category": "tutorials",
    "title": "آموزش کاربردی موتور تقویم چندکشوری و استخراج داده‌ها (v3.3.4)",
    "summary": "در این آموزش با استفاده عملی از موتور تقویم ماژولار (IR، AF، TJ) و استخراج‌گر جامع داده‌های ایرانی در پارسی‌کیت ۳.۳.۴ آشنا می‌شوید.",
    "content": "# آموزش کاربردی موتور تقویم چندکشوری و استخراج داده‌ها (v3.3.4)\n\nدر این آموزش با استفاده عملی از **موتور تقویم ماژولار** (`IR`، `AF`، `TJ`) و **استخراج‌گر جامع داده‌های ایرانی** در پارسی‌کیت ۳.۳.۴ آشنا می‌شوید.\n\n---\n\n## ۱. کار هم‌زمان با تقویم ایران، افغانستان و تاجیکستان\n\n```python\nfrom parsikit import CalendarEngine\n\nir = CalendarEngine(\"IR\")  # هجری شمسی ایران، شروع هفته شنبه\naf = CalendarEngine(\"AF\")  # هجری شمسی افغانستان، شروع هفته شنبه\ntj = CalendarEngine(\"TJ\")  # تقویم میلادی تاجیکستان، شروع هفته دوشنبه\n\nprint(ir.format_date(1404, 1, 1, pattern=\"DD MMMM YYYY\"))  # ۰۱ فروردین ۱۴۰۴\nprint(af.format_date(1404, 1, 1, pattern=\"DD MMMM YYYY\"))  # ۰۱ حمل ۱۴۰۴\nprint(tj.format_date(2025, 3, 21, pattern=\"DD MMMM YYYY\")) # 21 март 2025\n```\n\nبرای محاسبه دقیق تحویل سال به وقت کابل در افغانستان می‌توانید `afghan_mode=\"kabul_astronomical\"` را فعال کنید:\n\n```python\naf_kabul = CalendarEngine(\"AF\", locale=\"ps-AF\", afghan_mode=\"kabul_astronomical\")\nprint(af_kabul.to_gregorian(1408, 1, 1))  # 2029-03-21\n```\n\n---\n\n## ۲. تعطیلات رسمی، روزهای کاری و جدول ماهانه\n\n```python\n# تفکیک تعطیلی رسمی از روز غیرکاری و انتقال روز کاری در تاجیکستان\nprint(\"تعطیلی رسمی روز رئیس‌جمهور:\", tj.is_holiday(2026, 11, 16))       # True\nprint(\"روز غیرکاری روز رئیس‌جمهور:\", tj.is_non_working_day(2026, 11, 16)) # False\nprint(\"جمعه ۲۰۲۶-۰۱-۰۲ غیرکاری:\", tj.is_non_working_day(2026, 1, 2))      # True\nprint(\"شنبه ۲۰۲۶-۰۱-۱۰ غیرکاری:\", tj.is_non_working_day(2026, 1, 10))     # False\n\n# تفکیک تعطیلی قطعی از برآوردی (۱۹ اسفند ۱۴۰۵ عید فطر دوم با وضعیت برآوردی است)\nprint(\"تاسوعا ۱۴۰۵ (قطعی):\", ir.is_holiday(1405, 4, 3))                              # True\nprint(\"۱۹ اسفند ۱۴۰۵ (پیش‌فرض):\", ir.is_holiday(1405, 12, 19))                        # False\nprint(\"۱۹ اسفند ۱۴۰۵ (با برآوردها):\", ir.is_holiday(1405, 12, 19, include_estimated=True)) # True\n\n# تاریخ امروز بر اساس منطقه زمانی رسمی هر کشور (Asia/Tehran, Asia/Kabul, Asia/Dushanbe)\nprint(\"امروز در ایران:\", ir.today())\n\n# شمارش روزهای کاری فروردین ۱۴۰۴ در ایران\nworkdays = ir.count_workdays((1404, 1, 1), (1404, 1, 31))\nprint(\"روزهای کاری فروردین ۱۴۰۴:\", workdays)\n\n# دریافت گرید هفتگی ماه\ngrid = ir.get_month_grid(1404, 1)\nprint([h.short_name for h in grid.weekday_headers])\n```\n\n---\n\n## ۳. استخراج داده‌های ایرانی از متن خام\n\n```python\nfrom parsikit import extract_iranian_data\n\ntext = \"تماس: ۰۹۱۲۳۴۵۶۷۸۹، کارت ۶۰۳۷-۹۹۱۱-۲۲۳۳-۴۴۵۵ و شبا IR062960000000100324200001\"\nfor match in extract_iranian_data(text, mask=True):\n    assert text[match.start:match.end] == match.raw_value\n    print(match.type, match.normalized_value, match.masked_value)\n```\n",
    "headings": [
      {
        "id": "آموزش-کاربردی-موتور-تقویم-چندکشوری-و-استخراج-داده-ها-v3-3-4",
        "text": "آموزش کاربردی موتور تقویم چندکشوری و استخراج داده‌ها (v3.3.4)",
        "level": 1
      },
      {
        "id": "۱-کار-هم-زمان-با-تقویم-ایران،-افغانستان-و-تاجیکستان",
        "text": "۱. کار هم‌زمان با تقویم ایران، افغانستان و تاجیکستان",
        "level": 2
      },
      {
        "id": "۲-تعطیلات-رسمی،-روزهای-کاری-و-جدول-ماهانه",
        "text": "۲. تعطیلات رسمی، روزهای کاری و جدول ماهانه",
        "level": 2
      },
      {
        "id": "۳-استخراج-داده-های-ایرانی-از-متن-خام",
        "text": "۳. استخراج داده‌های ایرانی از متن خام",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/tutorials/calendar.md",
    "counterparts": {
      "en": "tutorials/calendar",
      "prs-af": "tutorials/calendar",
      "tg": "tutorials/calendar"
    },
    "counterpartSlug": "tutorials/calendar"
  },
  {
    "id": "fa-tutorials-datetime",
    "slug": "tutorials/datetime",
    "lang": "fa",
    "category": "tutorials",
    "title": "آموزش تقویم شمسی (جلالی) و زمان نسبی در پارسی‌کیت",
    "summary": "ماژول parsikit.datetime تبدیل تاریخ میلادی و شمسی را بدون نیاز به هیچ پکیج سنگینی به صورت صفر-وابستگی (Zero-Dependency) با الگوریتم دقیق ۳۳ ساله جلالی در اختیارت قرار می‌ده.",
    "content": "# آموزش تقویم شمسی (جلالی) و زمان نسبی در پارسی‌کیت\n\nماژول `parsikit.datetime` تبدیل تاریخ میلادی و شمسی را بدون نیاز به هیچ پکیج سنگینی به صورت صفر-وابستگی (Zero-Dependency) با الگوریتم دقیق ۳۳ ساله جلالی در اختیارت قرار می‌ده.\n\n---\n\n## ۱. تبدیل میلادی به شمسی (`gregorian_to_jalali`)\n\nورودی: سال، ماه، روز میلادی.  \nخروجی: تاپل سه‌تایی `(jy, jm, jd)` سال، ماه و روز شمسی.\n\n```python\nimport parsikit\n\njy, jm, jd = parsikit.gregorian_to_jalali(2026, 7, 6)\nprint(f\"تاریخ شمسی: {jy}/{jm}/{jd}\")\n# خروجی: 1405/4/15\n```\n\n---\n\n## ۲. تبدیل شمسی به میلادی (`jalali_to_gregorian`)\n\n```python\ngy, gm, gd = parsikit.jalali_to_gregorian(1405, 4, 15)\nprint(f\"تاریخ میلادی: {gy}-{gm:02d}-{gd:02d}\")\n# خروجی: 2026-07-06\n```\n\nتمام تبدیلات در بازه بیش از ۱۰۰ سال تست شده و کاملاً با تقویم رسمی مطابقت دارد.\n\n---\n\n## ۳. فرمت‌بندی تاریخ شمسی (`format_jalali`)\n\nمی‌تونی الگوهای مختلفی مثل `YYYY/MM/DD` یا `YYYY-MM-DD` بسازی:\n\n```python\n# الگوهای مختلف\nprint(parsikit.format_jalali(1403, 1, 5, pattern=\"YYYY/MM/DD\"))  # '1403/01/05'\nprint(parsikit.format_jalali(1403, 1, 5, pattern=\"YYYY-MM-DD\"))  # '1403-01-05'\nprint(parsikit.format_jalali(1403, 12, 29, pattern=\"DD/MM/YYYY\")) # '29/12/1403'\n```\n\n---\n\n## ۴. نام ماه‌های شمسی (`get_jalali_month_name`)\n\n```python\nprint(parsikit.get_jalali_month_name(1))   # 'فروردین'\nprint(parsikit.get_jalali_month_name(7))   # 'مهر'\nprint(parsikit.get_jalali_month_name(12))  # 'اسفند'\n```\n\n---\n\n## ۵. تشخیص سال کبیسه جلالی (`is_jalali_leap`)\n\nسال کبیسه سالی است که اسفند ۳۰ روزه بوده و طول کل سال ۳۶۶ روز است:\n\n```python\nprint(parsikit.is_jalali_leap(1399))  # True\nprint(parsikit.is_jalali_leap(1400))  # False\nprint(parsikit.is_jalali_leap(1403))  # True\nprint(parsikit.is_jalali_leap(1404))  # False\nprint(parsikit.is_jalali_leap(1408))  # True\n```\n\n---\n\n## ۶. زمان نسبی به زبان فارسی (`humanize_relative_time`)\n\nنمایش اختلاف زمان شبیه شبکه‌های اجتماعی («هم‌اکنون»، «۵ دقیقه پیش»، «دیروز»، «۱ سال قبل»):\n\n```python\nimport datetime\n\nnow = datetime.datetime.now()\n\n# ۵ ثانیه قبل\nprint(parsikit.humanize_relative_time(now - datetime.timedelta(seconds=5), reference=now))\n# 'هم‌اکنون'\n\n# ۵ دقیقه قبل (با ارقام فارسی)\nprint(parsikit.humanize_relative_time(now - datetime.timedelta(minutes=5), reference=now))\n# '۵ دقیقه پیش'\n\n# ۳ ساعت قبل\nprint(parsikit.humanize_relative_time(now - datetime.timedelta(hours=3), reference=now))\n# '۳ ساعت پیش'\n\n# دیروز\nprint(parsikit.humanize_relative_time(now - datetime.timedelta(days=1), reference=now))\n# 'دیروز'\n\n# ۵ روز قبل\nprint(parsikit.humanize_relative_time(now - datetime.timedelta(days=5), reference=now))\n# '۵ روز پیش'\n```\nاگر پارامتر `reference` را پاس ندهی، به صورت پیش‌فرض از `datetime.datetime.now()` استفاده می‌شود.\n",
    "headings": [
      {
        "id": "آموزش-تقویم-شمسی-جلالی-و-زمان-نسبی-در-پارسی-کیت",
        "text": "آموزش تقویم شمسی (جلالی) و زمان نسبی در پارسی‌کیت",
        "level": 1
      },
      {
        "id": "۱-تبدیل-میلادی-به-شمسی-gregoriantojalali",
        "text": "۱. تبدیل میلادی به شمسی (gregoriantojalali)",
        "level": 2
      },
      {
        "id": "۲-تبدیل-شمسی-به-میلادی-jalalitogregorian",
        "text": "۲. تبدیل شمسی به میلادی (jalalitogregorian)",
        "level": 2
      },
      {
        "id": "۳-فرمت-بندی-تاریخ-شمسی-formatjalali",
        "text": "۳. فرمت‌بندی تاریخ شمسی (formatjalali)",
        "level": 2
      },
      {
        "id": "۴-نام-ماه-های-شمسی-getjalalimonthname",
        "text": "۴. نام ماه‌های شمسی (getjalalimonthname)",
        "level": 2
      },
      {
        "id": "۵-تشخیص-سال-کبیسه-جلالی-isjalalileap",
        "text": "۵. تشخیص سال کبیسه جلالی (isjalalileap)",
        "level": 2
      },
      {
        "id": "۶-زمان-نسبی-به-زبان-فارسی-humanizerelativetime",
        "text": "۶. زمان نسبی به زبان فارسی (humanizerelativetime)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/tutorials/datetime.md",
    "counterparts": {
      "en": "tutorials/datetime",
      "prs-af": "tutorials/datetime",
      "tg": "tutorials/datetime"
    },
    "counterpartSlug": "tutorials/datetime"
  },
  {
    "id": "fa-tutorials-models",
    "slug": "tutorials/models",
    "lang": "fa",
    "category": "tutorials",
    "title": "آموزش مدل‌های شیءگرا در پارسی‌کیت (Domain Models)",
    "summary": "در کنار توابع مستقل، پارسی‌کیت مجموعه‌ای از کلاس‌های غنی شیءگرا (OOP Domain Models) در ماژول parsikit.models فراهم کرده تا توسعه‌دهنده‌ها بتونن با موجودیت‌های دیتایی به راحتی کار کنند.",
    "content": "# آموزش مدل‌های شیءگرا در پارسی‌کیت (Domain Models)\n\nدر کنار توابع مستقل، پارسی‌کیت مجموعه‌ای از کلاس‌های غنی شیءگرا (OOP Domain Models) در ماژول `parsikit.models` فراهم کرده تا توسعه‌دهنده‌ها بتونن با موجودیت‌های دیتایی به راحتی کار کنند.\n\n---\n\n## ویژگی‌های مشترک تمام مدل‌ها\n\nهمه مدل‌های پارسی‌کیت از دو Mixin قدرتمند ارث‌بری می‌کنند:\n1. **`StringLikeMixin` (شبه‌رشته):**  \n   می‌تونی با شیء درست مثل یک رشته پایتون رفتار کنی (`len(obj)`، برش با اسلایس `obj[:3]`، چک کردن برابری با استرینگ `obj == \"...\"` و استفاده به عنوان کلید دیکشنری).\n2. **`PydanticValidationMixin`:**  \n   بدون هیچ کار اضافی، می‌تونی از این مدل‌ها به عنوان نوع فیلد در اسکیماهای Pydantic v2 (مثلاً در FastAPI) استفاده کنی.\n3. **متد `to_dict()`:**  \n   تمام اطلاعات و فراداده‌های مدل را به صورت یک دیکشنری ساخت‌یافته خروجی می‌دهد.\n\n---\n\n## ۱. مدل متن فارسی (`PersianText`)\n\nیک رشته متن فارسی که متدهای زنجیره‌ای (Chained Methods) برای پاک‌سازی روی خودش دارد:\n\n```python\nimport parsikit\n\ntext = parsikit.PersianText(\"ي كافيه كتاب ها رو برداري\")\nclean = text.standardize().beautify()\nprint(clean)\n# 'ی کافیه کتاب‌ها رو برداری'\n\n# اتصال به رشته‌های دیگر\ncombined = text + \" و جهان\"\nprint(type(combined))  # <class 'parsikit.models.PersianText'>\n\n# تبدیل متن عددی به عدد\nprice_text = parsikit.PersianText(\"سه میلیارد و پانصد میلیون\")\nprint(price_text.to_number())  # 3500000000\n```\n\n---\n\n## ۲. مدل کد ملی (`NationalCode`)\n\n```python\nimport parsikit\n\n# ساخت شیء با اعتبارسنجی پیش‌فرض (strict=True)\nnc = parsikit.NationalCode(\"7730123452\")\n\nprint(nc.clean)      # '7730123452'\nprint(nc.formatted)  # '773-012345-2'\nprint(nc.masked)     # '773-****45-2'\nprint(nc.is_valid)   # True\nprint(len(nc))       # 10\nprint(nc.location)   # {'province': 'فارس', 'city': ...}\n\n# رفتار دقیقاً شبیه رشته پایتون\nprint(nc == \"7730123452\")  # True\n\n# خروجی دیکشنری\nprint(nc.to_dict())\n```\n\nاگر کد ملی نامعتبر باشد و `strict=True` باشد، خطای `InvalidNationalCodeError` پرتاب می‌شود. با `strict=False` می‌توانید خطای اعتبارسنجی را بدون Exception ثبت کنید:\n```python\nnc_loose = parsikit.NationalCode(\"1111111111\", strict=False)\nprint(nc_loose.is_valid)  # False\n```\n\n---\n\n## ۳. مدل شماره موبایل (`MobileNumber`)\n\n```python\nmob = parsikit.MobileNumber(\"+98۹۱۲۳۴۵۶۷۸۹\")\n\nprint(mob.to_national())       # '09123456789'\nprint(mob.to_international())  # '+989123456789'\nprint(mob.operator)            # 'MCI'\nprint(mob.masked)              # '0912***6789'\n```\n\n---\n\n## ۴. مدل تلفن ثابت (`FixedLine`)\n\n```python\nfixed = parsikit.FixedLine(\"02188888888\")\n\nprint(fixed.province)   # 'تهران'\nprint(fixed.area_code)  # '021'\nprint(fixed.to_national())  # '02188888888'\n```\n\n---\n\n## ۵. مدل کارت بانکی (`BankCard`)\n\n```python\ncard = parsikit.BankCard(\"6037991122334455\")\n\nprint(card.formatted)  # '6037-9911-2233-4455'\nprint(card.masked)     # '6037-99**-****-4455'\nprint(card.bank)       # {'name': 'بانک ملی ایران', 'code': 'melli'}\n```\n\n---\n\n## ۶. مدل شبا (`Sheba`)\n\n```python\nsheba = parsikit.Sheba(\"IR050170000000123456789012\")\n\nprint(sheba.formatted)       # 'IR05 0170 0000 0012 3456 7890 12'\nprint(sheba.bank)            # {'name': 'بانک ملی ایران', 'code': 'melli'}\nprint(sheba.account_number)  # '123456789012'\n```\n\n---\n\n## ۷. مدل پلاک ملی خودرو (`VehiclePlate`)\n\n```python\nplate = parsikit.VehiclePlate(\"۱۲ ب ۳۴۵ ایران ۶۸\")\n\nprint(plate.province)       # 'البرز'\nprint(plate.province_code)  # '۶۸'\nprint(plate.category)       # 'شخصی'\nprint(plate.formatted)      # '۱۲ ب ۳۴۵ - ایران ۶۸'\n```\n\n---\n\n## ۸. یکپارچه‌سازی بومی با Pydantic v2 و JSON\n\nمدل‌های پارسی‌کیت پروتکل `__get_pydantic_core_schema__` را پیاده‌سازی کرده‌اند و هم در اعتبارسنجی مستقیم پایتون و هم در تبدیل JSON (`model_validate_json` و `model_dump_json`) بدون خطا عمل می‌کنند:\n\n```python\nfrom pydantic import BaseModel\nimport parsikit\n\nclass UserProfileSchema(BaseModel):\n    name: parsikit.PersianText\n    national_code: parsikit.NationalCode\n    phone: parsikit.MobileNumber\n    card: parsikit.BankCard\n\nraw_json = '{\"name\": \"علی\", \"national_code\": \"7730123452\", \"phone\": \"09123456789\", \"card\": \"6037991122334455\"}'\nprofile = UserProfileSchema.model_validate_json(raw_json)\nprint(profile.model_dump_json())\n```\n",
    "headings": [
      {
        "id": "آموزش-مدل-های-شیءگرا-در-پارسی-کیت-domain-models",
        "text": "آموزش مدل‌های شیءگرا در پارسی‌کیت (Domain Models)",
        "level": 1
      },
      {
        "id": "ویژگی-های-مشترک-تمام-مدل-ها",
        "text": "ویژگی‌های مشترک تمام مدل‌ها",
        "level": 2
      },
      {
        "id": "۱-مدل-متن-فارسی-persiantext",
        "text": "۱. مدل متن فارسی (PersianText)",
        "level": 2
      },
      {
        "id": "۲-مدل-کد-ملی-nationalcode",
        "text": "۲. مدل کد ملی (NationalCode)",
        "level": 2
      },
      {
        "id": "۳-مدل-شماره-موبایل-mobilenumber",
        "text": "۳. مدل شماره موبایل (MobileNumber)",
        "level": 2
      },
      {
        "id": "۴-مدل-تلفن-ثابت-fixedline",
        "text": "۴. مدل تلفن ثابت (FixedLine)",
        "level": 2
      },
      {
        "id": "۵-مدل-کارت-بانکی-bankcard",
        "text": "۵. مدل کارت بانکی (BankCard)",
        "level": 2
      },
      {
        "id": "۶-مدل-شبا-sheba",
        "text": "۶. مدل شبا (Sheba)",
        "level": 2
      },
      {
        "id": "۷-مدل-پلاک-ملی-خودرو-vehicleplate",
        "text": "۷. مدل پلاک ملی خودرو (VehiclePlate)",
        "level": 2
      },
      {
        "id": "۸-یکپارچه-سازی-بومی-با-pydantic-v2-و-json",
        "text": "۸. یکپارچه‌سازی بومی با Pydantic v2 و JSON",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/tutorials/models.md",
    "counterparts": {
      "en": "tutorials/models",
      "prs-af": "tutorials/models",
      "tg": "tutorials/models"
    },
    "counterpartSlug": "tutorials/models"
  },
  {
    "id": "fa-tutorials-numbers_and_currency",
    "slug": "tutorials/numbers_and_currency",
    "lang": "fa",
    "category": "tutorials",
    "title": "آموزش کار با اعداد، مبالغ مالی، تومان و ریال در پارسی‌کیت",
    "summary": "یکی از جذاب‌ترین بخش‌های پارسی‌کیت، ابزارهای مالی و تبدیل ارقام و کلمات است.",
    "content": "# آموزش کار با اعداد، مبالغ مالی، تومان و ریال در پارسی‌کیت\n\nیکی از جذاب‌ترین بخش‌های پارسی‌کیت، ابزارهای مالی و تبدیل ارقام و کلمات است.\n\n---\n\n## ۱. تبدیل ارقام انگلیسی، فارسی و عربی\n\nبرای تبدیل ارقام در هر دو جهت:\n\n```python\nimport parsikit\n\n# انگلیسی یا عربی به فارسی\nprint(parsikit.english_to_persian(\"Price: 12500 USD\"))  # 'Price: ۱۲۵۰۰ USD'\n\n# فارسی یا عربی به انگلیسی\nprint(parsikit.persian_to_english(\"قیمت: ۱۲۵۰۰ ریال\"))   # 'قیمت: 12500 ریال'\n\n# تابع دوطرفه convert_numbers\nprint(parsikit.convert_numbers(\"کد 123\", to=\"persian\"))  # 'کد ۱۲۳'\nprint(parsikit.convert_numbers(\"کد ۱۲۳\", to=\"english\"))  # 'کد 123'\n```\n\n---\n\n## ۲. تبدیل عدد به حروف فارسی (`number_to_words`)\n\nپارسی‌کیت از اعداد منفی تا مقادیر نجومی (تا ۹۹۹ سپتیلیون) را به نوشتار سلیس فارسی تبدیل می‌کند:\n\n```python\nprint(parsikit.number_to_words(0))           # 'صفر'\nprint(parsikit.number_to_words(14))          # 'چهارده'\nprint(parsikit.number_to_words(12500))       # 'دوازده هزار و پانصد'\nprint(parsikit.number_to_words(1500000000))  # 'یک میلیارد و پانصد میلیون'\nprint(parsikit.number_to_words(-45))         # 'منفی چهل و پنج'\n```\n\n---\n\n## ۳. تبدیل حروف فارسی به عدد (`words_to_number`)\n\nکاربر تایپ کرده «سی و دو هزار و پانصد» و می‌خواهی آن را به عدد `32500` در دیتابیس ذخیره کنی:\n\n```python\nnum = parsikit.words_to_number(\"سی و دو هزار و پانصد\")\nprint(num)  # 32500\n\nnum2 = parsikit.words_to_number(\"یک میلیون و دویست هزار\")\nprint(num2)  # 1200000\n\nneg = parsikit.words_to_number(\"منفی پانزده\")\nprint(neg)  # -15\n```\n\n---\n\n## ۴. کار با ارزهای تومان و ریال\n\n### تبدیل تومان و ریال\n```python\ntoman = 50000\nrial = parsikit.toman_to_rial(toman)\nprint(rial)  # 500000\n\nback_to_toman = parsikit.rial_to_toman(rial)\nprint(back_to_toman)  # 50000\n```\n\n### فرمت‌بندی مبالغ (`format_currency`)\n```python\nprice = 12500000\n\n# با ارقام انگلیسی و لیبل تومان\nprint(parsikit.format_currency(price, \"toman\"))\n# '12,500,000 تومان'\n\n# با ارقام و جداکننده هزارگان فارسی (،)\nprint(parsikit.format_currency(price, \"toman\", persian_digits=True))\n# '۱۲،۵۰۰،۰۰۰ تومان'\n\n# با ریال\nprint(parsikit.format_currency(parsikit.toman_to_rial(price), \"rial\", persian_digits=True))\n# '۱۲۵،۰۰۰،۰۰۰ ریال'\n```\n\n### تبدیل مبلغ به حروف با نام ارز (`format_currency_to_words`)\n```python\nprint(parsikit.format_currency_to_words(1250000, \"toman\"))\n# 'یک میلیون و دویست و پنجاه هزار تومان'\n```\n\n---\n\n## ۵. محاسبات مالی (مالیات بر ارزش افزوده و اقساط وام)\n\n### محاسبه مالیات و عوارض (VAT)\nبه طور پیش‌فرض نرخ مالیات ۱۰٪ در نظر گرفته می‌شود:\n```python\ntotal = parsikit.add_tax_and_toll(100000)\nprint(total)  # 110000\n\n# با نرخ دلخواه (مثلاً ۹٪)\ntotal_custom = parsikit.add_tax_and_toll(100000, tax_rate=0.09)\nprint(total_custom)  # 109000\n```\n\n### محاسبه قسط وام (`calculate_installments`)\nفرمول استهلاک استاندارد بانکی برای محاسبه قسط ماهانه:\n```python\nprincipal = 100_000_000   # اصل مبلغ وام: ۱۰۰ میلیون تومان\nannual_rate = 18.0        # سود سالانه: ۱۸ درصد\nmonths = 12               # مدت بازپرداخت: ۱۲ ماه\n\ninstallment = parsikit.calculate_installments(principal, annual_rate, months)\nprint(f\"قسط ماهانه: {parsikit.format_currency(installment, 'toman', persian_digits=True)}\")\n```\n",
    "headings": [
      {
        "id": "آموزش-کار-با-اعداد،-مبالغ-مالی،-تومان-و-ریال-در-پارسی-کیت",
        "text": "آموزش کار با اعداد، مبالغ مالی، تومان و ریال در پارسی‌کیت",
        "level": 1
      },
      {
        "id": "۱-تبدیل-ارقام-انگلیسی،-فارسی-و-عربی",
        "text": "۱. تبدیل ارقام انگلیسی، فارسی و عربی",
        "level": 2
      },
      {
        "id": "۲-تبدیل-عدد-به-حروف-فارسی-numbertowords",
        "text": "۲. تبدیل عدد به حروف فارسی (numbertowords)",
        "level": 2
      },
      {
        "id": "۳-تبدیل-حروف-فارسی-به-عدد-wordstonumber",
        "text": "۳. تبدیل حروف فارسی به عدد (wordstonumber)",
        "level": 2
      },
      {
        "id": "۴-کار-با-ارزهای-تومان-و-ریال",
        "text": "۴. کار با ارزهای تومان و ریال",
        "level": 2
      },
      {
        "id": "تبدیل-تومان-و-ریال",
        "text": "تبدیل تومان و ریال",
        "level": 3
      },
      {
        "id": "فرمت-بندی-مبالغ-formatcurrency",
        "text": "فرمت‌بندی مبالغ (formatcurrency)",
        "level": 3
      },
      {
        "id": "تبدیل-مبلغ-به-حروف-با-نام-ارز-formatcurrencytowords",
        "text": "تبدیل مبلغ به حروف با نام ارز (formatcurrencytowords)",
        "level": 3
      },
      {
        "id": "۵-محاسبات-مالی-مالیات-بر-ارزش-افزوده-و-اقساط-وام",
        "text": "۵. محاسبات مالی (مالیات بر ارزش افزوده و اقساط وام)",
        "level": 2
      },
      {
        "id": "محاسبه-مالیات-و-عوارض-vat",
        "text": "محاسبه مالیات و عوارض (VAT)",
        "level": 3
      },
      {
        "id": "محاسبه-قسط-وام-calculateinstallments",
        "text": "محاسبه قسط وام (calculateinstallments)",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/fa/tutorials/numbers_and_currency.md",
    "counterparts": {
      "en": "tutorials/numbers_and_currency",
      "prs-af": "tutorials/numbers_and_currency",
      "tg": "tutorials/numbers_and_currency"
    },
    "counterpartSlug": "tutorials/numbers_and_currency"
  },
  {
    "id": "fa-tutorials-text_processing",
    "slug": "tutorials/text_processing",
    "lang": "fa",
    "category": "tutorials",
    "title": "آموزش جامع پردازش و تمیزکاری متن فارسی در پارسی‌کیت",
    "summary": "پردازش متن فارسی چالش‌های منحصر‌به‌فردی داره: اعراب‌ها، حروف کیبورد عربی، نیم‌فاصله‌ها و نگارش انگلیسی در کیبورد فارسی. پارسی‌کیت مجموعه‌ای از توابع کارآمد برای حل این دغدغه‌ها در اختیارت می‌ذاره.",
    "content": "# آموزش جامع پردازش و تمیزکاری متن فارسی در پارسی‌کیت\n\nپردازش متن فارسی چالش‌های منحصر‌به‌فردی داره: اعراب‌ها، حروف کیبورد عربی، نیم‌فاصله‌ها و نگارش انگلیسی در کیبورد فارسی. پارسی‌کیت مجموعه‌ای از توابع کارآمد برای حل این دغدغه‌ها در اختیارت می‌ذاره.\n\n---\n\n## ۱. استانداردسازی حروف (`standardize_persian`)\n\nاین تابع نویسه‌های عربی رو به معادل رسمی فارسی تبدیل می‌کنه:\n- «ي» و «ى» به «ی»\n- «ك» به «ک»\n- «ة» به «ه»\n- اصلاح نیم‌فاصله‌های پیشوندهای «می»، «نمی»، «بی» و پسوندهای «ها»، «تر»، «ترین»\n- حذف نیم‌فاصله‌های پشت سر هم و تکراری\n\n```python\nimport parsikit\n\nraw = \"مشتري ها ميباشد كه كتاب ها را ميخوانند\"\nclean = parsikit.standardize_persian(raw)\nprint(clean)\n# 'مشتری‌ها میباشد که کتاب‌ها را می‌خوانند'\n```\n\nهمچنین اگر خواستی اعراب‌ها (فتحه، کسره، ضمه، تنوین و...) همزمان حذف بشن:\n```python\nclean_no_vowel = parsikit.standardize_persian(\"کِتاب‌هایِ ما\", strip_diacritics_opt=True)\nprint(clean_no_vowel)  # 'کتاب‌های ما'\n```\n\n---\n\n## ۲. حذف اعراب (`strip_diacritics`)\n\nاگر فقط می‌خواهی تنوین، تشدید و حرکات رو حذف کنی بدون اینکه تغییری در بقیه متن داده بشه:\n\n```python\nclean = parsikit.strip_diacritics(\"سَلامٌ عَلَيْكُمْ وَ رَحْمَةُ اللهِ\")\nprint(clean)\n# 'سلام علیکم و رحمة الله'\n```\n\n---\n\n## ۳. اصلاح چینش اشتباه کیبورد (`correct_keyboard_layout`)\n\nحتماً تا حالا برات پیش اومده که به جای «سلام» اشتباهاً کیبورد انگلیسی بوده و نوشتی «sghl»:\n\n```python\nfixed = parsikit.correct_keyboard_layout(\"sghl nhka[,dhk uvdoc!\")\nprint(fixed)\n# 'سلام دانشجویان عزیز!'\n```\n\n---\n\n## ۴. مرتب‌سازی الفبایی فارسی (`persian_sorted` و `persian_sort_key`)\n\nپایتون به طور پیش‌فرض مرتب‌سازی رو بر اساس کد اسکی کاراکترها انجام می‌ده که باعث می‌شه حروفی مثل «گ، چ، پ، ژ» در جای اشتباهی از لیست قرار بگیرن. پارسی‌کیت وزن الفبای رسمی فارسی رو اعمال می‌کنه:\n\n```python\nwords = [\"سیب\", \"انار\", \"به\", \"پرتقال\", \"آلو\", \"چای\"]\n\n# مرتب‌سازی اشتباه پایتون پیش‌فرض:\nprint(sorted(words))\n\n# مرتب‌سازی استاندارد با پارسی‌کیت:\nsorted_words = parsikit.persian_sorted(words)\nprint(sorted_words)\n# ['آلو', 'انار', 'به', 'پرتقال', 'چای', 'سیب']\n```\n\n---\n\n## ۵. زیباسازی فاصله‌ها و علائم نگارشی (`beautify_persian_spacing`)\n\nعلامت‌های نگارشی فارسی نباید قبل خودشون فاصله داشته باشن، اما بعدشون باید دقیقاً یک فاصله باشه. این تابع پرانتزها، ویرگول، نقطه و علامت سوال رو استاندارد می‌کنه:\n\n```python\ntext = \"این یک متن است ,که با عجله تایپ شده ( بدون توجه به فاصله ) .\"\nbeautified = parsikit.beautify_persian_spacing(text)\nprint(beautified)\n# 'این یک متن است، که با عجله تایپ شده (بدون توجه به فاصله).'\n```\n\n---\n\n## ۶. تبدیل متن به نامک انگلیسی/فینگلیش (`slugify`)\n\nبرای ساختن آدرس URL تمیز در وب‌سایت‌ها:\n\n```python\nslug = parsikit.slugify(\"آموزش جامع وردپرس نسخه 6\")\nprint(slug)\n# 'amoozesh-wordpress-neskheh-6'\n```\n\nکلمات پرکاربرد مانند «آموزش»، «سایت»، «مقاله»، «نسخه» و «وردپرس» از دیکشنری هوشمند فینگلیش ترجمه می‌شن و بقیه حروف کاراکتر به کاراکتر نگاشت می‌شن.\n\n---\n\n## ۷. ماسک کردن اطلاعات حساس\n\nبرای محافظت از حریم خصوصی در نمایشگرها و لاگ‌ها (نه جایگزین رمزنگاری)، توابع ماسک‌گذاری به‌صورت محافظه‌کارانه عمل می‌کنند:\n\n```python\n# ماسک کردن موبایل معتبر (نمایش ۴ رقم اول و ۴ رقم آخر)\nprint(parsikit.mask_mobile(\"09123456789\"))  # '0912***6789'\n\n# ورودی نامعتبر (مثلاً موبایل ۱۰ رقمی ناقص) به‌صورت کامل ماسک می‌شود\nprint(parsikit.mask_mobile(\"0912345678\"))   # '**********'\n\n# ماسک کردن کارت بانکی (حفظ ۶ رقم اول پیش‌شماره بانک و ۴ رقم آخر)\nprint(parsikit.mask_card(\"6037991122334455\"))  # '6037-99**-****-4455'\n\n# ماسک کردن کد ملی\nprint(parsikit.mask_national_code(\"7730123452\"))  # '773-****45-2'\n\n# ماسک کردن ایمیل\nprint(parsikit.mask_email(\"kamrani.exe@gmail.com\"))  # 'ka********e@gmail.com'\n```\n",
    "headings": [
      {
        "id": "آموزش-جامع-پردازش-و-تمیزکاری-متن-فارسی-در-پارسی-کیت",
        "text": "آموزش جامع پردازش و تمیزکاری متن فارسی در پارسی‌کیت",
        "level": 1
      },
      {
        "id": "۱-استانداردسازی-حروف-standardizepersian",
        "text": "۱. استانداردسازی حروف (standardizepersian)",
        "level": 2
      },
      {
        "id": "۲-حذف-اعراب-stripdiacritics",
        "text": "۲. حذف اعراب (stripdiacritics)",
        "level": 2
      },
      {
        "id": "۳-اصلاح-چینش-اشتباه-کیبورد-correctkeyboardlayout",
        "text": "۳. اصلاح چینش اشتباه کیبورد (correctkeyboardlayout)",
        "level": 2
      },
      {
        "id": "۴-مرتب-سازی-الفبایی-فارسی-persiansorted-و-persiansortkey",
        "text": "۴. مرتب‌سازی الفبایی فارسی (persiansorted و persiansortkey)",
        "level": 2
      },
      {
        "id": "۵-زیباسازی-فاصله-ها-و-علائم-نگارشی-beautifypersianspacing",
        "text": "۵. زیباسازی فاصله‌ها و علائم نگارشی (beautifypersianspacing)",
        "level": 2
      },
      {
        "id": "۶-تبدیل-متن-به-نامک-انگلیسی-فینگلیش-slugify",
        "text": "۶. تبدیل متن به نامک انگلیسی/فینگلیش (slugify)",
        "level": 2
      },
      {
        "id": "۷-ماسک-کردن-اطلاعات-حساس",
        "text": "۷. ماسک کردن اطلاعات حساس",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/tutorials/text_processing.md",
    "counterparts": {
      "en": "tutorials/text_processing",
      "prs-af": "tutorials/text_processing",
      "tg": "tutorials/text_processing"
    },
    "counterpartSlug": "tutorials/text_processing"
  },
  {
    "id": "fa-tutorials-validation",
    "slug": "tutorials/validation",
    "lang": "fa",
    "category": "tutorials",
    "title": "آموزش اعتبارسنجی داده‌های هویتی، بانکی و ارتباطی ایران",
    "summary": "توی هر سامانه‌ای که توی ایران کار می‌کنه، اعتبارسنجی ورودی‌های کاربر (مثل کد ملی، کارت بانکی، شماره شبا، موبایل و پلاک) پای ثابت توسعه است. پارسی‌کیت الگوریتم‌های رسمی تمام این موارد رو به صورت پیش‌فرض درون خودش داره.",
    "content": "# آموزش اعتبارسنجی داده‌های هویتی، بانکی و ارتباطی ایران\n\nتوی هر سامانه‌ای که توی ایران کار می‌کنه، اعتبارسنجی ورودی‌های کاربر (مثل کد ملی، کارت بانکی، شماره شبا، موبایل و پلاک) پای ثابت توسعه است. پارسی‌کیت الگوریتم‌های رسمی تمام این موارد رو به صورت پیش‌فرض درون خودش داره.\n\n---\n\n## ۱. اعتبارسنجی کد ملی ایران\n\nکد ملی ایران یک رشته ۱۰ رقمیه که رقم دهم، رقم کنترلی حاصل از فرمول پیمانه ۱۱ (Modulo 11) ۹ رقم اوله.\n\n```python\nimport parsikit\n\n# ۱. اعتبارسنجی ساده (True / False)\nprint(parsikit.is_valid_national_code(\"7730123452\"))  # True\nprint(parsikit.is_valid_national_code(\"1111111111\"))  # False (ارقام تکراری نامعتبر است)\n\n# ۲. فرمت‌بندی با خط تیره\nprint(parsikit.format_national_code(\"7730123452\"))    # '773-012345-2'\n\n# ۳. تشخیص شهر و استان صدور از روی ۳ رقم اول\nlocation = parsikit.detect_national_code_location(\"0010123458\")\nprint(location)\n# {'province': 'تهران', 'city': 'تهران مرکزی'}\n```\n\n> **نکته امنیتی:** پارسی‌کیت الگوریتم ریاضی کد ملی را بررسی می‌کند؛ صحت زنده بودن شخص یا تطابق نام و کد ملی نیازمند اتصال به ثبت احوال کشور است.\n\n---\n\n## ۲. شماره موبایل و اپراتورها\n\nپشتیبانی از فرمت‌های مختلف ورودی (`09...`، `+989...`، `00989...` و ارقام فارسی):\n\n```python\n# اعتبارسنجی\nprint(parsikit.is_valid_mobile(\"09123456789\"))     # True\nprint(parsikit.is_valid_mobile(\"+98۹۱۲۳۴۵۶۷۸۹\"))   # True\n\n# یکسان‌سازی فرمت\nprint(parsikit.normalize_mobile(\"09123456789\", prefix=\"0\"))    # '09123456789'\nprint(parsikit.normalize_mobile(\"09123456789\", prefix=\"+98\"))  # '+989123456789'\n\n# تشخیص اپراتور\nprint(parsikit.detect_mobile_operator(\"09123456789\"))  # 'MCI' (همراه اول)\nprint(parsikit.detect_mobile_operator(\"09351234567\"))  # 'Irancell' (ایرانسل)\nprint(parsikit.detect_mobile_operator(\"09201234567\"))  # 'RighTel' (رایتل)\n```\n\n---\n\n## ۳. کارت بانکی و تشخیص بانک\n\nبررسی الگوریتم لان (Luhn Checksum) و تفکیک بانک از روی ۶ رقم اول (BIN):\n\n```python\ncard = \"6037991122334455\"\n\nprint(parsikit.is_valid_card_number(card))  # True\nprint(parsikit.format_card_number(card))    # '6037-9911-2233-4455'\n\nbank = parsikit.detect_bank_from_card(card)\nprint(bank)\n# {'name': 'بانک ملی ایران', 'code': 'melli'}\n```\n\n---\n\n## ۴. شماره شبا (IBAN ایران)\n\nشماره شبا در ایران با ۲ حرف `IR` و سپس ۲۴ رقم تشکیل می‌شود (مجموعاً ۲۶ کاراکتر) و از فرمول Modulo 97 استاندارد بین‌المللی استفاده می‌کند:\n\n```python\nsheba = \"IR050170000000123456789012\"\n\nprint(parsikit.is_valid_sheba(sheba))  # True\nprint(parsikit.format_sheba(sheba, format_type=\"spaced\"))\n# 'IR05 0170 0000 0012 3456 7890 12'\n\n# استخراج تمیز شماره حساب داخلی\nacc = parsikit.extract_account_number_from_sheba(sheba)\nprint(acc)  # '123456789012'\n\n# تشخیص بانک صادرکننده شبا\nbank = parsikit.detect_bank_from_sheba(sheba)\nprint(bank)\n# {'name': 'بانک ملی ایران', 'code': 'melli'}\n```\n\n---\n\n## ۵. پلاک وسایل نقلیه (پلاک ملی)\n\nتجزیه و تحلیل پلاک‌های خودروهای ایران:\n\n```python\nplate_text = \"۱۲ ب ۳۴۵ ایران ۶۸\"\n\nprint(parsikit.is_valid_plate(plate_text))  # True\n\ndetails = parsikit.parse_plate(plate_text)\nprint(details)\n# {\n#   'part1': '۱۲',\n#   'letter': 'ب',\n#   'part2': '۳۴۵',\n#   'province_code': '۶۸',\n#   'province': 'البرز',\n#   'category': 'شخصی'\n# }\n```\n\n---\n\n## ۶. کد پستی ۱۰ رقمی\n\n```python\npostal = \"1345678912\"\nprint(parsikit.is_valid_postal_code(postal))  # True\nprint(parsikit.format_postal_code(postal))    # '13456-78912'\n```\n\n---\n\n## ۷. تشخیص خودکار نوع داده (`detect`)\n\nاگر نمی‌دونی متنی که کاربر فرستاده چیه (موبایل، کارت، شبا، ایمیل یا آی‌پی)، تابع `detect` نوع اون رو حدس می‌زنه:\n\n```python\nprint(parsikit.detect(\"09123456789\"))                  # 'mobile_number'\nprint(parsikit.detect(\"6037-9911-2233-4455\"))          # 'bank_card'\nprint(parsikit.detect(\"IR050170000000123456789012\"))   # 'sheba'\nprint(parsikit.detect(\"test@example.com\"))              # 'email'\nprint(parsikit.detect(\"192.168.1.1\"))                  # 'ip'\nprint(parsikit.detect(\"متن عادی\"))                     # None\n```\n",
    "headings": [
      {
        "id": "آموزش-اعتبارسنجی-داده-های-هویتی،-بانکی-و-ارتباطی-ایران",
        "text": "آموزش اعتبارسنجی داده‌های هویتی، بانکی و ارتباطی ایران",
        "level": 1
      },
      {
        "id": "۱-اعتبارسنجی-کد-ملی-ایران",
        "text": "۱. اعتبارسنجی کد ملی ایران",
        "level": 2
      },
      {
        "id": "۲-شماره-موبایل-و-اپراتورها",
        "text": "۲. شماره موبایل و اپراتورها",
        "level": 2
      },
      {
        "id": "۳-کارت-بانکی-و-تشخیص-بانک",
        "text": "۳. کارت بانکی و تشخیص بانک",
        "level": 2
      },
      {
        "id": "۴-شماره-شبا-iban-ایران",
        "text": "۴. شماره شبا (IBAN ایران)",
        "level": 2
      },
      {
        "id": "۵-پلاک-وسایل-نقلیه-پلاک-ملی",
        "text": "۵. پلاک وسایل نقلیه (پلاک ملی)",
        "level": 2
      },
      {
        "id": "۶-کد-پستی-۱۰-رقمی",
        "text": "۶. کد پستی ۱۰ رقمی",
        "level": 2
      },
      {
        "id": "۷-تشخیص-خودکار-نوع-داده-detect",
        "text": "۷. تشخیص خودکار نوع داده (detect)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/fa/tutorials/validation.md",
    "counterparts": {
      "en": "tutorials/validation",
      "prs-af": "tutorials/validation",
      "tg": "tutorials/validation"
    },
    "counterpartSlug": "tutorials/validation"
  },
  {
    "id": "en-api-cache",
    "slug": "api/cache",
    "lang": "en",
    "category": "api",
    "title": "Cache API (parsikit.cache)",
    "summary": "High-performance, thread-safe caching infrastructure for expensive mathematical, linguistic, and calendar computations.",
    "content": "# Cache API (`parsikit.cache`)\n\nHigh-performance, thread-safe caching infrastructure for expensive mathematical, linguistic, and calendar computations.\n\n---\n\n## Overview\n\nThe `parsikit.cache` module provides in-memory thread-safe LRU-like caching mechanisms utilized internally by compute-intensive functions such as `parsikit.number.number_to_words`.\n\n> **Note on API Stability**: While `ThreadSafeLRUCache` and `@memoize` are fully functional and tested, `parsikit.cache` serves primarily as an internal infrastructure module for ParsiKit. Its public surface is stable for standard caching tasks, but future major versions may introduce specialized cache backends.\n\n---\n\n## Classes\n\n### `ThreadSafeLRUCache`\n\n```python\nclass ThreadSafeLRUCache:\n    def __init__(self, maxsize: int = 1024) -> None\n```\n\nA lightweight in-memory LRU cache guarded by `threading.RLock` to provide safe concurrent access and re-entrant recursion without deadlocks.\n\n#### Capacity Rules\n- `maxsize` must be an integer (`int`). Non-integer types raise `TypeError`.\n- `maxsize >= 0`. Negative integers raise `ValueError`.\n- `maxsize == 0`: Operates in **no-storage mode** where entries are not stored and lookups return the default value.\n\n#### Methods & Properties\n\n- **`get(key: Any, default: Any = None) -> Any`**:\n  Retrieves a value from the cache. If found, refreshes the key's position to mark it as most recently used (MRU) and increments hits. Returns `default` on cache miss.\n- **`set(key: Any, value: Any) -> None`**:\n  Inserts or updates a value. If the key exists, updates its value and marks it as MRU without eviction. When capacity is exceeded, evicts the least recently used (LRU) entry.\n- **`clear() -> None`**:\n  Evicts all entries and resets hit and miss counters.\n- **`pop(key: Any, default: Any = ...) -> Any`**:\n  Removes and returns an entry from the cache. Raises `KeyError` if key is not found and no default is provided.\n- **`keys_order`**:\n  Property returning a snapshot list of cached keys ordered from oldest (LRU) to newest (MRU).\n- **`__len__()` & `__contains__(key)`**:\n  Provides standard dictionary-like container inspection under lock.\n\n---\n\n## Decorators\n\n### `@memoize`\n\n```python\ndef memoize(maxsize: int = 1024) -> Callable[[Callable[..., _T]], Callable[..., _T]]\n```\n\nDecorator that caches function return values using a dedicated `ThreadSafeLRUCache` instance.\n\n#### Features\n- **Dynamic Configuration Toggle**: Respects `parsikit.config.enable_cache`. When set to `False`, the wrapper bypasses the cache entirely and calls the underlying function directly.\n- **Thread Safety & Reentrancy**: Protected by `threading.RLock`, ensuring safe multi-threaded operation and recursion without deadlocks.\n- **Sentinel-Based Cache Misses**: Uses an internal sentinel to distinguish missing entries from cached values of `None`, `False`, `0`, or empty containers.\n- **Unhashable Argument Graceful Fallback**: When unhashable arguments (such as `list`, `dict`, `set`, or nested unhashable structures) are supplied, caching is gracefully bypassed and the target function executes normally without raising `TypeError`.\n- **Object Identity**: Returns cached objects by reference (`res1 is res2`). Callers requiring isolated mutable results should copy them explicitly.\n- **Inspection & Control**: The wrapped function exposes:\n  - `func.cache`: Direct reference to the underlying `ThreadSafeLRUCache`.\n  - `func.cache_clear()`: Clears cached entries and resets statistics.\n  - `func.cache_info()`: Returns a `CacheInfo(hits, misses, maxsize, currsize)` tuple.\n\n#### Usage Example\n\n```python\nimport parsikit\nfrom parsikit.cache import memoize\n\n@memoize(maxsize=512)\ndef compute_complex_tax(base_amount: int, tier: str = \"standard\") -> int:\n    # Expensive financial calculation\n    return base_amount * 2\n\n# First call calculates and stores in cache\nres1 = compute_complex_tax(1000000, tier=\"A\")\n\n# Subsequent calls with identical arguments hit the cache immediately\nres2 = compute_complex_tax(1000000, tier=\"A\")\nassert res1 == res2\n\n# Introspect cache statistics\ninfo = compute_complex_tax.cache_info()\nprint(f\"Hits: {info.hits}, Misses: {info.misses}, Size: {info.currsize}\")\n\n# Clear cache when needed\ncompute_complex_tax.cache_clear()\n\n# Disable cache dynamically if needed\nparsikit.config.enable_cache = False\nres3 = compute_complex_tax(1000000, tier=\"A\")  # executes underlying function\nparsikit.config.reset_defaults()\n```\n\n---\n\n## Edge Cases & Limitations\n\n1. **Unhashable Arguments**: Functions called with unhashable arguments will execute normally without raising `TypeError`, bypassing the cache for that specific invocation.\n2. **Mutable Return Values**: Because objects are cached by reference, mutating a returned mutable object (e.g. `list.append()`) alters the cached instance.\n3. **Process Isolation**: The cache is purely in-memory within the Python process. Multi-process architectures (e.g. `gunicorn -w 4`) maintain independent caches per worker process.\n",
    "headings": [
      {
        "id": "cache-api-parsikit-cache",
        "text": "Cache API (parsikit.cache)",
        "level": 1
      },
      {
        "id": "overview",
        "text": "Overview",
        "level": 2
      },
      {
        "id": "classes",
        "text": "Classes",
        "level": 2
      },
      {
        "id": "threadsafelrucache",
        "text": "ThreadSafeLRUCache",
        "level": 3
      },
      {
        "id": "decorators",
        "text": "Decorators",
        "level": 2
      },
      {
        "id": "memoize",
        "text": "@memoize",
        "level": 3
      },
      {
        "id": "edge-cases-limitations",
        "text": "Edge Cases & Limitations",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/api/cache.md",
    "counterparts": {
      "fa": "api/cache",
      "prs-af": "api/cache",
      "tg": "api/cache"
    },
    "counterpartSlug": "api/cache"
  },
  {
    "id": "en-api-calendar",
    "slug": "api/calendar",
    "lang": "en",
    "category": "api",
    "title": "parsikit.calendar — Modular Multi-Country Calendar Engine",
    "summary": "parsikit.calendar is a pure Python, zero-dependency calendar subsystem introduced in ParsiKit v3.3.3. It separates calendar mathematics, country civil conventions, event recurrence rules, official yearly overrides, O(1) ",
    "content": "# `parsikit.calendar` — Modular Multi-Country Calendar Engine\n\n`parsikit.calendar` is a pure Python, zero-dependency calendar subsystem introduced in **ParsiKit v3.3.3**. It separates calendar mathematics, country civil conventions, event recurrence rules, official yearly overrides, O(1) indexed queries, and five-locale formatting into distinct, extensible layers.\n\n---\n\n## Supported Country Profiles\n\n| Country | ISO Code | Primary Civil Calendar | Default Locale | Week Start | Official Weekend |\n|---|---|---|---|---|---|\n| **Iran** | `IR` | `iranian_solar_hijri` | `fa-IR` | Saturday (`5`) | Friday (`4`) |\n| **Afghanistan** | `AF` | `afghan_solar_hijri` | `fa-AF` (`ps-AF` supported) | Saturday (`5`) | Friday (`4`) |\n| **Tajikistan** | `TJ` | `gregorian` | `tg-TJ` | Monday (`0`) | Saturday & Sunday (`5, 6`) |\n\n---\n\n## `CalendarEngine` Initialization\n\n```python\nfrom parsikit.calendar import CalendarEngine\n\nir = CalendarEngine(\"IR\")\naf_kabul = CalendarEngine(\"AF\", locale=\"ps-AF\", afghan_mode=\"kabul_astronomical\")\ntj = CalendarEngine(\"TJ\")\n```\n\n### Constructor Parameters\n- `country: str = \"IR\"` — ISO 3166-1 alpha-2 country code (`\"IR\"`, `\"AF\"`, `\"TJ\"`). Raises `InvalidCountryError` for unsupported codes.\n- `locale: str | None = None` — Override display locale (`\"en\"`, `\"fa-IR\"`, `\"fa-AF\"`, `\"ps-AF\"`, `\"tg-TJ\"`). Raises `InvalidLocaleError` if invalid.\n- `afghan_mode: Literal[\"standard\", \"kabul_astronomical\", \"arithmetic_33\"] = \"standard\"` — Controls year-boundary computation for Afghanistan. `\"kabul_astronomical\"` evaluates the March vernal equinox at Kabul solar noon (`69.1833° E`), shifting boundary years such as `1408 SH` (`2029-03-21` vs `2029-03-20` in Tehran).\n- `lunar_method: Literal[\"tabular_civil\", \"tabular_kuwaiti\"] = \"tabular_civil\"` — Tabular lunar estimator used strictly as a provisional fallback when no official override exists.\n\n---\n\n## Key Methods\n\n- **Conversions & Validation:** `today()`, `to_gregorian(y, m, d)`, `from_gregorian(date)`, `convert_date(y, m, d, target_calendar)`, `is_valid_date(y, m, d)`, `is_leap_year(y)`\n- **Calendar Metadata & Formatting:** `get_weekday(y, m, d)`, `get_month_info(y, m)`, `get_year_info(y)`, `format_date(y, m, d, pattern=...)`\n- **Event & Holiday Queries:** `get_day_summary(y, m, d, include_estimated=False)`, `get_events(y, m=None, d=None, category=..., holidays_only=..., non_working_only=..., status=..., include_estimated=False)`, `get_year_events(y)`, `get_holidays(y, m=None, include_estimated=False)`, `get_events_by_category(y, category)`\n- **Scheduling & Grids:** `is_holiday(y, m, d, include_estimated=False)`, `is_non_working_day(y, m, d, include_weekends=True, include_estimated=False)`, `count_workdays(start, end, include_estimated=False)`, `get_upcoming_events(from_date=None, days=30, holidays_only=False, include_estimated=False)`, `get_month(y, m, include_estimated=False)`, `get_month_grid(y, m, include_estimated=False)`, `get_week(y, m, d, include_estimated=False)`\n- **Dataset Integrity:** `validate_datasets(raise_on_error=False)`\n\n---\n\n## Accuracy, Confidence Semantics, Timezones & Precedence\n\n1. **Timezone-Aware `today()`:** `CalendarEngine.today()` evaluates the current UTC instant in each country's configured timezone (`Asia/Tehran` `+03:30`, `Asia/Kabul` `+04:30`, `Asia/Dushanbe` `+05:00`) via `zoneinfo` with deterministic fixed-UTC-offset fallbacks if host timezone data is unavailable—never the host machine's local timezone.\n2. **Iranian Astronomical & Borkowski Windows:** Official University of Tehran (`calendar.ut.ac.ir`) cross-validation covers `1300–1500 SH`. Direct Meeus Ch. 27 vernal equinox evaluation at Tehran (`52.5° E`) spans `1250–1550 SH` (noting secular `ΔT` sensitivity near noon such as `1503 SH / 2124 CE`). Outside `1250–1550 SH`, Borkowski (1996) arithmetic calculation covers `1178–1249 SH` and `1551–1633 SH` (with `ΔT` sensitivity around `1602 SH`) and long-range approximation beyond `1178–1633 SH`.\n3. **Afghan Mode Conventions:** `standard` (default) follows common post-1957 technical/CLDR conventions (`52.5° E` direct equinox across `1250–1550 SH`, Borkowski outside); `kabul_astronomical` evaluates the equinox at Kabul (`69.1833° E`), diverging by 1 day on `1375`, `1379`, and `1408 SH`; `arithmetic_33` uses the 33-year arithmetic cycle anchored at `979 SH` (matching `standard` across `1178–1633 SH` except `1503 SH`).\n4. **Estimated vs. Confirmed Holiday Confidence (`include_estimated`):** Pure mathematical Islamic lunar calculations never emit `status=EventStatus.OFFICIAL`; unconfirmed events carry `EventStatus.ESTIMATED` or `EventStatus.PROVISIONAL`. By default (`include_estimated=False`), holiday/non-working queries (`is_holiday()`, `is_non_working_day()`, `count_workdays()`, `get_holidays()`, `get_day_summary()`, `get_month()`, `get_month_grid()`, `get_week()`, and `get_events(..., holidays_only=True | non_working_only=True)`) treat only confirmed (`OFFICIAL` or deterministic solar `CALCULATED`) events as holidays/non-working days, while raw `get_events()` and `DaySummary.events` still expose estimated occurrences with their status.\n5. **Non-Working-Day & Override Precedence:** Event resolution uses `yearly_override` > `country_override` > base rule. Non-working status uses strict precedence: (1) explicit working-day override, (2) explicit rest-day override, (3) country weekend, (4) confirmed non-working holiday, (5) optional estimated non-working holiday when `include_estimated=True`.\n6. **Tajikistan Legal Effective Dates & Workday Transfers (`TJ`):** Article 2 working public holidays (including Sada on Jan 30, Tirgon on Jul 1, Mehrgon on Oct 15, May 1, and Nov 16) are strictly separated from the 9 Article 3 non-working holidays. Each statute-introduced observance sets `effective_from` to the **first legally valid calendar year of occurrence** rather than an enactment year whose date had already passed (e.g., Jan 11 Antimonopoly Day `2026`, Apr 21 Innovation & Digital Technologies Day `2026`, Jun 7 Food Security Day `2027`). Annual rest-day swaps (`workdays.json`, e.g., `2026-01-02` ↔ `2026-01-10` and `2026-03-27` ↔ `2026-03-14`) update non-working status without altering `get_holidays()`. Tajikistan uses Gregorian as its sole civil calendar (`secondary_calendar_system=None`).\n",
    "headings": [
      {
        "id": "parsikit-calendar-modular-multi-country-calendar-engine",
        "text": "parsikit.calendar — Modular Multi-Country Calendar Engine",
        "level": 1
      },
      {
        "id": "supported-country-profiles",
        "text": "Supported Country Profiles",
        "level": 2
      },
      {
        "id": "calendarengine-initialization",
        "text": "CalendarEngine Initialization",
        "level": 2
      },
      {
        "id": "constructor-parameters",
        "text": "Constructor Parameters",
        "level": 3
      },
      {
        "id": "key-methods",
        "text": "Key Methods",
        "level": 2
      },
      {
        "id": "accuracy-confidence-semantics-timezones-precedence",
        "text": "Accuracy, Confidence Semantics, Timezones & Precedence",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/api/calendar.md",
    "counterparts": {
      "fa": "api/calendar",
      "prs-af": "api/calendar",
      "tg": "api/calendar"
    },
    "counterpartSlug": "api/calendar"
  },
  {
    "id": "en-api-datetime",
    "slug": "api/datetime",
    "lang": "en",
    "category": "api",
    "title": "Datetime API (parsikit.datetime)",
    "summary": "Converts a Gregorian date (year, month, day) to the astronomical Solar Hijri (Jalali) date. Validates month (1–12) and day (1–31), raising ValueError for invalid boundaries.",
    "content": "# Datetime API (`parsikit.datetime`)\n\n## Functions\n\n### `gregorian_to_jalali(gy: int, gm: int, gd: int) -> tuple[int, int, int]`\nConverts a Gregorian date (year, month, day) to the astronomical Solar Hijri (Jalali) date. Validates month (1–12) and day (1–31), raising `ValueError` for invalid boundaries.\n\n### `jalali_to_gregorian(jy: int, jm: int, jd: int) -> tuple[int, int, int]`\nConverts a Jalali date (year, month, day) to the corresponding Gregorian date. Validates month (1–12) and day (1–31), raising `ValueError` for invalid boundaries.\n\n### `is_jalali_leap(jy: int) -> bool`\nDetermines whether a Jalali year is a 366-day leap year using the astronomical solar cycle.\n\n### `get_jalali_month_name(month: int) -> str`\nReturns the Persian name of the month (1 = فروردین, ..., 12 = اسفند).\n\n### `format_jalali(jy: int, jm: int, jd: int, pattern: str = \"YYYY/MM/DD\", *, persian_digits: bool = False) -> str`\nFormats a Jalali date using the given pattern. When `persian_digits=True`, formats output digits as Persian numerals (e.g. `'۱۴۰۵/۰۴/۱۵'`).\n\n### `humanize_relative_time(dt_or_seconds, reference=None) -> str`\nTranslates a `datetime` object or time difference into natural Persian words with Persian digits (e.g. `'هم‌اکنون'`, `'۱۵ دقیقه پیش'`, `'دیروز'`, `'در ۲ ساعت آینده'`).\n",
    "headings": [
      {
        "id": "datetime-api-parsikit-datetime",
        "text": "Datetime API (parsikit.datetime)",
        "level": 1
      },
      {
        "id": "functions",
        "text": "Functions",
        "level": 2
      },
      {
        "id": "gregoriantojalali-gy-int-gm-int-gd-int-tuple-int-int-int",
        "text": "gregoriantojalali(gy: int, gm: int, gd: int) -> tuple[int, int, int]",
        "level": 3
      },
      {
        "id": "jalalitogregorian-jy-int-jm-int-jd-int-tuple-int-int-int",
        "text": "jalalitogregorian(jy: int, jm: int, jd: int) -> tuple[int, int, int]",
        "level": 3
      },
      {
        "id": "isjalalileap-jy-int-bool",
        "text": "isjalalileap(jy: int) -> bool",
        "level": 3
      },
      {
        "id": "getjalalimonthname-month-int-str",
        "text": "getjalalimonthname(month: int) -> str",
        "level": 3
      },
      {
        "id": "formatjalali-jy-int-jm-int-jd-int-pattern-str-yyyy-mm-dd-persiandigits-bool-false-str",
        "text": "formatjalali(jy: int, jm: int, jd: int, pattern: str = \"YYYY/MM/DD\", , persiandigits: bool = False) -> str",
        "level": 3
      },
      {
        "id": "humanizerelativetime-dtorseconds-reference-none-str",
        "text": "humanizerelativetime(dtorseconds, reference=None) -> str",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/en/api/datetime.md",
    "counterparts": {
      "fa": "api/datetime",
      "prs-af": "api/datetime",
      "tg": "api/datetime"
    },
    "counterpartSlug": "api/datetime"
  },
  {
    "id": "en-api-dev_and_gui",
    "slug": "api/dev_and_gui",
    "lang": "en",
    "category": "api",
    "title": "Developer Diagnostics & GUI API (parsikit.dev, parsikit.gui, parsikit.reshaper)",
    "summary": "Persian-aware string formatter that accounts for Zero-Width Non-Joiner (ZWNJ) characters and diacritics when calculating visual padding. Supports :fa / :p format specifiers.",
    "content": "# Developer Diagnostics & GUI API (`parsikit.dev`, `parsikit.gui`, `parsikit.reshaper`)\n\n## Visual Alignment & Diagnostics (`parsikit.dev`)\n\n### `pformat(template: str, *args, **kwargs) -> str`\nPersian-aware string formatter that accounts for Zero-Width Non-Joiner (ZWNJ) characters and diacritics when calculating visual padding. Supports `:fa` / `:p` format specifiers.\n\n### `persian_fstring(template: str, **kwargs) -> str`\nFormatted string evaluation with automatic visual alignment and Persian digit conversion.\n\n### `inspect_text(text: str) -> dict`\nAnalyzes string structure and reports character counts, ZWNJ count, Arabic characters, and digit scripts.\n\n### `debug_text(text: str) -> None`\nPrints a formatted diagnostic report to stdout. Terminal color output adheres to standards: respects `NO_COLOR`, `FORCE_COLOR`, Windows Terminal (`WT_SESSION`), ConEmu, and modern Windows console ANSI mode.\n\n### `validate_batch(items: list, model_class, silent: bool = False) -> dict`\nValidates a list of raw inputs against a ParsiKit model class and returns valid/invalid summaries.\n\n---\n\n## Graphical Reshaping & Input Binding (`parsikit.reshaper`, `parsikit.gui`)\n\n### `reshape_for_graphics(text: str, reverse: bool = True) -> str`\nReshapes cursive Persian text and reverses character order for 2D graphics renderers without HarfBuzz support (PIL, OpenCV, Pygame).\n\n### `reshape_paragraph_for_graphics(text: str, max_chars_per_line: int, reverse: bool = True) -> str`\nSplits and reshapes multi-line text blocks.\n\n### `bind_persian_input(widget, input_type: Literal[\"text\", \"national_code\", \"card_number\", \"postal_code\", \"sheba\"] = \"text\", *, digit_style: Literal[\"persian\", \"english\", \"native\", \"none\"] | None = None, smart_spacing: bool = False, snippets: dict[str, str] | None = None, enable_shortcuts: bool = False) -> None`\nAttaches cursor-preserving live keystroke normalization and smart formatting to input widgets across desktop toolkits:\n- **Supported Toolkits (Optional External Dependencies)**:\n  - Tkinter: `tk.Entry`, `ttk.Entry`, `tk.Text`\n  - CustomTkinter: `ctk.CTkEntry`, `ctk.CTkTextbox`\n  - Qt: `QLineEdit`, `QTextEdit`, `QPlainTextEdit` across PyQt5, PyQt6, PySide2, and PySide6\n  - *Note:* ParsiKit bundles no GUI dependencies; install your chosen toolkit separately when building desktop interfaces.\n- **Cursor, Selection & Toolkit Behavior**:\n  - Uses `SequenceMatcher`-based text tracking (`_compute_text_cursor_pos`) and semantic surviving-token tracking (`_compute_structured_cursor_pos`).\n  - Automatically converts between Qt UTF-16 code-unit offsets and Python Unicode indices so emojis and surrogate characters stay aligned.\n  - Preserves existing application `<KeyRelease>` callbacks in Tkinter (`add=\"+\"`), skips navigation, Alt/Control non-mutating chords (`Ctrl+A/C/Z/Y`, `Alt+*`), and OS keyboard-layout switches while keeping `Shift`, `CapsLock`, and `NumLock` active; preserves active typing trailing spaces with `smart_spacing=True`; and performs minimal-diff updates on Qt/Tk widgets to preserve undo history.\n- **Parameters**:\n  - `input_type`: `\"text\"`, `\"national_code\"`, `\"card_number\"`, `\"postal_code\"`, or `\"sheba\"`. Raises `ValueError` for unsupported types.\n  - `digit_style`: Digit conversion mode (`None`, `\"persian\"`, `\"english\"`, `\"native\"`, or `\"none\"`). Raises `ValueError` for unsupported styles.\n  - `smart_spacing`: If `True` (with `input_type=\"text\"`), automatically formats half-spaces (ZWNJ) and punctuation while preserving active trailing typing spaces.\n  - `snippets`: Optional dictionary mapping trigger strings to expanded text (e.g. `{\"//salam\": \"سلام و درود\"}`).\n  - `enable_shortcuts`: If `True` (default `False`), enables `Shift+Space` ZWNJ insertion (replacing active selection when present).\n\n### `unbind_persian_input(widget) -> None`\nSafely detaches ParsiKit-managed handlers, shortcuts (including Qt `QShortcut` parent detachment), and signal connections without disturbing application callbacks or raising errors on destroyed widgets.\n",
    "headings": [
      {
        "id": "developer-diagnostics-gui-api-parsikit-dev-parsikit-gui-parsikit-reshaper",
        "text": "Developer Diagnostics & GUI API (parsikit.dev, parsikit.gui, parsikit.reshaper)",
        "level": 1
      },
      {
        "id": "visual-alignment-diagnostics-parsikit-dev",
        "text": "Visual Alignment & Diagnostics (parsikit.dev)",
        "level": 2
      },
      {
        "id": "pformat-template-str-args-kwargs-str",
        "text": "pformat(template: str, args, kwargs) -> str",
        "level": 3
      },
      {
        "id": "persianfstring-template-str-kwargs-str",
        "text": "persianfstring(template: str, kwargs) -> str",
        "level": 3
      },
      {
        "id": "inspecttext-text-str-dict",
        "text": "inspecttext(text: str) -> dict",
        "level": 3
      },
      {
        "id": "debugtext-text-str-none",
        "text": "debugtext(text: str) -> None",
        "level": 3
      },
      {
        "id": "validatebatch-items-list-modelclass-silent-bool-false-dict",
        "text": "validatebatch(items: list, modelclass, silent: bool = False) -> dict",
        "level": 3
      },
      {
        "id": "graphical-reshaping-input-binding-parsikit-reshaper-parsikit-gui",
        "text": "Graphical Reshaping & Input Binding (parsikit.reshaper, parsikit.gui)",
        "level": 2
      },
      {
        "id": "reshapeforgraphics-text-str-reverse-bool-true-str",
        "text": "reshapeforgraphics(text: str, reverse: bool = True) -> str",
        "level": 3
      },
      {
        "id": "reshapeparagraphforgraphics-text-str-maxcharsperline-int-reverse-bool-true-str",
        "text": "reshapeparagraphforgraphics(text: str, maxcharsperline: int, reverse: bool = True) -> str",
        "level": 3
      },
      {
        "id": "bindpersianinput-widget-inputtype-literal-text-nationalcode-cardnumber-postalcode-sheba-text-digitstyle-literal-persian-english-native-none-none-none-smartspacing-bool-false-snippets-dict-str-str-none-none-enableshortcuts-bool-false-none",
        "text": "bindpersianinput(widget, inputtype: Literal[\"text\", \"nationalcode\", \"cardnumber\", \"postalcode\", \"sheba\"] = \"text\", , digitstyle: Literal[\"persian\", \"english\", \"native\", \"none\"] | None = None, smartspacing: bool = False, snippets: dict[str, str] | None = None, enableshortcuts: bool = False) -> None",
        "level": 3
      },
      {
        "id": "unbindpersianinput-widget-none",
        "text": "unbindpersianinput(widget) -> None",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/en/api/dev_and_gui.md",
    "counterparts": {
      "fa": "api/dev_and_gui",
      "prs-af": "api/dev_and_gui",
      "tg": "api/dev_and_gui"
    },
    "counterpartSlug": "api/dev_and_gui"
  },
  {
    "id": "en-api-extraction",
    "slug": "api/extraction",
    "lang": "en",
    "category": "api",
    "title": "parsikit.extraction — Universal Iranian Data Extractor",
    "summary": "parsikit.extraction scans unstructured Persian, Arabic-digit, and English text for Iranian identifiers and financial/telecom patterns while reusing parsikit.validators and parsikit.text masking rules.",
    "content": "# `parsikit.extraction` — Universal Iranian Data Extractor\n\n`parsikit.extraction` scans unstructured Persian, Arabic-digit, and English text for Iranian identifiers and financial/telecom patterns while reusing `parsikit.validators` and `parsikit.text` masking rules.\n\n---\n\n## Supported Entity Types (`IranianEntityType`)\n\n| Entity Type | Description | Validation Reused |\n|---|---|---|\n| `\"mobile\"` | Iranian mobile numbers (`09...`, `+989...`, `00989...`, `989...`) | `is_valid_mobile`, `normalize_mobile` |\n| `\"landline\"` | Iranian fixed-line area-coded numbers (`021...`, `+9821...`) | `is_valid_landline`, `detect_landline_province` |\n| `\"national_code\"` | 10-digit Iranian National Code (`کد ملی`) | `is_valid_national_code`, `format_national_code` |\n| `\"corporate_id\"` | 11-digit Legal Entity National ID (`شناسه ملی اشخاص حقوقی`) | `is_valid_corporate_id` |\n| `\"bank_card\"` | 16-digit Iranian bank card numbers (Luhn + BIN detection) | `is_valid_card_number`, `detect_bank_from_card` |\n| `\"sheba\"` | 26-char Iranian Sheba IBAN (`IR...` + Modulo 97-10) | `is_valid_sheba`, `detect_bank_from_sheba` |\n| `\"postal_code\"` | 10-digit Iranian postal codes (`کد پستی`) | `is_valid_postal_code`, `format_postal_code` |\n| `\"vehicle_plate\"` | National Iranian vehicle plates (`پلاک ملی`) | `parse_plate`, `format_plate` |\n| `\"bill\"` | Paired or labelled utility Bill ID & Payment ID (`شناسه قبض/پرداخت`) | `is_valid_bill_and_payment`, `extract_bill_details` |\n\n---\n\n## Function Signature\n\n```python\nfrom parsikit.extraction import extract_iranian_data\n\nmatches = extract_iranian_data(\n    text,\n    types=None,           # Optional iterable of entity types to extract\n    include_invalid=False, # Include failed checksum candidates when True\n    deduplicate=True,     # Deduplicate by (type, normalized_value)\n    mask=False,           # Populate masked_value on ExtractedMatch when True\n)\n```\n\n---\n\n## `ExtractedMatch` Fields\n\n- `type: str` — Canonical entity type name.\n- `raw_value: str` — Exact substring slice matching `text[start:end]`.\n- `normalized_value: str` — Standardized ASCII form (e.g., `\"09123456789\"`, `\"IR06...\"`).\n- `start: int`, `end: int` — Exact character offsets in the original input `text`.\n- `is_valid: bool` — Result of authoritative format/checksum validation.\n- `validation_errors: tuple[str, ...]` — Structured failure codes when `is_valid=False`.\n- `masked_value: str | None` — Safe masked string when `mask=True`.\n- `metadata: dict[str, Any]` — Enriched details (bank, mobile operator, province, bill amount/type, etc.).\n\n---\n\n## Privacy & Overlap Guarantees\n\n- **Zero Automatic Logging:** Extraction never writes sensitive PII (`raw_value`, cards, Sheba, national codes) to Python logs.\n- **Conservative Masking (`mask=True`):** Reuses `parsikit.text` masking rules (full-masking invalid/short mobile or national-code candidates, keeping Sheba edges only for lengths `>= 20`, keeping landline edges only for exact 11-digit numbers, and enforcing multi-digit masking on 6-digit bill IDs). Note that masking is intended for display/log redaction, not cryptographic anonymization.\n- **Overlap Suppression:** Higher-specificity structures (such as 26-char Sheba IBANs or 16-digit cards) suppress nested digit substrings so inner digits are never misclassified as national or postal codes.\n",
    "headings": [
      {
        "id": "parsikit-extraction-universal-iranian-data-extractor",
        "text": "parsikit.extraction — Universal Iranian Data Extractor",
        "level": 1
      },
      {
        "id": "supported-entity-types-iranianentitytype",
        "text": "Supported Entity Types (IranianEntityType)",
        "level": 2
      },
      {
        "id": "function-signature",
        "text": "Function Signature",
        "level": 2
      },
      {
        "id": "extractedmatch-fields",
        "text": "ExtractedMatch Fields",
        "level": 2
      },
      {
        "id": "privacy-overlap-guarantees",
        "text": "Privacy & Overlap Guarantees",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/api/extraction.md",
    "counterparts": {
      "fa": "api/extraction",
      "prs-af": "api/extraction",
      "tg": "api/extraction"
    },
    "counterpartSlug": "api/extraction"
  },
  {
    "id": "en-api-index",
    "slug": "api/index",
    "lang": "en",
    "category": "api",
    "title": "ParsiKit API Reference (English)",
    "summary": "Complete reference for all public modules and functions in ParsiKit v3.3.4:",
    "content": "# ParsiKit API Reference (English)\n\nComplete reference for all public modules and functions in **ParsiKit v3.3.4**:\n\n| Module | Description | Documentation |\n|---|---|---|\n| `parsikit.calendar` | Multi-country Modular Calendar Engine (`IR`, `AF`, `TJ`), events, overrides, and grids | [Calendar Engine Reference](calendar.md) |\n| `parsikit.extraction` | Universal Iranian Data Extractor for unstructured text with exact offsets & masking | [Extraction Reference](extraction.md) |\n| `parsikit.text` | Character standardization, ZWNJ, diacritics stripping, entity extraction, and masking | [Text Reference](text.md) |\n| `parsikit.validators` | National Code, mobile, landline, card, Sheba, bill, and plate validators | [Validators Reference](validators.md) |\n| `parsikit.models` | Rich domain models for identity and financial types (with Pydantic support) | [Models Reference](models.md) |\n| `parsikit.datetime` | Jalali-Gregorian conversions, leap years, month names, and relative time | [Datetime Reference](datetime.md) |\n| `parsikit.number` & `parsikit.currency` | Numeral script conversions, words-to-numbers, Rial/Toman, VAT, installments | [Numbers & Currency](number_and_currency.md) |\n| `parsikit.dev` & `parsikit.gui` | Visual width alignment, terminal diagnostics, and live typing helpers | [Dev & GUI Reference](dev_and_gui.md) |\n| `parsikit.reshaper` | Persian cursive letter reshaping and Bidirectional reordering for graphics | [Reshaper Reference](reshaper.md) |\n| `parsikit.cache` | High-performance thread-safe LRU-like caching infrastructure | [Cache Reference](cache.md) |\n| `parsikit.config` & `parsikit.exceptions` | Global configuration and structured exception classes | [Config & Exceptions](#configuration--exceptions) |\n\n---\n\n## Configuration & Exceptions\n\n### Configuration (`parsikit.config`)\n- `default_tax_rate: float`: Default VAT rate (default: `0.10`).\n- `default_currency: str`: System currency default, `\"toman\"` or `\"rial\"` (default: `\"toman\"`).\n- `enable_cache: bool`: Thread-safe LRU caching toggle for number-to-words conversions (default: `True`).\n\n### Exceptions (`parsikit.exceptions`)\nAll custom exceptions inherit from `ParsiKitError` and `ValidationError` (subclass of `ValueError`):\n- `InvalidNationalCodeError`\n- `InvalidMobileError`\n- `InvalidCardNumberError`\n- `InvalidShebaError`\n- `InvalidPostalCodeError`\n- `InvalidPlateError`\n- `InvalidBillError`\n",
    "headings": [
      {
        "id": "parsikit-api-reference-english",
        "text": "ParsiKit API Reference (English)",
        "level": 1
      },
      {
        "id": "configuration-exceptions",
        "text": "Configuration & Exceptions",
        "level": 2
      },
      {
        "id": "configuration-parsikit-config",
        "text": "Configuration (parsikit.config)",
        "level": 3
      },
      {
        "id": "exceptions-parsikit-exceptions",
        "text": "Exceptions (parsikit.exceptions)",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/en/api/index.md",
    "counterparts": {
      "fa": "api/index",
      "prs-af": "api/index",
      "tg": "api/index"
    },
    "counterpartSlug": "api/index"
  },
  {
    "id": "en-api-models",
    "slug": "api/models",
    "lang": "en",
    "category": "api",
    "title": "Domain Models API (parsikit.models)",
    "summary": "Object-Oriented Domain Models (Value Objects) that perform instant validation upon creation and offer structured attributes, masked representations, comparison operators, and native Pydantic v2 support.",
    "content": "# Domain Models API (`parsikit.models`)\n\nObject-Oriented Domain Models (Value Objects) that perform instant validation upon creation and offer structured attributes, masked representations, comparison operators, and native Pydantic v2 support.\n- **Sorting & Comparison**: All models inherit from `StringLikeMixin` with `<, <=, >, >=, ==`, allowing direct sorting (`sorted([card1, card2])`).\n- **Resilient Fallbacks (`strict=False`)**: When constructed with `strict=False`, accessing properties such as `.formatted` or `.masked` on malformed or short invalid inputs safely falls back without crashing or leaking raw digits (returning conservative full masks when the input does not match valid structure).\n- **PII Privacy in Exceptions**: Exception messages mask sensitive middle digits for full-length candidates (e.g. `'0912***6789'`, `'IR00****9012'` when length `>= 20`) and apply conservative full masking to shorter, malformed, or invalid plate/mobile/card/national-code inputs so raw PII is never leaked into logs.\n\n---\n\n## 1. `NationalCode(code: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.formatted: str` (e.g. `'001-012345-8'`)\n- `.masked: str` (e.g. `'001-****45-8'`)\n- `.location: dict | None` (`{\"province\": ..., \"city\": ...}`)\n- Raises: `InvalidNationalCodeError`\n\n---\n\n## 2. `MobileNumber(phone: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.to_national() -> str` (e.g. `'09123456789'`)\n- `.to_international() -> str` (e.g. `'+989123456789'`)\n- `.masked: str` (e.g. `'0912***6789'`)\n- `.operator: str | None` (e.g. `'MCI'`)\n- Raises: `InvalidMobileError`\n\n---\n\n## 3. `BankCard(card: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.formatted: str` (e.g. `'6037-9911-2233-4455'`)\n- `.masked: str` (e.g. `'6037-99**-****-4455'`)\n- `.bank: BankDetails | None` (e.g. `{'name': 'بانک ملی ایران', 'code': 'melli'}`)\n- Raises: `InvalidCardNumberError`\n\n---\n\n## 4. `Sheba(sheba: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.formatted: str` (e.g. `'IR12 0170 0000 0012 3456 7890 12'`)\n- `.bank: BankDetails | None`\n- `.account_number: str`\n- Raises: `InvalidShebaError`\n\n---\n\n## 5. `VehiclePlate(plate: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.formatted: str` (e.g. `'۱۲ ب ۳۴۵ - ایران ۶۸'`)\n- `.category: str` (e.g. `'شخصی'`, `'تاکسی'`)\n- `.province: str`\n- `.province_code: str`\n- `.details: PlateDetails | None`\n- Raises: `InvalidPlateError`\n\n---\n\n## 6. `FixedLine(phone: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.to_national() -> str` (e.g. `'02188888888'`)\n- `.to_international() -> str` (e.g. `'+982188888888'`)\n- `.area_code: str` (e.g. `'021'`)\n- `.province: str | None`\n- Raises: `ValidationError`\n\n---\n\n## 7. `PersianText(text: str)`\n- `.raw: str`\n- `.standardize(strip_diacritics_opt: bool = False, preserve_arabic: bool = False) -> PersianText`\n- `.beautify() -> PersianText`\n- `.strip_diacritics() -> PersianText`\n- `.correct_layout() -> PersianText`\n- `.extract_mobiles() -> list[str]`\n- `.extract_national_codes() -> list[str]`\n- `.to_number() -> int`\n",
    "headings": [
      {
        "id": "domain-models-api-parsikit-models",
        "text": "Domain Models API (parsikit.models)",
        "level": 1
      },
      {
        "id": "1-nationalcode-code-str-strict-bool-true",
        "text": "1. NationalCode(code: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "2-mobilenumber-phone-str-strict-bool-true",
        "text": "2. MobileNumber(phone: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "3-bankcard-card-str-strict-bool-true",
        "text": "3. BankCard(card: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "4-sheba-sheba-str-strict-bool-true",
        "text": "4. Sheba(sheba: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "5-vehicleplate-plate-str-strict-bool-true",
        "text": "5. VehiclePlate(plate: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "6-fixedline-phone-str-strict-bool-true",
        "text": "6. FixedLine(phone: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "7-persiantext-text-str",
        "text": "7. PersianText(text: str)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/api/models.md",
    "counterparts": {
      "fa": "api/models",
      "prs-af": "api/models",
      "tg": "api/models"
    },
    "counterpartSlug": "api/models"
  },
  {
    "id": "en-api-number_and_currency",
    "slug": "api/number_and_currency",
    "lang": "en",
    "category": "api",
    "title": "Numbers & Currency API (parsikit.number, parsikit.currency)",
    "summary": "Replaces English digits (0-9) with Persian digits (۰-۹).",
    "content": "# Numbers & Currency API (`parsikit.number`, `parsikit.currency`)\n\n## Numbers (`parsikit.number`)\n\n### `english_to_persian(text: str) -> str`\nReplaces English digits (`0-9`) with Persian digits (`۰-۹`).\n\n### `persian_to_english(text: str) -> str`\nReplaces Persian and Arabic digits with English ASCII digits.\n\n### `number_to_words(number: int | float) -> str`\nTranslates integers up to 999 septillion into written Persian words.\n\n---\n\n## Currency (`parsikit.currency`)\n\n### `rial_to_toman(amount: int | float) -> int | float`\nConverts Rial to Toman by dividing by 10.\n\n### `toman_to_rial(amount: int | float) -> int | float`\nConverts Toman to Rial by multiplying by 10.\n\n### `format_currency(amount, currency=\"toman\", *, persian_digits=False) -> str`\nFormats a numeric amount with thousand separators and currency symbol.\n\n### `format_currency_to_words(amount, currency=\"toman\") -> str`\nExpresses an amount in written Persian words with the currency label.\n\n### `add_tax_and_toll(amount: int | str, tax_rate: float | None = None, *, breakdown: bool = False) -> int | dict[str, Any]`\nCalculates total amount including Value-Added Tax (VAT). If `breakdown=True`, returns a detailed breakdown dictionary: `{\"base\": val, \"tax\": tax, \"rate\": tax_rate, \"total\": total}`. If `breakdown=False`, returns the total integer amount directly.\n\n### `calculate_installments(principal, annual_interest_rate, months) -> dict`\nCalculates loan amortization schedule according to the Central Bank of Iran formula.\n",
    "headings": [
      {
        "id": "numbers-currency-api-parsikit-number-parsikit-currency",
        "text": "Numbers & Currency API (parsikit.number, parsikit.currency)",
        "level": 1
      },
      {
        "id": "numbers-parsikit-number",
        "text": "Numbers (parsikit.number)",
        "level": 2
      },
      {
        "id": "englishtopersian-text-str-str",
        "text": "englishtopersian(text: str) -> str",
        "level": 3
      },
      {
        "id": "persiantoenglish-text-str-str",
        "text": "persiantoenglish(text: str) -> str",
        "level": 3
      },
      {
        "id": "numbertowords-number-int-float-str",
        "text": "numbertowords(number: int | float) -> str",
        "level": 3
      },
      {
        "id": "currency-parsikit-currency",
        "text": "Currency (parsikit.currency)",
        "level": 2
      },
      {
        "id": "rialtotoman-amount-int-float-int-float",
        "text": "rialtotoman(amount: int | float) -> int | float",
        "level": 3
      },
      {
        "id": "tomantorial-amount-int-float-int-float",
        "text": "tomantorial(amount: int | float) -> int | float",
        "level": 3
      },
      {
        "id": "formatcurrency-amount-currency-toman-persiandigits-false-str",
        "text": "formatcurrency(amount, currency=\"toman\", , persiandigits=False) -> str",
        "level": 3
      },
      {
        "id": "formatcurrencytowords-amount-currency-toman-str",
        "text": "formatcurrencytowords(amount, currency=\"toman\") -> str",
        "level": 3
      },
      {
        "id": "addtaxandtoll-amount-int-str-taxrate-float-none-none-breakdown-bool-false-int-dict-str-any",
        "text": "addtaxandtoll(amount: int | str, taxrate: float | None = None, , breakdown: bool = False) -> int | dict[str, Any]",
        "level": 3
      },
      {
        "id": "calculateinstallments-principal-annualinterestrate-months-dict",
        "text": "calculateinstallments(principal, annualinterestrate, months) -> dict",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/en/api/number_and_currency.md",
    "counterparts": {
      "fa": "api/number_and_currency",
      "prs-af": "api/number_and_currency",
      "tg": "api/number_and_currency"
    },
    "counterpartSlug": "api/number_and_currency"
  },
  {
    "id": "en-api-reshaper",
    "slug": "api/reshaper",
    "lang": "en",
    "category": "api",
    "title": "Reshaper API (parsikit.reshaper)",
    "summary": "Lightweight, zero-dependency Persian letter connection shaper and Bidirectional (BiDi) layout reorganizer for graphic engines, image generation libraries, and games.",
    "content": "# Reshaper API (`parsikit.reshaper`)\n\nLightweight, zero-dependency Persian letter connection shaper and Bidirectional (BiDi) layout reorganizer for graphic engines, image generation libraries, and games.\n\n---\n\n## Overview\n\nMost graphic engines (such as Pygame, OpenCV, Pillow without `raqm`, Matplotlib, OpenGL, and PDF generators) assume left-to-right Latin typography. When rendering Persian text without a shaping engine, letters appear disconnected, disjointed, and backwards (e.g. `س ل ا م` instead of `سلام`).\n\n`parsikit.reshaper` converts standard Persian Unicode characters into their contextual contextual presentation forms (Isolated, Initial, Medial, Final) and reorders glyphs for naive LTR renderers.\n\n---\n\n## Public Functions\n\n### `reshape_for_graphics(text: str, reverse: bool = True) -> str`\n\nConnects cursive Persian characters into appropriate presentation glyphs and manages bidirectional text blocks.\n\n#### Parameters:\n- **`text`** (`str`): The Persian or mixed Persian-Latin string to reshape.\n- **`reverse`** (`bool`, default `True`): If `True`, reverses RTL character order for graphics engines that draw from left to right. Embedded Latin words and digits are preserved in correct left-to-right order.\n\n#### Returns:\n- `str`: Shaped Unicode presentation string ready for graphic blitting.\n\n#### Direction & Reversal Semantics:\n- **`reverse=True` (Default)**: Intended for naive graphic rendering environments (such as basic Pygame, OpenCV, Matplotlib, or simple Canvas) that draw characters strictly from left to right. RTL character runs are inverted so they draw correctly from right to left, while embedded LTR runs (Latin words, URLs, emails, dates, and numbers) remain in forward left-to-right reading order.\n- **`reverse=False`**: Intended for engines that already handle BiDi cursor positioning or text flow, but lack font cursive shaping support. Only glyph shaping (Initial, Medial, Final, Isolated) and Lam-Alef ligatures are performed, preserving original logical character order.\n\n#### Supported Features:\n- Complete Persian and Arabic alphabet presentation mapping (including `ۀ`, `ك`, `ي`, and Kurdish `ە`).\n- Standard **Lam-Alef ligatures** (`لا`, `لآ`, `لأ`, `لإ`) in isolated and final positions.\n- **Diacritics & Combining Graphemes**: Ignores short vowels during connectivity checks and preserves combining diacritics attached to base letters upon reversal.\n- **BiDi Block & Numeral Preservation**: Preserves Latin words, URLs, emails, dates, and numbers (both ASCII and Persian/Arabic digits) in standard LTR order without inversion.\n\n#### Limitations & Boundary Scope:\n`parsikit.reshaper` is a lightweight, zero-dependency layout helper. It is **not** a complete implementation of the Unicode Bidirectional Algorithm (UAX #9). While it correctly segments sequential RTL and LTR blocks (including embedded Latin phrases, numbers, and URLs), deeply nested bidirectional text (e.g., an Arabic clause embedded within an English phrase inside a Persian sentence with complex punctuation neutrals) requires a specialized full-layout engine such as HarfBuzz with Raqm/FriBidi.\n\n#### Usage Example:\n\n```python\nimport parsikit\n\nraw_text = \"سلام دنیا (نسخه 3.3.4)\"\n# Shaped and reversed for Pygame or Pillow:\nready_text = parsikit.reshape_for_graphics(raw_text)\n\n# Shaped without reversing (for engines with native BiDi but lacking font shaping):\nshaped_only = parsikit.reshape_for_graphics(raw_text, reverse=False)\n```\n\n---\n\n### `reshape_paragraph_for_graphics(text: str, max_chars_per_line: int, reverse: bool = True) -> list[str]`\n\nAutomatically word-wraps a long paragraph of Persian text and reshapes each line for graphical drawing.\n\n#### Parameters:\n- **`text`** (`str`): Paragraph text to wrap and shape.\n- **`max_chars_per_line`** (`int`): Maximum character width per line.\n- **`reverse`** (`bool`, default `True`): Whether to reverse RTL blocks for LTR canvas drawing.\n\n#### Returns:\n- `list[str]`: A list of shaped line strings.\n\n#### Usage Example:\n\n```python\nimport parsikit\n\nparagraph = \"پارسی‌کیت یک کتابخانه استاندارد پایتونی برای پردازش اطلاعات فارسی، تقویم شمسی و اعتبارسنجی است.\"\nlines = parsikit.reshape_paragraph_for_graphics(paragraph, max_chars_per_line=30)\nfor line in lines:\n    print(line)\n```\n\n---\n\n## Relationship to Other Modules\n\n- **`parsikit.text.standardize_persian`**: Recommended before shaping to unify Arabic characters and fix zero-width non-joiners.\n- **`parsikit.gui.bind_persian_input`**: Integrates live typing assistance for GUI frameworks (Tkinter, CustomTkinter, Qt).\n\n",
    "headings": [
      {
        "id": "reshaper-api-parsikit-reshaper",
        "text": "Reshaper API (parsikit.reshaper)",
        "level": 1
      },
      {
        "id": "overview",
        "text": "Overview",
        "level": 2
      },
      {
        "id": "public-functions",
        "text": "Public Functions",
        "level": 2
      },
      {
        "id": "reshapeforgraphics-text-str-reverse-bool-true-str",
        "text": "reshapeforgraphics(text: str, reverse: bool = True) -> str",
        "level": 3
      },
      {
        "id": "reshapeparagraphforgraphics-text-str-maxcharsperline-int-reverse-bool-true-list-str",
        "text": "reshapeparagraphforgraphics(text: str, maxcharsperline: int, reverse: bool = True) -> list[str]",
        "level": 3
      },
      {
        "id": "relationship-to-other-modules",
        "text": "Relationship to Other Modules",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/api/reshaper.md",
    "counterparts": {
      "fa": "api/reshaper",
      "prs-af": "api/reshaper",
      "tg": "api/reshaper"
    },
    "counterpartSlug": "api/reshaper"
  },
  {
    "id": "en-api-text",
    "slug": "api/text",
    "lang": "en",
    "category": "api",
    "title": "Text Processing API (parsikit.text)",
    "summary": "High-performance, Unicode-aware Persian text standardization, normalization, and keyboard utilities.",
    "content": "# Text Processing API (`parsikit.text`)\n\nHigh-performance, Unicode-aware Persian text standardization, normalization, and keyboard utilities.\n\n---\n\n## Standardization & Normalization\n\n### `standardize_persian(text: str, *, strip_diacritics_opt: bool = False, preserve_arabic: bool = False) -> str`\nNormalizes raw Persian and mixed-language text according to standard orthographic rules:\n- **Scope & Multilingual Support**:\n  - By default (`preserve_arabic=False`), standardizes text within a Persian orthographic context, mapping Arabic loanword variants to standard Persian letters:\n    - Arabic Yeh (`ي` / `\\u064A` and `ى` / `\\u0649`) → Persian Yeh (`ی` / `\\u06CC`)\n    - Arabic Kaf (`ك` / `\\u0643`) → Persian Keheh (`ک` / `\\u06A9`)\n    - Arabic Ta Marbuta (`ة` / `\\u0629`) → Persian Heh (`ه` / `\\u0647`) in loanwords (e.g. `دایرة المعارف` → `دایره المعارف`)\n    - Arabic digits (`٠١٢٣٤٥٦٧٨٩`) → Persian digits (`۰۱۲۳۴۵۶۷۸۹`)\n    - Heh with Yeh Above (`ۀ` / `\\u06C0`) → `هٔ` (`\\u0647\\u0654`)\n  - When `preserve_arabic=True`, Arabic-specific characters (`ة`, `ي`, `ى`) are strictly preserved, preventing unwanted alteration of Arabic text (e.g. `\"هذه لغة عربية جميلة\"`).\n  - Kurdish characters such as Kurdish Ae (`ە` / `\\u06D5`) are **never** converted to `ه` and remain completely preserved.\n  - English and other Latin-script words remain unmodified.\n- **Unicode Canonical Normalization**: Applies standard Unicode canonical composition (`NFC`), ensuring decomposed sequences (such as decomposed `آ`) match precomposed Persian characters.\n- **Zero-Width Non-Joiner (ZWNJ) Engine**:\n  - Automatically adjusts half-spaces for standard prefixes (`می‌`, `نمی‌`, `بی‌`) and suffixes (`‌ها`, `‌های`, `‌ترین`, `‌تر`, `‌ای`, etc.).\n  - Preserves word boundaries: spaces surrounding ZWNJ between independent words (e.g. `\"الف \\u200c ب\"`) collapse into a standard space (`\"الف ب\"`), ensuring separate words are not unintentionally conjoined.\n  - Cleans up single-sided space-adjacent ZWNJ (e.g. `\"دانش \\u200cآموز\"` → `\"دانش\\u200cآموز\"`), preserving meaningful Persian half-spaces.\n  - Removes redundant ZWNJs adjacent to punctuation marks (`.`, `،`, `؛`, `؟`, `!`, `:`, `()`, `[]`, `{}`, `«»`).\n  - Collapses duplicate consecutive ZWNJs (`\\u200C{2,}`) into a single `\\u200C`.\n  - Trims leading and trailing ZWNJs from text boundaries.\n- **Idempotence**: Strictly satisfies `standardize_persian(standardize_persian(x)) == standardize_persian(x)`.\n- **Whitespace & Line Breaks**: Collapses redundant spaces into a single space and trims edge margins while preserving line breaks and paragraph structure.\n- **Optional Diacritics Removal**: When `strip_diacritics_opt=True`, strips vowel diacritics via `strip_diacritics`.\n\n### `strip_diacritics(text: str) -> str`\nRemoves Persian and Arabic vowel diacritic marks (Fatha, Damma, Kasra, Tanwin, Tashdid, Sukun) via precompiled regular expressions.\n\n### `is_persian(text: str) -> bool`\nReturns `True` if the string contains at least one character in the Persian/Arabic Unicode blocks (including Presentation Forms).\n\n### `clean_text(text: str, *, preserve_arabic: bool = False) -> str`\nSanitizes raw or multi-line strings through a comprehensive pipeline:\n1. **Token Protection**: Shields URLs, email addresses, key-value configurations, semantic versions, and technical IDs from digit conversions and spacing modifications.\n2. **Standardization**: Normalizes characters and ZWNJ layout via `standardize_persian(..., preserve_arabic=preserve_arabic)`.\n3. **Digit Conversion**: Converts prose ASCII and Arabic numbers to Persian numerals via `english_to_persian`, while strictly keeping technical identifiers and URLs in ASCII.\n4. **Spacing Beautification**: Optimizes punctuation spacing via `beautify_persian_spacing`.\n5. **Control Character Stripping**: Strips invisible zero-width and bidirectional control characters (`\\u200B`, `\\uFEFF`, `\\u200E-\\u200F`, `\\u202A-\\u202E`), strictly preserving intentional ZWNJ (`\\u200C`).\n6. **Paragraph Clean-up**: Collapses redundant blank lines (allowing at most 1 empty line between paragraphs) and trims margins per line.\n7. **Token Restoration**: Restores protected URLs, emails, and technical strings to their exact original forms.\n\n### `normalize_whitespace(text: str, keep_paragraphs: bool = True) -> str`\nNormalizes non-standard Unicode spaces (tabs, non-breaking spaces `\\u00A0`, thin spaces, narrow spaces) to standard spaces.\n- If `keep_paragraphs=True` (default), preserves paragraph separations while clipping redundant blank lines.\n- If `keep_paragraphs=False`, flattens all text into a single continuous line.\n\n### `beautify_persian_spacing(text: str) -> str`\nOptimizes spacing around Persian and Latin punctuation marks with strict content protection:\n- Standardizes Persian commas (`،`) and semicolons (`؛`).\n- Removes redundant spaces before punctuation marks (`.`, `،`, `؛`, `؟`, `!`, `:`, `)`).\n- Inserts a single space after Persian punctuation (`،`, `؛`, `؟`, `!`).\n- Adjusts spacing around parentheses, brackets, and Persian quotation marks (`«»`), ensuring closing brackets followed by sentence punctuation (`.`, `،`) do not gain unwanted spaces.\n- Does NOT alter digits.\n- **Safety Protection**:\n  - **URLs**: Preserves web addresses, query strings (`?x=1&y=2`), paths, ports (`:8080`), fragments (`#section`), and percent-encoding (`%20`) without inserting spaces after question marks, colons, or slashes.\n  - **Trailing Sentence Punctuation**: Punctuation following a URL or closing parenthesis is formatted cleanly without being absorbed into the URL or separated by redundant spaces.\n  - **Emails**: Preserves email addresses (e.g. `user.name+tag@example.co.uk`) without corrupting usernames or domains.\n  - **Decimal Numbers**: Preserves floating-point numbers in ASCII and Persian scripts (e.g. `3.14`, `۱۲.۵`).\n  - **Timestamps**: Preserves clock times (e.g. `12:30`, `۱۴:۴۵`).\n  - **Technical Tokens**: Preserves version strings (e.g. `version=v2.0.1`, `Python 3.13.3`) and technical IDs (e.g. `ID-2026-0042`).\n  - **Code & Filenames**: Preserves technical file extensions (e.g. `test.py`, `script.min.js`).\n  - **Ellipses**: Preserves consecutive dots (`...`).\n\n### `smart_persian_spacing(text: str, preserve_urls: bool = True, preserve_quotes: bool = True) -> str`\nApplies contextual half-space (ZWNJ) normalization and spacing corrections around Persian prefixes (`می‌`, `نمی‌`, `بی‌`), suffixes (`‌ها`, `‌های`, `‌ترین`, `‌تر`, `‌ای`), punctuation marks, and quotation marks, with strict protection for URLs, email addresses, and quoted spans.\n\n---\n\n## Keyboard Layout & Collation\n\n### `correct_keyboard_layout(text: str, to: Literal[\"persian\", \"english\", \"auto\"] = \"persian\", preserve_mixed: bool = False) -> str`\nTranslates text mistyped under the wrong keyboard layout between Persian and English QWERTY:\n- `to=\"persian\"`: Converts English QWERTY keystrokes to Persian (e.g. `\"sghl\"` → `\"سلام\"`). Preserves already-correct Persian text.\n- `to=\"english\"`: Converts Persian keystrokes to English QWERTY (e.g. `\"اثممخ\"` → `\"hello\"`).\n- `to=\"auto\"`: Detects script dominance and converts to the opposite layout.\n- `preserve_mixed`: When `True`, avoids corrupting mixed alphanumeric codes or identifiers.\n\n### `expand_snippets(text: str, snippets: dict[str, str], word_boundary: bool = True) -> str`\nReplaces shorthand abbreviations and snippets with their expanded forms (e.g. `{\"ق.ظ\": \"قبل از ظهر\", \"ب.ظ\": \"بعد از ظهر\"}`). Uses regex word boundaries when `word_boundary=True`.\n\n### `persian_sort_key(s: str) -> tuple[int, ...]`\nGenerates a precomputed sorting key tuple respecting the official Persian alphabet collation order (`آابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی`), normalizing Arabic variants (`أ`, `إ`, `ٱ`, `ؤ`, `ئ`) into base Persian letters, placing ZWNJ before space, and ordering numbers before letters.\n\n### `persian_sorted(iterable: Iterable[T], *, reverse: bool = False) -> list[T]`\nSorts an iterable of strings using the optimized Persian collation key.\n\n---\n\n## Extraction & Conversion\n\n### `normalize_digits(text: str, to: Literal[\"persian\", \"english\", \"arabic\"] = \"persian\") -> str`\nConverts all digits across Latin, Persian, and Arabic-Indic Unicode blocks to a single uniform numeral system: `\"persian\"` (`۰-۹`), `\"english\"` (`0-9`), or `\"arabic\"` (`٠-٩`).\n\n### `words_to_number(text: str) -> int`\nHigh-performance parser converting Persian textual number expressions (e.g. `\"سی و دو هزار و پانصد\"`) into exact integers (`32500`). Supports negative numbers (`\"منفی پنجاه\"` → `-50`), compound scale multipliers (e.g. `\"هزار میلیارد\"` → `1000000000000`), and large magnitudes up to septillions.\n\n### `convert_numbers(text: str, to: Literal[\"persian\", \"english\"] = \"persian\") -> str`\nConverts numeric digits within arbitrary text between Persian (`۰-۹`) and English (`0-9`) numeral representations.\n\n### `slugify(text: str, separator: str = \"-\") -> str`\nGenerates clean, SEO-optimized URL slugs from Persian text with dictionary-backed transliteration:\n- Transliterates common words, prepositions, and technical terms (`پایتون` → `python`, `وردپرس` → `wordpress`, `در` → `dar`, `کتاب` → `ketab`).\n- Converts digits to ASCII.\n- Filters out special characters and collapses repeated separators.\n\n### `extract_mobiles(text: str) -> list[str]`\nExtracts and validates all unique Iranian mobile phone numbers found in unformatted text.\n\n### `extract_national_codes(text: str) -> list[str]`\nExtracts and validates all 10-digit Iranian National Codes satisfying the official civil registration checksum.\n\n---\n\n## Sensitive Data Masking\n\nAll masking functions validate `mask_char` (must be a single non-whitespace, non-control, non-digit character; otherwise `ValueError` is raised), treat whitespace-only inputs as `\"\"`, reject Unicode control/format characters (such as `\\n`, `\\r`, `\\x00`, `\\u200c`) before trimming, and apply conservative full masking when short or malformed inputs risk exposing sensitive characters.\n\n> **Security Scope:** Masking is designed for display and log redaction—not cryptographic encryption or irreversible anonymization.\n\n### `mask_mobile(phone: str, mask_char: str = \"*\") -> str`\nMasks the middle digits of valid Iranian mobile numbers accepted by `is_valid_mobile` (`09...`, `+989...`, `00989...`, `989...`, or bare `9XXXXXXXXX`, normalizing to `\"0912***6789\"`). Short, overlong, control-character, or invalid numbers—including 10-digit `\"0912345678\"`—are conservatively full-masked (`\"0912\"` → `\"****\"`, `\"0912345678\"` → `\"**********\"`).\n\n### `mask_card(card: str, mask_char: str = \"*\") -> str`\nMasks the middle digits of a 16-digit debit/credit card number (e.g. `\"6037991122334455\"` → `\"6037-99**-****-4455\"`). Verifies 16-digit numeric structure (not Luhn checksum validation); inputs with other lengths, control characters, or non-separator characters are fully masked (`\"6037\"` → `\"****\"`).\n\n### `mask_national_code(code: str, mask_char: str = \"*\") -> str`\nMasks the middle digits of an 8–10 digit Iranian National Code, zero-padding to 10 digits (e.g. `\"7730123452\"` → `\"773-****45-2\"`, `\"10123458\"` → `\"001-****45-8\"`). Verifies 8–10 digit numeric structure (not modulo-11 checksum validation); shorter, overlong, or control-character inputs are fully masked (`\"123456\"` → `\"******\"`).\n\n### `mask_email(email: str, mask_char: str = \"*\") -> str`\nMasks username characters in a structurally valid single-`@` email address while preserving valid multi-label/subdomains and Unicode IDN domains (e.g. `\"kamrani.exe@gmail.com\"` → `\"ka********e@gmail.com\"`, `\"a@example.com\"` → `\"a*@example.com\"`, `\"علی@مثال.ایران\"` → `\"عل***ی@مثال.ایران\"`). Performs structural local (`<= 64` chars) and domain-label (`<= 253` chars, labels `1..63` chars, alphabetic TLD `>= 2` chars, IDNA-valid) checks—not full RFC 5322 validation. Malformed `@` strings (such as `\"user@\"`, `\"@domain\"`, `\"a@b@c.com\"`, `\"alice@bad..com\"`, `\"alice@bad!domain.com\"`, `\"alice@-bad.com\"`, `\"alice@bad-.com\"`, `\"alice@localhost\"`, `\"alice@1.2.3.4\"`, internal whitespace, or control chars like `\\n`/`\\x00`) are masked as `\"***@***\"`. Plain `@`-less non-email strings without control chars are returned space-trimmed (`\"not-an-email\"`), while `@`-less strings with control chars are full-masked.\n\n",
    "headings": [
      {
        "id": "text-processing-api-parsikit-text",
        "text": "Text Processing API (parsikit.text)",
        "level": 1
      },
      {
        "id": "standardization-normalization",
        "text": "Standardization & Normalization",
        "level": 2
      },
      {
        "id": "standardizepersian-text-str-stripdiacriticsopt-bool-false-preservearabic-bool-false-str",
        "text": "standardizepersian(text: str, , stripdiacriticsopt: bool = False, preservearabic: bool = False) -> str",
        "level": 3
      },
      {
        "id": "stripdiacritics-text-str-str",
        "text": "stripdiacritics(text: str) -> str",
        "level": 3
      },
      {
        "id": "ispersian-text-str-bool",
        "text": "ispersian(text: str) -> bool",
        "level": 3
      },
      {
        "id": "cleantext-text-str-preservearabic-bool-false-str",
        "text": "cleantext(text: str, , preservearabic: bool = False) -> str",
        "level": 3
      },
      {
        "id": "normalizewhitespace-text-str-keepparagraphs-bool-true-str",
        "text": "normalizewhitespace(text: str, keepparagraphs: bool = True) -> str",
        "level": 3
      },
      {
        "id": "beautifypersianspacing-text-str-str",
        "text": "beautifypersianspacing(text: str) -> str",
        "level": 3
      },
      {
        "id": "smartpersianspacing-text-str-preserveurls-bool-true-preservequotes-bool-true-str",
        "text": "smartpersianspacing(text: str, preserveurls: bool = True, preservequotes: bool = True) -> str",
        "level": 3
      },
      {
        "id": "keyboard-layout-collation",
        "text": "Keyboard Layout & Collation",
        "level": 2
      },
      {
        "id": "correctkeyboardlayout-text-str-to-literal-persian-english-auto-persian-preservemixed-bool-false-str",
        "text": "correctkeyboardlayout(text: str, to: Literal[\"persian\", \"english\", \"auto\"] = \"persian\", preservemixed: bool = False) -> str",
        "level": 3
      },
      {
        "id": "expandsnippets-text-str-snippets-dict-str-str-wordboundary-bool-true-str",
        "text": "expandsnippets(text: str, snippets: dict[str, str], wordboundary: bool = True) -> str",
        "level": 3
      },
      {
        "id": "persiansortkey-s-str-tuple-int",
        "text": "persiansortkey(s: str) -> tuple[int, ...]",
        "level": 3
      },
      {
        "id": "persiansorted-iterable-iterable-t-reverse-bool-false-list-t",
        "text": "persiansorted(iterable: Iterable[T], , reverse: bool = False) -> list[T]",
        "level": 3
      },
      {
        "id": "extraction-conversion",
        "text": "Extraction & Conversion",
        "level": 2
      },
      {
        "id": "normalizedigits-text-str-to-literal-persian-english-arabic-persian-str",
        "text": "normalizedigits(text: str, to: Literal[\"persian\", \"english\", \"arabic\"] = \"persian\") -> str",
        "level": 3
      },
      {
        "id": "wordstonumber-text-str-int",
        "text": "wordstonumber(text: str) -> int",
        "level": 3
      },
      {
        "id": "convertnumbers-text-str-to-literal-persian-english-persian-str",
        "text": "convertnumbers(text: str, to: Literal[\"persian\", \"english\"] = \"persian\") -> str",
        "level": 3
      },
      {
        "id": "slugify-text-str-separator-str-str",
        "text": "slugify(text: str, separator: str = \"-\") -> str",
        "level": 3
      },
      {
        "id": "extractmobiles-text-str-list-str",
        "text": "extractmobiles(text: str) -> list[str]",
        "level": 3
      },
      {
        "id": "extractnationalcodes-text-str-list-str",
        "text": "extractnationalcodes(text: str) -> list[str]",
        "level": 3
      },
      {
        "id": "sensitive-data-masking",
        "text": "Sensitive Data Masking",
        "level": 2
      },
      {
        "id": "maskmobile-phone-str-maskchar-str-str",
        "text": "maskmobile(phone: str, maskchar: str = \"\") -> str",
        "level": 3
      },
      {
        "id": "maskcard-card-str-maskchar-str-str",
        "text": "maskcard(card: str, maskchar: str = \"\") -> str",
        "level": 3
      },
      {
        "id": "masknationalcode-code-str-maskchar-str-str",
        "text": "masknationalcode(code: str, maskchar: str = \"\") -> str",
        "level": 3
      },
      {
        "id": "maskemail-email-str-maskchar-str-str",
        "text": "maskemail(email: str, maskchar: str = \"\") -> str",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/en/api/text.md",
    "counterparts": {
      "fa": "api/text",
      "prs-af": "api/text",
      "tg": "api/text"
    },
    "counterpartSlug": "api/text"
  },
  {
    "id": "en-api-validators",
    "slug": "api/validators",
    "lang": "en",
    "category": "api",
    "title": "Validators API (parsikit.validators)",
    "summary": "Validates a 10-digit Iranian National Code using the official modulo-11 checksum formula. Rejects sequences of 10 identical digits when strict=True.",
    "content": "# Validators API (`parsikit.validators`)\n\n## Functions\n\n### `is_valid_national_code(code: str, strict: bool = True) -> bool`\nValidates a 10-digit Iranian National Code using the official modulo-11 checksum formula. Rejects sequences of 10 identical digits when `strict=True`.\n\n### `format_national_code(code: str) -> str`\nFormats a national code in the standard 3-6-1 format (`XXX-XXXXXX-X`).\n\n### `detect_national_code_location(code: str) -> dict | None`\nDetects the issuing province and city based on the first three digits of the national code.\n\n### `is_valid_mobile(phone: str) -> bool`\nValidates an Iranian mobile phone number across all licensed operators.\n\n### `normalize_mobile(phone: str, prefix: str = \"0\") -> str`\nNormalizes mobile numbers into standard national format (`09...`) or international format (`+989...`).\n\n### `detect_mobile_operator(phone: str) -> str | None`\nIdentifies the carrier operator name (`MCI`, `MTN`, `Rightel`, etc.).\n\n### `is_valid_landline(phone: str) -> bool`\nValidates Iranian landline numbers against official provincial area codes.\n\n### `detect_landline_province(phone: str) -> str | None`\nIdentifies the province of an Iranian landline phone number.\n\n### `is_valid_card_number(card: str) -> bool`\nValidates 16-digit bank card numbers using the Luhn algorithm.\n\n### `format_card_number(card: str, separator: str = \"-\") -> str`\nFormats a 16-digit card into four 4-digit groups.\n\n### `detect_bank_from_card(card: str) -> str | None`\nIdentifies the issuing bank based on the first 6 digits (IIN / BIN).\n\n### `is_valid_sheba(sheba: str) -> bool`\nValidates an Iranian IBAN (Sheba) using the ISO 7064 Mod 97-10 checksum algorithm.\n\n### `format_sheba(sheba: str, chunk_size: int = 4) -> str`\nFormats a Sheba string into readable 4-character blocks.\n\n### `detect_bank_from_sheba(sheba: str) -> str | None`\nDetects the bank name from the bank identifier code in the Sheba string.\n\n### `is_valid_postal_code(code: str) -> bool`\nValidates 10-digit Iranian postal codes.\n\n### `format_postal_code(code: str) -> str`\nFormats a postal code into the standard 5-5 layout (`XXXXX-XXXXX`).\n\n### `is_valid_corporate_id(corp_id: str) -> bool`\nValidates 11-digit legal entity corporate registration numbers.\n\n### `is_valid_bill_and_payment(bill_id: str, pay_id: str) -> bool`\nValidates utility bill IDs and payment IDs.\n\n### `extract_bill_details(bill_id: str, pay_id: str) -> dict`\nExtracts bill type, amount in Rials, and billing period.\n\n### `is_valid_plate(plate: str) -> bool`\nValidates Iranian vehicle license plate formats.\n\n### `parse_plate(plate: str) -> dict`\nParses license plate digits, middle letter, and provincial Iran code.\n\n### `detect(text: str) -> str | None`\nAutomatically detects the data type of the input string (`national_code`, `mobile`, `card`, `sheba`, `email`, `url`, `ip`).\n",
    "headings": [
      {
        "id": "validators-api-parsikit-validators",
        "text": "Validators API (parsikit.validators)",
        "level": 1
      },
      {
        "id": "functions",
        "text": "Functions",
        "level": 2
      },
      {
        "id": "isvalidnationalcode-code-str-strict-bool-true-bool",
        "text": "isvalidnationalcode(code: str, strict: bool = True) -> bool",
        "level": 3
      },
      {
        "id": "formatnationalcode-code-str-str",
        "text": "formatnationalcode(code: str) -> str",
        "level": 3
      },
      {
        "id": "detectnationalcodelocation-code-str-dict-none",
        "text": "detectnationalcodelocation(code: str) -> dict | None",
        "level": 3
      },
      {
        "id": "isvalidmobile-phone-str-bool",
        "text": "isvalidmobile(phone: str) -> bool",
        "level": 3
      },
      {
        "id": "normalizemobile-phone-str-prefix-str-0-str",
        "text": "normalizemobile(phone: str, prefix: str = \"0\") -> str",
        "level": 3
      },
      {
        "id": "detectmobileoperator-phone-str-str-none",
        "text": "detectmobileoperator(phone: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidlandline-phone-str-bool",
        "text": "isvalidlandline(phone: str) -> bool",
        "level": 3
      },
      {
        "id": "detectlandlineprovince-phone-str-str-none",
        "text": "detectlandlineprovince(phone: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidcardnumber-card-str-bool",
        "text": "isvalidcardnumber(card: str) -> bool",
        "level": 3
      },
      {
        "id": "formatcardnumber-card-str-separator-str-str",
        "text": "formatcardnumber(card: str, separator: str = \"-\") -> str",
        "level": 3
      },
      {
        "id": "detectbankfromcard-card-str-str-none",
        "text": "detectbankfromcard(card: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidsheba-sheba-str-bool",
        "text": "isvalidsheba(sheba: str) -> bool",
        "level": 3
      },
      {
        "id": "formatsheba-sheba-str-chunksize-int-4-str",
        "text": "formatsheba(sheba: str, chunksize: int = 4) -> str",
        "level": 3
      },
      {
        "id": "detectbankfromsheba-sheba-str-str-none",
        "text": "detectbankfromsheba(sheba: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidpostalcode-code-str-bool",
        "text": "isvalidpostalcode(code: str) -> bool",
        "level": 3
      },
      {
        "id": "formatpostalcode-code-str-str",
        "text": "formatpostalcode(code: str) -> str",
        "level": 3
      },
      {
        "id": "isvalidcorporateid-corpid-str-bool",
        "text": "isvalidcorporateid(corpid: str) -> bool",
        "level": 3
      },
      {
        "id": "isvalidbillandpayment-billid-str-payid-str-bool",
        "text": "isvalidbillandpayment(billid: str, payid: str) -> bool",
        "level": 3
      },
      {
        "id": "extractbilldetails-billid-str-payid-str-dict",
        "text": "extractbilldetails(billid: str, payid: str) -> dict",
        "level": 3
      },
      {
        "id": "isvalidplate-plate-str-bool",
        "text": "isvalidplate(plate: str) -> bool",
        "level": 3
      },
      {
        "id": "parseplate-plate-str-dict",
        "text": "parseplate(plate: str) -> dict",
        "level": 3
      },
      {
        "id": "detect-text-str-str-none",
        "text": "detect(text: str) -> str | None",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/en/api/validators.md",
    "counterparts": {
      "fa": "api/validators",
      "prs-af": "api/validators",
      "tg": "api/validators"
    },
    "counterpartSlug": "api/validators"
  },
  {
    "id": "en-faq",
    "slug": "faq",
    "lang": "en",
    "category": "getting-started",
    "title": "Frequently Asked Questions (FAQ)",
    "summary": "ParsiKit supports Python 3.10 and newer (including 3.10, 3.11, 3.12, and 3.13).",
    "content": "# Frequently Asked Questions (FAQ)\n\n### 1. Which Python versions does ParsiKit support?\nParsiKit supports Python **3.10 and newer** (including 3.10, 3.11, 3.12, and 3.13).\n\n---\n\n### 2. Does ParsiKit have external dependencies?\nNo. ParsiKit is 100% pure Python with zero mandatory external runtime dependencies. Optional integrations—such as `pydantic>=2.0` for model schemas or external GUI toolkits (`tkinter`, `CustomTkinter`, `PyQt5/6`, `PySide2/6`) for `bind_persian_input()`—are only needed when you use those integrations in your application.\n\n---\n\n### 3. How does ParsiKit differ from Hazm or PersianJS?\n- **Hazm** is focused on Natural Language Processing (NLP), part-of-speech tagging, and morphological analysis.\n- **ParsiKit** is a full software infrastructure library for real-world web applications, financial software, database normalization, national ID validation, and secure PII handling.\n\n---\n\n### 4. Is ParsiKit thread-safe?\nYes. Global configurations and the internal cache use Python's re-entrant locks (`threading.RLock`) to guarantee thread safety in multi-threaded application servers like Gunicorn and Uvicorn.\n\n---\n\n### 5. Does ParsiKit expose sensitive customer data in logs?\nNo. Validation exceptions (such as `InvalidCardNumberError`, `InvalidNationalCodeError`, `InvalidMobileError`, `InvalidShebaError`, and `InvalidPlateError`) mask sensitive values instead of printing raw PII, and domain models expose `.masked` (with safe full-masking fallbacks on malformed or short invalid inputs). Note that masking functions (`mask_*`) are designed for log and UI redaction—not cryptographic anonymization.\n\n---\n\n### 6. What is the software license?\nParsiKit is licensed under the permissive **MIT License**. You are free to use it in commercial, open-source, and private projects.\n",
    "headings": [
      {
        "id": "frequently-asked-questions-faq",
        "text": "Frequently Asked Questions (FAQ)",
        "level": 1
      },
      {
        "id": "1-which-python-versions-does-parsikit-support",
        "text": "1. Which Python versions does ParsiKit support?",
        "level": 3
      },
      {
        "id": "2-does-parsikit-have-external-dependencies",
        "text": "2. Does ParsiKit have external dependencies?",
        "level": 3
      },
      {
        "id": "3-how-does-parsikit-differ-from-hazm-or-persianjs",
        "text": "3. How does ParsiKit differ from Hazm or PersianJS?",
        "level": 3
      },
      {
        "id": "4-is-parsikit-thread-safe",
        "text": "4. Is ParsiKit thread-safe?",
        "level": 3
      },
      {
        "id": "5-does-parsikit-expose-sensitive-customer-data-in-logs",
        "text": "5. Does ParsiKit expose sensitive customer data in logs?",
        "level": 3
      },
      {
        "id": "6-what-is-the-software-license",
        "text": "6. What is the software license?",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/en/faq.md",
    "counterparts": {
      "fa": "faq",
      "prs-af": "faq",
      "tg": "faq"
    },
    "counterpartSlug": "faq"
  },
  {
    "id": "en-guides-forms_and_security",
    "slug": "guides/forms_and_security",
    "lang": "en",
    "category": "guides",
    "title": "Guide: Form Validation & Sensitive Data Security",
    "summary": "Handling Personally Identifiable Information (PII) such as national identification numbers, credit card numbers, and phone numbers requires strict security controls to prevent exposure in application logs, APM systems, a",
    "content": "# Guide: Form Validation & Sensitive Data Security\n\nHandling Personally Identifiable Information (PII) such as national identification numbers, credit card numbers, and phone numbers requires strict security controls to prevent exposure in application logs, APM systems, and customer service dashboards.\n\n---\n\n## 1. Input Sanitization Before Storage\n\nAlways sanitize text input from web forms before storing it in databases:\n\n```python\nimport parsikit\n\ndef sanitize_user_input(raw_full_name: str, raw_address: str):\n    return {\n        \"full_name\": parsikit.clean_text(raw_full_name),\n        \"address\": parsikit.beautify_persian_spacing(parsikit.clean_text(raw_address)),\n    }\n```\n\n---\n\n## 2. Preventing PII Leakage in Logs\n\nWhen logging user transactions, NEVER log raw card numbers or national codes. Use the `.masked` property or `mask_*` functions:\n\n```python\nimport logging\nimport parsikit\n\nlogger = logging.getLogger(\"payment\")\n\ndef process_payment(card_number_raw: str, national_code_raw: str):\n    card = parsikit.BankCard(card_number_raw)\n    nc = parsikit.NationalCode(national_code_raw)\n\n    # SECURE: Log only masked representations\n    logger.info(\n        \"Initiating payment for user (National Code: %s) using Card: %s (%s)\",\n        nc.masked,\n        card.masked,\n        card.bank[\"name\"] if card.bank else \"Unknown\",\n    )\n```\n\n---\n\n## 3. Safe Exception Handling\n\nExceptions like `InvalidCardNumberError`, `InvalidNationalCodeError`, `InvalidMobileError`, `InvalidShebaError`, and `InvalidPlateError` sanitize invalid inputs by default so raw secret numbers do not leak into stack traces or APM logs (with conservative full-masking on short or malformed inputs).\n\n> **Redaction & Validation Scope:** ParsiKit's `mask_*` helpers and `.masked` properties prevent casual PII exposure in logs and UI views; they are display/logging redaction utilities, not cryptographic encryption or anonymization. Note that `mask_card()` checks 16-digit structure (not Luhn), `mask_national_code()` checks 8–10 digit structure (not modulo-11), and `mask_email()` checks structural local/domain-label syntax (not full RFC 5322) while returning `\"***@***\"` on malformed domains or control characters; use validators/domain models (`BankCard`, `NationalCode`, `is_valid_*`) for strict validation.\n\n```python\nimport parsikit\n\ntry:\n    card = parsikit.BankCard(\"6037991122339999\")  # Invalid Luhn\nexcept parsikit.InvalidCardNumberError as exc:\n    # exc message is safe and contains no sensitive PII\n    logger.warning(\"Payment validation failed: %s\", exc)\n```\n",
    "headings": [
      {
        "id": "guide-form-validation-sensitive-data-security",
        "text": "Guide: Form Validation & Sensitive Data Security",
        "level": 1
      },
      {
        "id": "1-input-sanitization-before-storage",
        "text": "1. Input Sanitization Before Storage",
        "level": 2
      },
      {
        "id": "2-preventing-pii-leakage-in-logs",
        "text": "2. Preventing PII Leakage in Logs",
        "level": 2
      },
      {
        "id": "3-safe-exception-handling",
        "text": "3. Safe Exception Handling",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/guides/forms_and_security.md",
    "counterparts": {
      "fa": "guides/forms_and_security",
      "prs-af": "guides/forms_and_security",
      "tg": "guides/forms_and_security"
    },
    "counterpartSlug": "guides/forms_and_security"
  },
  {
    "id": "en-guides-gui_integration",
    "slug": "guides/gui_integration",
    "lang": "en",
    "category": "guides",
    "title": "Guide: Desktop GUI & Graphics Integration",
    "summary": "Rendering Persian text in desktop applications (Tkinter, PyQt, PySide, CustomTkinter) or graphics pipelines (Pillow / PIL, OpenCV, ReportLab) requires specific adaptations for cursive shaping and right-to-left bidirectio",
    "content": "# Guide: Desktop GUI & Graphics Integration\n\nRendering Persian text in desktop applications (Tkinter, PyQt, PySide, CustomTkinter) or graphics pipelines (Pillow / PIL, OpenCV, ReportLab) requires specific adaptations for cursive shaping and right-to-left bidirectional (BiDi) display.\n\n---\n\n## 1. Graphics Engines & Image Generation (Pillow / OpenCV)\n\nWithout shaping, Persian letters render disconnected from left-to-right. Use `reshape_for_graphics`:\n\n```python\nfrom PIL import Image, ImageDraw, ImageFont\nimport parsikit\n\n# Create a blank image\nimage = Image.new(\"RGB\", (600, 200), color=(255, 255, 255))\ndraw = ImageDraw.Draw(image)\n\n# Reshape Persian text (BiDi and cursive glyph joining)\ntext = \"سامانه هوشمند مدیریت اسناد پارسی\"\nreshaped = parsikit.reshape_for_graphics(text)\n\n# Render to canvas\n# font = ImageFont.truetype(\"Vazirmatn-Bold.ttf\", 32)\n# draw.text((50, 80), reshaped, font=font, fill=(0, 0, 0))\n```\n\n---\n\n## 2. Multi-Line Paragraphs (`reshape_paragraph_for_graphics`)\n\nFor multi-line text boxes in graphics rendering, wrap each line with consistent width:\n\n```python\nimport parsikit\n\nparagraph = (\n    \"کتابخانه پارسی‌کیت مجموعه‌ای از ابزارهای استانداردسازی و \"\n    \"اعتبارسنجی داده‌های فارسی برای توسعه‌دهندگان پایتون است.\"\n)\n\nwrapped = parsikit.reshape_paragraph_for_graphics(paragraph, max_chars_per_line=30)\n# Returns formatted lines ready for drawing\n```\n\n---\n\n## 3. Real-Time Typing Helper in Tkinter & CustomTkinter\n\nAutomatically normalize Persian text as the user types without cursor jumps:\n\n```python\nimport tkinter as tk\nimport parsikit\n\nroot = tk.Tk()\nroot.title(\"Smart Persian Input\")\n\nentry = tk.Entry(root, font=(\"Vazirmatn\", 14), width=35)\nentry.pack(padx=20, pady=20)\n\n# Bind smart Persian typing with cursor preservation, snippets, and shortcuts\nparsikit.bind_persian_input(\n    entry,\n    input_type=\"text\",\n    digit_style=\"persian\",\n    smart_spacing=True,\n    snippets={\"ق.ظ\": \"قبل از ظهر\", \"ب.ظ\": \"بعد از ظهر\"},\n    enable_shortcuts=True\n)\n\nroot.mainloop()\n```\n\n---\n\n## 4. PyQt & PySide Integration\n\n`bind_persian_input` seamlessly integrates with Qt's `QLineEdit`, `QTextEdit`, and `QPlainTextEdit`, including UTF-16 emoji offset translation and minimal-diff undo preservation:\n\n```python\nfrom PyQt6.QtWidgets import QApplication, QLineEdit, QVBoxLayout, QWidget\nimport parsikit\n\napp = QApplication([])\nwindow = QWidget()\nlayout = QVBoxLayout()\n\ncard_input = QLineEdit()\ncard_input.setPlaceholderText(\"Bank card number...\")\nparsikit.bind_persian_input(card_input, input_type=\"card_number\")\n\nlayout.addWidget(card_input)\nwindow.setLayout(layout)\nwindow.show()\napp.exec()\n```\n\nSupported `input_type` values are `\"text\"`, `\"national_code\"`, `\"card_number\"`, `\"postal_code\"`, and `\"sheba\"`.\n\n> **Optional Dependencies & Headless Testing:** ParsiKit bundles no GUI packages; install `tkinter`, `customtkinter` (`CTkEntry` / `CTkTextbox`), or Qt bindings (`PySide6`, `PyQt6`, `PySide2`, `PyQt5`) separately. In headless Linux/CI environments, run Qt tests with `QT_QPA_PLATFORM=offscreen`.\n\n---\n\n## 5. Clean Detachment (`unbind_persian_input`)\n\nTo disconnect ParsiKit live typing handlers when destroying or reusing widgets without removing your application's own event handlers:\n\n```python\nparsikit.unbind_persian_input(entry)\n```\n",
    "headings": [
      {
        "id": "guide-desktop-gui-graphics-integration",
        "text": "Guide: Desktop GUI & Graphics Integration",
        "level": 1
      },
      {
        "id": "1-graphics-engines-image-generation-pillow-opencv",
        "text": "1. Graphics Engines & Image Generation (Pillow / OpenCV)",
        "level": 2
      },
      {
        "id": "2-multi-line-paragraphs-reshapeparagraphforgraphics",
        "text": "2. Multi-Line Paragraphs (reshapeparagraphforgraphics)",
        "level": 2
      },
      {
        "id": "3-real-time-typing-helper-in-tkinter-customtkinter",
        "text": "3. Real-Time Typing Helper in Tkinter & CustomTkinter",
        "level": 2
      },
      {
        "id": "4-pyqt-pyside-integration",
        "text": "4. PyQt & PySide Integration",
        "level": 2
      },
      {
        "id": "5-clean-detachment-unbindpersianinput",
        "text": "5. Clean Detachment (unbindpersianinput)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/guides/gui_integration.md",
    "counterparts": {
      "fa": "guides/gui_integration",
      "prs-af": "guides/gui_integration",
      "tg": "guides/gui_integration"
    },
    "counterpartSlug": "guides/gui_integration"
  },
  {
    "id": "en-guides-web_backends",
    "slug": "guides/web_backends",
    "lang": "en",
    "category": "guides",
    "title": "Guide: Web Backends (FastAPI & Django Integration)",
    "summary": "This guide shows how to integrate ParsiKit into production web backends.",
    "content": "# Guide: Web Backends (FastAPI & Django Integration)\n\nThis guide shows how to integrate ParsiKit into production web backends.\n\n---\n\n## 1. FastAPI Integration\n\nBecause ParsiKit domain models natively support Pydantic v2 core schemas, you can declare them directly as request body or query parameter types.\n\n```python\nfrom fastapi import FastAPI, HTTPException\nimport parsikit\n\napp = FastAPI(title=\"Iranian E-Commerce API\")\n\nfrom pydantic import BaseModel\n\nclass CheckoutRequest(BaseModel):\n    customer_name: str\n    national_code: parsikit.NationalCode\n    mobile: parsikit.MobileNumber\n    sheba: parsikit.Sheba\n\n@app.post(\"/api/checkout\")\ndef checkout(payload: CheckoutRequest):\n    # Data is already guaranteed valid when execution reaches here!\n    return {\n        \"status\": \"success\",\n        \"customer\": parsikit.standardize_persian(payload.customer_name),\n        \"national_code_masked\": payload.national_code.masked,\n        \"mobile\": payload.mobile.to_national(),\n        \"bank\": payload.sheba.bank[\"name\"] if payload.sheba.bank else None,\n    }\n```\n\n---\n\n## 2. Django Model & Form Validation\n\nIn Django, use ParsiKit validators inside clean methods or custom model fields:\n\n```python\nfrom django.core.exceptions import ValidationError\nfrom django.db import models\nimport parsikit\n\nclass IranianNationalCodeField(models.CharField):\n    description = \"Iranian 10-digit National Code\"\n\n    def __init__(self, *args, **kwargs):\n        kwargs['max_length'] = 10\n        super().__init__(*args, **kwargs)\n\n    def validate(self, value, model_instance):\n        super().validate(value, model_instance)\n        if not parsikit.is_valid_national_code(value):\n            raise ValidationError(\n                f\"کد ملی وارد شده معتبر نمی‌باشد.\",\n                code=\"invalid_national_code\"\n            )\n```\n\n---\n\n## 3. Database Query Normalization Middleware\n\nTo ensure search queries match records in PostgreSQL or MySQL regardless of whether the user typed Arabic Yeh (`ي`) or Persian Yeh (`ی`):\n\n```python\ndef normalize_search_query(user_query: str) -> str:\n    clean = parsikit.standardize_persian(user_query, strip_diacritics_opt=True)\n    return clean\n```\n",
    "headings": [
      {
        "id": "guide-web-backends-fastapi-django-integration",
        "text": "Guide: Web Backends (FastAPI & Django Integration)",
        "level": 1
      },
      {
        "id": "1-fastapi-integration",
        "text": "1. FastAPI Integration",
        "level": 2
      },
      {
        "id": "2-django-model-form-validation",
        "text": "2. Django Model & Form Validation",
        "level": 2
      },
      {
        "id": "3-database-query-normalization-middleware",
        "text": "3. Database Query Normalization Middleware",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/guides/web_backends.md",
    "counterparts": {
      "fa": "guides/web_backends",
      "prs-af": "guides/web_backends",
      "tg": "guides/web_backends"
    },
    "counterpartSlug": "guides/web_backends"
  },
  {
    "id": "en-index",
    "slug": "index",
    "lang": "en",
    "category": "getting-started",
    "title": "ParsiKit Official Documentation (v3.3.4)",
    "summary": "Welcome to the official documentation for ParsiKit!",
    "content": "# ParsiKit Official Documentation (v3.3.4)\n\nWelcome to the official documentation for **ParsiKit**!  \nCreated and maintained by **Ali Kamrani (MRThugh)**, ParsiKit is a pure Python software infrastructure library designed for Persian and regional data standardization, validation algorithms, financial computations, multi-country calendar infrastructure, structured data extraction, graphical font reshaping, developer diagnostics, and sensitive data protection.\n\n---\n\n## What is ParsiKit?\n\nParsiKit solves standard challenges encountered when handling Persian text and regional data in Python:\n- **Multi-Country Calendar Engine (`parsikit.calendar`)**: Supports Iran (`IR`), Afghanistan (`AF`), and Tajikistan (`TJ`) with country-specific civil calendar systems (`iranian_solar_hijri`, `afghan_solar_hijri`, `gregorian`), astronomical equinox precision, official yearly overrides, O(1) indexed event queries, and decoupled localization.\n- **Universal Iranian Data Extractor (`parsikit.extraction`)**: Extracts mobiles, landlines, national codes, corporate IDs, bank cards, Sheba IBANs, postal codes, vehicle plates, and utility bills from unstructured text with exact offsets and masking.\n- **Text & Typography Standardization**: Converts Arabic letters (ي/ك/ة) to standard Persian glyphs, correctly positions Zero-Width Non-Joiners (ZWNJ) for prefixes (`می‌`) and suffixes (`‌ها`), eliminates redundant whitespace, and strips diacritics.\n- **Official National Validations**: Checks mathematical checksum algorithms for Iranian National Codes (modulo 11), 16-digit debit/credit card numbers (Luhn check), Sheba IBANs (ISO 7064 Mod 97-10), mobile phones, fixed landlines, corporate IDs, postal codes, bills, and vehicle plates.\n- **Numbers & Currencies**: Translates numerals between Persian, Arabic, and Latin scripts, converts huge numbers into Persian words, performs Rial and Toman conversions, computes VAT, and calculates loan installments.\n- **Astronomical Jalali Dates**: Bidirectional date conversions between Gregorian and Jalali calendars with leap year validation and relative-time humanization.\n- **Object-Oriented Domain Models**: Rich value objects (`PersianText`, `NationalCode`, `MobileNumber`, `BankCard`, `Sheba`, `VehiclePlate`) with instant validation, masked views, and native Pydantic v2 support.\n- **Security & Privacy**: Masking helpers (`mask_card`, `mask_mobile`, `mask_national_code`, `mask_email`) and sanitized exceptions to prevent PII exposure in logs and metrics.\n- **Zero External Dependencies**: Pure Python, zero compile steps, minimal memory footprint.\n\n---\n\n## What ParsiKit Does NOT Do\n\n1. **Identity Inquiries (Registration Office / Civil Registry)**:  \n   `is_valid_national_code` mathematically verifies length and checksum against the official algorithm. It does not call an online governmental web service to verify the person's identity or living status.\n2. **Bank Balance or Live Account Status**:  \n   `BankCard` and `Sheba` verify format, check digits, and issuer bank identity. They do not connect to banking APIs to check available balance or card blocking status.\n\n---\n\n## Documentation Navigation\n\n- 🚀 **[Installation](installation.md)** — Install via pip or from source.\n- ⚡ **[Quickstart](quickstart.md)** — Practical examples in 5 minutes.\n- 📚 **Step-by-Step Tutorials:**\n  - [Multi-Country Calendar Engine & Extraction](tutorials/calendar.md)\n  - [Text Processing & ZWNJ](tutorials/text_processing.md)\n  - [Validation & Checksums](tutorials/validation.md)\n  - [Numbers & Financial Operations](tutorials/numbers_and_currency.md)\n  - [Jalali Calendar & Humanized Time](tutorials/datetime.md)\n  - [Object-Oriented Models & Pydantic](tutorials/models.md)\n- 🛠 **Guides:**\n  - [Web Backends (FastAPI & Django)](guides/web_backends.md)\n  - [Forms & Security Best Practices](guides/forms_and_security.md)\n  - [GUI Integration (Tkinter, CustomTkinter, Graphics)](guides/gui_integration.md)\n- 📖 **[API Reference](api/index.md)** — Complete module and function reference.\n- 🔧 **[Troubleshooting](troubleshooting.md)** — Solutions to common issues.\n- ❓ **[FAQ](faq.md)** — Frequently Asked Questions.\n",
    "headings": [
      {
        "id": "parsikit-official-documentation-v3-3-4",
        "text": "ParsiKit Official Documentation (v3.3.4)",
        "level": 1
      },
      {
        "id": "what-is-parsikit",
        "text": "What is ParsiKit?",
        "level": 2
      },
      {
        "id": "what-parsikit-does-not-do",
        "text": "What ParsiKit Does NOT Do",
        "level": 2
      },
      {
        "id": "documentation-navigation",
        "text": "Documentation Navigation",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/index.md",
    "counterparts": {
      "fa": "index",
      "prs-af": "index",
      "tg": "index"
    },
    "counterpartSlug": "index"
  },
  {
    "id": "en-installation",
    "slug": "installation",
    "lang": "en",
    "category": "getting-started",
    "title": "Installation Guide",
    "summary": "ParsiKit requires Python 3.10 or higher. It has no external dependencies.",
    "content": "# Installation Guide\n\nParsiKit requires Python **3.10** or higher. It has no external dependencies.\n\n---\n\n## 1. Install via PyPI\n\n```bash\npip install parsikit\n```\n\nTo upgrade to the latest stable release:\n```bash\npip install --upgrade parsikit\n```\n\n---\n\n## 2. Install in Virtual Environments\n\n### Using `venv`\n```bash\npython3 -m venv .venv\nsource .venv/bin/activate  # On Windows: .venv\\Scripts\\activate\npip install parsikit\n```\n\n### Using Poetry\n```bash\npoetry add parsikit\n```\n\n### Using uv\n```bash\nuv pip install parsikit\n```\n\n---\n\n## 3. Install from Source\n\n```bash\ngit clone https://github.com/MRThugh/ParsiKit.git\ncd ParsiKit\npip install -e .\n```\n\n---\n\n## 4. Optional Extras & External GUI Toolkits\n\nParsiKit works with zero mandatory dependencies. Optional integrations work automatically when the corresponding external packages are installed:\n- **Pydantic v2 (`parsikit[pydantic]`)**: `pip install \"parsikit[pydantic]\"` for native schema validation with domain models.\n- **Desktop GUI Binding (`parsikit.gui`)**: `bind_persian_input()` integrates with external GUI toolkits (`tkinter`, `customtkinter`, `PySide6`, `PyQt6`, `PySide2`, or `PyQt5`) only when those packages are installed in your environment.\n\n---\n\n## 5. Verification\n\nRun the following command to verify installation:\n\n```bash\npython3 -c \"import parsikit; print('ParsiKit version:', parsikit.__version__)\"\n```\n\nExpected output: `ParsiKit version: 3.3.4`.\n",
    "headings": [
      {
        "id": "installation-guide",
        "text": "Installation Guide",
        "level": 1
      },
      {
        "id": "1-install-via-pypi",
        "text": "1. Install via PyPI",
        "level": 2
      },
      {
        "id": "2-install-in-virtual-environments",
        "text": "2. Install in Virtual Environments",
        "level": 2
      },
      {
        "id": "using-venv",
        "text": "Using venv",
        "level": 3
      },
      {
        "id": "using-poetry",
        "text": "Using Poetry",
        "level": 3
      },
      {
        "id": "using-uv",
        "text": "Using uv",
        "level": 3
      },
      {
        "id": "3-install-from-source",
        "text": "3. Install from Source",
        "level": 2
      },
      {
        "id": "4-optional-extras-external-gui-toolkits",
        "text": "4. Optional Extras & External GUI Toolkits",
        "level": 2
      },
      {
        "id": "5-verification",
        "text": "5. Verification",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/installation.md",
    "counterparts": {
      "fa": "installation",
      "prs-af": "installation",
      "tg": "installation"
    },
    "counterpartSlug": "installation"
  },
  {
    "id": "en-quickstart",
    "slug": "quickstart",
    "lang": "en",
    "category": "getting-started",
    "title": "ParsiKit Quickstart Guide",
    "summary": "Get up and running with ParsiKit in less than 5 minutes.",
    "content": "# ParsiKit Quickstart Guide\n\nGet up and running with ParsiKit in less than 5 minutes.\n\n---\n\n## 1. Text Normalization & Standardization\n\n```python\nimport parsikit\n\n# Fix Arabic letters and irregular spacing\nraw_text = \"ي كافيه كتاب ها رو برداري و بري\"\nclean_text = parsikit.standardize_persian(raw_text)\n\nprint(clean_text)\n# Output: ی کافیه کتاب‌ها رو برداری و بری\n```\n\n---\n\n## 2. Iranian National Code (کد ملی)\n\n```python\nimport parsikit\n\ncode = \"0010123458\"\nnc = parsikit.NationalCode(code)\n\nprint(nc.is_valid)   # True\nprint(nc.formatted)  # '001-012345-8'\nprint(nc.masked)     # '001-****45-8'\nprint(nc.location)   # {'province': 'تهران', 'city': 'تهران مرکزی'}\n```\n\n---\n\n## 3. Numbers & Currency\n\n```python\nimport parsikit\n\namount = 1500000\n\n# Format with Persian digits and separator\nformatted = parsikit.format_currency(amount, \"toman\", persian_digits=True)\nprint(formatted)\n# Output: ۱،۵۰۰،۰۰۰ تومان\n\n# Convert to written words\nwords = parsikit.number_to_words(amount)\nprint(f\"{words} تومان\")\n# Output: یک میلیون و پانصد هزار تومان\n```\n\n---\n\n## 4. Jalali Astronomical Dates\n\n```python\nimport parsikit\n\n# Convert Gregorian to Jalali\njy, jm, jd = parsikit.gregorian_to_jalali(2026, 7, 6)\nmonth_name = parsikit.get_jalali_month_name(jm)\nprint(f\"{jd} {month_name} {jy}\")\n# Output: 15 تیر 1405\n\n# Humanize relative time\nimport datetime\nfive_mins_ago = datetime.datetime.now() - datetime.timedelta(minutes=5)\nprint(parsikit.humanize_relative_time(five_mins_ago))\n# Output: ۵ دقیقه پیش\n```\n\n---\n\n## 5. Mobile Numbers & Bank Cards\n\n```python\nimport parsikit\n\n# Mobile number\nmobile = parsikit.MobileNumber(\"09123456789\")\nprint(mobile.to_international())  # '+989123456789'\nprint(mobile.operator)            # 'MCI'\nprint(mobile.masked)              # '0912***6789'\n\n# Bank card\ncard = parsikit.BankCard(\"6037991122334455\")\nprint(card.bank[\"name\"] if card.bank else None)  # 'بانک ملی ایران'\nprint(card.formatted)                            # '6037-9911-2233-4455'\nprint(card.masked)                               # '6037-99**-****-4455'\n```\n",
    "headings": [
      {
        "id": "parsikit-quickstart-guide",
        "text": "ParsiKit Quickstart Guide",
        "level": 1
      },
      {
        "id": "1-text-normalization-standardization",
        "text": "1. Text Normalization & Standardization",
        "level": 2
      },
      {
        "id": "2-iranian-national-code-کد-ملی",
        "text": "2. Iranian National Code (کد ملی)",
        "level": 2
      },
      {
        "id": "3-numbers-currency",
        "text": "3. Numbers & Currency",
        "level": 2
      },
      {
        "id": "4-jalali-astronomical-dates",
        "text": "4. Jalali Astronomical Dates",
        "level": 2
      },
      {
        "id": "5-mobile-numbers-bank-cards",
        "text": "5. Mobile Numbers & Bank Cards",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/quickstart.md",
    "counterparts": {
      "fa": "quickstart",
      "prs-af": "quickstart",
      "tg": "quickstart"
    },
    "counterpartSlug": "quickstart"
  },
  {
    "id": "en-troubleshooting",
    "slug": "troubleshooting",
    "lang": "en",
    "category": "getting-started",
    "title": "Troubleshooting Guide (English)",
    "summary": "Solutions to common issues encountered when using ParsiKit.",
    "content": "# Troubleshooting Guide (English)\n\nSolutions to common issues encountered when using ParsiKit.\n\n---\n\n## 1. SyntaxError in Python 3.10 / 3.11\n\n### Problem\nPrior to Python 3.12, backslashes inside f-string expressions were prohibited by the Python grammar (PEP 701). In ParsiKit v3.3.0, a line in `parsikit.dev.debug_text` triggered this syntax error on Python 3.10 and 3.11.\n\n### Solution\nThis issue was resolved in v3.3.1+ and current releases. Upgrade to the latest release:\n```bash\npip install --upgrade parsikit\n```\n\n---\n\n## 2. Garbled Characters in Console or Terminal\n\n### Problem\nTerminal does not default to UTF-8 output encoding, causing Persian characters to render as question marks or mojibake.\n\n### Solution\nEnsure UTF-8 encoding is enabled in your environment:\n\nLinux/macOS:\n```bash\nexport PYTHONIOENCODING=utf-8\n```\n\nWindows PowerShell:\n```powershell\n$env:PYTHONIOENCODING=\"utf-8\"\n[Console]::OutputEncoding = [System.Text.Encoding]::UTF8\n```\n\n---\n\n## 3. Disconnected or Reversed Persian in Pillow / OpenCV\n\n### Problem\n2D rendering engines render Persian characters disconnected from left-to-right because they lack cursive Arabic text shaping and Unicode Bidirectional (BiDi) algorithm support.\n\n### Solution\nUse `parsikit.reshape_for_graphics`:\n```python\nimport parsikit\n\nraw = \"پردازش تصویر\"\nreshaped = parsikit.reshape_for_graphics(raw)\n# Pass reshaped to draw.text(...)\n```\n\n---\n\n## 4. `InvalidNationalCodeError` on 10-Digit Inputs\n\n### Problem\nA 10-digit number may still be rejected if:\n1. It consists of 10 identical digits (e.g. `1111111111`).\n2. Its 10th digit does not match the modulo-11 checksum calculated from the first 9 digits.\n\n### Solution\nEnsure test fixtures use mathematically valid check digits (e.g. for prefix `001012345`, the valid check digit is `8`: `0010123458`).\n\n---\n\n## 5. One-Day Offset in Esfand or Jalali Leap Years\n\n### Problem\nIn the Solar Hijri calendar, leap years follow astronomical cycles (`1399` and `1403` are leap years with `30` days in Esfand; `1400` and `1404` are regular 365-day years).\n\n### Solution\nUse `is_jalali_leap` and `parsikit.calendar` which follow accurate astronomical boundaries:\n```python\nimport parsikit\n\nprint(parsikit.is_jalali_leap(1399))  # True\nprint(parsikit.is_jalali_leap(1400))  # False\nprint(parsikit.is_jalali_leap(1403))  # True\n```\n\n---\n\n## 6. Full Asterisk Output on Short or Malformed Masking Inputs\n\n### Question\nWhy do `mask_mobile(\"0912\")`, `mask_mobile(\"0912345678\")`, `mask_card(\"6037\")`, or `mask_email(\"alice@localhost\")` return full-masked placeholders (`****`, `**********`, `***@***`) instead of preserving partial values?\n\n### Answer\nBy design, masking helpers only preserve partial edges when the input matches valid structure lengths and safe syntax rules (e.g., 11-digit mobile `09XXXXXXXXX`, 16-digit bank card, 8–10-digit national code, or valid multi-label email domains without control characters). Invalid-length or malformed values—including 10-digit `\"0912345678\"` or single-label/malformed email domains such as `\"alice@localhost\"` and `\"alice@bad!domain.com\"`—are conservatively full-masked so sensitive data is not exposed in logs:\n```python\nimport parsikit\n\nprint(parsikit.mask_mobile(\"0912\"))             # '****'\nprint(parsikit.mask_mobile(\"0912345678\"))       # '**********'\nprint(parsikit.mask_card(\"6037\"))               # '****'\nprint(parsikit.mask_email(\"alice@localhost\"))   # '***@***'\n```\n\n---\n\n## 7. Missing GUI Toolkits or Headless Environment Errors\n\n### Problem\nImporting `tkinter`, `PySide6`, or `PyQt6` fails on minimal servers or CI containers without a display server (`DISPLAY`).\n\n### Solution\n- ParsiKit does not bundle GUI toolkits; install the optional toolkit your desktop app uses (`PySide6`, `PyQt6`, `customtkinter`, or OS `python3-tk`).\n- When testing Qt widgets with `bind_persian_input()` in headless Linux/CI environments, set `QT_QPA_PLATFORM=offscreen`.\n",
    "headings": [
      {
        "id": "troubleshooting-guide-english",
        "text": "Troubleshooting Guide (English)",
        "level": 1
      },
      {
        "id": "1-syntaxerror-in-python-3-10-3-11",
        "text": "1. SyntaxError in Python 3.10 / 3.11",
        "level": 2
      },
      {
        "id": "problem",
        "text": "Problem",
        "level": 3
      },
      {
        "id": "solution",
        "text": "Solution",
        "level": 3
      },
      {
        "id": "2-garbled-characters-in-console-or-terminal",
        "text": "2. Garbled Characters in Console or Terminal",
        "level": 2
      },
      {
        "id": "problem-2",
        "text": "Problem",
        "level": 3
      },
      {
        "id": "solution-2",
        "text": "Solution",
        "level": 3
      },
      {
        "id": "3-disconnected-or-reversed-persian-in-pillow-opencv",
        "text": "3. Disconnected or Reversed Persian in Pillow / OpenCV",
        "level": 2
      },
      {
        "id": "problem-3",
        "text": "Problem",
        "level": 3
      },
      {
        "id": "solution-3",
        "text": "Solution",
        "level": 3
      },
      {
        "id": "4-invalidnationalcodeerror-on-10-digit-inputs",
        "text": "4. InvalidNationalCodeError on 10-Digit Inputs",
        "level": 2
      },
      {
        "id": "problem-4",
        "text": "Problem",
        "level": 3
      },
      {
        "id": "solution-4",
        "text": "Solution",
        "level": 3
      },
      {
        "id": "5-one-day-offset-in-esfand-or-jalali-leap-years",
        "text": "5. One-Day Offset in Esfand or Jalali Leap Years",
        "level": 2
      },
      {
        "id": "problem-5",
        "text": "Problem",
        "level": 3
      },
      {
        "id": "solution-5",
        "text": "Solution",
        "level": 3
      },
      {
        "id": "6-full-asterisk-output-on-short-or-malformed-masking-inputs",
        "text": "6. Full Asterisk Output on Short or Malformed Masking Inputs",
        "level": 2
      },
      {
        "id": "question",
        "text": "Question",
        "level": 3
      },
      {
        "id": "answer",
        "text": "Answer",
        "level": 3
      },
      {
        "id": "7-missing-gui-toolkits-or-headless-environment-errors",
        "text": "7. Missing GUI Toolkits or Headless Environment Errors",
        "level": 2
      },
      {
        "id": "problem-6",
        "text": "Problem",
        "level": 3
      },
      {
        "id": "solution-6",
        "text": "Solution",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/en/troubleshooting.md",
    "counterparts": {
      "fa": "troubleshooting",
      "prs-af": "troubleshooting",
      "tg": "troubleshooting"
    },
    "counterpartSlug": "troubleshooting"
  },
  {
    "id": "en-tutorials-calendar",
    "slug": "tutorials/calendar",
    "lang": "en",
    "category": "tutorials",
    "title": "Tutorial: Multi-Country Calendar Engine & Data Extraction (v3.3.4)",
    "summary": "This tutorial walks through ParsiKit v3.3.4's Modular Calendar Engine (IR, AF, TJ) and Universal Iranian Data Extractor.",
    "content": "# Tutorial: Multi-Country Calendar Engine & Data Extraction (v3.3.4)\n\nThis tutorial walks through ParsiKit v3.3.4's **Modular Calendar Engine** (`IR`, `AF`, `TJ`) and **Universal Iranian Data Extractor**.\n\n---\n\n## 1. Working Across Iran, Afghanistan, and Tajikistan\n\nEach country uses its own civil calendar system, locale conventions, weekend rules, and holiday datasets:\n\n```python\nfrom parsikit import CalendarEngine\n\nir = CalendarEngine(\"IR\")  # Iranian Solar Hijri, fa-IR, Sat-Fri week\naf = CalendarEngine(\"AF\")  # Afghan Solar Hijri, fa-AF, Sat-Fri week\ntj = CalendarEngine(\"TJ\")  # Gregorian civil calendar, tg-TJ, Mon-Sun week\n\nprint(ir.format_date(1404, 1, 1, pattern=\"DD MMMM YYYY\"))  # ۰۱ فروردین ۱۴۰۴\nprint(af.format_date(1404, 1, 1, pattern=\"DD MMMM YYYY\"))  # ۰۱ حمل ۱۴۰۴\nprint(tj.format_date(2025, 3, 21, pattern=\"DD MMMM YYYY\")) # 21 март 2025\n```\n\nYou can also switch Afghanistan's Pashto locale (`ps-AF`) or Kabul meridian astronomy:\n\n```python\naf_kabul = CalendarEngine(\"AF\", locale=\"ps-AF\", afghan_mode=\"kabul_astronomical\")\nprint(af_kabul.to_gregorian(1408, 1, 1))  # 2029-03-21 (Kabul sunset/noon transition)\n```\n\n---\n\n## 2. Holidays, Workdays & Month Grids\n\n```python\n# Check working vs non-working holidays cleanly\nprint(\"IR 1404-01-01 non-working:\", ir.is_non_working_day(1404, 1, 1))  # True\nprint(\"TJ 2026-11-16 holiday:\", tj.is_holiday(2026, 11, 16))           # True (President's Day)\nprint(\"TJ 2026-11-16 non-working:\", tj.is_non_working_day(2026, 11, 16)) # False (working holiday)\n\n# Annual rest-day swaps in Tajikistan (2026 Resolution: Jan 2 rest <-> Jan 10 workday)\nprint(\"TJ 2026-01-02 (Fri) non-working:\", tj.is_non_working_day(2026, 1, 2))   # True\nprint(\"TJ 2026-01-10 (Sat) non-working:\", tj.is_non_working_day(2026, 1, 10))  # False (working day)\n\n# Explicit cross-calendar conversion (Tajikistan civil calendar is Gregorian)\nprint(\"2025-03-21 in Solar Hijri:\", tj.convert_date(2025, 3, 21, \"iranian_solar_hijri\"))\n\n# Confirmed vs. estimated lunar holidays (IR 1405-12-19 is estimated 2nd Eid al-Fitr)\nprint(\"IR 1405-04-03 official holiday:\", ir.is_holiday(1405, 4, 3))                        # True (Tasua)\nprint(\"IR 1405-12-19 confirmed holiday:\", ir.is_holiday(1405, 12, 19))                    # False (estimated)\nprint(\"IR 1405-12-19 with estimates:\", ir.is_holiday(1405, 12, 19, include_estimated=True)) # True\n\n# Count business days in Farvardin 1404\nworkdays = ir.count_workdays((1404, 1, 1), (1404, 1, 31))\nprint(\"Business days in Farvardin 1404:\", workdays)\n\n# Country-aligned month grid\ngrid = tj.get_month_grid(2025, 3)\nprint([h.short_name for h in grid.weekday_headers])  # ['Дш', 'Сш', 'Чш', 'Пш', 'Ҷм', 'Шб', 'Яш']\n```\n\n---\n\n## 3. Extracting Structured Data from Unstructured Persian Text\n\n```python\nfrom parsikit import extract_iranian_data\n\ntext = \"مشتری: موبایل ۰۹۱۲۳۴۵۶۷۸۹، کارت ۶۰۳۷-۹۹۱۱-۲۲۳۳-۴۴۵۵ و شبا IR062960000000100324200001\"\nmatches = extract_iranian_data(text, mask=True)\n\nfor item in matches:\n    assert text[item.start:item.end] == item.raw_value\n    print(item.type, item.normalized_value, item.masked_value)\n```\n",
    "headings": [
      {
        "id": "tutorial-multi-country-calendar-engine-data-extraction-v3-3-4",
        "text": "Tutorial: Multi-Country Calendar Engine & Data Extraction (v3.3.4)",
        "level": 1
      },
      {
        "id": "1-working-across-iran-afghanistan-and-tajikistan",
        "text": "1. Working Across Iran, Afghanistan, and Tajikistan",
        "level": 2
      },
      {
        "id": "2-holidays-workdays-month-grids",
        "text": "2. Holidays, Workdays & Month Grids",
        "level": 2
      },
      {
        "id": "3-extracting-structured-data-from-unstructured-persian-text",
        "text": "3. Extracting Structured Data from Unstructured Persian Text",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/tutorials/calendar.md",
    "counterparts": {
      "fa": "tutorials/calendar",
      "prs-af": "tutorials/calendar",
      "tg": "tutorials/calendar"
    },
    "counterpartSlug": "tutorials/calendar"
  },
  {
    "id": "en-tutorials-datetime",
    "slug": "tutorials/datetime",
    "lang": "en",
    "category": "tutorials",
    "title": "Tutorial: Jalali (Solar Hijri) Dates & Relative Time",
    "summary": "The Jalali calendar is the official solar astronomical calendar used in Iran and Afghanistan. ParsiKit provides pure-Python astronomical conversion algorithms with zero dependencies.",
    "content": "# Tutorial: Jalali (Solar Hijri) Dates & Relative Time\n\nThe Jalali calendar is the official solar astronomical calendar used in Iran and Afghanistan. ParsiKit provides pure-Python astronomical conversion algorithms with zero dependencies.\n\n---\n\n## 1. Gregorian to Jalali Conversion\n\n```python\nimport parsikit\n\n# Convert Gregorian date (Year, Month, Day)\njy, jm, jd = parsikit.gregorian_to_jalali(2026, 7, 6)\nprint(f\"Jalali date: {jy}/{jm:02d}/{jd:02d}\")\n# Output: Jalali date: 1405/04/15\n\n# Persian month name\nmonth_name = parsikit.get_jalali_month_name(jm)\nprint(f\"{jd} {month_name} {jy}\")\n# Output: 15 تیر 1405\n```\n\n---\n\n## 2. Jalali to Gregorian Conversion\n\n```python\nimport parsikit\n\n# Convert Jalali date back to Gregorian\ngy, gm, gd = parsikit.jalali_to_gregorian(1405, 4, 15)\nprint(f\"Gregorian date: {gy}-{gm:02d}-{gd:02d}\")\n# Output: Gregorian date: 2026-07-06\n```\n\n---\n\n## 3. Jalali Leap Years (سال کبیسه)\n\nIn the Jalali calendar, a normal year has 365 days (months 1-6 have 31 days, 7-11 have 30 days, and month 12 has 29 days). A leap year has 366 days, with month 12 (Esfand) having 30 days.\n\n```python\nimport parsikit\n\n# Check astronomical leap years\nprint(parsikit.is_jalali_leap(1399))  # True\nprint(parsikit.is_jalali_leap(1400))  # False\nprint(parsikit.is_jalali_leap(1403))  # True\nprint(parsikit.is_jalali_leap(1404))  # False\n```\n\n---\n\n## 4. Humanized Relative Time\n\nTurn timestamps or second offsets into natural Persian strings:\n\n```python\nimport datetime\nimport parsikit\n\nnow = datetime.datetime.now()\n\n# 5 minutes ago\nprint(parsikit.humanize_relative_time(-300))\n# Output: ۵ دقیقه پیش\n\n# 3 hours ago\nprint(parsikit.humanize_relative_time(-10800))\n# Output: ۴ ساعت پیش\n\n# In 2 days\nprint(parsikit.humanize_relative_time(2 * 86400))\n# Output: پس‌فردا\n```\n",
    "headings": [
      {
        "id": "tutorial-jalali-solar-hijri-dates-relative-time",
        "text": "Tutorial: Jalali (Solar Hijri) Dates & Relative Time",
        "level": 1
      },
      {
        "id": "1-gregorian-to-jalali-conversion",
        "text": "1. Gregorian to Jalali Conversion",
        "level": 2
      },
      {
        "id": "2-jalali-to-gregorian-conversion",
        "text": "2. Jalali to Gregorian Conversion",
        "level": 2
      },
      {
        "id": "3-jalali-leap-years-سال-کبیسه",
        "text": "3. Jalali Leap Years (سال کبیسه)",
        "level": 2
      },
      {
        "id": "4-humanized-relative-time",
        "text": "4. Humanized Relative Time",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/tutorials/datetime.md",
    "counterparts": {
      "fa": "tutorials/datetime",
      "prs-af": "tutorials/datetime",
      "tg": "tutorials/datetime"
    },
    "counterpartSlug": "tutorials/datetime"
  },
  {
    "id": "en-tutorials-models",
    "slug": "tutorials/models",
    "lang": "en",
    "category": "tutorials",
    "title": "Tutorial: Object-Oriented Domain Models",
    "summary": "ParsiKit provides rich domain value objects that wrap raw strings into structured, validated Python objects.",
    "content": "# Tutorial: Object-Oriented Domain Models\n\nParsiKit provides rich domain value objects that wrap raw strings into structured, validated Python objects.\n\n---\n\n## 1. Domain Models Overview\n\nEach model validates input on initialization and raises a structured exception if invalid:\n\n| Model | Target Data | Exception on Invalid Input |\n|---|---|---|\n| `NationalCode` | Iranian National Code (10 digits) | `InvalidNationalCodeError` |\n| `MobileNumber` | Iranian mobile phone numbers | `InvalidMobileError` |\n| `FixedLine` | Landline phones with province detection | `ValidationError` |\n| `BankCard` | 16-digit debit/credit card numbers | `InvalidCardNumberError` |\n| `Sheba` | Iranian IBAN numbers (24 digits + IR) | `InvalidShebaError` |\n| `VehiclePlate` | Automobile license plates | `InvalidPlateError` |\n| `PersianText` | Rich text with fluent transformations | `ValueError` (on non-str in Pydantic) |\n\n---\n\n## 2. Using NationalCode\n\n```python\nimport parsikit\n\nnc = parsikit.NationalCode(\"0010123458\")\n\n# String representation and duck typing\nprint(str(nc))        # '0010123458'\nprint(nc.formatted)   # '001-012345-8'\nprint(nc.masked)      # '001-****45-8' (safe for logs)\nprint(nc.location)    # {'province': 'تهران', 'city': 'تهران مرکزی'}\n```\n\n---\n\n## 3. Using MobileNumber\n\n```python\nimport parsikit\n\nm = parsikit.MobileNumber(\"+989123456789\")\n\nprint(m.to_national())       # '09123456789'\nprint(m.to_international())  # '+989123456789'\nprint(m.operator)            # 'MCI'\nprint(m.masked)              # '0912***6789'\n```\n\n---\n\n## 4. Using BankCard\n\n```python\nimport parsikit\n\ncard = parsikit.BankCard(\"6037991122334455\")\n\nprint(card.bank[\"name\"] if card.bank else None)  # 'بانک ملی ایران'\nprint(card.formatted)                            # '6037-9911-2233-4455'\nprint(card.masked)                               # '6037-99**-****-4455'\n```\n\n---\n\n## 5. Native Integration with Pydantic v2 & FastAPI\n\nParsiKit models implement `__get_pydantic_core_schema__`, allowing them to be used directly as field types in Pydantic schemas:\n\n```python\nfrom pydantic import BaseModel\nimport parsikit\n\nclass UserProfileSchema(BaseModel):\n    name: str\n    national_code: parsikit.NationalCode\n    phone: parsikit.MobileNumber\n    card: parsikit.BankCard\n\n# Automatic parsing and validation\nprofile = UserProfileSchema(\n    name=\"Ali Kamrani\",\n    national_code=\"0010123458\",\n    phone=\"09123456789\",\n    card=\"6037991122334455\",\n)\n\nprint(profile.model_dump())\n# All fields serialize cleanly to standard validated strings!\n\n# JSON serialization & deserialization (Pydantic v2)\nraw_json = profile.model_dump_json()\nrestored = UserProfileSchema.model_validate_json(raw_json)\nassert isinstance(restored.national_code, parsikit.NationalCode)\n```\n",
    "headings": [
      {
        "id": "tutorial-object-oriented-domain-models",
        "text": "Tutorial: Object-Oriented Domain Models",
        "level": 1
      },
      {
        "id": "1-domain-models-overview",
        "text": "1. Domain Models Overview",
        "level": 2
      },
      {
        "id": "2-using-nationalcode",
        "text": "2. Using NationalCode",
        "level": 2
      },
      {
        "id": "3-using-mobilenumber",
        "text": "3. Using MobileNumber",
        "level": 2
      },
      {
        "id": "4-using-bankcard",
        "text": "4. Using BankCard",
        "level": 2
      },
      {
        "id": "5-native-integration-with-pydantic-v2-fastapi",
        "text": "5. Native Integration with Pydantic v2 & FastAPI",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/tutorials/models.md",
    "counterparts": {
      "fa": "tutorials/models",
      "prs-af": "tutorials/models",
      "tg": "tutorials/models"
    },
    "counterpartSlug": "tutorials/models"
  },
  {
    "id": "en-tutorials-numbers_and_currency",
    "slug": "tutorials/numbers_and_currency",
    "lang": "en",
    "category": "tutorials",
    "title": "Tutorial: Persian Numbers & Financial Calculations",
    "summary": "This tutorial demonstrates script digit conversion, writing numbers in Persian words, currency formatting, and loan calculations.",
    "content": "# Tutorial: Persian Numbers & Financial Calculations\n\nThis tutorial demonstrates script digit conversion, writing numbers in Persian words, currency formatting, and loan calculations.\n\n---\n\n## 1. Digit Script Conversions\n\nConvert numbers between Persian (`۰-۹`), Arabic (`٠-٩`), and English/Latin (`0-9`):\n\n```python\nimport parsikit\n\n# English to Persian\nprint(parsikit.english_to_persian(\"User ID: 1042\"))\n# 'User ID: ۱۰۴۲'\n\n# Persian/Arabic to English\nprint(parsikit.persian_to_english(\"مبلغ: ۲۵۰۰۰ ریال\"))\n# 'مبلغ: 25000 ریال'\n```\n\n---\n\n## 2. Converting Numbers to Written Words\n\nTurn numbers into natural Persian words with high performance (cached):\n\n```python\nimport parsikit\n\nprint(parsikit.number_to_words(0))\n# 'صفر'\n\nprint(parsikit.number_to_words(1250000))\n# 'یک میلیون و دویست و پنجاه هزار'\n\nprint(parsikit.number_to_words(-42))\n# 'منفی چهل و دو'\n```\n\n---\n\n## 3. Currency Transformations (Rial & Toman)\n\n```python\nimport parsikit\n\n# Rial to Toman (divide by 10)\nprint(parsikit.rial_to_toman(500000))  # 50000\n\n# Toman to Rial (multiply by 10)\nprint(parsikit.toman_to_rial(50000))   # 500000\n\n# Formatted currency string\nprint(parsikit.format_currency(12500000, \"toman\", persian_digits=True))\n# '۱۲،۵۰۰،۰۰۰ تومان'\n\n# Full written currency\nprint(parsikit.format_currency_to_words(12500000, \"toman\"))\n# 'دوازده میلیون و پانصد هزار تومان'\n```\n\n---\n\n## 4. Invoicing & VAT (ارزش افزوده)\n\nCalculate VAT according to the configured tax rate (default: 10%):\n\n```python\nimport parsikit\n\ninvoice = parsikit.add_tax_and_toll(10000000)\nprint(f\"Base: {invoice['original_amount']:,}\")\nprint(f\"VAT ({invoice['tax_rate']*100}%): {invoice['tax_amount']:,}\")\nprint(f\"Total: {invoice['total_amount']:,}\")\n```\n\n---\n\n## 5. Loan Installments (محاسبه اقساط)\n\nCalculate monthly installment payments and total interest using the official Central Bank formula:\n\n```python\nimport parsikit\n\n# 100,000,000 Toman loan at 23% interest for 24 months\nloan = parsikit.calculate_installments(100_000_000, 23.0, 24)\n\nprint(\"Monthly installment:\", loan['monthly_installment'])\nprint(\"Total payment:\", loan['total_payment'])\nprint(\"Total interest:\", loan['total_interest'])\n```\n",
    "headings": [
      {
        "id": "tutorial-persian-numbers-financial-calculations",
        "text": "Tutorial: Persian Numbers & Financial Calculations",
        "level": 1
      },
      {
        "id": "1-digit-script-conversions",
        "text": "1. Digit Script Conversions",
        "level": 2
      },
      {
        "id": "2-converting-numbers-to-written-words",
        "text": "2. Converting Numbers to Written Words",
        "level": 2
      },
      {
        "id": "3-currency-transformations-rial-toman",
        "text": "3. Currency Transformations (Rial & Toman)",
        "level": 2
      },
      {
        "id": "4-invoicing-vat-ارزش-افزوده",
        "text": "4. Invoicing & VAT (ارزش افزوده)",
        "level": 2
      },
      {
        "id": "5-loan-installments-محاسبه-اقساط",
        "text": "5. Loan Installments (محاسبه اقساط)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/tutorials/numbers_and_currency.md",
    "counterparts": {
      "fa": "tutorials/numbers_and_currency",
      "prs-af": "tutorials/numbers_and_currency",
      "tg": "tutorials/numbers_and_currency"
    },
    "counterpartSlug": "tutorials/numbers_and_currency"
  },
  {
    "id": "en-tutorials-text_processing",
    "slug": "tutorials/text_processing",
    "lang": "en",
    "category": "tutorials",
    "title": "Tutorial: Persian Text Processing & Standardization",
    "summary": "Handling Persian text in software requires handling distinct Unicode quirks: Arabic character substitution, Zero-Width Non-Joiner (ZWNJ) boundaries, diacritic marks, and mixed digit scripts.",
    "content": "# Tutorial: Persian Text Processing & Standardization\n\nHandling Persian text in software requires handling distinct Unicode quirks: Arabic character substitution, Zero-Width Non-Joiner (ZWNJ) boundaries, diacritic marks, and mixed digit scripts.\n\n---\n\n## 1. Character Standardization\n\nUsers frequently enter Arabic letterforms from mismatched keyboard layouts:\n- Arabic Yeh (`ي` / `\\u064A`) instead of Persian Yeh (`ی` / `\\u06CC`)\n- Arabic Kaf (`ك` / `\\u0643`) instead of Persian Keheh (`ک` / `\\u06A9`)\n- Arabic Teh Marbuta (`ة` / `\\u0629`)\n\n`standardize_persian` unifies these into canonical Persian characters:\n\n```python\nimport parsikit\n\ndirty = \"اين يك متن پيچيده با كدملي است.\"\nclean = parsikit.standardize_persian(dirty)\nprint(clean)\n# 'این یک متن پیچیده با کدملي است.'\n```\n\n---\n\n## 2. Zero-Width Non-Joiner (ZWNJ / نیم‌فاصله)\n\nIn Persian grammar, verbal prefixes (`می‌`, `نمی‌`) and grammatical suffixes (`‌ها`, `‌ترین`, `‌مند`) require a half-space (ZWNJ, `\\u200C`) rather than a full ASCII space.\n\n```python\nimport parsikit\n\nraw = \"کتاب ها می روند و بر می گردند\"\nclean = parsikit.standardize_persian(raw)\nprint(clean)\n# 'کتاب‌ها می‌روند و برمی‌گردند'\n```\n\n---\n\n## 3. Stripping Diacritics (اعراب‌زدایی)\n\nDiacritics (َ ِ ُ ً ٍ ٌ ّ ْ) can interfere with database searching and full-text index lookups:\n\n```python\nimport parsikit\n\nvowelized = \"سَلامٌ عَلَیکُم وَ رَحمَةُ الله\"\nclean = parsikit.strip_diacritics(vowelized)\nprint(clean)\n# 'سلام علیکم و رحمة الله'\n```\n\n---\n\n## 4. Converting Mistyped English Keyboards\n\nWhen a user types on an English keyboard layout while intending to type Persian:\n\n```python\nimport parsikit\n\nmistyped = \"sghl phgaj,k ],ji?\"\npersian = parsikit.correct_keyboard_layout(mistyped)\nprint(persian)\n# 'سلام حالتون چطوره؟'\n```\n\n---\n\n## 5. SEO URL Slug Generation (`slugify`)\n\nParsiKit includes an intelligent Persian transliteration dictionary to turn Persian article titles into readable Finglish slugs:\n\n```python\nimport parsikit\n\ntitle = \"معرفی نسخه جدید پارسی کیت\"\nslug = parsikit.slugify(title)\nprint(slug)\n# 'moarefi-neskheh-jadid-parsi-kit'\n```\n\n---\n\n## 6. Sensitive Data Masking\n\nFor display and logging redaction (non-cryptographic), ParsiKit provides conservative masking helpers:\n\n```python\nprint(parsikit.mask_mobile(\"09123456789\"))         # '0912***6789'\nprint(parsikit.mask_mobile(\"0912345678\"))          # '**********' (invalid 10-digit input is fully masked)\nprint(parsikit.mask_card(\"6037991122334455\"))      # '6037-99**-****-4455'\nprint(parsikit.mask_national_code(\"7730123452\"))   # '773-****45-2'\nprint(parsikit.mask_email(\"kamrani.exe@gmail.com\")) # 'ka********e@gmail.com'\n```\n\n",
    "headings": [
      {
        "id": "tutorial-persian-text-processing-standardization",
        "text": "Tutorial: Persian Text Processing & Standardization",
        "level": 1
      },
      {
        "id": "1-character-standardization",
        "text": "1. Character Standardization",
        "level": 2
      },
      {
        "id": "2-zero-width-non-joiner-zwnj-نیم-فاصله",
        "text": "2. Zero-Width Non-Joiner (ZWNJ / نیم‌فاصله)",
        "level": 2
      },
      {
        "id": "3-stripping-diacritics-اعراب-زدایی",
        "text": "3. Stripping Diacritics (اعراب‌زدایی)",
        "level": 2
      },
      {
        "id": "4-converting-mistyped-english-keyboards",
        "text": "4. Converting Mistyped English Keyboards",
        "level": 2
      },
      {
        "id": "5-seo-url-slug-generation-slugify",
        "text": "5. SEO URL Slug Generation (slugify)",
        "level": 2
      },
      {
        "id": "6-sensitive-data-masking",
        "text": "6. Sensitive Data Masking",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/en/tutorials/text_processing.md",
    "counterparts": {
      "fa": "tutorials/text_processing",
      "prs-af": "tutorials/text_processing",
      "tg": "tutorials/text_processing"
    },
    "counterpartSlug": "tutorials/text_processing"
  },
  {
    "id": "en-tutorials-validation",
    "slug": "tutorials/validation",
    "lang": "en",
    "category": "tutorials",
    "title": "Tutorial: National Identifiers & Format Validation",
    "summary": "ParsiKit provides validation engines for all major Iranian public identification standards.",
    "content": "# Tutorial: National Identifiers & Format Validation\n\nParsiKit provides validation engines for all major Iranian public identification standards.\n\n---\n\n## 1. Iranian National Code (کد ملی)\n\nThe Iranian National Code is a 10-digit number where the 10th digit is a checksum computed modulo 11 with weights from 10 down to 2.\n\n```python\nimport parsikit\n\n# Verification\nprint(parsikit.is_valid_national_code(\"0010123458\"))  # True\nprint(parsikit.is_valid_national_code(\"1111111111\"))  # False (repeated digits)\nprint(parsikit.is_valid_national_code(\"0010123451\"))  # False (invalid checksum)\n\n# Formatting\nprint(parsikit.format_national_code(\"0010123458\"))    # '001-012345-8'\n\n# Origin detection\nprint(parsikit.detect_national_code_location(\"0010123458\"))\n# {'province': 'تهران', 'city': 'تهران مرکزی'}\n```\n\n---\n\n## 2. Iranian Mobile Numbers (شماره موبایل)\n\nSupports standard 11-digit Iranian mobile numbers across MCI (Hamrah-e Aval), Irancell (MTN), Rightel, Shatel Mobile, and enterprise virtual operators:\n\n```python\nimport parsikit\n\nphone = \"+989123456789\"\nprint(parsikit.is_valid_mobile(phone))           # True\nprint(parsikit.normalize_mobile(phone, \"0\"))     # '09123456789'\nprint(parsikit.detect_mobile_operator(phone))    # 'MCI'\n```\n\n---\n\n## 3. Bank Cards & Sheba IBANs\n\n### 16-Digit Debit Cards (کارت بانکی شتاب)\nUses the Luhn algorithm (mod-10 double-add-double) and matches issuer bank codes:\n\n```python\nimport parsikit\n\ncard = \"6037991122334455\"\nprint(parsikit.is_valid_card_number(card))       # True\nprint(parsikit.format_card_number(card))         # '6037-9911-2233-4455'\nprint(parsikit.detect_bank_from_card(card))      # 'بانک ملی ایران'\n```\n\n### Sheba (شناسه بانکی ایران - IBAN)\nEvaluates 24-digit Iranian IBAN numbers according to ISO 7064 Mod 97-10:\n\n```python\nimport parsikit\n\nsheba = \"IR120170000000123456789012\"\nprint(parsikit.is_valid_sheba(sheba))             # True\nprint(parsikit.detect_bank_from_sheba(sheba))     # 'بانک ملی ایران'\n```\n\n---\n\n## 4. Postal Codes & Utility Bills\n\n### Postal Code (کد پستی)\nValidates 10-digit codes against postal layout rules (no 0 or 2 in certain positions) and formats as 5-5:\n\n```python\nimport parsikit\n\nprint(parsikit.is_valid_postal_code(\"1417466191\"))  # True\nprint(parsikit.format_postal_code(\"1417466191\"))    # '14174-66191'\n```\n\n### Utility Bills (شناسه قبض و پرداخت)\nChecks electricity, water, gas, and telephone bills and calculates payable amounts:\n\n```python\nimport parsikit\n\nbill_id = \"982765410123\"\npay_id = \"12500345\"\n# Verifies check digits and parses bill metadata\n```\n",
    "headings": [
      {
        "id": "tutorial-national-identifiers-format-validation",
        "text": "Tutorial: National Identifiers & Format Validation",
        "level": 1
      },
      {
        "id": "1-iranian-national-code-کد-ملی",
        "text": "1. Iranian National Code (کد ملی)",
        "level": 2
      },
      {
        "id": "2-iranian-mobile-numbers-شماره-موبایل",
        "text": "2. Iranian Mobile Numbers (شماره موبایل)",
        "level": 2
      },
      {
        "id": "3-bank-cards-sheba-ibans",
        "text": "3. Bank Cards & Sheba IBANs",
        "level": 2
      },
      {
        "id": "16-digit-debit-cards-کارت-بانکی-شتاب",
        "text": "16-Digit Debit Cards (کارت بانکی شتاب)",
        "level": 3
      },
      {
        "id": "sheba-شناسه-بانکی-ایران-iban",
        "text": "Sheba (شناسه بانکی ایران - IBAN)",
        "level": 3
      },
      {
        "id": "4-postal-codes-utility-bills",
        "text": "4. Postal Codes & Utility Bills",
        "level": 2
      },
      {
        "id": "postal-code-کد-پستی",
        "text": "Postal Code (کد پستی)",
        "level": 3
      },
      {
        "id": "utility-bills-شناسه-قبض-و-پرداخت",
        "text": "Utility Bills (شناسه قبض و پرداخت)",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/en/tutorials/validation.md",
    "counterparts": {
      "fa": "tutorials/validation",
      "prs-af": "tutorials/validation",
      "tg": "tutorials/validation"
    },
    "counterpartSlug": "tutorials/validation"
  },
  {
    "id": "prs-af-api-cache",
    "slug": "api/cache",
    "lang": "prs-af",
    "category": "api",
    "title": "مرجع ماژول کش (parsikit.cache)",
    "summary": "زیرساخت حافظه‌ی موقت (کاشه / Cache) پرشتاب و مصئون در برابر ریسمان‌های همزمان (Thread-safe) جهت بهینه‌سازی محاسبات سنگین ریاضی و متنی.",
    "content": "# مرجع ماژول کش (`parsikit.cache`)\n\nزیرساخت حافظه‌ی موقت (کاشه / Cache) پرشتاب و مصئون در برابر ریسمان‌های همزمان (Thread-safe) جهت بهینه‌سازی محاسبات سنگین ریاضی و متنی.\n\n---\n\n## بررسی کلی\n\nماژول `parsikit.cache` سازوکار ذخیره‌سازی موقت در حافظه (In-Memory LRU) را فراهم می‌آورد که توسط توابع سنگین مانند `parsikit.number.number_to_words` مورد استفاده قرار می‌گیرد.\n\n---\n\n## صنف‌ها (Classes)\n\n### `ThreadSafeLRUCache`\n\n```python\nclass ThreadSafeLRUCache:\n    def __init__(self, maxsize: int = 1024) -> None\n```\n\nیک ساختار سبک ذخیره‌سازی موقت که توسط قفل بازورود `threading.RLock` محافظت می‌شود تا بدون ایجاد قفل‌شدگی متقابل (Deadlock)، دسترسی همزمان و بازگشتی امن را تضمین نماید.\n\n#### شروط ظرفیت (Capacity Rules)\n- `maxsize` باید یک عدد صحیح (`int`) باشد. در غیر این صورت استثنای `TypeError` پرتاب می‌شود.\n- `maxsize >= 0`. مقادیر منفی استثنای `ValueError` ایجاد می‌کنند.\n- `maxsize == 0`: در حالت بدون ذخیره‌سازی عمل می‌نماید.\n\n#### متدها و خصوصیات\n- **`get(key: Any, default: Any = None) -> Any`**: بازیابی مقدار از کش و به‌روزرسانی موقعیت کلید به عنوان تازه‌ترین مورد مصرف‌شده (MRU).\n- **`set(key: Any, value: Any) -> None`**: افزودن یا به‌روزرسانی مقدار در کش با اخراج قدیمی‌ترین مورد در صورت پر بودن ظرفیت.\n- **`clear() -> None`**: پاک‌سازی تمامی اطلاعات ذخیره‌شده و بازنشانی آمارها.\n- **`pop(key: Any, default: Any = ...) -> Any`**: حذف و بازگرداندن مقدار مرتبط با کلید.\n- **`keys_order`**: لستی از کلیدهای ذخیره‌شده از قدیمی‌ترین تا تازه‌ترین.\n- **`__len__()` و `__contains__(key)`**: شمارش تعداد اقلام و بررسی وجود کلید در کش.\n\n---\n\n## دیکوریتورها (Decorators)\n\n### `@memoize`\n\n```python\ndef memoize(maxsize: int = 1024) -> Callable[[Callable[..., _T]], Callable[..., _T]]\n```\n\nدیکوریتوری که خروجی توابع را با استفاده از یک نمونه اختصاصی `ThreadSafeLRUCache` ذخیره می‌سازد.\n\n#### ویژگی‌ها\n- **احترام به تنظیمات عمومی**: تابع متغیر `parsikit.config.enable_cache` را بررسی کرده و در صورت غیرفعال بودن، مستقیماً تابع اصلی را فراخوانی می‌کند.\n- **امنیت ریسمانی**: تضمین امنیت در برنامه‌های چندریسمانی با استفاده از `threading.RLock`.\n- **مدیریت آرگومان‌های Unhashable**: در صورت دریافت ورودی‌هایی که قابلیت هش شدن ندارند (مانند لست یا دیکشنری)، فراخوانی به صورت عادی اجرا شده و بدون پرتاب خطای `TypeError` عمل می‌کند.\n- **متدهای کنترلی اضافه شده به تابع**:\n  - `func.cache`: ارجاع مستقیم به شیء کش.\n  - `func.cache_clear()`: پاک‌سازی کش و بازنشانی آمار.\n  - `func.cache_info()`: بازگرداندن تاپل `CacheInfo(hits, misses, maxsize, currsize)`.\n\n#### نمونه کد کاربردی\n\n```python\nimport parsikit\nfrom parsikit.cache import memoize\n\n@memoize(maxsize=512)\ndef compute_complex_financials(base_amount: int, tier: str = \"standard\") -> int:\n    # محاسبات سنگین ریاضی\n    return base_amount * 2\n\nres1 = compute_complex_financials(1000000, tier=\"A\")\nres2 = compute_complex_financials(1000000, tier=\"A\")  # فورا از حافظه کش بازگردانده می‌شود\nassert res1 == res2\n\ninfo = compute_complex_financials.cache_info()\nprint(f\"Hits: {info.hits}, Misses: {info.misses}\")\n```\n",
    "headings": [
      {
        "id": "مرجع-ماژول-کش-parsikit-cache",
        "text": "مرجع ماژول کش (parsikit.cache)",
        "level": 1
      },
      {
        "id": "بررسی-کلی",
        "text": "بررسی کلی",
        "level": 2
      },
      {
        "id": "صنف-ها-classes",
        "text": "صنف‌ها (Classes)",
        "level": 2
      },
      {
        "id": "threadsafelrucache",
        "text": "ThreadSafeLRUCache",
        "level": 3
      },
      {
        "id": "دیکوریتورها-decorators",
        "text": "دیکوریتورها (Decorators)",
        "level": 2
      },
      {
        "id": "memoize",
        "text": "@memoize",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/prs-af/api/cache.md",
    "counterparts": {
      "fa": "api/cache",
      "en": "api/cache",
      "tg": "api/cache"
    },
    "counterpartSlug": "api/cache"
  },
  {
    "id": "prs-af-api-calendar",
    "slug": "api/calendar",
    "lang": "prs-af",
    "category": "api",
    "title": "parsikit.calendar — موتور تقویم ماژولار چندکشوری",
    "summary": "بخش parsikit.calendar در نگارش ParsiKit v3.3.3 اضافه شده است و یک زیرساخت خالص پایتونی بدون وابستگی‌های بیرونی برای تقویم‌های منطقه ارائه می‌نماید. این سیستم محاسبات نجومی، پروفایل کشورها، قواعد تکرار رویدادها، اصلاحیه‌ه",
    "content": "# `parsikit.calendar` — موتور تقویم ماژولار چندکشوری\n\nبخش `parsikit.calendar` در نگارش **ParsiKit v3.3.3** اضافه شده است و یک زیرساخت خالص پایتونی بدون وابستگی‌های بیرونی برای تقویم‌های منطقه ارائه می‌نماید. این سیستم محاسبات نجومی، پروفایل کشورها، قواعد تکرار رویدادها، اصلاحیه‌های رسمی سالانه، نمایه‌سازی $O(1)$ و بومی‌سازی را کاملاً از هم تفکیک می‌کند.\n\n---\n\n## پروفایل‌های رسمی کشورها\n\n| کشور | کود ISO | تقویم رسمی | زبان پیش‌فرض | آغاز هفته | رخصتی پایان هفته |\n|---|---|---|---|---|---|\n| **افغانستان** | `AF` | `afghan_solar_hijri` | `fa-AF` (پشتیبانی از `ps-AF`) | شنبه (`5`) | جمعه (`4`) |\n| **ایران** | `IR` | `iranian_solar_hijri` | `fa-IR` | شنبه (`5`) | جمعه (`4`) |\n| **تاجیکستان** | `TJ` | `gregorian` | `tg-TJ` | دوشنبه (`0`) | شنبه و یکشنبه (`5, 6`) |\n\n---\n\n## ایجاد و تنظیم `CalendarEngine`\n\n```python\nfrom parsikit.calendar import CalendarEngine\n\naf = CalendarEngine(\"AF\")\naf_kabul = CalendarEngine(\"AF\", locale=\"ps-AF\", afghan_mode=\"kabul_astronomical\")\nir = CalendarEngine(\"IR\")\ntj = CalendarEngine(\"TJ\")\n```\n\n### پارامترهای ورودی\n- `country`: کود کشور (`\"AF\"`, `\"IR\"`, `\"TJ\"`). برای کود نامعتبر `InvalidCountryError` صادر می‌گردد.\n- `locale`: زبان نمایش (`\"en\"`, `\"fa-AF\"`, `\"ps-AF\"`, `\"fa-IR\"`, `\"tg-TJ\"`).\n- `afghan_mode`: روش سنجش آغاز سال هجری شمسی در افغانستان (`\"standard\"`، `\"kabul_astronomical\"` مطابق با نصف‌النهار کابل `69.1833° E`، یا `\"arithmetic_33\"`).\n- `lunar_method`: روش برآورد تقویم قمری (`\"tabular_civil\"` یا `\"tabular_kuwaiti\"`) برای مناسبت‌هایی که هنوز اعلام رسمی برای آن‌ها ثبت نگردیده است.\n\n---\n\n## متدهای کلیدی\n\n- **تبدیل و اعتبارسنجی تاریخ:** `today()`، `to_gregorian()`، `from_gregorian()`، `convert_date()`، `is_valid_date()`، `is_leap_year()`\n- **فراداده و قالب‌بندی:** `get_weekday()`، `get_month_info()`، `get_year_info()`، `format_date()`\n- **جستجوی مناسبت‌ها و رخصتی‌ها:** `get_day_summary(..., include_estimated=False)`، `get_events(..., include_estimated=False)`، `get_year_events()`، `get_holidays(..., include_estimated=False)`، `get_events_by_category()`\n- **روزهای کاری و جدول ماهانه:** `is_holiday(..., include_estimated=False)`، `is_non_working_day(..., include_estimated=False)`، `count_workdays(..., include_estimated=False)`، `get_upcoming_events(..., include_estimated=False)`، `get_month(..., include_estimated=False)`، `get_month_grid(..., include_estimated=False)`، `get_week(..., include_estimated=False)`\n- **اعتبارسنجی دیتاست:** `validate_datasets(raise_on_error=False)`\n\n---\n\n## دقت نجومی، سطح اعتبار، منطقه زمانی و اولویت قواعد\n\n1. **محاسبه `today()` بر بنیاد منطقه زمانی کشور:** متد `CalendarEngine.today()` زمان حال جهانی را به منطقه زمانی رسمی همان کشور (`Asia/Kabul`، `Asia/Tehran`، `Asia/Dushanbe`) با پشتیبان قطعی تفاضل UTC تبدیل می‌کند و وابسته به ساعت محلی سرور نیست.\n2. **توضیح حالت‌های تقویم افغانستان و ایران:** حالت `standard` یک قراردادی فنی هم‌راستا با CLDR/ICU (اعتدال بهاری در `52.5° E` برای `۱۲۵۰–۱۵۵۰` هجری شمسی و بورکوفسکی در بیرون آن) است و به عنوان فرمان انحصاری دولتی ادعا نمی‌شود. حالت `kabul_astronomical` اعتدال بهاری را در نصف‌النهار کابل (`69.1833° E`) می‌سنجد و در سال‌های مرزی مانند `۱۳۷۵`، `۱۳۷۹` و `۱۴۰۸ هجری شمسی` یک روز با `standard` تفاوت دارد؛ حالت `arithmetic_33` نیز چرخه ۳۳‌ساله با مبنای `۹۷۹` است که در `۱۵۰۳` با `standard` متفاوت است. در ایران بازه `۱۳۰۰–۱۵۰۰` با جدول دانشگاه تهران تطبیق داده شده و بازه‌های `۱۱۷۸–۱۲۴۹` و `۱۵۵۱–۱۶۳۳` از الگوریتم بورکوفسکی (۱۹۹۶) کار می‌گیرند.\n3. **تفکیک مناسبت‌های قطعی و تخمینی (`include_estimated`):** محاسبات ریاضی تقویم هجری قمری هیچ‌گاه برچسب `official` نمی‌گیرند و با وضعیت `estimated` یا `provisional` ثبت می‌شوند. در حالت پیش‌فرض (`include_estimated=False`)، متدهای رخصتی و روز کاری (`is_holiday()`، `is_non_working_day()`، `count_workdays()`، `get_holidays()` و فیلترهای رخصتی) تنها مناسبت‌های تأییدشده (`official` یا `calculated`) را رخصتی حساب می‌کنند، در حالی که `get_events()` خام همچنان مناسبت‌های تخمینی را نمایش می‌دهد.\n4. **اولویت روز کاری و تاریخ اعتبار قانونی در تاجیکستان:** اولویت تعیین روز غیرکاری عبارت است از: (۱) جابجایی روز کاری، (۲) رخصتی انتقالی، (۳) رخصتی هفته، (۴) رخصتی رسمی غیرکاری، (۵) رخصتی تخمینی در صورت `include_estimated=True`. در تاجیکستان `effective_from` سال نخستین اجرای قانونی مناسبت است (مثلاً ۱۱ جنوری از `۲۰۲۶`، ۲۱ اپریل از `۲۰۲۶` و ۷ جون از `۲۰۲۷`) و انتقال روزهای کاری (`workdays.json`) فهرست `get_holidays()` را تغییر نمی‌دهد.\n",
    "headings": [
      {
        "id": "parsikit-calendar-موتور-تقویم-ماژولار-چندکشوری",
        "text": "parsikit.calendar — موتور تقویم ماژولار چندکشوری",
        "level": 1
      },
      {
        "id": "پروفایل-های-رسمی-کشورها",
        "text": "پروفایل‌های رسمی کشورها",
        "level": 2
      },
      {
        "id": "ایجاد-و-تنظیم-calendarengine",
        "text": "ایجاد و تنظیم CalendarEngine",
        "level": 2
      },
      {
        "id": "پارامترهای-ورودی",
        "text": "پارامترهای ورودی",
        "level": 3
      },
      {
        "id": "متدهای-کلیدی",
        "text": "متدهای کلیدی",
        "level": 2
      },
      {
        "id": "دقت-نجومی،-سطح-اعتبار،-منطقه-زمانی-و-اولویت-قواعد",
        "text": "دقت نجومی، سطح اعتبار، منطقه زمانی و اولویت قواعد",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/api/calendar.md",
    "counterparts": {
      "fa": "api/calendar",
      "en": "api/calendar",
      "tg": "api/calendar"
    },
    "counterpartSlug": "api/calendar"
  },
  {
    "id": "prs-af-api-datetime",
    "slug": "api/datetime",
    "lang": "prs-af",
    "category": "api",
    "title": "مرجع ماژول تاریخ و زمان (parsikit.datetime)",
    "summary": "توابع تبدیل تقویم‌های هجری شمسی و میلادی، سنجش سال کبیسه و بیان زمان نسبی:",
    "content": "# مرجع ماژول تاریخ و زمان (`parsikit.datetime`)\n\nتوابع تبدیل تقویم‌های هجری شمسی و میلادی، سنجش سال کبیسه و بیان زمان نسبی:\n\n---\n\n## توابع عمومی\n\n### `gregorian_to_jalali(gy: int, gm: int, gd: int) -> tuple[int, int, int]`\nتبدیل تاریخ میلادی (سال، ماه، روز) به تاریخ هجری شمسی (جلالی) با دقت محاسباتی نجومی. ورودی‌های ماه (۱ تا ۱۲) و روز (۱ تا ۳۱) اعتبارسنجی شده و در صورت عدم تطابق `ValueError` صادر می‌شود.\n\n### `jalali_to_gregorian(jy: int, jm: int, jd: int) -> tuple[int, int, int]`\nتبدیل تاریخ هجری شمسی (سال، ماه، روز) به معادل میلادی با ارزیابی محدوده‌ی معتبر ماه و روز.\n\n### `is_jalali_leap(jy: int) -> bool`\nبررسی ۳۶۶ روزه بودن (سال کبیسه) در گاهشماری هجری شمسی.\n\n### `get_jalali_month_name(month: int) -> str`\nبازگرداندن نام ماه هجری شمسی بر اساس شماره‌ی ماه (۱ تا ۱۲).\n\n### `format_jalali(jy: int, jm: int, jd: int, pattern: str = \"YYYY/MM/DD\", *, persian_digits: bool = False) -> str`\nقالب‌بندی تاریخ هجری شمسی با استفاده از الگوی ورودی (با گزینه‌ی `persian_digits=True` جهت درج ارقام به رسم‌الخط فارسی).\n\n### `humanize_relative_time(dt_or_seconds, reference=None) -> str`\nتبدیل تفاوت زمانی یا شیء `datetime` به عبارت متنی طبیعی همراه با ارقام فارسی (مانند `'هم‌اکنون'`, `'۱۵ دقیقه پیش'`, `'دیروز'`, `'در ۲ ساعت آینده'`).\n",
    "headings": [
      {
        "id": "مرجع-ماژول-تاریخ-و-زمان-parsikit-datetime",
        "text": "مرجع ماژول تاریخ و زمان (parsikit.datetime)",
        "level": 1
      },
      {
        "id": "توابع-عمومی",
        "text": "توابع عمومی",
        "level": 2
      },
      {
        "id": "gregoriantojalali-gy-int-gm-int-gd-int-tuple-int-int-int",
        "text": "gregoriantojalali(gy: int, gm: int, gd: int) -> tuple[int, int, int]",
        "level": 3
      },
      {
        "id": "jalalitogregorian-jy-int-jm-int-jd-int-tuple-int-int-int",
        "text": "jalalitogregorian(jy: int, jm: int, jd: int) -> tuple[int, int, int]",
        "level": 3
      },
      {
        "id": "isjalalileap-jy-int-bool",
        "text": "isjalalileap(jy: int) -> bool",
        "level": 3
      },
      {
        "id": "getjalalimonthname-month-int-str",
        "text": "getjalalimonthname(month: int) -> str",
        "level": 3
      },
      {
        "id": "formatjalali-jy-int-jm-int-jd-int-pattern-str-yyyy-mm-dd-persiandigits-bool-false-str",
        "text": "formatjalali(jy: int, jm: int, jd: int, pattern: str = \"YYYY/MM/DD\", , persiandigits: bool = False) -> str",
        "level": 3
      },
      {
        "id": "humanizerelativetime-dtorseconds-reference-none-str",
        "text": "humanizerelativetime(dtorseconds, reference=None) -> str",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/prs-af/api/datetime.md",
    "counterparts": {
      "fa": "api/datetime",
      "en": "api/datetime",
      "tg": "api/datetime"
    },
    "counterpartSlug": "api/datetime"
  },
  {
    "id": "prs-af-api-dev_and_gui",
    "slug": "api/dev_and_gui",
    "lang": "prs-af",
    "category": "api",
    "title": "مرجع ماژول‌های عیب‌یابی و واسط گرافیکی (parsikit.dev, parsikit.gui)",
    "summary": "قالب‌بندی هوشمند متن که اثر کاراکترهای با پهنای صفر (نیم‌فاصله، اعراب) را خنثی ساخته و تراز ستون‌ها را بر اساس پهنای دیداری روی صفحه محاسبه می‌کند. از نشانه‌های :fa و :p برای تبدیل خودکار ارقام پشتیبانی می‌نماید.",
    "content": "# مرجع ماژول‌های عیب‌یابی و واسط گرافیکی (`parsikit.dev`, `parsikit.gui`)\n\n---\n\n## تراز دیداری و عیب‌یابی متن (`parsikit.dev`)\n\n### `pformat(template: str, *args, **kwargs) -> str`\nقالب‌بندی هوشمند متن که اثر کاراکترهای با پهنای صفر (نیم‌فاصله، اعراب) را خنثی ساخته و تراز ستون‌ها را بر اساس پهنای دیداری روی صفحه محاسبه می‌کند. از نشانه‌های `:fa` و `:p` برای تبدیل خودکار ارقام پشتیبانی می‌نماید.\n\n### `persian_fstring(template: str, **kwargs) -> str`\nارزیابی رشته‌های قالب‌بندی‌شده با استخراج خودکار متغیرهای اسکوپ پیرامونی و اعمال تراز دیداری.\n\n### `inspect_text(text: str) -> dict`\nتحلیل موشگافانه‌ی متن و ارائه‌ی گزارش آماری از تعداد حروف، نیم‌فاصله‌ها، حروف عربی و وضعیت ارقام همراه با رهنمودهای پیشنهادی.\n\n### `debug_text(text: str) -> None`\nچاپ گزارش ساختاریافته و رنگه در خروجی ترمینال با رعایت استانداردهای `NO_COLOR`، `FORCE_COLOR`، ترمینال ویندوز (`WT_SESSION`) و ConEmu.\n\n### `validate_batch(items: list, model_class, silent: bool = False) -> dict`\nاعتبارسنجی همزمان دسته‌ای از اقلام خام بر اساس یکی از مودل‌های دامنه‌ی پارسی‌کیت و گزارش موارد معتبر و نامعتبر.\n\n---\n\n## بازآرایی و مدیریت ورودی گرافیکی (`parsikit.reshaper`, `parsikit.gui`)\n\n### `reshape_for_graphics(text: str, reverse: bool = True) -> str`\nبازآرایی حروف متصل و معکوس‌سازی ترتیب کلمات جهت رندر صحیح در موتورهای ۲بعدی فاقد HarfBuzz (مانند Pillow, Pygame, OpenCV).\n\n### `reshape_paragraph_for_graphics(text: str, max_chars_per_line: int, reverse: bool = True) -> list[str]`\nشکستن و بازآرایی پاراگراف‌های طولانی به سطرهای متناسب جهت رسم در کادر تصویر.\n\n### `bind_persian_input(widget, input_type: Literal[\"text\", \"national_code\", \"card_number\", \"postal_code\", \"sheba\"] = \"text\", *, digit_style: Literal[\"persian\", \"english\", \"native\", \"none\"] | None = None, smart_spacing: bool = False, snippets: dict[str, str] | None = None, enable_shortcuts: bool = False) -> None`\nاتصال مدیریت تایپ زنده به فیلدهای ورودی کتابخانه‌های گرافیکی:\n- **ابزارهای پشتیبانی‌شده (وابستگی‌های اختیاری بیرونی)**:\n  - جعبه‌های ورودی Tkinter (`tk.Entry`, `ttk.Entry`, `tk.Text`)\n  - ابزارهای CustomTkinter (`ctk.CTkEntry`, `ctk.CTkTextbox`)\n  - فریم‌ورک Qt (`QLineEdit`, `QTextEdit`, `QPlainTextEdit` در PyQt5, PyQt6, PySide2, PySide6)\n  - *یادداشت:* کتابخانه‌های گرافیکی هم‌راه پارسی‌کیت نصب نمی‌شوند و به‌گونه‌ی جداگانه نصب می‌گردند.\n- **حفظ هوشمندانه‌ی موقعیت کرسر و انتخاب متن**:\n  - جلوگیری از پرش کرسر به انتهای سطر با الگوریتم `SequenceMatcher` و تبدیل دقیق شاخص‌های UTF-16 در Qt.\n  - حفظ رویدادهای قبلی برنامه در Tkinter (`add=\"+\"`)، نادیده‌گیری میانبرهای `Ctrl`/`Alt` و کلیدهای تغییر زبان کیبورد و حفظ تاریخچه‌ی Undo با ویرایش کمینه.\n- **پارامترها**:\n  - `input_type`: نوع ورودی شامل `\"text\"`, `\"national_code\"`, `\"card_number\"`, `\"postal_code\"`, یا `\"sheba\"`.\n  - `digit_style`: سبک تبدیل ارقام (`None`, `\"persian\"`, `\"english\"`, `\"native\"`, یا `\"none\"`).\n  - `smart_spacing`: فعال‌سازی اصلاح خودکار نیم‌فاصله با حفظ فاصله‌های در حال تایپ.\n  - `snippets`: دیکشنری میانبرهای متنی.\n  - `enable_shortcuts`: پیش‌فرض `False`؛ در صورت `True` میانبر `Shift+Space` را فعال می‌سازد.\n\n### `unbind_persian_input(widget) -> None`\nقطع مصئون ارتباط کنترل‌کننده‌های پارسی‌کیت (به‌شمول جداسازی `QShortcut` در Qt) بدون آسیب به هندلرهای دیگر برنامه یا ویجت‌های تخریب‌شده.\n",
    "headings": [
      {
        "id": "مرجع-ماژول-های-عیب-یابی-و-واسط-گرافیکی-parsikit-dev-parsikit-gui",
        "text": "مرجع ماژول‌های عیب‌یابی و واسط گرافیکی (parsikit.dev, parsikit.gui)",
        "level": 1
      },
      {
        "id": "تراز-دیداری-و-عیب-یابی-متن-parsikit-dev",
        "text": "تراز دیداری و عیب‌یابی متن (parsikit.dev)",
        "level": 2
      },
      {
        "id": "pformat-template-str-args-kwargs-str",
        "text": "pformat(template: str, args, kwargs) -> str",
        "level": 3
      },
      {
        "id": "persianfstring-template-str-kwargs-str",
        "text": "persianfstring(template: str, kwargs) -> str",
        "level": 3
      },
      {
        "id": "inspecttext-text-str-dict",
        "text": "inspecttext(text: str) -> dict",
        "level": 3
      },
      {
        "id": "debugtext-text-str-none",
        "text": "debugtext(text: str) -> None",
        "level": 3
      },
      {
        "id": "validatebatch-items-list-modelclass-silent-bool-false-dict",
        "text": "validatebatch(items: list, modelclass, silent: bool = False) -> dict",
        "level": 3
      },
      {
        "id": "بازآرایی-و-مدیریت-ورودی-گرافیکی-parsikit-reshaper-parsikit-gui",
        "text": "بازآرایی و مدیریت ورودی گرافیکی (parsikit.reshaper, parsikit.gui)",
        "level": 2
      },
      {
        "id": "reshapeforgraphics-text-str-reverse-bool-true-str",
        "text": "reshapeforgraphics(text: str, reverse: bool = True) -> str",
        "level": 3
      },
      {
        "id": "reshapeparagraphforgraphics-text-str-maxcharsperline-int-reverse-bool-true-list-str",
        "text": "reshapeparagraphforgraphics(text: str, maxcharsperline: int, reverse: bool = True) -> list[str]",
        "level": 3
      },
      {
        "id": "bindpersianinput-widget-inputtype-literal-text-nationalcode-cardnumber-postalcode-sheba-text-digitstyle-literal-persian-english-native-none-none-none-smartspacing-bool-false-snippets-dict-str-str-none-none-enableshortcuts-bool-false-none",
        "text": "bindpersianinput(widget, inputtype: Literal[\"text\", \"nationalcode\", \"cardnumber\", \"postalcode\", \"sheba\"] = \"text\", , digitstyle: Literal[\"persian\", \"english\", \"native\", \"none\"] | None = None, smartspacing: bool = False, snippets: dict[str, str] | None = None, enableshortcuts: bool = False) -> None",
        "level": 3
      },
      {
        "id": "unbindpersianinput-widget-none",
        "text": "unbindpersianinput(widget) -> None",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/prs-af/api/dev_and_gui.md",
    "counterparts": {
      "fa": "api/dev_and_gui",
      "en": "api/dev_and_gui",
      "tg": "api/dev_and_gui"
    },
    "counterpartSlug": "api/dev_and_gui"
  },
  {
    "id": "prs-af-api-extraction",
    "slug": "api/extraction",
    "lang": "prs-af",
    "category": "api",
    "title": "parsikit.extraction — استخراج‌گر همه‌جانبه‌ی داده‌های ایرانی",
    "summary": "ماژول parsikit.extraction متن‌های غیرساختاریافته‌ی فارسی، عربی و انگلیسی را جهت یافتن و استخراج شناسه‌های معیاری ایرانی تحلیل می‌نماید و مستقیماً از توابع اعتبارسنجی parsikit.validators و ابزارهای پوشاندن parsikit.text ا",
    "content": "# `parsikit.extraction` — استخراج‌گر همه‌جانبه‌ی داده‌های ایرانی\n\nماژول `parsikit.extraction` متن‌های غیرساختاریافته‌ی فارسی، عربی و انگلیسی را جهت یافتن و استخراج شناسه‌های معیاری ایرانی تحلیل می‌نماید و مستقیماً از توابع اعتبارسنجی `parsikit.validators` و ابزارهای پوشاندن `parsikit.text` استفاده می‌کند.\n\n---\n\n## انواع داده‌های پشتیبانی‌شده (`IranianEntityType`)\n\n| نوع داده | توضیح | اعتبارسنجی پایه |\n|---|---|---|\n| `\"mobile\"` | شماره مبایل ایرانی (`09...`, `+989...`, `00989...`) | `is_valid_mobile` |\n| `\"landline\"` | تلفون ثابت با کود ساحه (`021...`, `+9821...`) | `is_valid_landline` |\n| `\"national_code\"` | کود ملی ۱۰ رقمی | `is_valid_national_code` |\n| `\"corporate_id\"` | شناسه‌ی ملی ۱۱ رقمی شرکت‌ها | `is_valid_corporate_id` |\n| `\"bank_card\"` | شماره کارت ۱۶ رقمی بانکی با چک‌سام لان | `is_valid_card_number` |\n| `\"sheba\"` | شماره شبا ۲۶ کاراکتری (`IR...`) | `is_valid_sheba` |\n| `\"postal_code\"` | کود پستی ۱۰ رقمی | `is_valid_postal_code` |\n| `\"vehicle_plate\"` | نمبر پلیت ملی موتر | `parse_plate` |\n| `\"bill\"` | شناسه‌ی قبض و پرداخت | `is_valid_bill_and_payment` |\n\n---\n\n## روش استفاده\n\n```python\nfrom parsikit.extraction import extract_iranian_data\n\nmatches = extract_iranian_data(\n    text,\n    types=None,            # لیست انواع مشخص برای استخراج\n    include_invalid=False, # شامل ساختن موارد با چک‌سام نادرست\n    deduplicate=True,      # حذف موارد تکراری\n    mask=False,            # ساخت خودکار masked_value\n)\n```\n\n---\n\n## فیلدهای `ExtractedMatch`\n\n- `type`: نوع شناسه‌ی استخراج‌شده\n- `raw_value`: رشته‌ی اصلی استخراج‌شده از متن (`text[start:end]`)\n- `normalized_value`: مقدار معیارسازی‌شده با ارقام لاتین\n- `start` و `end`: موقعیت دقیق کاراکتری در متن اصلی\n- `is_valid`: نتیجه‌ی اعتبارسنجی چک‌سام\n- `validation_errors`: فهرست خطاها در صورت نامعتبر بودن\n- `masked_value`: شکل پوشانده‌شده هنگام `mask=True`\n- `metadata`: معلومات تکمیلی مانند نام بانک، اپراتور یا ولایت\n\n---\n\n## مصئونیت و جلوگیری از هم‌پوشانی\n\n- **عدم ثبت خودکار در لاگ:** هیچ معلومات حساسی به صورت خودکار در فایل‌های ثبت وقایع (Logs) نوشته نمی‌شود.\n- **پوشاندن محافظه‌کارانه (`mask=True`):** از قواعد امن `parsikit.text` پیروی می‌کند (پوشاندن کامل موبایل و کود ملی نامعتبر یا کوتاه، نگهداری لبه‌های شبا تنها در طول `>= 20` و تلفون ثابت تنها در قالب ۱۱ رقمی، و پوشش چندرقمی برای شناسه‌ی قبض ۶ رقمی). این قابلیت برای نمایش و ثبت امن است، نه رمزنگاری.\n- **جلوگیری از هم‌پوشانی:** بخش‌های داخلی شماره شبا یا کارت بانکی هرگز به عنوان کود ملی یا کود پستی جداگانه گزارش نمی‌شوند.\n",
    "headings": [
      {
        "id": "parsikit-extraction-استخراج-گر-همه-جانبه-ی-داده-های-ایرانی",
        "text": "parsikit.extraction — استخراج‌گر همه‌جانبه‌ی داده‌های ایرانی",
        "level": 1
      },
      {
        "id": "انواع-داده-های-پشتیبانی-شده-iranianentitytype",
        "text": "انواع داده‌های پشتیبانی‌شده (IranianEntityType)",
        "level": 2
      },
      {
        "id": "روش-استفاده",
        "text": "روش استفاده",
        "level": 2
      },
      {
        "id": "فیلدهای-extractedmatch",
        "text": "فیلدهای ExtractedMatch",
        "level": 2
      },
      {
        "id": "مصئونیت-و-جلوگیری-از-هم-پوشانی",
        "text": "مصئونیت و جلوگیری از هم‌پوشانی",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/api/extraction.md",
    "counterparts": {
      "fa": "api/extraction",
      "en": "api/extraction",
      "tg": "api/extraction"
    },
    "counterpartSlug": "api/extraction"
  },
  {
    "id": "prs-af-api-index",
    "slug": "api/index",
    "lang": "prs-af",
    "category": "api",
    "title": "مرجع عمومی توابع و ماژول‌های ParsiKit (API Reference)",
    "summary": "فهرست کامل تمامی ماژول‌ها و توابع عمومی موجود در ParsiKit v3.3.4:",
    "content": "# مرجع عمومی توابع و ماژول‌های ParsiKit (API Reference)\n\nفهرست کامل تمامی ماژول‌ها و توابع عمومی موجود در **ParsiKit v3.3.4**:\n\n| ماژول | شرح وظیفه | رهنمود تفصیلی |\n|---|---|---|\n| `parsikit.calendar` | موتور تقویم ماژولار چندکشوری (`IR`، `AF`، `TJ`)، رویدادها، رخصتی‌ها و گرید ماهانه | [مرجع موتور تقویم](calendar.md) |\n| `parsikit.extraction` | استخراج‌گر همه‌جانبه‌ی داده‌های ایرانی از متن آزاد با موقعیت دقیق و پوشاندن | [مرجع استخراج داده‌ها](extraction.md) |\n| `parsikit.text` | معیارسازی حروف، تنظیم نیم‌فاصله‌ها، حذف اعراب، استخراج اطلاعات و پنهان‌سازی | [مرجع ماژول متن](text.md) |\n| `parsikit.validators` | اعتبارسنجی کود ملی، شماره مبایل، تلفون ثابت، کارت‌های بانکی، شبا، قبوض و نمبر پلیت | [مرجع ماژول اعتبارسنجی](validators.md) |\n| `parsikit.models` | مودل‌های دامنه‌ی شی‌گرا با پشتیبانی مستقیم از Pydantic v2 | [مرجع مودل‌های شی‌گرا](models.md) |\n| `parsikit.datetime` | تبدیل تاریخ‌های هجری شمسی و میلادی، سال کبیسه، نام ماه‌ها و زمان نسبی | [مرجع ماژول تاریخ و زمان](datetime.md) |\n| `parsikit.number` و `parsikit.currency` | تبدیل ارقام، نوشتن عدد به حروف، تبدیلات مالی، مالیات و محاسبه‌ی اقساط | [مرجع ارقام و مالی](number_and_currency.md) |\n| `parsikit.dev` و `parsikit.gui` | تراز دیداری، عیب‌یابی متن، گزارش دسته‌ای و اتصال به واسط‌های گرافیکی | [مرجع عیب‌یابی و گرافیک](dev_and_gui.md) |\n| `parsikit.reshaper` | بازآرایی و اتصال حروف برای موتورهای گرافیکی و رسم تصویر | [مرجع بازآرایی حروف](reshaper.md) |\n| `parsikit.cache` | زیرساخت کش (Cache) پرشتاب و مصئون در محیط چندریسمانی | [مرجع کش و بهینه‌سازی](cache.md) |\n| `parsikit.config` و `parsikit.exceptions` | تنظیمات عمومی و استثنائات ساختاریافته | [تنظیمات و استثنائات](#تنظیمات-عمومی-و-استثنائات) |\n\n---\n\n## تنظیمات عمومی و استثنائات\n\n### تنظیمات عمومی (`parsikit.config`)\n- `default_tax_rate: float`: نرخ پیش‌فرض مالیات (پیش‌فرض: `0.10`).\n- `default_currency: str`: واحد پولی پیش‌فرض سیستم، `\"toman\"` یا `\"rial\"` (پیش‌فرض: `\"toman\"`).\n- `enable_cache: bool`: فعال‌سازی کش LRU برای محاسبات پرهزینه (پیش‌فرض: `True`).\n\n### صنف‌های استثنا (`parsikit.exceptions`)\nتمامی خطاهای اختصاصی از `ParsiKitError` و `ValidationError` (زیرصنف `ValueError`) ارث‌بری دارند:\n- `InvalidNationalCodeError`\n- `InvalidMobileError`\n- `InvalidCardNumberError`\n- `InvalidShebaError`\n- `InvalidPostalCodeError`\n- `InvalidPlateError`\n- `InvalidBillError`\n",
    "headings": [
      {
        "id": "مرجع-عمومی-توابع-و-ماژول-های-parsikit-api-reference",
        "text": "مرجع عمومی توابع و ماژول‌های ParsiKit (API Reference)",
        "level": 1
      },
      {
        "id": "تنظیمات-عمومی-و-استثنائات",
        "text": "تنظیمات عمومی و استثنائات",
        "level": 2
      },
      {
        "id": "تنظیمات-عمومی-parsikit-config",
        "text": "تنظیمات عمومی (parsikit.config)",
        "level": 3
      },
      {
        "id": "صنف-های-استثنا-parsikit-exceptions",
        "text": "صنف‌های استثنا (parsikit.exceptions)",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/prs-af/api/index.md",
    "counterparts": {
      "fa": "api/index",
      "en": "api/index",
      "tg": "api/index"
    },
    "counterpartSlug": "api/index"
  },
  {
    "id": "prs-af-api-models",
    "slug": "api/models",
    "lang": "prs-af",
    "category": "api",
    "title": "مرجع مودل‌های شی‌گرا (parsikit.models)",
    "summary": "مودل‌های دامنه‌ی شی‌گرا (Value Objects) که به محض ساخت نمونه، ورودی را اعتبارسنجی کرده و خصوصیات مفیدی را استخراج می‌نمایند:",
    "content": "# مرجع مودل‌های شی‌گرا (`parsikit.models`)\n\nمودل‌های دامنه‌ی شی‌گرا (Value Objects) که به محض ساخت نمونه، ورودی را اعتبارسنجی کرده و خصوصیات مفیدی را استخراج می‌نمایند:\n- **مرتب‌سازی و مقایسه**: ارث‌بری از `StringLikeMixin` با عملگرهای `<, <=, >, >=` و امکان مرتب‌سازی مستقیم با `sorted()`.\n- **انعطاف‌پذیری در `strict=False`**: بازگشت امن `.formatted` و `.masked` در ورودی‌های ناقص یا کوتاه بدون خطای پیش‌بینی‌نشده و بدون افشای ارقام خام (بازگشت ماسک کامل برای ورودی‌های نامعتبر).\n- **حفظ حریم خصوصی**: پوشاندن محافظه‌کارانه‌ی ارقام حساس در پیام استثناها (نگهداری لبه‌ها صرفاً در قالب‌های کامل یا شبای با طول حداقل ۲۰ نویسه، و پوشاندن کامل در ورودی‌های کوتاه/نامعتبر و پلیت‌ها).\n\n---\n\n## ۱. `NationalCode(code: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.formatted: str` (قالب استاندارد: `'001-012345-8'`)\n- `.masked: str` (ماسک‌شده: `'001-****45-8'`)\n- `.location: dict | None` (`{\"province\": ..., \"city\": ...}`)\n- استثنای نامعتبر بودن: `InvalidNationalCodeError`\n\n---\n\n## ۲. `MobileNumber(phone: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.to_national() -> str` (مثال: `'09123456789'`)\n- `.to_international() -> str` (مثال: `'+989123456789'`)\n- `.masked: str` (مثال: `'0912***6789'`)\n- `.operator: str | None` (شناسایی اپراتور، مثال: `'MCI'`)\n- استثنای نامعتبر بودن: `InvalidMobileError`\n\n---\n\n## ۳. `BankCard(card: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.formatted: str` (چهار رقم چهار رقم: `'6037-9911-2233-4455'`)\n- `.masked: str` (مثال: `'6037-99**-****-4455'`)\n- `.bank: BankDetails | None` (تشخیص بانک صادرکننده)\n- استثنای نامعتبر بودن: `InvalidCardNumberError`\n\n---\n\n## ۴. `Sheba(sheba: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.formatted: str` (قالب دسته‌بندی‌شده با فاصله)\n- `.bank: BankDetails | None`\n- `.account_number: str`\n- استثنای نامعتبر بودن: `InvalidShebaError`\n\n---\n\n## ۵. `VehiclePlate(plate: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.formatted: str` (مثال: `'۱۲ ب ۳۴۵ - ایران ۶۸'`)\n- `.category: str` (شخصی، تاکسی، دولتی و...)\n- `.province: str`\n- `.province_code: str`\n- `.details: PlateDetails | None`\n- استثنای نامعتبر بودن: `InvalidPlateError`\n\n---\n\n## ۶. `FixedLine(phone: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.to_national() -> str` (مثال: `'02188888888'`)\n- `.to_international() -> str` (مثال: `'+982188888888'`)\n- `.area_code: str` (مثال: `'021'`)\n- `.province: str | None`\n- استثنای نامعتبر بودن: `ValidationError`\n\n---\n\n## ۷. `PersianText(text: str)`\n- `.raw: str`\n- `.standardize(strip_diacritics_opt: bool = False, preserve_arabic: bool = False) -> PersianText`\n- `.beautify() -> PersianText`\n- `.strip_diacritics() -> PersianText`\n- `.correct_layout() -> PersianText`\n- `.extract_mobiles() -> list[str]`\n- `.extract_national_codes() -> list[str]`\n- `.to_number() -> int`\n",
    "headings": [
      {
        "id": "مرجع-مودل-های-شی-گرا-parsikit-models",
        "text": "مرجع مودل‌های شی‌گرا (parsikit.models)",
        "level": 1
      },
      {
        "id": "۱-nationalcode-code-str-strict-bool-true",
        "text": "۱. NationalCode(code: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "۲-mobilenumber-phone-str-strict-bool-true",
        "text": "۲. MobileNumber(phone: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "۳-bankcard-card-str-strict-bool-true",
        "text": "۳. BankCard(card: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "۴-sheba-sheba-str-strict-bool-true",
        "text": "۴. Sheba(sheba: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "۵-vehicleplate-plate-str-strict-bool-true",
        "text": "۵. VehiclePlate(plate: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "۶-fixedline-phone-str-strict-bool-true",
        "text": "۶. FixedLine(phone: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "۷-persiantext-text-str",
        "text": "۷. PersianText(text: str)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/api/models.md",
    "counterparts": {
      "fa": "api/models",
      "en": "api/models",
      "tg": "api/models"
    },
    "counterpartSlug": "api/models"
  },
  {
    "id": "prs-af-api-number_and_currency",
    "slug": "api/number_and_currency",
    "lang": "prs-af",
    "category": "api",
    "title": "مرجع ماژول‌های ارقام و محاسبات مالی (parsikit.number, parsikit.currency)",
    "summary": "تبدیل ارقام انگلیسی (0-9) به ارقام فارسی (۰-۹).",
    "content": "# مرجع ماژول‌های ارقام و محاسبات مالی (`parsikit.number`, `parsikit.currency`)\n\n---\n\n## ارقام (`parsikit.number`)\n\n### `english_to_persian(text: str) -> str`\nتبدیل ارقام انگلیسی (`0-9`) به ارقام فارسی (`۰-۹`).\n\n### `persian_to_english(text: str) -> str`\nتبدیل ارقام فارسی و عربی به ارقام اسکی انگلیسی (`0-9`).\n\n### `number_to_words(number: int | float) -> str`\nتبدیل اعداد به حروف نوشتاری تا سقف سپتیلیون با بهره‌گیری از کش پرشتاب.\n\n---\n\n## محاسبات مالی (`parsikit.currency`)\n\n### `rial_to_toman(amount: int | float) -> int | float`\nتبدیل ریال به تومان (تقسیم بر ۱۰).\n\n### `toman_to_rial(amount: int | float) -> int | float`\nتبدیل تومان به ریال (ضرب در ۱۰).\n\n### `format_currency(amount, currency=\"toman\", *, persian_digits=False) -> str`\nقالب‌بندی مبالغ با جداکننده‌ی ۳رقمی هزارگان و درج واحد پولی.\n\n### `format_currency_to_words(amount, currency=\"toman\") -> str`\nنوشتن مبلغ پولی به حروف همراه با پسوند واحد پولی.\n\n### `add_tax_and_toll(amount: int | str, tax_rate: float | None = None, *, breakdown: bool = False) -> int | dict[str, Any]`\nمحاسبه‌ی مالیات بر ارزش افزوده و سنجش مبلغ نهایی فاکتور (با گزینه‌ی `breakdown=True` برای ارائه‌ی تفکیک‌شده‌ی مالیات، پایه‌ی قیمت و مجموع کل).\n\n### `calculate_installments(principal, annual_interest_rate, months) -> dict`\nمحاسبه‌ی اقساط ماهوار، مفاد کل و مجموع بازپرداخت بر بنیاد فرمول معیاری بانکی.\n",
    "headings": [
      {
        "id": "مرجع-ماژول-های-ارقام-و-محاسبات-مالی-parsikit-number-parsikit-currency",
        "text": "مرجع ماژول‌های ارقام و محاسبات مالی (parsikit.number, parsikit.currency)",
        "level": 1
      },
      {
        "id": "ارقام-parsikit-number",
        "text": "ارقام (parsikit.number)",
        "level": 2
      },
      {
        "id": "englishtopersian-text-str-str",
        "text": "englishtopersian(text: str) -> str",
        "level": 3
      },
      {
        "id": "persiantoenglish-text-str-str",
        "text": "persiantoenglish(text: str) -> str",
        "level": 3
      },
      {
        "id": "numbertowords-number-int-float-str",
        "text": "numbertowords(number: int | float) -> str",
        "level": 3
      },
      {
        "id": "محاسبات-مالی-parsikit-currency",
        "text": "محاسبات مالی (parsikit.currency)",
        "level": 2
      },
      {
        "id": "rialtotoman-amount-int-float-int-float",
        "text": "rialtotoman(amount: int | float) -> int | float",
        "level": 3
      },
      {
        "id": "tomantorial-amount-int-float-int-float",
        "text": "tomantorial(amount: int | float) -> int | float",
        "level": 3
      },
      {
        "id": "formatcurrency-amount-currency-toman-persiandigits-false-str",
        "text": "formatcurrency(amount, currency=\"toman\", , persiandigits=False) -> str",
        "level": 3
      },
      {
        "id": "formatcurrencytowords-amount-currency-toman-str",
        "text": "formatcurrencytowords(amount, currency=\"toman\") -> str",
        "level": 3
      },
      {
        "id": "addtaxandtoll-amount-int-str-taxrate-float-none-none-breakdown-bool-false-int-dict-str-any",
        "text": "addtaxandtoll(amount: int | str, taxrate: float | None = None, , breakdown: bool = False) -> int | dict[str, Any]",
        "level": 3
      },
      {
        "id": "calculateinstallments-principal-annualinterestrate-months-dict",
        "text": "calculateinstallments(principal, annualinterestrate, months) -> dict",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/prs-af/api/number_and_currency.md",
    "counterparts": {
      "fa": "api/number_and_currency",
      "en": "api/number_and_currency",
      "tg": "api/number_and_currency"
    },
    "counterpartSlug": "api/number_and_currency"
  },
  {
    "id": "prs-af-api-reshaper",
    "slug": "api/reshaper",
    "lang": "prs-af",
    "category": "api",
    "title": "مرجع ماژول بازآرایی حروف (parsikit.reshaper)",
    "summary": "ماژول سبک و فاقد وابستگی جهت اتصال حروف و مدیریت چیدمان دوجهته (BiDi) برای موتورهای رندر تصویر و بازی‌ها.",
    "content": "# مرجع ماژول بازآرایی حروف (`parsikit.reshaper`)\n\nماژول سبک و فاقد وابستگی جهت اتصال حروف و مدیریت چیدمان دوجهته (BiDi) برای موتورهای رندر تصویر و بازی‌ها.\n\n---\n\n## بررسی کلی\n\nبسیاری از موتورهای گرافیکی (مانند Pygame، OpenCV، Pillow فاقد Raqm) متون را بر مبنای رسم چپ‌به‌راست نمایش داده و کلمات فارسی را به صورت حروف گسسته و برعکس رسم می‌کنند (مانند `س ل ا م`).\n\nماژول `parsikit.reshaper` نویسه‌های یونیکد را به حالت‌های متصل پیوسته تبدیل نموده و جهت نمایش صحیح را تنظیم می‌نماید.\n\n---\n\n## توابع عمومی\n\n### `reshape_for_graphics(text: str, reverse: bool = True) -> str`\n\nحروف متن را پیوند داده و ترتیب خوانش را تنظیم می‌سازد.\n\n#### پارامترها:\n- **`text`** (`str`): رشته‌ی متنی ورودی.\n- **`reverse`** (`bool`، پیش‌فرض `True`): در صورت `True` بودن، ترتیب حروف راست‌به‌چپ را برای بوم‌های چپ‌به‌راست معکوس می‌سازد، در حالی که کلمات انگلیسی و ارقام بدون تغییر در جهت صحیح باقی می‌مانند.\n\n#### خروجی:\n- `str`: متن بازآرایی‌شده آماده‌ی رسم روی بوم تصویر.\n\n---\n\n### `reshape_paragraph_for_graphics(text: str, max_chars_per_line: int, reverse: bool = True) -> list[str]`\n\nپاراگراف‌های متنی طولانی را با رعایت مرز کلمات شکسته و هر سطر را برای رسم گرافیکی بازآرایی می‌کند.\n\n#### پارامترها:\n- **`text`** (`str`): متن کامل پاراگراف.\n- **`max_chars_per_line`** (`int`): حداکثر پهنای مجاز کاراکتر در هر سطر.\n- **`reverse`** (`bool`): معکوس‌سازی جهت رسم.\n\n#### خروجی:\n- `list[str]`: لستی از سطرهای بازآرایی‌شده.\n\n---\n\n## ارتباط با سایر ماژول‌ها\n\n- **`parsikit.text.standardize_persian`**: معیارسازی حروف عربی و نیم‌فاصله‌ها پیش از بازآرایی.\n- **`parsikit.gui.bind_persian_input`**: اتصال کمک‌تایپ زنده در واسط‌های گرافیکی (`Tkinter`، `CustomTkinter`، `Qt`).\n",
    "headings": [
      {
        "id": "مرجع-ماژول-بازآرایی-حروف-parsikit-reshaper",
        "text": "مرجع ماژول بازآرایی حروف (parsikit.reshaper)",
        "level": 1
      },
      {
        "id": "بررسی-کلی",
        "text": "بررسی کلی",
        "level": 2
      },
      {
        "id": "توابع-عمومی",
        "text": "توابع عمومی",
        "level": 2
      },
      {
        "id": "reshapeforgraphics-text-str-reverse-bool-true-str",
        "text": "reshapeforgraphics(text: str, reverse: bool = True) -> str",
        "level": 3
      },
      {
        "id": "reshapeparagraphforgraphics-text-str-maxcharsperline-int-reverse-bool-true-list-str",
        "text": "reshapeparagraphforgraphics(text: str, maxcharsperline: int, reverse: bool = True) -> list[str]",
        "level": 3
      },
      {
        "id": "ارتباط-با-سایر-ماژول-ها",
        "text": "ارتباط با سایر ماژول‌ها",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/api/reshaper.md",
    "counterparts": {
      "fa": "api/reshaper",
      "en": "api/reshaper",
      "tg": "api/reshaper"
    },
    "counterpartSlug": "api/reshaper"
  },
  {
    "id": "prs-af-api-text",
    "slug": "api/text",
    "lang": "prs-af",
    "category": "api",
    "title": "مرجع ماژول پردازش متن (parsikit.text)",
    "summary": "مجموعه ابزارهای معیارسازی متون، تنظیم نیم‌فاصله‌ها، پاک‌کاری داده‌ها، تولید اسلاگ سئو و پنهان‌سازی معلومات حساس.",
    "content": "# مرجع ماژول پردازش متن (`parsikit.text`)\n\nمجموعه ابزارهای معیارسازی متون، تنظیم نیم‌فاصله‌ها، پاک‌کاری داده‌ها، تولید اسلاگ سئو و پنهان‌سازی معلومات حساس.\n\n---\n\n## معیارسازی و پالایش متن\n\n### `standardize_persian(text: str, *, strip_diacritics_opt: bool = False, preserve_arabic: bool = False) -> str`\nمتن‌های ورودی را با رعایت دستور خط معیاری یکدست می‌سازد:\n- تبدیل «ي» و «ك» عربی به معادل‌های معیاری («ی» و «ک»).\n- حفظ کاراکترهای مختص کردی (مانند `ە`) و حفظ متون عربی در صورت فعال بودن `preserve_arabic=True`.\n- تنظیم خودکار نیم‌فاصله‌ها (ZWNJ) برای پیشوندها (`می‌`، `نمی‌`) و پسوندها (`‌ها`، `‌ترین`).\n- پاک‌سازی نیم‌فاصله‌های سرگردان، چسبیده به علائم نگارشی یا تکراری.\n- حذف فضاهای خالی زاید بدون دستکاری شکست خطوط پاراگراف‌ها.\n\n### `strip_diacritics(text: str) -> str`\nحذف حرکات و اعراب (فتحه، ضمه، کسره، تنوین، تشدید، سکون).\n\n### `is_persian(text: str) -> bool`\nبررسی وجود حداقل یک کاراکتر از الفبای فارسی/عربی در متن.\n\n### `clean_text(text: str, *, preserve_arabic: bool = False) -> str`\nپالایش همه‌جانبه‌ی متن با محافظت از پیوندهای اینترنتی، آدرس‌های ایمیل، کدهای نرم‌افزاری و حذف نویسه‌های نامرئی یونیکد.\n\n### `normalize_whitespace(text: str, keep_paragraphs: bool = True) -> str`\nیکدست‌سازی انواع فاصله‌ها (فاصله‌های نازک، نیم‌فاصله‌های نامناسب، تب‌ها). در صورت `keep_paragraphs=False` تمامی خطوط به یک سطر ممتد تبدیل می‌گردند.\n\n### `beautify_persian_spacing(text: str) -> str`\nتنظیم فواصل استاندارد در اطراف علائم نگارشی (کامه «،»، نقطه‌ویرگول «؛»، گیومه ««»»، قوسین) با محافظت کامل از آدرس‌های وب، ایمیل‌ها و ارقام اعشاری.\n\n### `smart_persian_spacing(text: str, preserve_urls: bool = True, preserve_quotes: bool = True) -> str`\nتنظیم هوشمندانه‌ی نیم‌فاصله‌ها پیرامون پیشوندها و پسوندهای فعلی و اسمی با محافظت کامل از پیوندهای اینترنتی و نقل‌قول‌ها.\n\n---\n\n## چیدمان کیبورد و مرتب‌سازی الفبایی\n\n### `correct_keyboard_layout(text: str, to: Literal[\"persian\", \"english\", \"auto\"] = \"persian\", preserve_mixed: bool = False) -> str`\nاصلاح دوطرفه‌ی کلماتی که با زبان اشتباه کیبورد تایپ شده‌اند:\n- `to=\"persian\"`: تبدیل کلیدهای لاتین به حروف دری/فارسی (مانند `\"sghl\"` به `\"سلام\"`).\n- `to=\"english\"`: تبدیل کلیدهای فارسی به معادل لاتین QWERTY (مانند `\"اثممخ\"` به `\"hello\"`).\n- `to=\"auto\"`: تشخیص خودکار جهت تبدیل.\n\n### `expand_snippets(text: str, snippets: dict[str, str], word_boundary: bool = True) -> str`\nگسترش خودکار اختصارات متنی به عبارات کامل (مثلاً `{\"ق.ظ\": \"قبل از ظهر\"}`).\n\n### `persian_sort_key(s: str) -> tuple[int, ...]`\nتولید کلید مرتب‌سازی الفبایی بر بنیاد ترتیب استاندارد الفبای فارسی.\n\n### `persian_sorted(iterable: Iterable[T], *, reverse: bool = False) -> list[T]`\nمرتب‌سازی الفبایی لستی از رشته‌ها بر بنیاد کلید بهینه‌شده.\n\n---\n\n## استخراج و تبدیل\n\n### `normalize_digits(text: str, to: Literal[\"persian\", \"english\", \"arabic\"] = \"persian\") -> str`\nیکدست‌سازی ارقام متن به یکی از سیستم‌های عددی `\"persian\"`، `\"english\"`، یا `\"arabic\"`.\n\n### `words_to_number(text: str) -> int`\nتبدیل اعداد نوشته‌شده به حروف به ارقام عددی ریاضی (مانند تبدیل `\"سی و دو هزار و پانصد\"` به `32500`).\n\n### `convert_numbers(text: str, to: Literal[\"persian\", \"english\"] = \"persian\") -> str`\nتبدیل ارقام موجود در متن میان دو خط لاتین و فارسی.\n\n### `slugify(text: str, separator: str = \"-\") -> str`\nتولید اسلاگ‌های معیاری انگلیسی بر مبنای واژه‌نامه‌ی ترانسکریپشن جهت استفاده در آدرس صفحات وب.\n\n### `extract_mobiles(text: str) -> list[str]`\nاستخراج تمامی شماره‌های معتبر مبایل موجود در یک متن طولانی.\n\n### `extract_national_codes(text: str) -> list[str]`\nاستخراج تمامی شناسه‌های ۱۰ رقمی معتبر از میان متن.\n\n---\n\n## پنهان‌سازی معلومات حساس (Masking)\n\nتمامی توابع ماسک‌پردازی پارامتر `mask_char` را اعتبارسنجی می‌کنند (باید یک کاراکتر غیرعددی، غیرفاصله و غیرکنترلی باشد؛ در غیر این صورت `ValueError` رخ می‌دهد)، کاراکترهای کنترلی (`\\n`، `\\r`، `\\x00`، `\\u200c`) را پیش از trim رد کرده و به‌گونه‌ی کامل ماسک می‌نمایند و در ورودی‌های کوتاه یا نامعتبر تمامی حروف را به‌گونه‌ای امن پنهان می‌سازند. ماسک‌سازی برای محافظت در لاگ‌ها و نمایش است و جایگزین رمزنگاری نیست.\n\n### `mask_mobile(phone: str, mask_char: str = \"*\") -> str`\nپنهان‌سازی ارقام میانی شماره‌های مبایل معتبر مطابق `is_valid_mobile` (مانند `\"0912***6789\"`). ورودی‌های کوتاه، دارای کاراکتر کنترلی یا نامعتبر — از جمله `\"0912345678\"` — به‌طور کامل ماسک می‌شوند (`\"0912\"` → `\"****\"`، `\"0912345678\"` → `\"**********\"`).\n\n### `mask_card(card: str, mask_char: str = \"*\") -> str`\nماسک کردن بخش میانی کارت بانکی ۱۶ رقمی با حفظ گروه‌بندی ۴تایی. تنها ساختار ۱۶ رقمی بررسی می‌شود (نه چک‌سام Luhn)؛ ورودی‌های غیرمعیاری یا دارای کاراکتر کنترلی به‌طور کامل ماسک می‌شوند (`\"6037\"` → `\"****\"`).\n\n### `mask_national_code(code: str, mask_char: str = \"*\") -> str`\nپنهان‌سازی بخش میانی کود شناسایی ۸ تا ۱۰ رقمی با تکمیل صفر ابتدایی (بررسی ساختاری، نه چک‌سام modulo-11)؛ ورودی‌های کوتاه‌تر، بلندتر یا دارای کاراکتر کنترلی به‌طور کامل ماسک می‌شوند.\n\n### `mask_email(email: str, mask_char: str = \"*\") -> str`\nپنهان‌سازی متناسب حروف نام کاربری در ایمیل دارای ساختار معتبر با حفظ زیردامنه‌ها و دامنه‌های یونیکد/IDN (بررسی ساختاری و IDNA، نه RFC 5322 کامل). آدرس‌های معیوب دارای `@` (مانند `\"user@\"`، `\"alice@bad..com\"`، `\"alice@bad!domain.com\"`، `\"alice@-bad.com\"`، `\"alice@bad-.com\"`، `\"alice@localhost\"` یا دارای کاراکتر کنترلی) به‌صورت `\"***@***\"` ماسک شده و رشته‌های عادی فاقد `@` و بدون کاراکتر کنترلی بدون تغییر برمی‌گردند.\n",
    "headings": [
      {
        "id": "مرجع-ماژول-پردازش-متن-parsikit-text",
        "text": "مرجع ماژول پردازش متن (parsikit.text)",
        "level": 1
      },
      {
        "id": "معیارسازی-و-پالایش-متن",
        "text": "معیارسازی و پالایش متن",
        "level": 2
      },
      {
        "id": "standardizepersian-text-str-stripdiacriticsopt-bool-false-preservearabic-bool-false-str",
        "text": "standardizepersian(text: str, , stripdiacriticsopt: bool = False, preservearabic: bool = False) -> str",
        "level": 3
      },
      {
        "id": "stripdiacritics-text-str-str",
        "text": "stripdiacritics(text: str) -> str",
        "level": 3
      },
      {
        "id": "ispersian-text-str-bool",
        "text": "ispersian(text: str) -> bool",
        "level": 3
      },
      {
        "id": "cleantext-text-str-preservearabic-bool-false-str",
        "text": "cleantext(text: str, , preservearabic: bool = False) -> str",
        "level": 3
      },
      {
        "id": "normalizewhitespace-text-str-keepparagraphs-bool-true-str",
        "text": "normalizewhitespace(text: str, keepparagraphs: bool = True) -> str",
        "level": 3
      },
      {
        "id": "beautifypersianspacing-text-str-str",
        "text": "beautifypersianspacing(text: str) -> str",
        "level": 3
      },
      {
        "id": "smartpersianspacing-text-str-preserveurls-bool-true-preservequotes-bool-true-str",
        "text": "smartpersianspacing(text: str, preserveurls: bool = True, preservequotes: bool = True) -> str",
        "level": 3
      },
      {
        "id": "چیدمان-کیبورد-و-مرتب-سازی-الفبایی",
        "text": "چیدمان کیبورد و مرتب‌سازی الفبایی",
        "level": 2
      },
      {
        "id": "correctkeyboardlayout-text-str-to-literal-persian-english-auto-persian-preservemixed-bool-false-str",
        "text": "correctkeyboardlayout(text: str, to: Literal[\"persian\", \"english\", \"auto\"] = \"persian\", preservemixed: bool = False) -> str",
        "level": 3
      },
      {
        "id": "expandsnippets-text-str-snippets-dict-str-str-wordboundary-bool-true-str",
        "text": "expandsnippets(text: str, snippets: dict[str, str], wordboundary: bool = True) -> str",
        "level": 3
      },
      {
        "id": "persiansortkey-s-str-tuple-int",
        "text": "persiansortkey(s: str) -> tuple[int, ...]",
        "level": 3
      },
      {
        "id": "persiansorted-iterable-iterable-t-reverse-bool-false-list-t",
        "text": "persiansorted(iterable: Iterable[T], , reverse: bool = False) -> list[T]",
        "level": 3
      },
      {
        "id": "استخراج-و-تبدیل",
        "text": "استخراج و تبدیل",
        "level": 2
      },
      {
        "id": "normalizedigits-text-str-to-literal-persian-english-arabic-persian-str",
        "text": "normalizedigits(text: str, to: Literal[\"persian\", \"english\", \"arabic\"] = \"persian\") -> str",
        "level": 3
      },
      {
        "id": "wordstonumber-text-str-int",
        "text": "wordstonumber(text: str) -> int",
        "level": 3
      },
      {
        "id": "convertnumbers-text-str-to-literal-persian-english-persian-str",
        "text": "convertnumbers(text: str, to: Literal[\"persian\", \"english\"] = \"persian\") -> str",
        "level": 3
      },
      {
        "id": "slugify-text-str-separator-str-str",
        "text": "slugify(text: str, separator: str = \"-\") -> str",
        "level": 3
      },
      {
        "id": "extractmobiles-text-str-list-str",
        "text": "extractmobiles(text: str) -> list[str]",
        "level": 3
      },
      {
        "id": "extractnationalcodes-text-str-list-str",
        "text": "extractnationalcodes(text: str) -> list[str]",
        "level": 3
      },
      {
        "id": "پنهان-سازی-معلومات-حساس-masking",
        "text": "پنهان‌سازی معلومات حساس (Masking)",
        "level": 2
      },
      {
        "id": "maskmobile-phone-str-maskchar-str-str",
        "text": "maskmobile(phone: str, maskchar: str = \"\") -> str",
        "level": 3
      },
      {
        "id": "maskcard-card-str-maskchar-str-str",
        "text": "maskcard(card: str, maskchar: str = \"\") -> str",
        "level": 3
      },
      {
        "id": "masknationalcode-code-str-maskchar-str-str",
        "text": "masknationalcode(code: str, maskchar: str = \"\") -> str",
        "level": 3
      },
      {
        "id": "maskemail-email-str-maskchar-str-str",
        "text": "maskemail(email: str, maskchar: str = \"\") -> str",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/prs-af/api/text.md",
    "counterparts": {
      "fa": "api/text",
      "en": "api/text",
      "tg": "api/text"
    },
    "counterpartSlug": "api/text"
  },
  {
    "id": "prs-af-api-validators",
    "slug": "api/validators",
    "lang": "prs-af",
    "category": "api",
    "title": "مرجع ماژول اعتبارسنجی (parsikit.validators)",
    "summary": "مجموعه توابع سنجش و اعتبارسنجی صحت داده‌های رسمی و مالی:",
    "content": "# مرجع ماژول اعتبارسنجی (`parsikit.validators`)\n\nمجموعه توابع سنجش و اعتبارسنجی صحت داده‌های رسمی و مالی:\n\n---\n\n## توابع اعتبارسنجی\n\n### `is_valid_national_code(code: str, strict: bool = True) -> bool`\nاعتبارسنجی شناسه ۱۰ رقمی با استفاده از فرمول رسمی باقیمانده‌ی تقسیم بر ۱۱ (چک‌سام).\n\n### `format_national_code(code: str) -> str`\nقالب‌بندی شناسه ملی به صورت ۳ بخش خط‌فاصله‌دار (`XXX-XXXXXX-X`).\n\n### `detect_national_code_location(code: str) -> dict | None`\nتشخیص ولایت و شهر محل صدور بر بنیاد ۳ رقم ابتدایی.\n\n### `is_valid_mobile(phone: str) -> bool`\nاعتبارسنجی ساختار شماره‌ی مبایل بر اساس پیش‌شماره‌های اپراتورها.\n\n### `normalize_mobile(phone: str, prefix: str = \"0\") -> str`\nمعیارسازی شماره به قالب محلی (`09...`) یا بین‌المللی (`+989...`).\n\n### `detect_mobile_operator(phone: str) -> str | None`\nشناسایی نام شرکت ارائه‌دهنده‌ی خدمات مخابراتی (اپراتور).\n\n### `is_valid_landline(phone: str) -> bool`\nاعتبارسنجی شماره‌های تلفون ثابت با پیش‌شماره‌های ولایتی.\n\n### `detect_landline_province(phone: str) -> str | None`\nتشخیص ولایت شماره تلفون ثابت.\n\n### `is_valid_card_number(card: str) -> bool`\nاعتبارسنجی کارت‌های بانکی ۱۶ رقمی با الگوریتم لان (Luhn Mod-10).\n\n### `format_card_number(card: str, separator: str = \"-\") -> str`\nگروه‌بندی کارت به ۴ بخش چهارتایی مجزا.\n\n### `detect_bank_from_card(card: str) -> str | None`\nتشخیص نام بانک صادرکننده‌ی کارت از روی ۶ رقم اول.\n\n### `is_valid_sheba(sheba: str) -> bool`\nاعتبارسنجی شماره‌ی شبا (IBAN) بر مبنای استاندارد بین‌المللی ISO 7064 Mod 97-10.\n\n### `format_sheba(sheba: str, chunk_size: int = 4) -> str`\nفاصله‌گذاری خوانا در شماره‌ی شبا.\n\n### `detect_bank_from_sheba(sheba: str) -> str | None`\nتشخیص نام بانک از روی کود شناسایی موجود در شبا.\n\n### `is_valid_postal_code(code: str) -> bool`\nاعتبارسنجی ساختار ۱۰ رقمی کود پستی.\n\n### `format_postal_code(code: str) -> str`\nقالب‌بندی کود پستی به شکل دو بخش پنج‌رقمی (`XXXXX-XXXXX`).\n\n### `is_valid_corporate_id(corp_id: str) -> bool`\nاعتبارسنجی شناسه ۱۱ رقمی اشخاص حقوقی و شرکت‌ها.\n\n### `is_valid_bill_and_payment(bill_id: str, pay_id: str) -> bool`\nاعتبارسنجی شناسه قبض و شناسه پرداخت.\n\n### `extract_bill_details(bill_id: str, pay_id: str) -> dict`\nاستخراج نوعیت خدمت، مبلغ قابل پرداخت و دوره‌ی صورتحساب.\n\n### `is_valid_plate(plate: str) -> bool`\nاعتبارسنجی ساختار نمبر پلیت وسایط نقلیه.\n\n### `parse_plate(plate: str) -> dict`\nتحلیل ارقام، حرف میانی و کود ولایت نمبر پلیت.\n\n### `detect(text: str) -> str | None`\nتشخیص خودکار و هوشمند نوع داده‌ی ورودی (`national_code`, `mobile`, `card`, `sheba`, `email`, `url`, `ip`).\n",
    "headings": [
      {
        "id": "مرجع-ماژول-اعتبارسنجی-parsikit-validators",
        "text": "مرجع ماژول اعتبارسنجی (parsikit.validators)",
        "level": 1
      },
      {
        "id": "توابع-اعتبارسنجی",
        "text": "توابع اعتبارسنجی",
        "level": 2
      },
      {
        "id": "isvalidnationalcode-code-str-strict-bool-true-bool",
        "text": "isvalidnationalcode(code: str, strict: bool = True) -> bool",
        "level": 3
      },
      {
        "id": "formatnationalcode-code-str-str",
        "text": "formatnationalcode(code: str) -> str",
        "level": 3
      },
      {
        "id": "detectnationalcodelocation-code-str-dict-none",
        "text": "detectnationalcodelocation(code: str) -> dict | None",
        "level": 3
      },
      {
        "id": "isvalidmobile-phone-str-bool",
        "text": "isvalidmobile(phone: str) -> bool",
        "level": 3
      },
      {
        "id": "normalizemobile-phone-str-prefix-str-0-str",
        "text": "normalizemobile(phone: str, prefix: str = \"0\") -> str",
        "level": 3
      },
      {
        "id": "detectmobileoperator-phone-str-str-none",
        "text": "detectmobileoperator(phone: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidlandline-phone-str-bool",
        "text": "isvalidlandline(phone: str) -> bool",
        "level": 3
      },
      {
        "id": "detectlandlineprovince-phone-str-str-none",
        "text": "detectlandlineprovince(phone: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidcardnumber-card-str-bool",
        "text": "isvalidcardnumber(card: str) -> bool",
        "level": 3
      },
      {
        "id": "formatcardnumber-card-str-separator-str-str",
        "text": "formatcardnumber(card: str, separator: str = \"-\") -> str",
        "level": 3
      },
      {
        "id": "detectbankfromcard-card-str-str-none",
        "text": "detectbankfromcard(card: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidsheba-sheba-str-bool",
        "text": "isvalidsheba(sheba: str) -> bool",
        "level": 3
      },
      {
        "id": "formatsheba-sheba-str-chunksize-int-4-str",
        "text": "formatsheba(sheba: str, chunksize: int = 4) -> str",
        "level": 3
      },
      {
        "id": "detectbankfromsheba-sheba-str-str-none",
        "text": "detectbankfromsheba(sheba: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidpostalcode-code-str-bool",
        "text": "isvalidpostalcode(code: str) -> bool",
        "level": 3
      },
      {
        "id": "formatpostalcode-code-str-str",
        "text": "formatpostalcode(code: str) -> str",
        "level": 3
      },
      {
        "id": "isvalidcorporateid-corpid-str-bool",
        "text": "isvalidcorporateid(corpid: str) -> bool",
        "level": 3
      },
      {
        "id": "isvalidbillandpayment-billid-str-payid-str-bool",
        "text": "isvalidbillandpayment(billid: str, payid: str) -> bool",
        "level": 3
      },
      {
        "id": "extractbilldetails-billid-str-payid-str-dict",
        "text": "extractbilldetails(billid: str, payid: str) -> dict",
        "level": 3
      },
      {
        "id": "isvalidplate-plate-str-bool",
        "text": "isvalidplate(plate: str) -> bool",
        "level": 3
      },
      {
        "id": "parseplate-plate-str-dict",
        "text": "parseplate(plate: str) -> dict",
        "level": 3
      },
      {
        "id": "detect-text-str-str-none",
        "text": "detect(text: str) -> str | None",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/prs-af/api/validators.md",
    "counterparts": {
      "fa": "api/validators",
      "en": "api/validators",
      "tg": "api/validators"
    },
    "counterpartSlug": "api/validators"
  },
  {
    "id": "prs-af-faq",
    "slug": "faq",
    "lang": "prs-af",
    "category": "getting-started",
    "title": "پرسش‌های متداول (FAQ)",
    "summary": "ParsiKit از پایتون نسخه 3.10 و بالاتر (شامل 3.10، 3.11، 3.12 و 3.13) به گونه‌ی کامل پشتیبانی می‌نماید.",
    "content": "# پرسش‌های متداول (FAQ)\n\n### ۱. کتابخانه‌ی ParsiKit از کدام نگارش‌های پایتون پشتیبانی می‌کند؟\nParsiKit از پایتون نسخه **3.10 و بالاتر** (شامل 3.10، 3.11، 3.12 و 3.13) به گونه‌ی کامل پشتیبانی می‌نماید.\n\n---\n\n### ۲. آیا ParsiKit به پکیج‌های اضافی و بیرونی وابسته است؟\nخیر. ParsiKit به صورت ۱۰۰٪ پایتون خالص (Pure Python) نوشته شده است و هیچ وابستگی اجرایی اجباری ندارد. تنها ابزارهای اختیاری مانند `pydantic>=2.0` یا فریم‌ورک‌های گرافیکی (`tkinter`، `CustomTkinter`، `PyQt5/6`، `PySide2/6` برای `bind_persian_input`) در صورت استفاده در برنامه‌ی شما نصب می‌گردند.\n\n---\n\n### ۳. تفاوت ParsiKit با ابزارهایی همچون هضم (Hazm) در چیست؟\n- **Hazm** روی پردازش زبان طبیعی (NLP)، برچسب‌گذاری دستوری (POS Tagging) و تحلیل‌های ساختاری متن تمرکز دارد.\n- **ParsiKit** یک زیرساخت عمومی نرم‌افزاری برای سیستم‌های وب، تراکنش‌های مالی، پایگاه‌های داده، اعتبارسنجی اسناد هویتی و حفظ مصئونیت داده‌ها است.\n\n---\n\n### ۴. آیا ParsiKit در محیط‌های چندریسمانی (Thread-safe) ایمن است؟\nبلی. تنظیمات عمومی و کش داخلی کتابخانه با بهره‌گیری از قفل‌های بازورود پایتون (`threading.RLock`) محافظت می‌شوند و در وب‌سرورهای چندریسمانی چون Gunicorn و Uvicorn با امنیت کامل کار می‌کنند.\n\n---\n\n### ۵. آیا ParsiKit داده‌های حساس کاربران را در لاگ‌ها فاش می‌سازد؟\nخیر. استثناهای اعتبارسنجی (همچون `InvalidCardNumberError`، `InvalidNationalCodeError`، `InvalidMobileError`، `InvalidShebaError` و `InvalidPlateError`) پیام‌ها را به گونه‌ی محافظه‌کارانه می‌پوشانند و تمامی مودل‌های دامنه ویژگی `.masked` را جهت ثبت امن در لاگ‌ها فراهم ساخته‌اند. توابع پوشاندن (`mask_*`) برای پنهان‌سازی در نمایش و لاگ طراحی شده‌اند و جایگزین رمزنگاری نیستند.\n\n---\n\n### ۶. جوازنامه و لایسنس نرم‌افزاری این کتابخانه چیست؟\nParsiKit تحت جوازنامه‌ی معتبر و آزاد **MIT** نشر شده است. شما آزادید که از آن در تمامی پروژه‌های تجاری، دولتی، دانشگاهی و آزاد استفاده نمایید.\n",
    "headings": [
      {
        "id": "پرسش-های-متداول-faq",
        "text": "پرسش‌های متداول (FAQ)",
        "level": 1
      },
      {
        "id": "۱-کتابخانه-ی-parsikit-از-کدام-نگارش-های-پایتون-پشتیبانی-می-کند؟",
        "text": "۱. کتابخانه‌ی ParsiKit از کدام نگارش‌های پایتون پشتیبانی می‌کند؟",
        "level": 3
      },
      {
        "id": "۲-آیا-parsikit-به-پکیج-های-اضافی-و-بیرونی-وابسته-است؟",
        "text": "۲. آیا ParsiKit به پکیج‌های اضافی و بیرونی وابسته است؟",
        "level": 3
      },
      {
        "id": "۳-تفاوت-parsikit-با-ابزارهایی-همچون-هضم-hazm-در-چیست؟",
        "text": "۳. تفاوت ParsiKit با ابزارهایی همچون هضم (Hazm) در چیست؟",
        "level": 3
      },
      {
        "id": "۴-آیا-parsikit-در-محیط-های-چندریسمانی-thread-safe-ایمن-است؟",
        "text": "۴. آیا ParsiKit در محیط‌های چندریسمانی (Thread-safe) ایمن است؟",
        "level": 3
      },
      {
        "id": "۵-آیا-parsikit-داده-های-حساس-کاربران-را-در-لاگ-ها-فاش-می-سازد؟",
        "text": "۵. آیا ParsiKit داده‌های حساس کاربران را در لاگ‌ها فاش می‌سازد؟",
        "level": 3
      },
      {
        "id": "۶-جوازنامه-و-لایسنس-نرم-افزاری-این-کتابخانه-چیست؟",
        "text": "۶. جوازنامه و لایسنس نرم‌افزاری این کتابخانه چیست؟",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/prs-af/faq.md",
    "counterparts": {
      "fa": "faq",
      "en": "faq",
      "tg": "faq"
    },
    "counterpartSlug": "faq"
  },
  {
    "id": "prs-af-guides-forms_and_security",
    "slug": "guides/forms_and_security",
    "lang": "prs-af",
    "category": "guides",
    "title": "رهنمود: اعتبارسنجی فورم‌ها و مصئونیت داده‌های حساس",
    "summary": "مدیریت معلومات تشخیص هویت فردی (PII) همچون کودهای شناسایی، شماره‌های کارت بانکی و شماره‌های تلفون نیازمند رعایت الزامات امنیتی دقیق است تا از افشای آن‌ها در لاگ‌های سیستمی و پنل‌های مدیریتی جلوگیری به عمل آید.",
    "content": "# رهنمود: اعتبارسنجی فورم‌ها و مصئونیت داده‌های حساس\n\nمدیریت معلومات تشخیص هویت فردی (PII) همچون کودهای شناسایی، شماره‌های کارت بانکی و شماره‌های تلفون نیازمند رعایت الزامات امنیتی دقیق است تا از افشای آن‌ها در لاگ‌های سیستمی و پنل‌های مدیریتی جلوگیری به عمل آید.\n\n---\n\n## ۱. پاک‌کاری داده‌های ورودی قبل از ذخیره‌سازی\n\nهمواره ورودی‌های متنی کاربران را پیش از ذخیره در پایگاه داده معیارسازی کنید:\n\n```python\nimport parsikit\n\ndef sanitize_user_input(raw_full_name: str, raw_address: str):\n    return {\n        \"full_name\": parsikit.clean_text(raw_full_name),\n        \"address\": parsikit.beautify_persian_spacing(parsikit.clean_text(raw_address)),\n    }\n```\n\n---\n\n## ۲. پیشگیری از نشت اطلاعات حساس در لاگ‌ها\n\nحین ثبت تراکنش‌ها یا رویدادها، هرگز ارقام خام کارت‌ها یا شناسه‌ها را لاگ نکنید. از خاصیت `.masked` یا توابع `mask_*` استفاده نمایید:\n\n```python\nimport logging\nimport parsikit\n\nlogger = logging.getLogger(\"payment\")\n\ndef process_payment(card_number_raw: str, national_code_raw: str):\n    card = parsikit.BankCard(card_number_raw)\n    nc = parsikit.NationalCode(national_code_raw)\n\n    # ثبت مصئون با اطلاعات ماسک‌شده\n    logger.info(\n        \"پردازش پرداخت کاربر (کود شناسایی: %s) با کارت: %s (%s)\",\n        nc.masked,\n        card.masked,\n        card.bank[\"name\"] if card.bank else \"نامشخص\",\n    )\n```\n\n---\n\n## ۳. مدیریت مصئون استثنائات\n\nتمامی پیام‌های خطای استثنائات (`InvalidCardNumberError`, `InvalidNationalCodeError`, `InvalidMobileError`, `InvalidShebaError`, `InvalidPlateError`) به‌گونه‌ی پیش‌فرض پالایش شده‌اند و در ورودی‌های کوتاه یا ناقص ماسک کامل اعمال می‌کنند تا دیتای خام در ردگیری خطاها (Stack Traces) ظاهر نشود.\n\n> **محدوده‌ی کاربرد و اعتبارسنجی:** توابع `mask_*` و `.masked` برای پنهان‌سازی در لاگ و نمایش اند و جایگزین رمزنگاری نیستند. هم‌چنان `mask_card()` ساختار ۱۶ رقمی (نه چک‌سام Luhn)، `mask_national_code()` ساختار ۸ تا ۱۰ رقمی (نه چک‌سام ۱۱) و `mask_email()` ساختار بخش محلی/دامنه (نه تمام RFC 5322) را بررسی می‌کنند و بر روی دامنه‌های نامعتبر یا کاراکترهای کنترلی مقدار `\"***@***\"` برمی‌گردانند؛ برای اعتبارسنجی دقیق از `BankCard`، `NationalCode` یا توابع `is_valid_*` کار بگیرید.\n\n```python\nimport parsikit\n\ntry:\n    card = parsikit.BankCard(\"6037991122339999\")\nexcept parsikit.InvalidCardNumberError as exc:\n    # پیام استثنا حاوی ارقام محرمانه کارت نیست\n    logger.warning(\"خطا در پرداخت: %s\", exc)\n```\n",
    "headings": [
      {
        "id": "رهنمود-اعتبارسنجی-فورم-ها-و-مصئونیت-داده-های-حساس",
        "text": "رهنمود: اعتبارسنجی فورم‌ها و مصئونیت داده‌های حساس",
        "level": 1
      },
      {
        "id": "۱-پاک-کاری-داده-های-ورودی-قبل-از-ذخیره-سازی",
        "text": "۱. پاک‌کاری داده‌های ورودی قبل از ذخیره‌سازی",
        "level": 2
      },
      {
        "id": "۲-پیشگیری-از-نشت-اطلاعات-حساس-در-لاگ-ها",
        "text": "۲. پیشگیری از نشت اطلاعات حساس در لاگ‌ها",
        "level": 2
      },
      {
        "id": "۳-مدیریت-مصئون-استثنائات",
        "text": "۳. مدیریت مصئون استثنائات",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/guides/forms_and_security.md",
    "counterparts": {
      "fa": "guides/forms_and_security",
      "en": "guides/forms_and_security",
      "tg": "guides/forms_and_security"
    },
    "counterpartSlug": "guides/forms_and_security"
  },
  {
    "id": "prs-af-guides-gui_integration",
    "slug": "guides/gui_integration",
    "lang": "prs-af",
    "category": "guides",
    "title": "رهنمود: یکپارچه‌سازی با واسط‌های گرافیکی (GUI) و رسم متن",
    "summary": "رسم متن‌های راست‌به‌چپ در برنامه‌های دسکتاپ (Tkinter, PyQt, PySide) یا کتابخانه‌های پروسس تصویر (Pillow, OpenCV) نیازمند آماده‌سازی خاص اتصال حروف است.",
    "content": "# رهنمود: یکپارچه‌سازی با واسط‌های گرافیکی (GUI) و رسم متن\n\nرسم متن‌های راست‌به‌چپ در برنامه‌های دسکتاپ (Tkinter, PyQt, PySide) یا کتابخانه‌های پروسس تصویر (Pillow, OpenCV) نیازمند آماده‌سازی خاص اتصال حروف است.\n\n---\n\n## ۱. رسم تصویر و متن در Pillow و OpenCV\n\nبرای موتورهایی که اتصال خط عربی/فارسی را پشتیبانی نمی‌نمایند، از `reshape_for_graphics` استفاده کنید:\n\n```python\nfrom PIL import Image, ImageDraw, ImageFont\nimport parsikit\n\n# ایجاد تصویر خالی\nimage = Image.new(\"RGB\", (600, 200), color=(255, 255, 255))\ndraw = ImageDraw.Draw(image)\n\n# بازآرایی متن جهت رسم\ntext = \"سامانه‌ی مدیریت اسناد و مدارک\"\nreshaped = parsikit.reshape_for_graphics(text)\n\n# font = ImageFont.truetype(\"Vazirmatn-Bold.ttf\", 32)\n# draw.text((50, 80), reshaped, font=font, fill=(0, 0, 0))\n```\n\n---\n\n## ۲. شکستن پاراگراف‌های طولانی (`reshape_paragraph_for_graphics`)\n\nبرای جعبه‌های متنی چندسطری:\n\n```python\nimport parsikit\n\nparagraph = (\n    \"کتابخانه‌ی پارسی‌کیت مجموعه‌ای از ابزارهای معیارسازی و \"\n    \"اعتبارسنجی داده‌ها برای توسعه‌دهنده‌گان پایتون می‌باشد.\"\n)\n\nwrapped_lines = parsikit.reshape_paragraph_for_graphics(paragraph, max_chars_per_line=30)\nfor line in wrapped_lines:\n    print(line)\n```\n\n---\n\n## ۳. مدیریت تایپ زنده در Tkinter و CustomTkinter\n\nاصلاح خودکار ورودی‌های متنی حین تایپ کاربر بدون پرش کرسر:\n\n```python\nimport tkinter as tk\nimport parsikit\n\nroot = tk.Tk()\nroot.title(\"سامانه‌ی تایپ هوشمند\")\n\nentry = tk.Entry(root, font=(\"Vazirmatn\", 14), width=35)\nentry.pack(padx=20, pady=20)\n\n# اتصال دستیار هوشمند با حفظ موقعیت کرسر و میانبرها\nparsikit.bind_persian_input(\n    entry,\n    input_type=\"text\",\n    digit_style=\"persian\",\n    smart_spacing=True,\n    snippets={\"ق.ظ\": \"قبل از ظهر\", \"ب.ظ\": \"بعد از ظهر\"},\n    enable_shortcuts=True\n)\n\nroot.mainloop()\n```\n\n---\n\n## ۴. یکپارچه‌سازی با PyQt و PySide\n\nاتصال به ویجت‌های Qt (`QLineEdit`, `QTextEdit`):\n\n```python\nfrom PyQt6.QtWidgets import QApplication, QLineEdit, QVBoxLayout, QWidget\nimport parsikit\n\napp = QApplication([])\nwindow = QWidget()\nlayout = QVBoxLayout()\n\ncard_input = QLineEdit()\ncard_input.setPlaceholderText(\"شماره کارت بانکی...\")\nparsikit.bind_persian_input(card_input, input_type=\"card_number\")\n\nlayout.addWidget(card_input)\nwindow.setLayout(layout)\nwindow.show()\napp.exec()\n```\n\nمقادیر پشتیبانی‌شده برای `input_type`: `\"text\"`, `\"national_code\"`, `\"card_number\"`, `\"postal_code\"`, `\"sheba\"`.\n\n> **بسته‌های اختیاری و محیط‌های بدون نمایشگر:** پارسی‌کیت وابستگی گرافیکی اجباری ندارد؛ کتابخانه‌های `tkinter`، `customtkinter` (`CTkEntry` / `CTkTextbox`) یا Qt را جداگانه نصب کنید و در محیط‌های بدون صفحه نمایش از `QT_QPA_PLATFORM=offscreen` برای Qt استفاده نمایید.\n\n---\n\n## ۵. آزادسازی و قطع اتصال (`unbind_persian_input`)\n\nجهت قطع ارتباط رویدادها هنگام پاکسازی ویجت:\n\n```python\nparsikit.unbind_persian_input(entry)\n```\n",
    "headings": [
      {
        "id": "رهنمود-یکپارچه-سازی-با-واسط-های-گرافیکی-gui-و-رسم-متن",
        "text": "رهنمود: یکپارچه‌سازی با واسط‌های گرافیکی (GUI) و رسم متن",
        "level": 1
      },
      {
        "id": "۱-رسم-تصویر-و-متن-در-pillow-و-opencv",
        "text": "۱. رسم تصویر و متن در Pillow و OpenCV",
        "level": 2
      },
      {
        "id": "۲-شکستن-پاراگراف-های-طولانی-reshapeparagraphforgraphics",
        "text": "۲. شکستن پاراگراف‌های طولانی (reshapeparagraphforgraphics)",
        "level": 2
      },
      {
        "id": "۳-مدیریت-تایپ-زنده-در-tkinter-و-customtkinter",
        "text": "۳. مدیریت تایپ زنده در Tkinter و CustomTkinter",
        "level": 2
      },
      {
        "id": "۴-یکپارچه-سازی-با-pyqt-و-pyside",
        "text": "۴. یکپارچه‌سازی با PyQt و PySide",
        "level": 2
      },
      {
        "id": "۵-آزادسازی-و-قطع-اتصال-unbindpersianinput",
        "text": "۵. آزادسازی و قطع اتصال (unbindpersianinput)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/guides/gui_integration.md",
    "counterparts": {
      "fa": "guides/gui_integration",
      "en": "guides/gui_integration",
      "tg": "guides/gui_integration"
    },
    "counterpartSlug": "guides/gui_integration"
  },
  {
    "id": "prs-af-guides-web_backends",
    "slug": "guides/web_backends",
    "lang": "prs-af",
    "category": "guides",
    "title": "رهنمود: سیستم‌های بک‌اند وب (FastAPI و Django)",
    "summary": "رهنمود نحوه‌ی اتصال و استفاده از ParsiKit در فریم‌ورک‌های وب مدرن پایتون:",
    "content": "# رهنمود: سیستم‌های بک‌اند وب (FastAPI و Django)\n\nرهنمود نحوه‌ی اتصال و استفاده از ParsiKit در فریم‌ورک‌های وب مدرن پایتون:\n\n---\n\n## ۱. استفاده در FastAPI\n\nبه دلیل پشتیبانی بومی مودل‌های دامنه از Pydantic v2، می‌توانید آن‌ها را مستقیماً به عنوان نوعیت فیلدها در اسکیماها یا پارامترهای روت‌ها استفاده نمایید:\n\n```python\nfrom fastapi import FastAPI\nimport parsikit\nfrom pydantic import BaseModel\n\napp = FastAPI(title=\"سامانه‌ی فروش و خدمات\")\n\nclass CheckoutRequest(BaseModel):\n    customer_name: str\n    national_code: parsikit.NationalCode\n    mobile: parsikit.MobileNumber\n    sheba: parsikit.Sheba\n\n@app.post(\"/api/checkout\")\ndef checkout(payload: CheckoutRequest):\n    # صحت داده‌ها قبلاً به گونه‌ی کامل تصدیق گردیده است\n    return {\n        \"status\": \"success\",\n        \"customer\": parsikit.standardize_persian(payload.customer_name),\n        \"national_code_masked\": payload.national_code.masked,\n        \"mobile\": payload.mobile.to_national(),\n        \"bank\": payload.sheba.bank[\"name\"] if payload.sheba.bank else None,\n    }\n```\n\n---\n\n## ۲. استفاده در Django (مودل‌ها و فورم‌ها)\n\nاستفاده از توابع اعتبارسنجی در فیلدهای اختصاصی یا متد `clean`:\n\n```python\nfrom django.core.exceptions import ValidationError\nfrom django.db import models\nimport parsikit\n\nclass NationalCodeField(models.CharField):\n    description = \"شناسه ملی ۱۰ رقمی\"\n\n    def __init__(self, *args, **kwargs):\n        kwargs['max_length'] = 10\n        super().__init__(*args, **kwargs)\n\n    def validate(self, value, model_instance):\n        super().validate(value, model_instance)\n        if not parsikit.is_valid_national_code(value):\n            raise ValidationError(\n                \"کود شناسه واردشده معتبر نمی‌باشد.\",\n                code=\"invalid_national_code\"\n            )\n```\n\n---\n\n## ۳. میدل‌ویر معیارسازی جستجو در دیتابیس\n\nجهت انطباق دقیق عبارات جستجو شده با رکوردهای پایگاه داده:\n\n```python\ndef normalize_search_query(user_query: str) -> str:\n    clean = parsikit.standardize_persian(user_query, strip_diacritics_opt=True)\n    return clean\n```\n",
    "headings": [
      {
        "id": "رهنمود-سیستم-های-بک-اند-وب-fastapi-و-django",
        "text": "رهنمود: سیستم‌های بک‌اند وب (FastAPI و Django)",
        "level": 1
      },
      {
        "id": "۱-استفاده-در-fastapi",
        "text": "۱. استفاده در FastAPI",
        "level": 2
      },
      {
        "id": "۲-استفاده-در-django-مودل-ها-و-فورم-ها",
        "text": "۲. استفاده در Django (مودل‌ها و فورم‌ها)",
        "level": 2
      },
      {
        "id": "۳-میدل-ویر-معیارسازی-جستجو-در-دیتابیس",
        "text": "۳. میدل‌ویر معیارسازی جستجو در دیتابیس",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/guides/web_backends.md",
    "counterparts": {
      "fa": "guides/web_backends",
      "en": "guides/web_backends",
      "tg": "guides/web_backends"
    },
    "counterpartSlug": "guides/web_backends"
  },
  {
    "id": "prs-af-index",
    "slug": "index",
    "lang": "prs-af",
    "category": "getting-started",
    "title": "مستندات رسمی پارسی‌کیت (ParsiKit) نسخه ۳.۳.۴",
    "summary": "سلام توسعه‌دهنده و برنامه‌نویس گرامی! به مستندات رسمی کتابخانه‌ی پارسی‌کیت (ParsiKit) خوش آمدید.",
    "content": "# مستندات رسمی پارسی‌کیت (ParsiKit) نسخه ۳.۳.۴\n\nسلام توسعه‌دهنده و برنامه‌نویس گرامی! به مستندات رسمی کتابخانه‌ی **پارسی‌کیت (ParsiKit)** خوش آمدید.  \nاین پروژه توسط **علی کامرانی (MRThugh)** با هدف ایجاد یک زیرساخت معیاری، پُرشتاب، پایدار و کاملاً پایتونی و بدون وابستگی‌های سنگین بیرونی جهت پروسس اطلاعات فارسی و دری توسعه یافته است.\n\n---\n\n## پارسی‌کیت چیست و چه کاربردهایی دارد؟\n\nهنگام کار با داده‌های متنی و ارقام فارسی و دری در زبان برنامه‌نویسی پایتون، برنامه‌نویسان همواره با چالش‌های ساختاری زیر روبه‌رو می‌شوند:\n- تفاوت حروف در کیبوردها (مانند تایپ «ي» یا «ك» عربی به جای حروف معیاری دری/فارسی) که سیستم‌های جستجو در پایگاه‌های داده را مختل می‌سازد.\n- ناهماهنگی در نیم‌فاصله‌ها؛ مثلاً پیوسته‌گی ناصحیح پیشوندهای «می» و پسوندهای «ها» یا استفاده از فاصله‌های دراز معمولی.\n- درآمیختگی ارقام انگلیسی، عربی و فارسی در متون (مثلاً در فاکتورها و اسناد رسمی).\n- ضرورت اعتبارسنجی ارقام کارت‌های بانکی، کود ملی و تذکره، شماره‌های شبا، نمبر پلیت موترها یا کودهای پستی.\n- نیاز به تبدیل دقیق تاریخ‌های میلادی به گاهشماری هجری شمسی و تشخیص دقیق سال‌های کبیسه.\n- محاسبه‌ی مبالغ، مالیات بر ارزش افزوده و تبدیل ارقام به کلمات نوشتاری.\n\n**پارسی‌کیت** تمامی این نیازمندی‌ها را در قالبی سبک، خالص پایتونی (Pure Python) و بدون هیچ‌گونه بسته‌ی بیرونی (Zero-Dependency) فراهم ساخته است.\n\n---\n\n## چه مواردی خارج از حوزه‌ی کاری پارسی‌کیت است؟\n\nدرک محدوده‌ی کاری و مسئولیت‌های این کتابخانه بسیار حایز اهمیت است:\n1. **بررسی صحت ساختار و چک‌سام، نه استعلام هویت اشخاص:**  \n   تابع `is_valid_national_code` صرفاً طول و فرمول ریاضی مبنای ۱۱ چک‌سام را ارزیابی می‌کند. پارسی‌کیت به سامانه‌های آنلاین ادارات ثبت احوال یا تذکره متصل نیست و مشخصات فردی یا در قید حیات بودن دارنده‌ی سند را استعلام نمی‌نماید.\n2. **بررسی شماره کارت بانکی بر بنیاد الگوریتم لان (Luhn):**  \n   پارسی‌کیت ساختار ۱۶ رقمی و درستی الگوریتم لان را تصدیق نموده و بانک صادرکننده را از روی پیش‌شماره معین می‌نماید، اما وضعیت موجودی یا مسدود بودن حساب را کنترل نمی‌کند.\n\n---\n\n## نقشه‌ی راه مستندات و رهنمودها\n\n- 🚀 **[رهنمود نصب و عیارسازی (Installation)](installation.md)** — شیوه‌های نصب با pip، ابزارهای مدیریت پروژه یا از روی سورس.\n- ⚡ **[شروع سریع (Quickstart)](quickstart.md)** — اجرای نخستین برنامه‌ها در کمتر از ۵ دقیقه.\n- 📚 **آموزش‌های گام‌به‌گام (Tutorials):**\n  - [موتور تقویم چندکشوری و استخراج داده‌ها](tutorials/calendar.md)\n  - [پروسس متن و تنظیم نیم‌فاصله‌ها](tutorials/text_processing.md)\n  - [اعتبارسنجی کود ملی، شماره مبایل، کارت بانکی و شبا](tutorials/validation.md)\n  - [کار با ارقام، مبالغ و محاسبات مالی](tutorials/numbers_and_currency.md)\n  - [گاهشماری هجری شمسی، سال کبیسه و زمان نسبی](tutorials/datetime.md)\n  - [مودل‌های شی‌گرا و کار با Pydantic](tutorials/models.md)\n- 🛠 **رهنمودهای کاربردی (Guides):**\n  - [استفاده در سیستم‌های بک‌اند وب (FastAPI و Django)](guides/web_backends.md)\n  - [مصئونیت فورم‌ها و پنهان‌سازی معلومات حساس](guides/forms_and_security.md)\n  - [اتصال به واسط‌های گرافیکی و رسم متن (GUI)](guides/gui_integration.md)\n- 📖 **[مرجع عمومی توابع (API Reference)](api/index.md)**\n- 🔧 **[رفع مشکلات و خطاها (Troubleshooting)](troubleshooting.md)**\n- ❓ **[پرسش‌های متداول (FAQ)](faq.md)**\n",
    "headings": [
      {
        "id": "مستندات-رسمی-پارسی-کیت-parsikit-نسخه-۳-۳-۴",
        "text": "مستندات رسمی پارسی‌کیت (ParsiKit) نسخه ۳.۳.۴",
        "level": 1
      },
      {
        "id": "پارسی-کیت-چیست-و-چه-کاربردهایی-دارد؟",
        "text": "پارسی‌کیت چیست و چه کاربردهایی دارد؟",
        "level": 2
      },
      {
        "id": "چه-مواردی-خارج-از-حوزه-ی-کاری-پارسی-کیت-است؟",
        "text": "چه مواردی خارج از حوزه‌ی کاری پارسی‌کیت است؟",
        "level": 2
      },
      {
        "id": "نقشه-ی-راه-مستندات-و-رهنمودها",
        "text": "نقشه‌ی راه مستندات و رهنمودها",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/index.md",
    "counterparts": {
      "fa": "index",
      "en": "index",
      "tg": "index"
    },
    "counterpartSlug": "index"
  },
  {
    "id": "prs-af-installation",
    "slug": "installation",
    "lang": "prs-af",
    "category": "getting-started",
    "title": "رهنمود نصب و عیارسازی ParsiKit",
    "summary": "کتابخانه‌ی ParsiKit به پایتون نسخه‌ی 3.10 یا بالاتر نیاز دارد و کاملاً مستقل و فاقد هرگونه وابستگی بیرونی (Zero External Dependencies) است.",
    "content": "# رهنمود نصب و عیارسازی ParsiKit\n\nکتابخانه‌ی ParsiKit به پایتون نسخه‌ی **3.10** یا بالاتر نیاز دارد و کاملاً مستقل و فاقد هرگونه وابستگی بیرونی (Zero External Dependencies) است.\n\n---\n\n## ۱. نصب از طریق مخزن رسمی پایتون (PyPI)\n\nساده‌ترین شیوه برای نصب کتابخانه استفاده از ابزار `pip` است:\n\n```bash\npip install parsikit\n```\n\nجهت ارتقا به تازه‌ترین نسخه‌ی باثبات:\n```bash\npip install --upgrade parsikit\n```\n\n---\n\n## ۲. نصب در محیط‌های مجازی (Virtual Environments)\n\n### با استفاده از ماژول رسمی `venv`\n```bash\npython3 -m venv .venv\nsource .venv/bin/activate  # در سیستم‌عامل ویندوز: .venv\\Scripts\\activate\npip install parsikit\n```\n\n### با استفاده از Poetry\n```bash\npoetry add parsikit\n```\n\n### با استفاده از ابزار پُرشتاب uv\n```bash\nuv pip install parsikit\n```\n\n---\n\n## ۳. نصب مستقیم از روی سورس گیت‌هاب\n\nجهت توسعه و مشارکت یا استفاده از آخرین تغییرات شاخه‌ی اصلی:\n\n```bash\ngit clone https://github.com/MRThugh/ParsiKit.git\ncd ParsiKit\npip install -e .\n```\n\n---\n\n## ۴. ابزارها و وابستگی‌های اختیاری\n\nهسته‌ی پارسی‌کیت هیچ وابستگی اجباری ندارد. در صورت نیاز می‌توانید امکانات اختیاری را نصب کنید:\n- **پشتیبانی از Pydantic v2**: `pip install \"parsikit[pydantic]\"`\n- **واسط گرافیکی (`parsikit.gui`)**: کتابخانه‌های گرافیکی (`tkinter`، `customtkinter`، `PySide6`، `PyQt6`، `PySide2`، `PyQt5`) پکیج‌های اختیاری بیرونی استند و فقط برای برنامه‌های دسکتاپ لازم می‌شوند.\n\n---\n\n## ۵. بررسی صحت نصب\n\nبرای اطمینان از نصب کامل و خوانش نگارش کتابخانه، دستور زیر را در ترمینال اجرا کنید:\n\n```bash\npython3 -c \"import parsikit; print('ParsiKit version:', parsikit.__version__)\"\n```\n\nخروجی باید نگارش `3.3.4` را نمایش دهد.\n",
    "headings": [
      {
        "id": "رهنمود-نصب-و-عیارسازی-parsikit",
        "text": "رهنمود نصب و عیارسازی ParsiKit",
        "level": 1
      },
      {
        "id": "۱-نصب-از-طریق-مخزن-رسمی-پایتون-pypi",
        "text": "۱. نصب از طریق مخزن رسمی پایتون (PyPI)",
        "level": 2
      },
      {
        "id": "۲-نصب-در-محیط-های-مجازی-virtual-environments",
        "text": "۲. نصب در محیط‌های مجازی (Virtual Environments)",
        "level": 2
      },
      {
        "id": "با-استفاده-از-ماژول-رسمی-venv",
        "text": "با استفاده از ماژول رسمی venv",
        "level": 3
      },
      {
        "id": "با-استفاده-از-poetry",
        "text": "با استفاده از Poetry",
        "level": 3
      },
      {
        "id": "با-استفاده-از-ابزار-پُرشتاب-uv",
        "text": "با استفاده از ابزار پُرشتاب uv",
        "level": 3
      },
      {
        "id": "۳-نصب-مستقیم-از-روی-سورس-گیت-هاب",
        "text": "۳. نصب مستقیم از روی سورس گیت‌هاب",
        "level": 2
      },
      {
        "id": "۴-ابزارها-و-وابستگی-های-اختیاری",
        "text": "۴. ابزارها و وابستگی‌های اختیاری",
        "level": 2
      },
      {
        "id": "۵-بررسی-صحت-نصب",
        "text": "۵. بررسی صحت نصب",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/installation.md",
    "counterparts": {
      "fa": "installation",
      "en": "installation",
      "tg": "installation"
    },
    "counterpartSlug": "installation"
  },
  {
    "id": "prs-af-quickstart",
    "slug": "quickstart",
    "lang": "prs-af",
    "category": "getting-started",
    "title": "رهنمود شروع سریع ParsiKit",
    "summary": "در کمتر از ۵ دقیقه با بخش‌های اصلی کتابخانه‌ی ParsiKit آشنا شوید و اولین نمونه‌ها را اجرا کنید.",
    "content": "# رهنمود شروع سریع ParsiKit\n\nدر کمتر از ۵ دقیقه با بخش‌های اصلی کتابخانه‌ی ParsiKit آشنا شوید و اولین نمونه‌ها را اجرا کنید.\n\n---\n\n## ۱. معیارسازی و اصلاح متن\n\n```python\nimport parsikit\n\n# تبدیل حروف عربی و تنظیم فاصله‌های ناهماهنگ\nraw_text = \"ي كافيه كتاب ها رو برداري و بري\"\nclean_text = parsikit.standardize_persian(raw_text)\n\nprint(clean_text)\n# خروجی: ی کافیه کتاب‌ها رو برداری و بری\n```\n\n---\n\n## ۲. اعتبارسنجی کود ملی (کد ملی / شناسه)\n\n```python\nimport parsikit\n\ncode = \"0010123458\"\nnc = parsikit.NationalCode(code)\n\nprint(nc.is_valid)   # True (معتبر بودن بر اساس الگوریتم ریاضی)\nprint(nc.formatted)  # '001-012345-8'\nprint(nc.masked)     # '001-****45-8' (مناسب برای ثبت امن در لاگ‌ها)\nprint(nc.location)   # {'province': 'تهران', 'city': 'تهران مرکزی'}\n```\n\n---\n\n## ۳. ارقام و محاسبات مالی\n\n```python\nimport parsikit\n\namount = 1500000\n\n# قالب‌بندی با ارقام فارسی و جداکننده‌ی هزارگان\nformatted = parsikit.format_currency(amount, \"toman\", persian_digits=True)\nprint(formatted)\n# خروجی: ۱،۵۰۰،۰۰۰ تومان\n\n# تبدیل رقم به حروف نوشتاری\nwords = parsikit.number_to_words(amount)\nprint(f\"{words} تومان\")\n# خروجی: یک میلیون و پانصد هزار تومان\n```\n\n---\n\n## ۴. گاهشماری هجری شمسی و زمان نسبی\n\n```python\nimport parsikit\n\n# تبدیل تاریخ میلادی به هجری شمسی\njy, jm, jd = parsikit.gregorian_to_jalali(2026, 7, 6)\nmonth_name = parsikit.get_jalali_month_name(jm)\nprint(f\"{jd} {month_name} {jy}\")\n# خروجی: 15 تیر 1405\n\n# بیان زمان نسبی به زبان طبیعی\nimport datetime\nfive_mins_ago = datetime.datetime.now() - datetime.timedelta(minutes=5)\nprint(parsikit.humanize_relative_time(five_mins_ago))\n# خروجی: ۵ دقیقه پیش\n```\n\n---\n\n## ۵. شماره‌های مبایل و کارت‌های بانکی\n\n```python\nimport parsikit\n\n# شماره تلفون مبایل\nmobile = parsikit.MobileNumber(\"09123456789\")\nprint(mobile.to_international())  # '+989123456789'\nprint(mobile.operator)            # 'MCI'\nprint(mobile.masked)              # '0912***6789'\n\n# کارت بانکی\ncard = parsikit.BankCard(\"6037991122334455\")\nprint(card.bank[\"name\"] if card.bank else None)  # 'بانک ملی ایران'\nprint(card.formatted)                            # '6037-9911-2233-4455'\nprint(card.masked)                               # '6037-99**-****-4455'\n```\n",
    "headings": [
      {
        "id": "رهنمود-شروع-سریع-parsikit",
        "text": "رهنمود شروع سریع ParsiKit",
        "level": 1
      },
      {
        "id": "۱-معیارسازی-و-اصلاح-متن",
        "text": "۱. معیارسازی و اصلاح متن",
        "level": 2
      },
      {
        "id": "۲-اعتبارسنجی-کود-ملی-کد-ملی-شناسه",
        "text": "۲. اعتبارسنجی کود ملی (کد ملی / شناسه)",
        "level": 2
      },
      {
        "id": "۳-ارقام-و-محاسبات-مالی",
        "text": "۳. ارقام و محاسبات مالی",
        "level": 2
      },
      {
        "id": "۴-گاهشماری-هجری-شمسی-و-زمان-نسبی",
        "text": "۴. گاهشماری هجری شمسی و زمان نسبی",
        "level": 2
      },
      {
        "id": "۵-شماره-های-مبایل-و-کارت-های-بانکی",
        "text": "۵. شماره‌های مبایل و کارت‌های بانکی",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/quickstart.md",
    "counterparts": {
      "fa": "quickstart",
      "en": "quickstart",
      "tg": "quickstart"
    },
    "counterpartSlug": "quickstart"
  },
  {
    "id": "prs-af-troubleshooting",
    "slug": "troubleshooting",
    "lang": "prs-af",
    "category": "getting-started",
    "title": "رهنمود رفع مشکلات و عیب‌یابی (Troubleshooting)",
    "summary": "راهکارهای رفع مشکلات متداولی که امکان دارد حین استفاده از ParsiKit رخ دهد:",
    "content": "# رهنمود رفع مشکلات و عیب‌یابی (Troubleshooting)\n\nراهکارهای رفع مشکلات متداولی که امکان دارد حین استفاده از ParsiKit رخ دهد:\n\n---\n\n## ۱. بروز خطای SyntaxError در پایتون 3.10 و 3.11\n\n### علت مشکل\nقبل از پایتون 3.12، قرار دادن کاراکتر اسلش وارونه (`\\`) در داخل بخش‌های عبارتی f-string توسط دستور زبان پایتون مجاز نبود (PEP 701). در نسخه‌ی v3.3.0 در یک سطر از تابع `debug_text` چنین عبارتی وجود داشت که در پایتون 3.10 و 3.11 موجب بروز خطا می‌شد.\n\n### راهکار\nاین مورد از نگارش v3.3.1 به بعد به گونه‌ی کامل رفع گردیده است. کتابخانه را به تازه‌ترین نگارش ارتقا دهید:\n```bash\npip install --upgrade parsikit\n```\n\n---\n\n## ۲. نمایش ناخوانا یا علامت سوال حروف در ترمینال\n\n### علت مشکل\nهنگامی که رمزگذاری (Encoding) خروجی خط فرمان روی UTF-8 تنظیم نشده باشد، حروف فارسی و دری ممکن است به صورت علامت سوال یا نویسه‌های نامفهوم نمایش داده شوند.\n\n### راهکار\nرمزگذاری محیط را روی UTF-8 تنظیم نمایید:\n\nدر لینوکس و مک (Linux/macOS):\n```bash\nexport PYTHONIOENCODING=utf-8\n```\n\nدر پاورشل ویندوز (Windows PowerShell):\n```powershell\n$env:PYTHONIOENCODING=\"utf-8\"\n[Console]::OutputEncoding = [System.Text.Encoding]::UTF8\n```\n\n---\n\n## ۳. جدا افتادن یا معکوس شدن حروف در Pillow یا OpenCV\n\n### علت مشکل\nموتورهای رندر ۲بعدی به گونه‌ی پیش‌فرض چینش حروف متصل عربی و الگوریتم دوجهته‌ی یونیکد (BiDi) را پشتیبانی نمی‌کنند و کلمات را از چپ به راست و با حروف گسسته رسم می‌نمایند.\n\n### راهکار\nاز ماژول بازآرایی ParsiKit استفاده کنید:\n```python\nimport parsikit\n\nraw = \"پروسس تصویر\"\nreshaped = parsikit.reshape_for_graphics(raw)\n# رشته‌ی reshaped را به تابع رسم تصویر بدهید\n```\n\n---\n\n## ۴. پرتاب استثنای `InvalidNationalCodeError` برای ورودی ۱۰ رقمی\n\n### علت مشکل\nیک عدد ۱۰ رقمی اگر دارای ویژگی‌های زیر باشد پذیرفته نمی‌شود:\n۱. تمام ارقام آن یکسان باشد (مانند `1111111111`).\n۲. رقم دهم آن با باقیمانده‌ی الگوریتم ریاضی تقسیم بر ۱۱ (چک‌سام) مطابقت نداشته باشد.\n\n### راهکار\nمطمئن شوید که دیتای ورودی بر بنیاد الگوریتم ریاضی دارای رقم کنترلی معتبر است (مثلاً برای ارقام ابتدایی `001012345`، رقم چک‌سام درست `8` می‌باشد: `0010123458`).\n\n---\n\n## ۵. اختلاف یک‌روزه در حوت/اسفند یا سال‌های کبیسه‌ی هجری شمسی\n\n### علت مشکل\nدر تقویم هجری شمسی، سال‌های کبیسه از چرخه‌های نجومی پیروی می‌کنند (مثلاً سال‌های `1399` و `1403` کبیسه و ۳۶۶ روزه اند، اما `1400` و `1404` عادی اند).\n\n### راهکار\nاز تابع `is_jalali_leap` و ماژول `parsikit.calendar` استفاده کنید:\n```python\nimport parsikit\n\nprint(parsikit.is_jalali_leap(1399))  # True\nprint(parsikit.is_jalali_leap(1400))  # False\nprint(parsikit.is_jalali_leap(1403))  # True\n```\n\n---\n\n## ۶. ستاره‌دار شدن کامل ورودی‌های کوتاه یا نامعتبر در توابع ماسک\n\n### پرسش\nچرا `mask_mobile(\"0912\")`، `mask_mobile(\"0912345678\")`، `mask_card(\"6037\")` یا `mask_email(\"alice@localhost\")` به جای نگهداری بخش‌هایی از ورودی، تنها نشانه‌های ماسک (`****` یا `***@***`) برمی‌گردانند؟\n\n### پاسخ\nتوابع ماسک‌سازی فقط برای ورودی‌های دارای ساختار معیاری (مانند مبایل ۱۱ رقمی، کارت ۱۶ رقمی یا دامنه‌ی معتبر چندبخشی ایمیل بدون نویسه‌ی کنترلی) کناره‌ها را نگه می‌دارند. در ورودی‌های کوتاه یا نامعتبر — از جمله مبایل ۱۰ رقمی `\"0912345678\"` و ایمیل‌های دارای دامنه‌ی نادرست مانند `\"alice@localhost\"` یا `\"alice@bad!domain.com\"` — کل مقدار به‌گونهٔ محافظه‌کارانه ماسک می‌شود تا در لاگ‌ها افشا نگردد:\n```python\nimport parsikit\n\nprint(parsikit.mask_mobile(\"0912\"))             # '****'\nprint(parsikit.mask_mobile(\"0912345678\"))       # '**********'\nprint(parsikit.mask_card(\"6037\"))               # '****'\nprint(parsikit.mask_email(\"alice@localhost\"))   # '***@***'\n```\n\n---\n\n## ۷. نبود بسته‌های گرافیکی یا اجرای تست GUI بدون صفحه نمایش (Headless)\n\n### علت مشکل\nروی سرورهای لینوکس و محیط‌های CI بدون نمایشگر (`DISPLAY`) ممکن است کتابخانه‌های بیرونی GUI (`tkinter`، `PySide6`، `PyQt6`) نصب نباشند.\n\n### راهکار\n- کتابخانه‌های GUI اختیاری استند و هم‌راه پارسی‌کیت نصب نمی‌شوند؛ ابزار مورد نیاز پروژه‌ی خود را جداگانه نصب کنید.\n- برای آزمایش ویجت‌های Qt با `bind_persian_input()` در سرورهای بدون نمایشگر، مقدار `QT_QPA_PLATFORM=offscreen` را تنظیم نمایید.\n",
    "headings": [
      {
        "id": "رهنمود-رفع-مشکلات-و-عیب-یابی-troubleshooting",
        "text": "رهنمود رفع مشکلات و عیب‌یابی (Troubleshooting)",
        "level": 1
      },
      {
        "id": "۱-بروز-خطای-syntaxerror-در-پایتون-3-10-و-3-11",
        "text": "۱. بروز خطای SyntaxError در پایتون 3.10 و 3.11",
        "level": 2
      },
      {
        "id": "علت-مشکل",
        "text": "علت مشکل",
        "level": 3
      },
      {
        "id": "راهکار",
        "text": "راهکار",
        "level": 3
      },
      {
        "id": "۲-نمایش-ناخوانا-یا-علامت-سوال-حروف-در-ترمینال",
        "text": "۲. نمایش ناخوانا یا علامت سوال حروف در ترمینال",
        "level": 2
      },
      {
        "id": "علت-مشکل-2",
        "text": "علت مشکل",
        "level": 3
      },
      {
        "id": "راهکار-2",
        "text": "راهکار",
        "level": 3
      },
      {
        "id": "۳-جدا-افتادن-یا-معکوس-شدن-حروف-در-pillow-یا-opencv",
        "text": "۳. جدا افتادن یا معکوس شدن حروف در Pillow یا OpenCV",
        "level": 2
      },
      {
        "id": "علت-مشکل-3",
        "text": "علت مشکل",
        "level": 3
      },
      {
        "id": "راهکار-3",
        "text": "راهکار",
        "level": 3
      },
      {
        "id": "۴-پرتاب-استثنای-invalidnationalcodeerror-برای-ورودی-۱۰-رقمی",
        "text": "۴. پرتاب استثنای InvalidNationalCodeError برای ورودی ۱۰ رقمی",
        "level": 2
      },
      {
        "id": "علت-مشکل-4",
        "text": "علت مشکل",
        "level": 3
      },
      {
        "id": "راهکار-4",
        "text": "راهکار",
        "level": 3
      },
      {
        "id": "۵-اختلاف-یک-روزه-در-حوت-اسفند-یا-سال-های-کبیسه-ی-هجری-شمسی",
        "text": "۵. اختلاف یک‌روزه در حوت/اسفند یا سال‌های کبیسه‌ی هجری شمسی",
        "level": 2
      },
      {
        "id": "علت-مشکل-5",
        "text": "علت مشکل",
        "level": 3
      },
      {
        "id": "راهکار-5",
        "text": "راهکار",
        "level": 3
      },
      {
        "id": "۶-ستاره-دار-شدن-کامل-ورودی-های-کوتاه-یا-نامعتبر-در-توابع-ماسک",
        "text": "۶. ستاره‌دار شدن کامل ورودی‌های کوتاه یا نامعتبر در توابع ماسک",
        "level": 2
      },
      {
        "id": "پرسش",
        "text": "پرسش",
        "level": 3
      },
      {
        "id": "پاسخ",
        "text": "پاسخ",
        "level": 3
      },
      {
        "id": "۷-نبود-بسته-های-گرافیکی-یا-اجرای-تست-gui-بدون-صفحه-نمایش-headless",
        "text": "۷. نبود بسته‌های گرافیکی یا اجرای تست GUI بدون صفحه نمایش (Headless)",
        "level": 2
      },
      {
        "id": "علت-مشکل-6",
        "text": "علت مشکل",
        "level": 3
      },
      {
        "id": "راهکار-6",
        "text": "راهکار",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/prs-af/troubleshooting.md",
    "counterparts": {
      "fa": "troubleshooting",
      "en": "troubleshooting",
      "tg": "troubleshooting"
    },
    "counterpartSlug": "troubleshooting"
  },
  {
    "id": "prs-af-tutorials-calendar",
    "slug": "tutorials/calendar",
    "lang": "prs-af",
    "category": "tutorials",
    "title": "رهنمود عملی موتور تقویم چندکشوری و استخراج داده‌ها (v3.3.4)",
    "summary": "در این رهنمود با چگونگی کارکرد موتور تقویم ماژولار (IR، AF، TJ) و استخراج‌گر همه‌جانبه‌ی داده‌های ایرانی در پارسی‌کیت ۳.۳.۴ آشنا می‌شوید.",
    "content": "# رهنمود عملی موتور تقویم چندکشوری و استخراج داده‌ها (v3.3.4)\n\nدر این رهنمود با چگونگی کارکرد **موتور تقویم ماژولار** (`IR`، `AF`، `TJ`) و **استخراج‌گر همه‌جانبه‌ی داده‌های ایرانی** در پارسی‌کیت ۳.۳.۴ آشنا می‌شوید.\n\n---\n\n## ۱. کار هم‌زمان با تقویم افغانستان، ایران و تاجیکستان\n\n```python\nfrom parsikit import CalendarEngine\n\naf = CalendarEngine(\"AF\")  # هجری شمسی افغانستان (دری)\naf_ps = CalendarEngine(\"AF\", locale=\"ps-AF\")  # ماه‌های پشتو\nir = CalendarEngine(\"IR\")  # هجری شمسی ایران\ntj = CalendarEngine(\"TJ\")  # تقویم میلادی تاجیکستان\n\nprint(af.format_date(1404, 1, 1, pattern=\"DD MMMM YYYY\"))    # ۰۱ حمل ۱۴۰۴\nprint(af_ps.format_date(1404, 1, 1, pattern=\"DD MMMM YYYY\")) # ۰۱ وری ۱۴۰۴\nprint(ir.format_date(1404, 1, 1, pattern=\"DD MMMM YYYY\"))    # ۰۱ فروردین ۱۴۰۴\nprint(tj.format_date(2025, 3, 21, pattern=\"DD MMMM YYYY\"))   # 21 март 2025\n```\n\nبرای سنجش تحویل سال بر بنیاد وقت کابل در افغانستان، از `afghan_mode=\"kabul_astronomical\"` کار بگیرید:\n\n```python\naf_kabul = CalendarEngine(\"AF\", afghan_mode=\"kabul_astronomical\")\nprint(af_kabul.to_gregorian(1408, 1, 1))  # 2029-03-21\n```\n\n---\n\n## ۲. روزهای رخصتی، روزهای کاری و جدول ماهانه\n\n```python\n# تاریخ امروز بر بنیاد منطقه زمانی رسمی کشور (Asia/Kabul, Asia/Tehran, Asia/Dushanbe)\nprint(\"امروز در افغانستان:\", af.today())\n\n# شمارش روزهای کاری ماه حمل ۱۴۰۴ در افغانستان\nworkdays = af.count_workdays((1404, 1, 1), (1404, 1, 31))\nprint(\"روزهای کاری حمل ۱۴۰۴:\", workdays)\n\n# انتقال روز کاری تاجیکستان در سال ۲۰۲۶ (شنبه ۱۰ جنوری به جمعه ۲ جنوری)\nprint(\"تاجیکستان ۲۰۲۶-۰۱-۱۰ رخصتی است:\", tj.is_non_working_day(2026, 1, 10))  # False\n\n# تفکیک رخصتی قطعی از تخمینی (۱۹ حوت ۱۴۰۵ عید فطر دوم در ایران با وضعیت تخمینی است)\nprint(\"۱۴۰۵-۱۲-۱۹ (پیش‌فرض):\", ir.is_holiday(1405, 12, 19))                         # False\nprint(\"۱۴۰۵-۱۲-۱۹ (با تخمین‌ها):\", ir.is_holiday(1405, 12, 19, include_estimated=True)) # True\n\n# دریافت رویدادهای رسمی و رخصتی‌ها\nholidays = af.get_holidays(1404)\nfor item in holidays[:5]:\n    print(item.date, item.title, item.status.value)\n```\n\n---\n\n## ۳. استخراج معلومات ساختاریافته از متن‌های غیرساختاریافته\n\n```python\nfrom parsikit import extract_iranian_data\n\ntext = \"تماس: ۰۹۱۲۳۴۵۶۷۸۹، کارت ۶۰۳۷-۹۹۱۱-۲۲۳۳-۴۴۵۵ و شبا IR062960000000100324200001\"\nfor match in extract_iranian_data(text, mask=True):\n    assert text[match.start:match.end] == match.raw_value\n    print(match.type, match.normalized_value, match.masked_value)\n```\n",
    "headings": [
      {
        "id": "رهنمود-عملی-موتور-تقویم-چندکشوری-و-استخراج-داده-ها-v3-3-4",
        "text": "رهنمود عملی موتور تقویم چندکشوری و استخراج داده‌ها (v3.3.4)",
        "level": 1
      },
      {
        "id": "۱-کار-هم-زمان-با-تقویم-افغانستان،-ایران-و-تاجیکستان",
        "text": "۱. کار هم‌زمان با تقویم افغانستان، ایران و تاجیکستان",
        "level": 2
      },
      {
        "id": "۲-روزهای-رخصتی،-روزهای-کاری-و-جدول-ماهانه",
        "text": "۲. روزهای رخصتی، روزهای کاری و جدول ماهانه",
        "level": 2
      },
      {
        "id": "۳-استخراج-معلومات-ساختاریافته-از-متن-های-غیرساختاریافته",
        "text": "۳. استخراج معلومات ساختاریافته از متن‌های غیرساختاریافته",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/tutorials/calendar.md",
    "counterparts": {
      "fa": "tutorials/calendar",
      "en": "tutorials/calendar",
      "tg": "tutorials/calendar"
    },
    "counterpartSlug": "tutorials/calendar"
  },
  {
    "id": "prs-af-tutorials-datetime",
    "slug": "tutorials/datetime",
    "lang": "prs-af",
    "category": "tutorials",
    "title": "آموزش: تقویم هجری شمسی و زمان نسبی",
    "summary": "گاهشماری هجری شمسی (جلالی) تقویم رسمی خورشیدی است. ParsiKit الگوریتم‌های دقیق نجومی تبدیل تاریخ را بدون هیچ‌گونه وابستگی جانبی فراهم می‌آورد.",
    "content": "# آموزش: تقویم هجری شمسی و زمان نسبی\n\nگاهشماری هجری شمسی (جلالی) تقویم رسمی خورشیدی است. ParsiKit الگوریتم‌های دقیق نجومی تبدیل تاریخ را بدون هیچ‌گونه وابستگی جانبی فراهم می‌آورد.\n\n---\n\n## ۱. تبدیل میلادی به هجری شمسی\n\n```python\nimport parsikit\n\n# تبدیل تاریخ میلادی (سال، ماه، روز)\njy, jm, jd = parsikit.gregorian_to_jalali(2026, 7, 6)\nprint(f\"تاریخ هجری شمسی: {jy}/{jm:02d}/{jd:02d}\")\n# خروجی: تاریخ هجری شمسی: 1405/04/15\n\n# نام ماه\nmonth_name = parsikit.get_jalali_month_name(jm)\nprint(f\"{jd} {month_name} {jy}\")\n# خروجی: 15 تیر 1405\n```\n\n---\n\n## ۲. تبدیل هجری شمسی به میلادی\n\n```python\nimport parsikit\n\ngy, gm, gd = parsikit.jalali_to_gregorian(1405, 4, 15)\nprint(f\"تاریخ میلادی: {gy}-{gm:02d}-{gd:02d}\")\n# خروجی: تاریخ میلادی: 2026-07-06\n```\n\n---\n\n## ۳. سنجش سال‌های کبیسه\n\nدر گاهشماری هجری شمسی، سال‌های عادی ۳۶۵ روزه و سال‌های کبیسه ۳۶۶ روزه می‌باشند:\n\n```python\nimport parsikit\n\nprint(parsikit.is_jalali_leap(1399))  # True\nprint(parsikit.is_jalali_leap(1400))  # False\nprint(parsikit.is_jalali_leap(1403))  # True\nprint(parsikit.is_jalali_leap(1404))  # False\n```\n\n---\n\n## ۴. بیان زمان نسبی به زبان طبیعی\n\nتبدیل اختلاف زمانی ثانیه‌ها یا شیء زمانی به عبارت قابل فهم:\n\n```python\nimport datetime\nimport parsikit\n\n# ۵ دقیقه قبل\nprint(parsikit.humanize_relative_time(-300))\n# خروجی: ۵ دقیقه پیش\n\n# ۳ ساعت قبل\nprint(parsikit.humanize_relative_time(-10800))\n# خروجی: ۳ ساعت پیش\n\n# پس‌فردا\nprint(parsikit.humanize_relative_time(2 * 86400))\n# خروجی: پس‌فردا\n```\n",
    "headings": [
      {
        "id": "آموزش-تقویم-هجری-شمسی-و-زمان-نسبی",
        "text": "آموزش: تقویم هجری شمسی و زمان نسبی",
        "level": 1
      },
      {
        "id": "۱-تبدیل-میلادی-به-هجری-شمسی",
        "text": "۱. تبدیل میلادی به هجری شمسی",
        "level": 2
      },
      {
        "id": "۲-تبدیل-هجری-شمسی-به-میلادی",
        "text": "۲. تبدیل هجری شمسی به میلادی",
        "level": 2
      },
      {
        "id": "۳-سنجش-سال-های-کبیسه",
        "text": "۳. سنجش سال‌های کبیسه",
        "level": 2
      },
      {
        "id": "۴-بیان-زمان-نسبی-به-زبان-طبیعی",
        "text": "۴. بیان زمان نسبی به زبان طبیعی",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/tutorials/datetime.md",
    "counterparts": {
      "fa": "tutorials/datetime",
      "en": "tutorials/datetime",
      "tg": "tutorials/datetime"
    },
    "counterpartSlug": "tutorials/datetime"
  },
  {
    "id": "prs-af-tutorials-models",
    "slug": "tutorials/models",
    "lang": "prs-af",
    "category": "tutorials",
    "title": "آموزش: مودل‌های دامنه‌ی شی‌گرا (Domain Models)",
    "summary": "کتابخانه‌ی ParsiKit مودل‌های غنی ارزش‌محور (Value Objects) ارائه می‌کند که رشته‌های خام ورودی را درون شیءهای تصدیق‌شده قرار می‌دهند.",
    "content": "# آموزش: مودل‌های دامنه‌ی شی‌گرا (Domain Models)\n\nکتابخانه‌ی ParsiKit مودل‌های غنی ارزش‌محور (Value Objects) ارائه می‌کند که رشته‌های خام ورودی را درون شیءهای تصدیق‌شده قرار می‌دهند.\n\n---\n\n## ۱. نگاه کلی به مودل‌های دامنه\n\nهر مودل هنگام نمونه‌سازی، داده‌ی ورودی را اعتبارسنجی می‌کند و در صورت نادرست بودن، استثنای مشخصی پرتاب می‌نماید:\n\n| مودل | نوع داده‌ی هدف | استثنا در صورت نامعتبر بودن |\n|---|---|---|\n| `NationalCode` | شناسه / کود ملی (۱۰ رقمی) | `InvalidNationalCodeError` |\n| `MobileNumber` | شماره تلفون مبایل | `InvalidMobileError` |\n| `FixedLine` | تلفون ثابت و تشخیص ولایت | `ValidationError` |\n| `BankCard` | کارت بانکی ۱۶ رقمی | `InvalidCardNumberError` |\n| `Sheba` | شماره شبا / IBAN | `InvalidShebaError` |\n| `VehiclePlate` | نمبر پلیت وسایط نقلیه | `InvalidPlateError` |\n| `PersianText` | متن غنی با متدهای زنجیره‌ای | `ValueError` (برای ورودی غیررشته‌ای در Pydantic) |\n\n---\n\n## ۲. استفاده از `NationalCode`\n\n```python\nimport parsikit\n\nnc = parsikit.NationalCode(\"0010123458\")\n\nprint(str(nc))        # '0010123458'\nprint(nc.formatted)   # '001-012345-8'\nprint(nc.masked)      # '001-****45-8' (مناسب برای ثبت در لاگ‌ها)\nprint(nc.location)    # {'province': 'تهران', 'city': 'تهران مرکزی'}\n```\n\n---\n\n## ۳. استفاده از `MobileNumber`\n\n```python\nimport parsikit\n\nm = parsikit.MobileNumber(\"+989123456789\")\n\nprint(m.to_national())       # '09123456789'\nprint(m.to_international())  # '+989123456789'\nprint(m.operator)            # 'MCI'\nprint(m.masked)              # '0912***6789'\n```\n\n---\n\n## ۴. استفاده از `BankCard`\n\n```python\nimport parsikit\n\ncard = parsikit.BankCard(\"6037991122334455\")\n\nprint(card.bank[\"name\"] if card.bank else None)  # 'بانک ملی ایران'\nprint(card.formatted)                            # '6037-9911-2233-4455'\nprint(card.masked)                               # '6037-99**-****-4455'\n```\n\n---\n\n## ۵. هماهنگی مستقیم با Pydantic v2 و FastAPI\n\nمودل‌ها متد پروتکل `__get_pydantic_core_schema__` را تطبیق داده‌اند:\n\n```python\nfrom pydantic import BaseModel\nimport parsikit\n\nclass UserProfileSchema(BaseModel):\n    name: str\n    national_code: parsikit.NationalCode\n    phone: parsikit.MobileNumber\n    card: parsikit.BankCard\n\nprofile = UserProfileSchema(\n    name=\"احمد\",\n    national_code=\"0010123458\",\n    phone=\"09123456789\",\n    card=\"6037991122334455\",\n)\n\nprint(profile.model_dump())\n\n# اعتبارسنجی و سریال‌سازی JSON در Pydantic v2\nraw_json = profile.model_dump_json()\nrestored = UserProfileSchema.model_validate_json(raw_json)\nassert isinstance(restored.national_code, parsikit.NationalCode)\n```\n",
    "headings": [
      {
        "id": "آموزش-مودل-های-دامنه-ی-شی-گرا-domain-models",
        "text": "آموزش: مودل‌های دامنه‌ی شی‌گرا (Domain Models)",
        "level": 1
      },
      {
        "id": "۱-نگاه-کلی-به-مودل-های-دامنه",
        "text": "۱. نگاه کلی به مودل‌های دامنه",
        "level": 2
      },
      {
        "id": "۲-استفاده-از-nationalcode",
        "text": "۲. استفاده از NationalCode",
        "level": 2
      },
      {
        "id": "۳-استفاده-از-mobilenumber",
        "text": "۳. استفاده از MobileNumber",
        "level": 2
      },
      {
        "id": "۴-استفاده-از-bankcard",
        "text": "۴. استفاده از BankCard",
        "level": 2
      },
      {
        "id": "۵-هماهنگی-مستقیم-با-pydantic-v2-و-fastapi",
        "text": "۵. هماهنگی مستقیم با Pydantic v2 و FastAPI",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/tutorials/models.md",
    "counterparts": {
      "fa": "tutorials/models",
      "en": "tutorials/models",
      "tg": "tutorials/models"
    },
    "counterpartSlug": "tutorials/models"
  },
  {
    "id": "prs-af-tutorials-numbers_and_currency",
    "slug": "tutorials/numbers_and_currency",
    "lang": "prs-af",
    "category": "tutorials",
    "title": "آموزش: ارقام و محاسبات مالی در پایتون",
    "summary": "این آموزش نحوه‌ی تبدیل خط ارقام، تبدیل عدد به حروف، قالب‌بندی مبالغ و سنجش مالیات و اقساط را نشان می‌دهد.",
    "content": "# آموزش: ارقام و محاسبات مالی در پایتون\n\nاین آموزش نحوه‌ی تبدیل خط ارقام، تبدیل عدد به حروف، قالب‌بندی مبالغ و سنجش مالیات و اقساط را نشان می‌دهد.\n\n---\n\n## ۱. تبدیل خط ارقام\n\nتبدیل میان ارقام فارسی (`۰-۹`)، عربی (`٠-٩`) و انگلیسی (`0-9`):\n\n```python\nimport parsikit\n\n# انگلیسی به فارسی\nprint(parsikit.english_to_persian(\"آیدی کاربر: 1042\"))\n# 'آیدی کاربر: ۱۰۴۲'\n\n# فارسی/عربی به انگلیسی\nprint(parsikit.persian_to_english(\"مبلغ: ۲۵۰۰۰ ریال\"))\n# 'مبلغ: 25000 ریال'\n```\n\n---\n\n## ۲. تبدیل اعداد به حروف نوشتاری\n\nتبدیل سریع اعداد بزرگ به حروف با بهره‌گیری از کش داخلی:\n\n```python\nimport parsikit\n\nprint(parsikit.number_to_words(0))\n# 'صفر'\n\nprint(parsikit.number_to_words(1250000))\n# 'یک میلیون و دویست و پنجاه هزار'\n\nprint(parsikit.number_to_words(-42))\n# 'منفی چهل و دو'\n```\n\n---\n\n## ۳. تبدیلات پولی (ریال و تومان)\n\n```python\nimport parsikit\n\n# ریال به تومان (تقسیم بر ۱۰)\nprint(parsikit.rial_to_toman(500000))  # 50000\n\n# تومان به ریال (ضرب در ۱۰)\nprint(parsikit.toman_to_rial(50000))   # 500000\n\n# قالب‌بندی با جداکننده‌ی سه‌رقمی\nprint(parsikit.format_currency(12500000, \"toman\", persian_digits=True))\n# '۱۲،۵۰۰،۰۰۰ تومان'\n\n# نوشتن مبلغ به حروف\nprint(parsikit.format_currency_to_words(12500000, \"toman\"))\n# 'دوازده میلیون و پانصد هزار تومان'\n```\n\n---\n\n## ۴. محاسبه‌ی مالیات بر ارزش افزوده\n\nمحاسبه‌ی مالیات مطابق با نرخ تنظیم‌شده (پیش‌فرض: ۱۰٪):\n\n```python\nimport parsikit\n\ninvoice = parsikit.add_tax_and_toll(10000000)\nprint(f\"مبلغ پایه: {invoice['original_amount']:,}\")\nprint(f\"مالیات ({invoice['tax_rate']*100}%): {invoice['tax_amount']:,}\")\nprint(f\"مجموع قابل پرداخت: {invoice['total_amount']:,}\")\n```\n\n---\n\n## ۵. محاسبه‌ی اقساط ماهوار وام (Installments)\n\n```python\nimport parsikit\n\n# تسهیلات ۱۰۰ میلیون با سود سالانه‌ی ۲۳٪ برای مدت ۲۴ ماه\nloan = parsikit.calculate_installments(100_000_000, 23.0, 24)\n\nprint(\"قسط ماهانه:\", loan['monthly_installment'])\nprint(\"مجموع بازپرداخت:\", loan['total_payment'])\nprint(\"مفاد کل:\", loan['total_interest'])\n```\n",
    "headings": [
      {
        "id": "آموزش-ارقام-و-محاسبات-مالی-در-پایتون",
        "text": "آموزش: ارقام و محاسبات مالی در پایتون",
        "level": 1
      },
      {
        "id": "۱-تبدیل-خط-ارقام",
        "text": "۱. تبدیل خط ارقام",
        "level": 2
      },
      {
        "id": "۲-تبدیل-اعداد-به-حروف-نوشتاری",
        "text": "۲. تبدیل اعداد به حروف نوشتاری",
        "level": 2
      },
      {
        "id": "۳-تبدیلات-پولی-ریال-و-تومان",
        "text": "۳. تبدیلات پولی (ریال و تومان)",
        "level": 2
      },
      {
        "id": "۴-محاسبه-ی-مالیات-بر-ارزش-افزوده",
        "text": "۴. محاسبه‌ی مالیات بر ارزش افزوده",
        "level": 2
      },
      {
        "id": "۵-محاسبه-ی-اقساط-ماهوار-وام-installments",
        "text": "۵. محاسبه‌ی اقساط ماهوار وام (Installments)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/tutorials/numbers_and_currency.md",
    "counterparts": {
      "fa": "tutorials/numbers_and_currency",
      "en": "tutorials/numbers_and_currency",
      "tg": "tutorials/numbers_and_currency"
    },
    "counterpartSlug": "tutorials/numbers_and_currency"
  },
  {
    "id": "prs-af-tutorials-text_processing",
    "slug": "tutorials/text_processing",
    "lang": "prs-af",
    "category": "tutorials",
    "title": "آموزش: پروسس متن و تنظیم نیم‌فاصله‌ها",
    "summary": "مدیریت متن در نرم‌افزارها نیازمند حل تفاوت‌های کیبورد، نیم‌فاصله‌ها، اعراب و ارقام ترکیبی است.",
    "content": "# آموزش: پروسس متن و تنظیم نیم‌فاصله‌ها\n\nمدیریت متن در نرم‌افزارها نیازمند حل تفاوت‌های کیبورد، نیم‌فاصله‌ها، اعراب و ارقام ترکیبی است.\n\n---\n\n## ۱. معیارسازی کاراکترها\n\nکاربران معمولاً به دلیل تنظیمات کیبورد حروف عربی تایپ می‌کنند:\n- «ي» عربی به جای «ی»\n- «ك» عربی به جای «ک»\n- «ة» تای مربوطه\n\nتابع `standardize_persian` این حروف را معیارسازی می‌کند:\n\n```python\nimport parsikit\n\ndirty = \"اين يك متن پيچيده با كد است.\"\nclean = parsikit.standardize_persian(dirty)\nprint(clean)\n# 'این یک متن پیچیده با کد است.'\n```\n\n---\n\n## ۲. تنظیم نیم‌فاصله‌ها (ZWNJ)\n\nپیشوندهای فعلی (`می‌`، `نمی‌`) و پسوندها (`‌ها`، `‌ترین`، `‌مند`) نیازمند نیم‌فاصله (`\\u200C`) هستند:\n\n```python\nimport parsikit\n\nraw = \"کتاب ها می روند و بر می گردند\"\nclean = parsikit.standardize_persian(raw)\nprint(clean)\n# 'کتاب‌ها می‌روند و برمی‌گردند'\n```\n\n---\n\n## ۳. حذف اعراب و حرکات\n\n```python\nimport parsikit\n\nvowelized = \"سَلامٌ عَلَیکُم وَ رَحمَةُ الله\"\nclean = parsikit.strip_diacritics(vowelized)\nprint(clean)\n# 'سلام علیکم و رحمة الله'\n```\n\n---\n\n## ۴. اصلاح متن تایپ‌شده با کیبورد انگلیسی\n\n```python\nimport parsikit\n\nmistyped = \"sghl phgaj,k ],ji?\"\npersian = parsikit.correct_keyboard_layout(mistyped)\nprint(persian)\n# 'سلام حالتون چطوره؟'\n```\n\n---\n\n## ۵. تولید اسلاگ سئو (`slugify`)\n\n```python\nimport parsikit\n\ntitle = \"معرفی نسخه جدید پارسی کیت\"\nslug = parsikit.slugify(title)\nprint(slug)\n# 'moarefi-neskheh-jadid-parsi-kit'\n```\n\n---\n\n## ۶. پوشاندن معلومات حساس\n\nبرای پنهان‌سازی نمایشی و محافظت در فایل‌های ثبت وقایع (لاگ‌ها — نه جایگزین رمزنگاری):\n\n```python\nprint(parsikit.mask_mobile(\"09123456789\"))          # '0912***6789'\nprint(parsikit.mask_mobile(\"0912345678\"))           # '**********' (ورودی نامعتبر به طور کامل پوشانده می‌شود)\nprint(parsikit.mask_card(\"6037991122334455\"))       # '6037-99**-****-4455'\nprint(parsikit.mask_national_code(\"7730123452\"))    # '773-****45-2'\nprint(parsikit.mask_email(\"kamrani.exe@gmail.com\")) # 'ka********e@gmail.com'\n```\n\n",
    "headings": [
      {
        "id": "آموزش-پروسس-متن-و-تنظیم-نیم-فاصله-ها",
        "text": "آموزش: پروسس متن و تنظیم نیم‌فاصله‌ها",
        "level": 1
      },
      {
        "id": "۱-معیارسازی-کاراکترها",
        "text": "۱. معیارسازی کاراکترها",
        "level": 2
      },
      {
        "id": "۲-تنظیم-نیم-فاصله-ها-zwnj",
        "text": "۲. تنظیم نیم‌فاصله‌ها (ZWNJ)",
        "level": 2
      },
      {
        "id": "۳-حذف-اعراب-و-حرکات",
        "text": "۳. حذف اعراب و حرکات",
        "level": 2
      },
      {
        "id": "۴-اصلاح-متن-تایپ-شده-با-کیبورد-انگلیسی",
        "text": "۴. اصلاح متن تایپ‌شده با کیبورد انگلیسی",
        "level": 2
      },
      {
        "id": "۵-تولید-اسلاگ-سئو-slugify",
        "text": "۵. تولید اسلاگ سئو (slugify)",
        "level": 2
      },
      {
        "id": "۶-پوشاندن-معلومات-حساس",
        "text": "۶. پوشاندن معلومات حساس",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/tutorials/text_processing.md",
    "counterparts": {
      "fa": "tutorials/text_processing",
      "en": "tutorials/text_processing",
      "tg": "tutorials/text_processing"
    },
    "counterpartSlug": "tutorials/text_processing"
  },
  {
    "id": "prs-af-tutorials-validation",
    "slug": "tutorials/validation",
    "lang": "prs-af",
    "category": "tutorials",
    "title": "آموزش: اعتبارسنجی شناسه‌ها و ساختارهای رسمی",
    "summary": "موتورهای اعتبارسنجی ParsiKit برای تصدیق ساختار انواع شناسه‌ها و اسناد:",
    "content": "# آموزش: اعتبارسنجی شناسه‌ها و ساختارهای رسمی\n\nموتورهای اعتبارسنجی ParsiKit برای تصدیق ساختار انواع شناسه‌ها و اسناد:\n\n---\n\n## ۱. کود شناسایی ملی (کد ملی)\n\nکود ملی یک شماره‌ی ۱۰ رقمی است که رقم دهم آن حاصل فرمول چک‌سام مبنای ۱۱ با ضرایب وزنی ۱۰ تا ۲ می‌باشد:\n\n```python\nimport parsikit\n\n# اعتبارسنجی\nprint(parsikit.is_valid_national_code(\"0010123458\"))  # True\nprint(parsikit.is_valid_national_code(\"1111111111\"))  # False (ارقام تکراری)\nprint(parsikit.is_valid_national_code(\"0010123451\"))  # False (چک‌سام نادرست)\n\n# قالب‌بندی\nprint(parsikit.format_national_code(\"0010123458\"))    # '001-012345-8'\n\n# تشخیص محل صدور\nprint(parsikit.detect_national_code_location(\"0010123458\"))\n# {'province': 'تهران', 'city': 'تهران مرکزی'}\n```\n\n---\n\n## ۲. شماره‌های مبایل\n\n```python\nimport parsikit\n\nphone = \"+989123456789\"\nprint(parsikit.is_valid_mobile(phone))           # True\nprint(parsikit.normalize_mobile(phone, \"0\"))     # '09123456789'\nprint(parsikit.detect_mobile_operator(phone))    # 'MCI'\n```\n\n---\n\n## ۳. کارت‌های بانکی و شماره‌ی شبا\n\n### کارت‌های ۱۶ رقمی\nبررسی الگوریتم لان (Luhn) و شناسایی بانک صادرکننده:\n\n```python\nimport parsikit\n\ncard = \"6037991122334455\"\nprint(parsikit.is_valid_card_number(card))       # True\nprint(parsikit.format_card_number(card))         # '6037-9911-2233-4455'\nprint(parsikit.detect_bank_from_card(card))      # 'بانک ملی ایران'\n```\n\n### شماره‌ی شبا (IBAN)\nبررسی ۲۴ رقم بر اساس ISO 7064 Mod 97-10:\n\n```python\nimport parsikit\n\nsheba = \"IR120170000000123456789012\"\nprint(parsikit.is_valid_sheba(sheba))             # True\nprint(parsikit.detect_bank_from_sheba(sheba))     # 'بانک ملی ایران'\n```\n\n---\n\n## ۴. کود پستی و قبوض خدماتی\n\n```python\nimport parsikit\n\n# کود پستی ۱۰ رقمی\nprint(parsikit.is_valid_postal_code(\"1417466191\"))  # True\nprint(parsikit.format_postal_code(\"1417466191\"))    # '14174-66191'\n\n# شناسه‌ی قبض و پرداخت\nbill_id = \"982765410123\"\npay_id = \"12500345\"\n```\n",
    "headings": [
      {
        "id": "آموزش-اعتبارسنجی-شناسه-ها-و-ساختارهای-رسمی",
        "text": "آموزش: اعتبارسنجی شناسه‌ها و ساختارهای رسمی",
        "level": 1
      },
      {
        "id": "۱-کود-شناسایی-ملی-کد-ملی",
        "text": "۱. کود شناسایی ملی (کد ملی)",
        "level": 2
      },
      {
        "id": "۲-شماره-های-مبایل",
        "text": "۲. شماره‌های مبایل",
        "level": 2
      },
      {
        "id": "۳-کارت-های-بانکی-و-شماره-ی-شبا",
        "text": "۳. کارت‌های بانکی و شماره‌ی شبا",
        "level": 2
      },
      {
        "id": "کارت-های-۱۶-رقمی",
        "text": "کارت‌های ۱۶ رقمی",
        "level": 3
      },
      {
        "id": "شماره-ی-شبا-iban",
        "text": "شماره‌ی شبا (IBAN)",
        "level": 3
      },
      {
        "id": "۴-کود-پستی-و-قبوض-خدماتی",
        "text": "۴. کود پستی و قبوض خدماتی",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/prs-af/tutorials/validation.md",
    "counterparts": {
      "fa": "tutorials/validation",
      "en": "tutorials/validation",
      "tg": "tutorials/validation"
    },
    "counterpartSlug": "tutorials/validation"
  },
  {
    "id": "tg-api-cache",
    "slug": "api/cache",
    "lang": "tg",
    "category": "api",
    "title": "Маълумотномаи модули кэш (parsikit.cache)",
    "summary": "Зерсохтори нигаҳдории муваққатӣ дар хотира (In-Memory Cache) бо суръати баланд ва амнияти комил дар баробари риштаҳои ҳамзамон (Thread-safe) барои оптимизатсияи ҳисобҳои вазнин.",
    "content": "# Маълумотномаи модули кэш (`parsikit.cache`)\n\nЗерсохтори нигаҳдории муваққатӣ дар хотира (In-Memory Cache) бо суръати баланд ва амнияти комил дар баробари риштаҳои ҳамзамон (Thread-safe) барои оптимизатсияи ҳисобҳои вазнин.\n\n---\n\n## Тавсифи умумӣ\n\nМодули `parsikit.cache` механизмҳои нигаҳдории муваққатии LRU-ро дар хотираи оперативӣ таъмин мекунад, ки аз ҷониби функсияҳои вазнини монанди `parsikit.number.number_to_words` истифода мешаванд.\n\n---\n\n## Синфҳо (Classes)\n\n### `ThreadSafeLRUCache`\n\n```python\nclass ThreadSafeLRUCache:\n    def __init__(self, maxsize: int = 1024) -> None\n```\n\nКэши сабук дар хотира, ки бо қулфи бозворидии `threading.RLock` муҳофизат шудааст, то дастрасии бехатари ҳамзамон ва рекурсивиро таъмин намояд.\n\n#### Қоидаҳои ғунҷоиш (Capacity Rules)\n- `maxsize` бояд адади бутун (`int`) бошад. Дар сурати ғайр хатогии `TypeError` рух медиҳад.\n- `maxsize >= 0`. Ададҳои манфӣ боиси `ValueError` мешаванд.\n- `maxsize == 0`: Дар ҳолати бидуни захирасозӣ амал мекунад.\n\n#### Методҳо ва хосиятҳо\n- **`get(key: Any, default: Any = None) -> Any`**: Дарёфти қимат аз кэш ва навсозии мавқеи калид ҳамчун охирин истифодашуда (MRU).\n- **`set(key: Any, value: Any) -> None`**: Илова ё навсозии қимат дар кэш бо хориҷ кардани кӯҳнатарин ашё дар сурати пур будани ғунҷоиш.\n- **`clear() -> None`**: Тоза кардани тамоми иттилоот ва аз нав баргардонидани омор.\n- **`pop(key: Any, default: Any = ...) -> Any`**: Хориҷ ва бозпас гирифтани қимати калид.\n- **`keys_order`**: Рӯйхати калидҳои захирашуда аз кӯҳнатарин то тозатарин.\n- **`__len__()` ва `__contains__(key)`**: Ҳисоби теъдоди ашё ва санҷиши мавҷудияти калид.\n\n---\n\n## Декораторҳо (Decorators)\n\n### `@memoize`\n\n```python\ndef memoize(maxsize: int = 1024) -> Callable[[Callable[..., _T]], Callable[..., _T]]\n```\n\nДекораторе, ки натиҷаи иҷрои функсияро бо истифода аз нусхаи махсуси `ThreadSafeLRUCache` нигоҳ медорад.\n\n#### Хусусиятҳо\n- **Мутобиқат бо танзимоти саросарӣ**: Тағйирёбандаи `parsikit.config.enable_cache`-ро тафтиш карда, дар сурати хомӯш будан, функсияро мустақиман иҷро менамояд.\n- **Амнияти риштагӣ**: Бо истифода аз `threading.RLock` аз ихтилофи риштаҳо ҷилавгирӣ мешавад.\n- **Дастгирии аргументҳои Unhashable**: Ҳангоми гирифтани рӯйхатҳо ё луғатҳо, кэшкунӣ бидуни партофтани хатогии `TypeError` гузаронида шуда, функсия муқаррарӣ иҷро мегардад.\n- **Методҳои назоратӣ**:\n  - `func.cache`: Истинод ба объекти кэш.\n  - `func.cache_clear()`: Поксозии кэш ва сифр кардани ҳисобкунакҳо.\n  - `func.cache_info()`: Баргардонидани тапли `CacheInfo(hits, misses, maxsize, currsize)`.\n",
    "headings": [
      {
        "id": "маълумотномаи-модули-кэш-parsikit-cache",
        "text": "Маълумотномаи модули кэш (parsikit.cache)",
        "level": 1
      },
      {
        "id": "тавсифи-умумӣ",
        "text": "Тавсифи умумӣ",
        "level": 2
      },
      {
        "id": "синфҳо-classes",
        "text": "Синфҳо (Classes)",
        "level": 2
      },
      {
        "id": "threadsafelrucache",
        "text": "ThreadSafeLRUCache",
        "level": 3
      },
      {
        "id": "декораторҳо-decorators",
        "text": "Декораторҳо (Decorators)",
        "level": 2
      },
      {
        "id": "memoize",
        "text": "@memoize",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/tg/api/cache.md",
    "counterparts": {
      "fa": "api/cache",
      "en": "api/cache",
      "prs-af": "api/cache"
    },
    "counterpartSlug": "api/cache"
  },
  {
    "id": "tg-api-calendar",
    "slug": "api/calendar",
    "lang": "tg",
    "category": "api",
    "title": "parsikit.calendar — Муҳаррики модулии тақвими бисёркишварӣ",
    "summary": "Зерсистемаи parsikit.calendar дар версияи ParsiKit v3.3.3 муаррифӣ шудааст ва як зерсохтори холиси Python бидуни вобастагиҳои беруна барои тақвимҳои минтақавӣ мебошад. Ин меъморӣ риёзиёти тақвимӣ, профилҳои кишварҳо, қои",
    "content": "# `parsikit.calendar` — Муҳаррики модулии тақвими бисёркишварӣ\n\nЗерсистемаи `parsikit.calendar` дар версияи **ParsiKit v3.3.3** муаррифӣ шудааст ва як зерсохтори холиси Python бидуни вобастагиҳои беруна барои тақвимҳои минтақавӣ мебошад. Ин меъморӣ риёзиёти тақвимӣ, профилҳои кишварҳо, қоидаҳои такроршавӣ, ислоҳияҳои расмии солона, ҷустуҷӯи индексии $O(1)$ ва маҳаллисозиро аз ҳам ҷудо мекунад.\n\n---\n\n## Профилҳои расмии кишварҳо\n\n| Кишвар | Рамзи ISO | Тақвими шаҳрвандӣ | Забони пешфарз | Оғози ҳафта | Рӯзҳои истироҳат |\n|---|---|---|---|---|---|\n| **Тоҷикистон** | `TJ` | `gregorian` | `tg-TJ` | Душанбе (`0`) | Шанбе ва Якшанбе (`5, 6`) |\n| **Эрон** | `IR` | `iranian_solar_hijri` | `fa-IR` | Шанбе (`5`) | Ҷумъа (`4`) |\n| **Афғонистон** | `AF` | `afghan_solar_hijri` | `fa-AF` (`ps-AF` дастгирӣ мешавад) | Шанбе (`5`) | Ҷумъа (`4`) |\n\n---\n\n## Сохтан ва танзими `CalendarEngine`\n\n```python\nfrom parsikit.calendar import CalendarEngine\n\ntj = CalendarEngine(\"TJ\")\nir = CalendarEngine(\"IR\")\naf_kabul = CalendarEngine(\"AF\", locale=\"ps-AF\", afghan_mode=\"kabul_astronomical\")\n```\n\n### Параметрҳои созанда\n- `country`: Рамзи кишвар (`\"TJ\"`, `\"IR\"`, `\"AF\"`). Дар сурати нодурустӣ `InvalidCountryError` ба миён меояд.\n- `locale`: Забони намоиш (`\"en\"`, `\"tg-TJ\"`, `\"fa-IR\"`, `\"fa-AF\"`, `\"ps-AF\"`).\n- `afghan_mode`: Усули ҳисоб барои Афғонистон (`\"standard\"`, `\"kabul_astronomical\"` ё `\"arithmetic_33\"`).\n- `lunar_method`: Усули тахминии тақвими қамарӣ (`\"tabular_civil\"` ё `\"tabular_kuwaiti\"`).\n\n---\n\n## Методҳои асосӣ\n\n- **Табдил ва санҷиши сана:** `today()`, `to_gregorian()`, `from_gregorian()`, `convert_date()`, `is_valid_date()`, `is_leap_year()`\n- **Метамаълумот ва қолаббандӣ:** `get_weekday()`, `get_month_info()`, `get_year_info()`, `format_date()`\n- **Ҷустуҷӯи рӯйдодҳо ва идҳо:** `get_day_summary(..., include_estimated=False)`, `get_events(..., include_estimated=False)`, `get_year_events()`, `get_holidays(..., include_estimated=False)`, `get_events_by_category()`\n- **Рӯзҳои корӣ ва ҷадвали моҳона:** `is_holiday(..., include_estimated=False)`, `is_non_working_day(..., include_estimated=False)`, `count_workdays(..., include_estimated=False)`, `get_upcoming_events(..., include_estimated=False)`, `get_month(..., include_estimated=False)`, `get_month_grid(..., include_estimated=False)`, `get_week(..., include_estimated=False)`\n- **Санҷиши махзани додаҳо:** `validate_datasets(raise_on_error=False)`\n\n---\n\n## Дақиқӣ, эътимоднокӣ, минтақаи вақт ва авлавият\n\n1. **Идҳои расмӣ, рӯзҳои ғайрикорӣ ва соли эътибори қонунӣ (`TJ`):** Мутобиқи Қонуни Ҷумҳурии Тоҷикистон «Дар бораи рӯзҳои ид» (бо тағйиру иловаҳо), идҳои моддаи 2 ба монанди Иди Сада (30 январ), Тиргон (1 июл), Меҳргон (15 октябр), 1 май ва Рӯзи Президент (16 ноябр) иди расмӣ (`is_public_holiday=True`), вале рӯзи корӣ (`is_non_working_day=False`) мебошанд; танҳо 9 иди моддаи 3 рӯзҳои ғайрикорӣ ҳастанд. Майдони `effective_from` **аввалин соли эътибори қонунии баргузории солонаро** нишон медиҳад, на соли қабули қонунро агар сана аллакай гузашта бошад (масалан, 11 январ аз соли `2026`, 21 апрел аз `2026`, 7 июн Рӯзи амнияти озуқаворӣ аз `2027`).\n2. **Интиқоли рӯзҳои истироҳат ва авлавият (`workdays.json`):** Тартиби авлавияти рӯзи ғайрикорӣ чунин аст: (1) рӯзи кории таъйиншуда, (2) рӯзи истироҳати интиқолшуда (масалан `2026-01-02` ↔ `2026-01-10` ва `2026-03-27` ↔ `2026-03-14`), (3) истироҳати ҳафта, (4) иди ғайрикории тасдиқшуда, (5) иди ғайрикории тахминӣ танҳо бо `include_estimated=True`.\n3. **Тафсири идҳои тахминӣ (`include_estimated=False`):** Идҳои қамарии бидуни тасдиқи расмӣ мақоми `estimated` доранд. Бо пешфарз (`include_estimated=False`), `is_holiday()`, `is_non_working_day()`, `count_workdays()`, `get_holidays()` ва намудҳои моҳ/ҳафта танҳо идҳои тасдиқшударо ба ҳисоб мегиранд; `get_events()` бошад рӯйдодҳои тахминиро бо мақоми аслиашон нигоҳ медорад.\n4. **`today()` ва дақиқии Эрону Афғонистон:** `today()` вақти расмии кишварро (`Asia/Dushanbe` `+05:00`, `Asia/Tehran` `+03:30`, `Asia/Kabul` `+04:30`) истифода мебарад. Дар Эрон давраи `1300–1500 SH` бо ҷадвали Донишгоҳи Теҳрон санҷида шудааст, `1250–1550 SH` мустақиман эътидоли баҳориро ҳисоб мекунад ва `1178–1249` / `1551–1633 SH` ба Борковский (1996) такя мекунад. Дар Афғонистон усулҳои `standard`, `kabul_astronomical` (`69.1833° E`, тафовут дар `1375`, `1379`, `1408 SH`) ва `arithmetic_33` (фарқ дар `1503 SH`) ба таври ошкоро тавсиф шудаанд.\n",
    "headings": [
      {
        "id": "parsikit-calendar-муҳаррики-модулии-тақвими-бисёркишварӣ",
        "text": "parsikit.calendar — Муҳаррики модулии тақвими бисёркишварӣ",
        "level": 1
      },
      {
        "id": "профилҳои-расмии-кишварҳо",
        "text": "Профилҳои расмии кишварҳо",
        "level": 2
      },
      {
        "id": "сохтан-ва-танзими-calendarengine",
        "text": "Сохтан ва танзими CalendarEngine",
        "level": 2
      },
      {
        "id": "параметрҳои-созанда",
        "text": "Параметрҳои созанда",
        "level": 3
      },
      {
        "id": "методҳои-асосӣ",
        "text": "Методҳои асосӣ",
        "level": 2
      },
      {
        "id": "дақиқӣ-эътимоднокӣ-минтақаи-вақт-ва-авлавият",
        "text": "Дақиқӣ, эътимоднокӣ, минтақаи вақт ва авлавият",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/api/calendar.md",
    "counterparts": {
      "fa": "api/calendar",
      "en": "api/calendar",
      "prs-af": "api/calendar"
    },
    "counterpartSlug": "api/calendar"
  },
  {
    "id": "tg-api-datetime",
    "slug": "api/datetime",
    "lang": "tg",
    "category": "api",
    "title": "Маълумотномаи модули сана ва вақт (parsikit.datetime)",
    "summary": "Функсияҳои табдили тақвими ҳиҷрии шамсӣ (ҷалолӣ) ва милодӣ, муайян кардани соли кабиса ва ифодаи вақти нисбӣ:",
    "content": "# Маълумотномаи модули сана ва вақт (`parsikit.datetime`)\n\nФунксияҳои табдили тақвими ҳиҷрии шамсӣ (ҷалолӣ) ва милодӣ, муайян кардани соли кабиса ва ифодаи вақти нисбӣ:\n\n---\n\n## Функсияҳои асосӣ\n\n### `gregorian_to_jalali(gy: int, gm: int, gd: int) -> tuple[int, int, int]`\nТабдили санаи милодӣ (сол, моҳ, рӯз) ба санаи шамсӣ бо дақиқияти астрономӣ. Моҳ (1 то 12) ва рӯз (1 то 31) санҷида шуда, дар сурати нодуруст будан `ValueError` медиҳад.\n\n### `jalali_to_gregorian(jy: int, jm: int, jd: int) -> tuple[int, int, int]`\nТабдили санаи шамсӣ (сол, моҳ, рӯз) ба муодили милодӣ бо санҷиши ҳудуди моҳ ва рӯз.\n\n### `is_jalali_leap(jy: int) -> bool`\nСанҷиши 366-рӯза будан (соли кабиса) дар тақвими шамсӣ.\n\n### `get_jalali_month_name(month: int) -> str`\nБаргардонидани номи моҳи шамсӣ аз рӯи шумораи моҳ (1 то 12).\n\n### `format_jalali(jy: int, jm: int, jd: int, pattern: str = \"YYYY/MM/DD\", *, persian_digits: bool = False) -> str`\nҚолаббандии санаи шамсӣ тибқи намунаи додашуда (бо имкони `persian_digits=True` барои рақамҳои шарқӣ).\n\n### `humanize_relative_time(dt_or_seconds, reference=None) -> str`\nТабдили фарқияти вақт ё объекти `datetime` ба ибораи фаҳмои табиӣ (масалан `'ҳоло'`, `'15 дақиқа пеш'`, `'дирӯз'`, `'дар 2 соати оянда'`).\n",
    "headings": [
      {
        "id": "маълумотномаи-модули-сана-ва-вақт-parsikit-datetime",
        "text": "Маълумотномаи модули сана ва вақт (parsikit.datetime)",
        "level": 1
      },
      {
        "id": "функсияҳои-асосӣ",
        "text": "Функсияҳои асосӣ",
        "level": 2
      },
      {
        "id": "gregoriantojalali-gy-int-gm-int-gd-int-tuple-int-int-int",
        "text": "gregoriantojalali(gy: int, gm: int, gd: int) -> tuple[int, int, int]",
        "level": 3
      },
      {
        "id": "jalalitogregorian-jy-int-jm-int-jd-int-tuple-int-int-int",
        "text": "jalalitogregorian(jy: int, jm: int, jd: int) -> tuple[int, int, int]",
        "level": 3
      },
      {
        "id": "isjalalileap-jy-int-bool",
        "text": "isjalalileap(jy: int) -> bool",
        "level": 3
      },
      {
        "id": "getjalalimonthname-month-int-str",
        "text": "getjalalimonthname(month: int) -> str",
        "level": 3
      },
      {
        "id": "formatjalali-jy-int-jm-int-jd-int-pattern-str-yyyy-mm-dd-persiandigits-bool-false-str",
        "text": "formatjalali(jy: int, jm: int, jd: int, pattern: str = \"YYYY/MM/DD\", , persiandigits: bool = False) -> str",
        "level": 3
      },
      {
        "id": "humanizerelativetime-dtorseconds-reference-none-str",
        "text": "humanizerelativetime(dtorseconds, reference=None) -> str",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/tg/api/datetime.md",
    "counterparts": {
      "fa": "api/datetime",
      "en": "api/datetime",
      "prs-af": "api/datetime"
    },
    "counterpartSlug": "api/datetime"
  },
  {
    "id": "tg-api-dev_and_gui",
    "slug": "api/dev_and_gui",
    "lang": "tg",
    "category": "api",
    "title": "Маълумотномаи модулҳои ташхис ва интерфейси графикӣ (parsikit.dev, parsikit.gui)",
    "summary": "Қолаббандии ҳушманди матн, ки таъсири аломатҳои бепаҳноро (нимафосила, эъроб) ба назар гирифта, баробарсозии сутунҳоро аз рӯи паҳнои воқеии экран ҳисоб мекунад. Аз нишонаҳои :fa ва :p барои табдили худкори рақамҳо пуштиб",
    "content": "# Маълумотномаи модулҳои ташхис ва интерфейси графикӣ (`parsikit.dev`, `parsikit.gui`)\n\n---\n\n## Ҳамоҳангсозии визуалӣ ва ташхиси матн (`parsikit.dev`)\n\n### `pformat(template: str, *args, **kwargs) -> str`\nҚолаббандии ҳушманди матн, ки таъсири аломатҳои бепаҳноро (нимафосила, эъроб) ба назар гирифта, баробарсозии сутунҳоро аз рӯи паҳнои воқеии экран ҳисоб мекунад. Аз нишонаҳои `:fa` ва `:p` барои табдили худкори рақамҳо пуштибонӣ менамояд.\n\n### `persian_fstring(template: str, **kwargs) -> str`\nАрзёбии сатрҳои қолаббандӣ бо хондани худкори тағйирёбандаҳо аз муҳити барнома ва татбиқи баробарсозии визуалӣ.\n\n### `inspect_text(text: str) -> dict`\nТаҳлили муфассали матн ва пешниҳоди ҳисоботи оморӣ аз теъдоди ҳарфҳо, нимафосилаҳо ва пешниҳодҳои ислоҳӣ.\n\n### `debug_text(text: str) -> None`\nЧопи гузориши ранга ва сохторёфта дар консоли фармонҳо бо риояи стандартҳои `NO_COLOR`, `FORCE_COLOR`, терминали Windows (`WT_SESSION`) ва ConEmu.\n\n### `validate_batch(items: list, model_class, silent: bool = False) -> dict`\nСанҷиши эътибори ҳамзамони гурӯҳи калони маълумот дар асоси яке аз моделҳои ParsiKit ва таҳияи ҷадвали натиҷаҳо.\n\n---\n\n## Бозсозии хат ва идораи вуруди графикӣ (`parsikit.reshaper`, `parsikit.gui`)\n\n### `reshape_for_graphics(text: str, reverse: bool = True) -> str`\nПайваст кардани ҳарфҳо ва танзими самти навишт барои муҳаррикҳои 2D, ки HarfBuzz надоранд (монанди Pillow, Pygame, OpenCV).\n\n### `reshape_paragraph_for_graphics(text: str, max_chars_per_line: int, reverse: bool = True) -> list[str]`\nТақсим ва бозсозии бандҳои дарози матнӣ ба сатрҳои мувофиқ барои расмкашӣ.\n\n### `bind_persian_input(widget, input_type: Literal[\"text\", \"national_code\", \"card_number\", \"postal_code\", \"sheba\"] = \"text\", *, digit_style: Literal[\"persian\", \"english\", \"native\", \"none\"] | None = None, smart_spacing: bool = False, snippets: dict[str, str] | None = None, enable_shortcuts: bool = False) -> None`\nПайваст кардани ёвари худкори навишти форсӣ ба майдонҳои вуруди графикӣ:\n- **Китобхонаҳои дастгиришаванда (вобастагиҳои ихтиёрии беруна)**:\n  - Майдонҳои Tkinter (`tk.Entry`, `ttk.Entry`, `tk.Text`)\n  - Элементҳои CustomTkinter (`ctk.CTkEntry`, `ctk.CTkTextbox`)\n  - Фреймворки Qt (`QLineEdit`, `QTextEdit`, `QPlainTextEdit` дар PyQt5, PyQt6, PySide2, PySide6)\n  - *Эзоҳ:* Китобхонаҳои графикӣ бо ParsiKit насб намешаванд ва танҳо ҳангоми ниёз алоҳида насб мегарданд.\n- **Нигоҳдории ҳушманди мавқеи курсор (Cursor Tracking)**:\n  - Пешгирӣ аз ҷаҳиши курсор бо `SequenceMatcher` ва табдили дақиқи индекси UTF-16 барои эмоҷиҳо дар Qt.\n  - Ҳифзи рӯйдодҳои мавҷудаи барнома дар Tkinter (`add=\"+\"`), сарфи назар кардани тугмаҳои `Ctrl`/`Alt` ва ивази забон ва нигоҳдории таърихи Undo.\n- **Параметрҳо**:\n  - `input_type`: навъи вурудӣ (`\"text\"`, `\"national_code\"`, `\"card_number\"`, `\"postal_code\"`, ё `\"sheba\"`).\n  - `digit_style`: тарзи табдили рақамҳо (`None`, `\"persian\"`, `\"english\"`, `\"native\"`, ё `\"none\"`).\n  - `smart_spacing`: ислоҳи худкори нимафосилаҳо (`ме-`, `-ҳо`) бо ҳифзи фосилаи фаъоли чоп.\n  - `snippets`: луғати ихтисорот барои ҷойгузинии зуд.\n  - `enable_shortcuts`: пешфарз `False`; ҳангоми `True` тугмаҳои `Shift+Space`-ро фаъол месозад.\n\n### `unbind_persian_input(widget) -> None`\nҚатъи бехатари пайвасти идоракунандаҳои ParsiKit (аз ҷумла ҷудосозии `QShortcut` дар Qt) бе таъсир ба функсияҳои дигари барнома ё виҷетҳои нестшуда.\n",
    "headings": [
      {
        "id": "маълумотномаи-модулҳои-ташхис-ва-интерфейси-графикӣ-parsikit-dev-parsikit-gui",
        "text": "Маълумотномаи модулҳои ташхис ва интерфейси графикӣ (parsikit.dev, parsikit.gui)",
        "level": 1
      },
      {
        "id": "ҳамоҳангсозии-визуалӣ-ва-ташхиси-матн-parsikit-dev",
        "text": "Ҳамоҳангсозии визуалӣ ва ташхиси матн (parsikit.dev)",
        "level": 2
      },
      {
        "id": "pformat-template-str-args-kwargs-str",
        "text": "pformat(template: str, args, kwargs) -> str",
        "level": 3
      },
      {
        "id": "persianfstring-template-str-kwargs-str",
        "text": "persianfstring(template: str, kwargs) -> str",
        "level": 3
      },
      {
        "id": "inspecttext-text-str-dict",
        "text": "inspecttext(text: str) -> dict",
        "level": 3
      },
      {
        "id": "debugtext-text-str-none",
        "text": "debugtext(text: str) -> None",
        "level": 3
      },
      {
        "id": "validatebatch-items-list-modelclass-silent-bool-false-dict",
        "text": "validatebatch(items: list, modelclass, silent: bool = False) -> dict",
        "level": 3
      },
      {
        "id": "бозсозии-хат-ва-идораи-вуруди-графикӣ-parsikit-reshaper-parsikit-gui",
        "text": "Бозсозии хат ва идораи вуруди графикӣ (parsikit.reshaper, parsikit.gui)",
        "level": 2
      },
      {
        "id": "reshapeforgraphics-text-str-reverse-bool-true-str",
        "text": "reshapeforgraphics(text: str, reverse: bool = True) -> str",
        "level": 3
      },
      {
        "id": "reshapeparagraphforgraphics-text-str-maxcharsperline-int-reverse-bool-true-list-str",
        "text": "reshapeparagraphforgraphics(text: str, maxcharsperline: int, reverse: bool = True) -> list[str]",
        "level": 3
      },
      {
        "id": "bindpersianinput-widget-inputtype-literal-text-nationalcode-cardnumber-postalcode-sheba-text-digitstyle-literal-persian-english-native-none-none-none-smartspacing-bool-false-snippets-dict-str-str-none-none-enableshortcuts-bool-false-none",
        "text": "bindpersianinput(widget, inputtype: Literal[\"text\", \"nationalcode\", \"cardnumber\", \"postalcode\", \"sheba\"] = \"text\", , digitstyle: Literal[\"persian\", \"english\", \"native\", \"none\"] | None = None, smartspacing: bool = False, snippets: dict[str, str] | None = None, enableshortcuts: bool = False) -> None",
        "level": 3
      },
      {
        "id": "unbindpersianinput-widget-none",
        "text": "unbindpersianinput(widget) -> None",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/tg/api/dev_and_gui.md",
    "counterparts": {
      "fa": "api/dev_and_gui",
      "en": "api/dev_and_gui",
      "prs-af": "api/dev_and_gui"
    },
    "counterpartSlug": "api/dev_and_gui"
  },
  {
    "id": "tg-api-extraction",
    "slug": "api/extraction",
    "lang": "tg",
    "category": "api",
    "title": "parsikit.extraction — Истихроҷгари универсалии додаҳои Эрон",
    "summary": "Модули parsikit.extraction матнҳои омехтаи форсӣ, арабӣ ва англисиро барои дарёфт ва истихроҷи шиносаҳои эронӣ таҳлил намуда, мустақиман аз функсияҳои parsikit.validators ва ниқоббандии parsikit.text истифода мебарад.",
    "content": "# `parsikit.extraction` — Истихроҷгари универсалии додаҳои Эрон\n\nМодули `parsikit.extraction` матнҳои омехтаи форсӣ, арабӣ ва англисиро барои дарёфт ва истихроҷи шиносаҳои эронӣ таҳлил намуда, мустақиман аз функсияҳои `parsikit.validators` ва ниқоббандии `parsikit.text` истифода мебарад.\n\n---\n\n## Навъҳои маълумоти дастгиришаванда (`IranianEntityType`)\n\n| Навъ | Тавсиф | Механизми санҷиш |\n|---|---|---|\n| `\"mobile\"` | Рақамҳои телефони мобилӣ (`09...`, `+989...`) | `is_valid_mobile` |\n| `\"landline\"` | Телефонҳои собит бо рамзи минтақа (`021...`) | `is_valid_landline` |\n| `\"national_code\"` | Рамзи миллии 10-рақама | `is_valid_national_code` |\n| `\"corporate_id\"` | Шиносаи миллии 11-рақамаи шахсони ҳуқуқӣ | `is_valid_corporate_id` |\n| `\"bank_card\"` | Кортҳои бонкии 16-рақама бо санҷиши Лун | `is_valid_card_number` |\n| `\"sheba\"` | Суратҳисоби IBAN / Шебои 26-аломата (`IR...`) | `is_valid_sheba` |\n| `\"postal_code\"` | Индекси почтавии 10-рақама | `is_valid_postal_code` |\n| `\"vehicle_plate\"` | Рақами давлатии нақлиёт | `parse_plate` |\n| `\"bill\"` | Шиносаи қабз ва пардохт | `is_valid_bill_and_payment` |\n\n---\n\n## Намунаи истифода\n\n```python\nfrom parsikit.extraction import extract_iranian_data\n\nmatches = extract_iranian_data(\n    text,\n    types=None,\n    include_invalid=False,\n    deduplicate=True,\n    mask=False,\n)\n```\n\n---\n\n## Майдонҳои `ExtractedMatch`\n\n- `type`: Номи навъи шиноса\n- `raw_value`: Қисми дақиқи матни аслӣ (`text[start:end]`)\n- `normalized_value`: Қимати стандартшуда бо рақамҳои лотинӣ\n- `start` ва `end`: Индекси дақиқи оғоз ва анҷом дар матни аслӣ\n- `is_valid`: Натиҷаи санҷиши сохторӣ ва математикӣ\n- `validation_errors`: Рӯйхати хатогиҳо дар сурати нодуруст будан\n- `masked_value`: Қимати ниқобшуда ҳангоми `mask=True`\n- `metadata`: Маълумоти иловагӣ (бонк, оператор, вилоят)\n\n---\n\n## Амният ва пешгирии ҳампӯшонӣ\n\n- **Набудани сабти худкор дар лог:** Маълумоти ҳассос ба таври худкор дар логҳои система сабт намегардад.\n- **Ниқоббандии эҳтиёткорона (`mask=True`):** Қоидаҳои бехатари `parsikit.text`-ро риоя мекунад (ниқоббандии пурраи рақамҳои кӯтоҳ ё нодуруст, нигоҳдории канорҳои Шебо танҳо барои дарозии `>= 20`, телефони собит танҳо бо 11 рақам ва ниқоббандии чандрақама барои қабзҳои 6-рақама). Ин абзор барои намоиш ва сабт дар лог аст, на рамзгузорӣ.\n- **Пешгирии хатогии зерсатрҳо:** Рақамҳои дохилии корт ё суратҳисоби Шебо ҳамчун рамзи миллии 10-рақама истихроҷ намешаванд.\n",
    "headings": [
      {
        "id": "parsikit-extraction-истихроҷгари-универсалии-додаҳои-эрон",
        "text": "parsikit.extraction — Истихроҷгари универсалии додаҳои Эрон",
        "level": 1
      },
      {
        "id": "навъҳои-маълумоти-дастгиришаванда-iranianentitytype",
        "text": "Навъҳои маълумоти дастгиришаванда (IranianEntityType)",
        "level": 2
      },
      {
        "id": "намунаи-истифода",
        "text": "Намунаи истифода",
        "level": 2
      },
      {
        "id": "майдонҳои-extractedmatch",
        "text": "Майдонҳои ExtractedMatch",
        "level": 2
      },
      {
        "id": "амният-ва-пешгирии-ҳампӯшонӣ",
        "text": "Амният ва пешгирии ҳампӯшонӣ",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/api/extraction.md",
    "counterparts": {
      "fa": "api/extraction",
      "en": "api/extraction",
      "prs-af": "api/extraction"
    },
    "counterpartSlug": "api/extraction"
  },
  {
    "id": "tg-api-index",
    "slug": "api/index",
    "lang": "tg",
    "category": "api",
    "title": "Маълумотномаи мукаммали API (ParsiKit)",
    "summary": "Феҳристи ҳамаи модулҳо ва функсияҳои расмии дастрас дар ParsiKit v3.3.4:",
    "content": "# Маълумотномаи мукаммали API (ParsiKit)\n\nФеҳристи ҳамаи модулҳо ва функсияҳои расмии дастрас дар **ParsiKit v3.3.4**:\n\n| Модул | Тавсифи вазифа | Ҳуҷҷатгузории муфассал |\n|---|---|---|\n| `parsikit.calendar` | Муҳаррики модулии тақвими бисёркишварӣ (`TJ`, `IR`, `AF`), рӯйдодҳо ва ҷадвалҳо | [Маълумотномаи тақвим](calendar.md) |\n| `parsikit.extraction` | Истихроҷгари универсалии додаҳои Эрон аз матнҳои омехта бо ниқоббандӣ | [Маълумотномаи истихроҷ](extraction.md) |\n| `parsikit.text` | Ҳамоҳангсозии ҳарфҳо, нимафосила, ҳазфи эъроб, истихроҷи додаҳо ва ниқоббандӣ | [Маълумотномаи матн](text.md) |\n| `parsikit.validators` | Санҷиши рамзи миллӣ, телефон, кортҳои бонкӣ, суратҳисобҳо ва рақамҳои нақлиёт | [Маълумотномаи эътиборсанҷӣ](validators.md) |\n| `parsikit.models` | Моделҳои сохторёфтаи OOP бо дастгирии бевосита аз Pydantic v2 | [Маълумотномаи моделҳо](models.md) |\n| `parsikit.datetime` | Табдили тақвими шамсӣ ва милодӣ, соли кабиса, номи моҳҳо ва вақти нисбӣ | [Маълумотномаи сана ва вақт](datetime.md) |\n| `parsikit.number` ва `parsikit.currency` | Табдили рақамҳо, адад ба калимаҳо, амалиёти молиявӣ ва ҳисоби фоизҳо | [Маълумотномаи рақамҳо ва молия](number_and_currency.md) |\n| `parsikit.dev` ва `parsikit.gui` | Ҳамоҳангсозии визуалӣ, ташхиси матн, гузориши гурӯҳӣ ва интерфейси графикӣ | [Маълумотномаи ташхис ва GUI](dev_and_gui.md) |\n| `parsikit.reshaper` | Бозсозии хатти пайваста барои муҳаррикҳои графикӣ ва тасвирҳо | [Маълумотномаи бозсозии хат](reshaper.md) |\n| `parsikit.cache` | Зерсохтори кэши баландсуръат ва амн дар муҳити бисёрриштагӣ | [Маълумотномаи кэш](cache.md) |\n| `parsikit.config` ва `parsikit.exceptions` | Танзимоти саросарӣ ва дарахти истисноҳои сохторёфта | [Танзимот ва истисноҳо](#танзимоти-саросарӣ-ва-истисноҳо) |\n\n---\n\n## Танзимоти саросарӣ ва истисноҳо\n\n### Танзимоти саросарӣ (`parsikit.config`)\n- `default_tax_rate: float`: Меъёри пешфарзи андоз (пешфарз: `0.10`).\n- `default_currency: str`: Воҳиди пулии пешфарзи система, `\"toman\"` ё `\"rial\"` (пешфарз: `\"toman\"`).\n- `enable_cache: bool`: Фаъолсозии кэши LRU барои ҳисобҳои вазнин (пешфарз: `True`).\n\n### Синфҳои истисно (`parsikit.exceptions`)\nҲамаи хатогиҳои махсус аз `ParsiKitError` ва `ValidationError` (зери синфи `ValueError`) мерос мегиранд:\n- `InvalidNationalCodeError`\n- `InvalidMobileError`\n- `InvalidCardNumberError`\n- `InvalidShebaError`\n- `InvalidPostalCodeError`\n- `InvalidPlateError`\n- `InvalidBillError`\n",
    "headings": [
      {
        "id": "маълумотномаи-мукаммали-api-parsikit",
        "text": "Маълумотномаи мукаммали API (ParsiKit)",
        "level": 1
      },
      {
        "id": "танзимоти-саросарӣ-ва-истисноҳо",
        "text": "Танзимоти саросарӣ ва истисноҳо",
        "level": 2
      },
      {
        "id": "танзимоти-саросарӣ-parsikit-config",
        "text": "Танзимоти саросарӣ (parsikit.config)",
        "level": 3
      },
      {
        "id": "синфҳои-истисно-parsikit-exceptions",
        "text": "Синфҳои истисно (parsikit.exceptions)",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/tg/api/index.md",
    "counterparts": {
      "fa": "api/index",
      "en": "api/index",
      "prs-af": "api/index"
    },
    "counterpartSlug": "api/index"
  },
  {
    "id": "tg-api-models",
    "slug": "api/models",
    "lang": "tg",
    "category": "api",
    "title": "Маълумотномаи моделҳои объекти нигаронидашуда (parsikit.models)",
    "summary": "Моделҳои сохторёфтаи маълумотӣ (Value Objects), ки ҳангоми сохта шудан маълумотро санҷида, хусусиятҳои иловагиро дастрас мегардонанд:",
    "content": "# Маълумотномаи моделҳои объекти нигаронидашуда (`parsikit.models`)\n\nМоделҳои сохторёфтаи маълумотӣ (Value Objects), ки ҳангоми сохта шудан маълумотро санҷида, хусусиятҳои иловагиро дастрас мегардонанд:\n- **Мураттабсозӣ ва муқоиса**: воридшавӣ аз `StringLikeMixin` бо амалгарҳои `<, <=, >, >=` ва имкони ҷобаҷокунии мустақим бо `sorted()`.\n- **Ҳолати `strict=False`**: бозгашти бехатари `.formatted` ва `.masked` дар вуруди нопурра бидуни хатои ғайричашмдошт ва бидуни ифшои рақамҳои хом (ниқоббандии пурраи эҳтиёткорона барои вуруди кӯтоҳ ё нодуруст).\n- **Ҳифзи маълумоти маҳрам**: ниқоббандии эҳтиёткорона дар паёмҳои истисно (нигоҳдории канорҳо танҳо дар қолабҳои комил ё Шебои камаш 20-аломата, ва ниқоббандии пурра барои вуруди кӯтоҳ/нодуруст ва рақамҳои нақлиёт).\n\n---\n\n## 1. `NationalCode(code: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.formatted: str` (қолаби стандартӣ: `'001-012345-8'`)\n- `.masked: str` (ниқобпӯшшуда: `'001-****45-8'`)\n- `.location: dict | None` (`{\"province\": ..., \"city\": ...}`)\n- Истисно: `InvalidNationalCodeError`\n\n---\n\n## 2. `MobileNumber(phone: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.to_national() -> str` (масалан: `'09123456789'`)\n- `.to_international() -> str` (масалан: `'+989123456789'`)\n- `.masked: str` (масалан: `'0912***6789'`)\n- `.operator: str | None` (номи ширкати мобилӣ, масалан: `'MCI'`)\n- Истисно: `InvalidMobileError`\n\n---\n\n## 3. `BankCard(card: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.formatted: str` (чор рақамӣ бо хатча: `'6037-9911-2233-4455'`)\n- `.masked: str` (масалан: `'6037-99**-****-4455'`)\n- `.bank: BankDetails | None` (номи бонки содиркунанда)\n- Истисно: `InvalidCardNumberError`\n\n---\n\n## 4. `Sheba(sheba: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.formatted: str` (қолаби фосиладор бо 4 рамз)\n- `.bank: BankDetails | None`\n- `.account_number: str`\n- Истисно: `InvalidShebaError`\n\n---\n\n## 5. `VehiclePlate(plate: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.formatted: str` (масалан: `'۱۲ ب ۳۴۵ - ایران ۶۸'`)\n- `.category: str` (шахсӣ, таксӣ, давлатӣ)\n- `.province: str`\n- `.province_code: str`\n- `.details: PlateDetails | None`\n- Истисно: `InvalidPlateError`\n\n---\n\n## 6. `FixedLine(phone: str, strict: bool = True)`\n- `.is_valid: bool`\n- `.to_national() -> str` (масалан: `'02188888888'`)\n- `.to_international() -> str` (масалан: `'+982188888888'`)\n- `.area_code: str` (масалан: `'021'`)\n- `.province: str | None`\n- Истисно: `ValidationError`\n\n---\n\n## 7. `PersianText(text: str)`\n- `.raw: str`\n- `.standardize(strip_diacritics_opt: bool = False, preserve_arabic: bool = False) -> PersianText`\n- `.beautify() -> PersianText`\n- `.strip_diacritics() -> PersianText`\n- `.correct_layout() -> PersianText`\n- `.extract_mobiles() -> list[str]`\n- `.extract_national_codes() -> list[str]`\n- `.to_number() -> int`\n",
    "headings": [
      {
        "id": "маълумотномаи-моделҳои-объекти-нигаронидашуда-parsikit-models",
        "text": "Маълумотномаи моделҳои объекти нигаронидашуда (parsikit.models)",
        "level": 1
      },
      {
        "id": "1-nationalcode-code-str-strict-bool-true",
        "text": "1. NationalCode(code: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "2-mobilenumber-phone-str-strict-bool-true",
        "text": "2. MobileNumber(phone: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "3-bankcard-card-str-strict-bool-true",
        "text": "3. BankCard(card: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "4-sheba-sheba-str-strict-bool-true",
        "text": "4. Sheba(sheba: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "5-vehicleplate-plate-str-strict-bool-true",
        "text": "5. VehiclePlate(plate: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "6-fixedline-phone-str-strict-bool-true",
        "text": "6. FixedLine(phone: str, strict: bool = True)",
        "level": 2
      },
      {
        "id": "7-persiantext-text-str",
        "text": "7. PersianText(text: str)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/api/models.md",
    "counterparts": {
      "fa": "api/models",
      "en": "api/models",
      "prs-af": "api/models"
    },
    "counterpartSlug": "api/models"
  },
  {
    "id": "tg-api-number_and_currency",
    "slug": "api/number_and_currency",
    "lang": "tg",
    "category": "api",
    "title": "Маълумотномаи рақамҳо ва амалиёти молиявӣ (parsikit.number, parsikit.currency)",
    "summary": "Табдили рақамҳои англисӣ (0-9) ба рақамҳои шарқӣ (۰-۹).",
    "content": "# Маълумотномаи рақамҳо ва амалиёти молиявӣ (`parsikit.number`, `parsikit.currency`)\n\n---\n\n## Рақамҳо (`parsikit.number`)\n\n### `english_to_persian(text: str) -> str`\nТабдили рақамҳои англисӣ (`0-9`) ба рақамҳои шарқӣ (`۰-۹`).\n\n### `persian_to_english(text: str) -> str`\nТабдили рақамҳои шарқӣ ва арабӣ ба рақамҳои стандартии англисӣ (`0-9`).\n\n### `number_to_words(number: int | float) -> str`\nТабдили ададҳо ба калимаҳои хаттӣ то септиллион бо истифода аз кэши зудамал.\n\n---\n\n## Амалиёти молиявӣ (`parsikit.currency`)\n\n### `rial_to_toman(amount: int | float) -> int | float`\nТабдили риёл ба тумон (тақсим ба 10).\n\n### `toman_to_rial(amount: int | float) -> int | float`\nТабдили тумон ба риёл (зарб ба 10).\n\n### `format_currency(amount, currency=\"toman\", *, persian_digits=False) -> str`\nҚолаббандии маблағҳо бо ҷудокунандаи 3-рақама ва номи воҳиди пулӣ.\n\n### `format_currency_to_words(amount, currency=\"toman\") -> str`\nНавиштани маблағи пулӣ бо калимаҳо ва номи асъор.\n\n### `add_tax_and_toll(amount: int | str, tax_rate: float | None = None, *, breakdown: bool = False) -> int | dict[str, Any]`\nҲисоби андоз аз арзиши иловашуда (ААИ) ва маблағи ниҳоии пардохт (бо интихоби `breakdown=True` барои баргардонидани ҷадвали муфассали андоз ва маблағи аслӣ).\n\n### `calculate_installments(principal, annual_interest_rate, months) -> dict`\nҲисоби пардохтҳои моҳонаи қарз, фоизи умумӣ ва маблағи бозпардохт тибқи формулаи стандартии бонкӣ.\n",
    "headings": [
      {
        "id": "маълумотномаи-рақамҳо-ва-амалиёти-молиявӣ-parsikit-number-parsikit-currency",
        "text": "Маълумотномаи рақамҳо ва амалиёти молиявӣ (parsikit.number, parsikit.currency)",
        "level": 1
      },
      {
        "id": "рақамҳо-parsikit-number",
        "text": "Рақамҳо (parsikit.number)",
        "level": 2
      },
      {
        "id": "englishtopersian-text-str-str",
        "text": "englishtopersian(text: str) -> str",
        "level": 3
      },
      {
        "id": "persiantoenglish-text-str-str",
        "text": "persiantoenglish(text: str) -> str",
        "level": 3
      },
      {
        "id": "numbertowords-number-int-float-str",
        "text": "numbertowords(number: int | float) -> str",
        "level": 3
      },
      {
        "id": "амалиёти-молиявӣ-parsikit-currency",
        "text": "Амалиёти молиявӣ (parsikit.currency)",
        "level": 2
      },
      {
        "id": "rialtotoman-amount-int-float-int-float",
        "text": "rialtotoman(amount: int | float) -> int | float",
        "level": 3
      },
      {
        "id": "tomantorial-amount-int-float-int-float",
        "text": "tomantorial(amount: int | float) -> int | float",
        "level": 3
      },
      {
        "id": "formatcurrency-amount-currency-toman-persiandigits-false-str",
        "text": "formatcurrency(amount, currency=\"toman\", , persiandigits=False) -> str",
        "level": 3
      },
      {
        "id": "formatcurrencytowords-amount-currency-toman-str",
        "text": "formatcurrencytowords(amount, currency=\"toman\") -> str",
        "level": 3
      },
      {
        "id": "addtaxandtoll-amount-int-str-taxrate-float-none-none-breakdown-bool-false-int-dict-str-any",
        "text": "addtaxandtoll(amount: int | str, taxrate: float | None = None, , breakdown: bool = False) -> int | dict[str, Any]",
        "level": 3
      },
      {
        "id": "calculateinstallments-principal-annualinterestrate-months-dict",
        "text": "calculateinstallments(principal, annualinterestrate, months) -> dict",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/tg/api/number_and_currency.md",
    "counterparts": {
      "fa": "api/number_and_currency",
      "en": "api/number_and_currency",
      "prs-af": "api/number_and_currency"
    },
    "counterpartSlug": "api/number_and_currency"
  },
  {
    "id": "tg-api-reshaper",
    "slug": "api/reshaper",
    "lang": "tg",
    "category": "api",
    "title": "Маълумотномаи модули бозсозии хат (parsikit.reshaper)",
    "summary": "Модули сабук ва бидуни вобастагӣ барои пайваст кардани ҳарфҳо ва идораи матни дусамта (BiDi) дар муҳаррикҳои графикӣ ва бозиҳо.",
    "content": "# Маълумотномаи модули бозсозии хат (`parsikit.reshaper`)\n\nМодули сабук ва бидуни вобастагӣ барои пайваст кардани ҳарфҳо ва идораи матни дусамта (BiDi) дар муҳаррикҳои графикӣ ва бозиҳо.\n\n---\n\n## Тавсифи умумӣ\n\nБисёре аз муҳаррикҳои графикӣ (ба мисли Pygame, OpenCV, Pillow бидуни Raqm) матнҳоро танҳо аз чап ба рост расм мекунанд, ки ин боиси ҷудо ва чаппа навишта шудани ҳарфҳо мегардад (масалан `س ل ا م`).\n\nМодули `parsikit.reshaper` аломатҳои Юникодро ба ҳолатҳои пайваста табдил дода, самти дурусти намоишро ба танзим медарорад.\n\n---\n\n## Функсияҳои асосӣ\n\n### `reshape_for_graphics(text: str, reverse: bool = True) -> str`\n\nҲарфҳои матнро пайваст карда, тартиби хонишро танзим месозад.\n\n#### Параметрҳо:\n- **`text`** (`str`): Сатри матнии воридотӣ.\n- **`reverse`** (`bool`, пешфарз `True`): Агар `True` бошад, тартиби аломатҳоро барои муҳаррикҳои чап-ба-рост чаппа мекунад, то дуруст хонда шаванд, дар ҳоле ки калимаҳои лотинӣ ва рақамҳо бидуни тағйир дар самти дуруст мемонанд.\n\n#### Натиҷа:\n- `str`: Сатри бозсозишуда барои расмкашӣ дар тасвир.\n\n---\n\n### `reshape_paragraph_for_graphics(text: str, max_chars_per_line: int, reverse: bool = True) -> list[str]`\n\nБандҳои дарози матниро бо назардошти калимаҳо тақсим карда, ҳар як сатрро барои расмкашии графикӣ омода месозад.\n\n#### Параметрҳо:\n- **`text`** (`str`): Матн барои тақсимбандӣ.\n- **`max_chars_per_line`** (`int`): Ҳадди аксари паҳнои рамзҳо дар як сатр.\n- **`reverse`** (`bool`): Самти чаппакунӣ.\n\n#### Натиҷа:\n- `list[str]`: Рӯйхати сатрҳои омодашуда.\n\n---\n\n## Алоқа бо дигар модулҳо\n\n- **`parsikit.text.standardize_persian`**: Барои ҳамоҳангсозии ҳарфҳо ва нимафосилаҳо пеш аз бозсозӣ тавсия мешавад.\n- **`parsikit.gui.bind_persian_input`**: Барои ҳамгироии воридкунии зинда дар интерфейсҳои графикӣ (`Tkinter`, `CustomTkinter`, `Qt`).\n",
    "headings": [
      {
        "id": "маълумотномаи-модули-бозсозии-хат-parsikit-reshaper",
        "text": "Маълумотномаи модули бозсозии хат (parsikit.reshaper)",
        "level": 1
      },
      {
        "id": "тавсифи-умумӣ",
        "text": "Тавсифи умумӣ",
        "level": 2
      },
      {
        "id": "функсияҳои-асосӣ",
        "text": "Функсияҳои асосӣ",
        "level": 2
      },
      {
        "id": "reshapeforgraphics-text-str-reverse-bool-true-str",
        "text": "reshapeforgraphics(text: str, reverse: bool = True) -> str",
        "level": 3
      },
      {
        "id": "reshapeparagraphforgraphics-text-str-maxcharsperline-int-reverse-bool-true-list-str",
        "text": "reshapeparagraphforgraphics(text: str, maxcharsperline: int, reverse: bool = True) -> list[str]",
        "level": 3
      },
      {
        "id": "алоқа-бо-дигар-модулҳо",
        "text": "Алоқа бо дигар модулҳо",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/api/reshaper.md",
    "counterparts": {
      "fa": "api/reshaper",
      "en": "api/reshaper",
      "prs-af": "api/reshaper"
    },
    "counterpartSlug": "api/reshaper"
  },
  {
    "id": "tg-api-text",
    "slug": "api/text",
    "lang": "tg",
    "category": "api",
    "title": "Маълумотномаи модули коркарди матн (parsikit.text)",
    "summary": "Маҷмӯаи абзорҳои стандартсозии матн, танзими нимафосилаҳо, поксозӣ, сохтани слаг ва ниқоббандии додаҳои ҳассос.",
    "content": "# Маълумотномаи модули коркарди матн (`parsikit.text`)\n\nМаҷмӯаи абзорҳои стандартсозии матн, танзими нимафосилаҳо, поксозӣ, сохтани слаг ва ниқоббандии додаҳои ҳассос.\n\n---\n\n## Стандартсозӣ ва поксозии матн\n\n### `standardize_persian(text: str, *, strip_diacritics_opt: bool = False, preserve_arabic: bool = False) -> str`\nМатнҳои воридотиро тибқи қоидаҳои имлоӣ ба тартиб медарорад:\n- Табдили ҳарфҳои арабии «ي» ва «ك» ба ҳарфҳои мувофиқ («ی» ва «ک»).\n- Ҳифзи аломатҳои курдӣ (монанди `ە`) ва ҳифзи матнҳои арабӣ дар сурати фаъол будани `preserve_arabic=True`.\n- Танзими худкори нимафосилаҳо (ZWNJ) барои пешвандҳо ва пасвандҳо.\n- Ҳазфи нимафосилаҳои саргардон, такрорӣ ё часпондашуда ба аломатҳои китобатӣ.\n- Тоза кардани фосилаҳои изофӣ бидуни вайрон кардани сохтори бандҳо.\n\n### `strip_diacritics(text: str) -> str`\nҲазфи эъроб ва ҳаракатҳо (фатҳа, замма, касра, танвин, ташдид, сукун).\n\n### `is_persian(text: str) -> bool`\nСанҷиши мавҷудияти ақаллан як ҳарф аз алифбо дар матн.\n\n### `clean_text(text: str, *, preserve_arabic: bool = False) -> str`\nПоксозии ҳамаҷонибаи матн бо ҳифзи суроғаҳои интернетӣ (URL), почтаи электронӣ (email) ва рамзҳои техникӣ.\n\n### `normalize_whitespace(text: str, keep_paragraphs: bool = True) -> str`\nҲамоҳангсозии фосилаҳои ностандартӣ. Дар сурати `keep_paragraphs=False` тамоми матн ба як сатри пайваста табдил меёбад.\n\n### `beautify_persian_spacing(text: str) -> str`\nТанзими фосилаҳои дуруст дар атрофи аломатҳои китобатӣ (вергул, нуқтавергул, қавсҳо, нохунакҳо) бо ҳифзи дақиқи URL, email ва рақамҳои даҳӣ.\n\n### `smart_persian_spacing(text: str, preserve_urls: bool = True, preserve_quotes: bool = True) -> str`\nТанзими ҳушманди нимафосилаҳо ва фосилагузорӣ дар пешвандҳо ва пасвандҳои феълӣ ва исмӣ бо ҳифзи пурраи истинодҳои интернетӣ ва иқтибосҳо.\n\n---\n\n## Сафҳакалид ва мураттабсозӣ (Sorting)\n\n### `correct_keyboard_layout(text: str, to: Literal[\"persian\", \"english\", \"auto\"] = \"persian\", preserve_mixed: bool = False) -> str`\nИслоҳи дутарафаи калимаҳое, ки бо забони нодурусти сафҳакалид навишта шудаанд:\n- `to=\"persian\"`: табдили тугмаҳои лотинӣ ба ҳуруфи форсӣ (масалан `\"sghl\"` ба `\"سلام\"`).\n- `to=\"english\"`: табдили тугмаҳои форсӣ ба муодили QWERTY лотинӣ (масалан `\"اثممخ\"` ба `\"hello\"`).\n- `to=\"auto\"`: ташхиси худкори самти табдилдиҳӣ.\n\n### `expand_snippets(text: str, snippets: dict[str, str], word_boundary: bool = True) -> str`\nИвазкунии фаврии ихтисорот ба ибораҳои пурраи расмӣ (масалан `{\"қ.з\": \"қабл аз зӯҳр\"}`).\n\n### `persian_sort_key(s: str) -> tuple[int, ...]`\nТавлиди калиди ҷобаҷокунии алифбоӣ тибқи тартиби расмӣ.\n\n### `persian_sorted(iterable: Iterable[T], *, reverse: bool = False) -> list[T]`\nМураттабсозии рӯйхати сатрҳо дар асоси калиди олии алифбоӣ.\n\n---\n\n## Истихроҷ ва табдил\n\n### `normalize_digits(text: str, to: Literal[\"persian\", \"english\", \"arabic\"] = \"persian\") -> str`\nЯкнавохтсозии рақамҳои матн ба яке аз системаҳои `\"persian\"`, `\"english\"`, ё `\"arabic\"`.\n\n### `words_to_number(text: str) -> int`\nТабдили ададҳои бо калимаҳо навишташуда ба рақамҳои математикӣ (масалан табдили `\"سی و دو هزار و پانصد\"` ба `32500`).\n\n### `convert_numbers(text: str, to: Literal[\"persian\", \"english\"] = \"persian\") -> str`\nТабдили рақамҳои дохили матн миёни хатти лотинӣ ва шарқӣ.\n\n### `slugify(text: str, separator: str = \"-\") -> str`\nТавлиди сатрҳои СЭО барои суроғаи вебсаҳифаҳо аз рӯи луғати транскрипсия.\n\n### `extract_mobiles(text: str) -> list[str]`\nИстихроҷи ҳамаи рақамҳои дурусти телефони мобилӣ аз дохили матн.\n\n### `extract_national_codes(text: str) -> list[str]`\nИстихроҷи ҳамаи рамзҳои миллии 10-рақамаи дуруст аз матн.\n\n---\n\n## Ниқоббандии иттилооти маҳрамона (Masking)\n\nҲамаи функсияҳои ниқоббандӣ параметри `mask_char`-ро тафтиш мекунанд (бояд як аломати ғайрирақамӣ, ғайрифосила ва ғайриназоратӣ бошад; дар акси ҳол `ValueError` медиҳад), аломатҳои назоратии Юникодро (`\\n`, `\\r`, `\\x00`, `\\u200c`) пеш аз поксозӣ рад намуда пурра ниқоб мекунанд ва вурудоти кӯтоҳ ё нодурустро комилан мепӯшонанд. Ниқоббандӣ барои пинҳонсозӣ дар намоиш ва логҳост, на рамзгузории криптографӣ.\n\n### `mask_mobile(phone: str, mask_char: str = \"*\") -> str`\nНиқоббандии рақамҳои мобайнии дуруст мувофиқи `is_valid_mobile` (масалан `\"0912***6789\"`). Вурудоти кӯтоҳ, дорои аломати назоратӣ ё нодуруст — аз ҷумла рақами 10-рақамаи `\"0912345678\"` — пурра ниқоб мешаванд (`\"0912\"` → `\"****\"`, `\"0912345678\"` → `\"**********\"`).\n\n### `mask_card(card: str, mask_char: str = \"*\") -> str`\nНиқоббандии қисми мобайни корти бонкии 16-рақама бо нигоҳ доштани гурӯҳбандии 4-тогӣ. Танҳо сохтори 16-рақама санҷида мешавад (на санҷиши Luhn); вурудоти дигар ё дорои аломати назоратӣ пурра ниқоб мешаванд (`\"6037\"` → `\"****\"`).\n\n### `mask_national_code(code: str, mask_char: str = \"*\") -> str`\nНиқоббандии қисми мобайни рамзи миллии 8–10-рақама бо пуррасозии сифр (санҷиши сохторӣ, на modulo-11); вурудоти кӯтоҳтар, дарозтар ё дорои аломати назоратӣ пурра ниқоб мешаванд.\n\n### `mask_email(email: str, mask_char: str = \"*\") -> str`\nНиқоббандии муносиби ҳарфҳои номи корбар дар суроғаи почтаи электронии сохторан дуруст (аз ҷумла зердоменҳо ва доменҳои IDN/Юникод; санҷиши сохторӣ, на RFC 5322 пурра). Суроғаҳои нодурусти дорои `@` (ба монанди `\"user@\"`, `\"alice@bad..com\"`, `\"alice@bad!domain.com\"`, `\"alice@-bad.com\"`, `\"alice@bad-.com\"`, `\"alice@localhost\"`, `\"alice@1.2.3.4\"` ё дорои аломати назоратӣ) ба `\"***@***\"` табдил меёбанд; сатрҳои оддии бе `@` ва бе аломати назоратӣ бе тағйир бармегарданд.\n",
    "headings": [
      {
        "id": "маълумотномаи-модули-коркарди-матн-parsikit-text",
        "text": "Маълумотномаи модули коркарди матн (parsikit.text)",
        "level": 1
      },
      {
        "id": "стандартсозӣ-ва-поксозии-матн",
        "text": "Стандартсозӣ ва поксозии матн",
        "level": 2
      },
      {
        "id": "standardizepersian-text-str-stripdiacriticsopt-bool-false-preservearabic-bool-false-str",
        "text": "standardizepersian(text: str, , stripdiacriticsopt: bool = False, preservearabic: bool = False) -> str",
        "level": 3
      },
      {
        "id": "stripdiacritics-text-str-str",
        "text": "stripdiacritics(text: str) -> str",
        "level": 3
      },
      {
        "id": "ispersian-text-str-bool",
        "text": "ispersian(text: str) -> bool",
        "level": 3
      },
      {
        "id": "cleantext-text-str-preservearabic-bool-false-str",
        "text": "cleantext(text: str, , preservearabic: bool = False) -> str",
        "level": 3
      },
      {
        "id": "normalizewhitespace-text-str-keepparagraphs-bool-true-str",
        "text": "normalizewhitespace(text: str, keepparagraphs: bool = True) -> str",
        "level": 3
      },
      {
        "id": "beautifypersianspacing-text-str-str",
        "text": "beautifypersianspacing(text: str) -> str",
        "level": 3
      },
      {
        "id": "smartpersianspacing-text-str-preserveurls-bool-true-preservequotes-bool-true-str",
        "text": "smartpersianspacing(text: str, preserveurls: bool = True, preservequotes: bool = True) -> str",
        "level": 3
      },
      {
        "id": "сафҳакалид-ва-мураттабсозӣ-sorting",
        "text": "Сафҳакалид ва мураттабсозӣ (Sorting)",
        "level": 2
      },
      {
        "id": "correctkeyboardlayout-text-str-to-literal-persian-english-auto-persian-preservemixed-bool-false-str",
        "text": "correctkeyboardlayout(text: str, to: Literal[\"persian\", \"english\", \"auto\"] = \"persian\", preservemixed: bool = False) -> str",
        "level": 3
      },
      {
        "id": "expandsnippets-text-str-snippets-dict-str-str-wordboundary-bool-true-str",
        "text": "expandsnippets(text: str, snippets: dict[str, str], wordboundary: bool = True) -> str",
        "level": 3
      },
      {
        "id": "persiansortkey-s-str-tuple-int",
        "text": "persiansortkey(s: str) -> tuple[int, ...]",
        "level": 3
      },
      {
        "id": "persiansorted-iterable-iterable-t-reverse-bool-false-list-t",
        "text": "persiansorted(iterable: Iterable[T], , reverse: bool = False) -> list[T]",
        "level": 3
      },
      {
        "id": "истихроҷ-ва-табдил",
        "text": "Истихроҷ ва табдил",
        "level": 2
      },
      {
        "id": "normalizedigits-text-str-to-literal-persian-english-arabic-persian-str",
        "text": "normalizedigits(text: str, to: Literal[\"persian\", \"english\", \"arabic\"] = \"persian\") -> str",
        "level": 3
      },
      {
        "id": "wordstonumber-text-str-int",
        "text": "wordstonumber(text: str) -> int",
        "level": 3
      },
      {
        "id": "convertnumbers-text-str-to-literal-persian-english-persian-str",
        "text": "convertnumbers(text: str, to: Literal[\"persian\", \"english\"] = \"persian\") -> str",
        "level": 3
      },
      {
        "id": "slugify-text-str-separator-str-str",
        "text": "slugify(text: str, separator: str = \"-\") -> str",
        "level": 3
      },
      {
        "id": "extractmobiles-text-str-list-str",
        "text": "extractmobiles(text: str) -> list[str]",
        "level": 3
      },
      {
        "id": "extractnationalcodes-text-str-list-str",
        "text": "extractnationalcodes(text: str) -> list[str]",
        "level": 3
      },
      {
        "id": "ниқоббандии-иттилооти-маҳрамона-masking",
        "text": "Ниқоббандии иттилооти маҳрамона (Masking)",
        "level": 2
      },
      {
        "id": "maskmobile-phone-str-maskchar-str-str",
        "text": "maskmobile(phone: str, maskchar: str = \"\") -> str",
        "level": 3
      },
      {
        "id": "maskcard-card-str-maskchar-str-str",
        "text": "maskcard(card: str, maskchar: str = \"\") -> str",
        "level": 3
      },
      {
        "id": "masknationalcode-code-str-maskchar-str-str",
        "text": "masknationalcode(code: str, maskchar: str = \"\") -> str",
        "level": 3
      },
      {
        "id": "maskemail-email-str-maskchar-str-str",
        "text": "maskemail(email: str, maskchar: str = \"\") -> str",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/tg/api/text.md",
    "counterparts": {
      "fa": "api/text",
      "en": "api/text",
      "prs-af": "api/text"
    },
    "counterpartSlug": "api/text"
  },
  {
    "id": "tg-api-validators",
    "slug": "api/validators",
    "lang": "tg",
    "category": "api",
    "title": "Маълумотномаи модули эътиборсанҷӣ (parsikit.validators)",
    "summary": "Маҷмӯаи функсияҳои санҷиши дурустии додаҳои расмӣ ва молиявӣ:",
    "content": "# Маълумотномаи модули эътиборсанҷӣ (`parsikit.validators`)\n\nМаҷмӯаи функсияҳои санҷиши дурустии додаҳои расмӣ ва молиявӣ:\n\n---\n\n## Функсияҳои асосӣ\n\n### `is_valid_national_code(code: str, strict: bool = True) -> bool`\nСанҷиши эътибори рамзи 10-рақама бо истифода аз алгоритми бақияи тақсим ба 11 (чек-сам).\n\n### `format_national_code(code: str) -> str`\nҚолаббандии рамз ба 3 бахши хатчадор (`XXX-XXXXXX-X`).\n\n### `detect_national_code_location(code: str) -> dict | None`\nМуайян кардани минтақа ва шаҳри судур аз рӯи 3 рақами аввал.\n\n### `is_valid_mobile(phone: str) -> bool`\nСанҷиши сохтори рақами мобилӣ аз рӯи пешрақами ширкатҳо.\n\n### `normalize_mobile(phone: str, prefix: str = \"0\") -> str`\nҲамоҳангсозии рақам ба қолаби дохилӣ (`09...`) ё байналмилалӣ (`+989...`).\n\n### `detect_mobile_operator(phone: str) -> str | None`\nШинохти номи ширкати алоқаи мобилӣ.\n\n### `is_valid_landline(phone: str) -> bool`\nСанҷиши рақамҳои телефони доимӣ бо рамзи шаҳрӣ.\n\n### `detect_landline_province(phone: str) -> str | None`\nМуайян кардани минтақаи телефони доимӣ.\n\n### `is_valid_card_number(card: str) -> bool`\nСанҷиши кортҳои бонкии 16-рақама бо алгоритми Лун (Luhn Mod-10).\n\n### `format_card_number(card: str, separator: str = \"-\") -> str`\nГурӯҳбандии корт ба 4 қисми чоррақама.\n\n### `detect_bank_from_card(card: str) -> str | None`\nМуайян кардани номи бонки содиркунанда аз рӯи 6 рақами аввал.\n\n### `is_valid_sheba(sheba: str) -> bool`\nСанҷиши рақами IBAN аз рӯи стандарти байналмилалии ISO 7064 Mod 97-10.\n\n### `format_sheba(sheba: str, chunk_size: int = 4) -> str`\nФосилагузории хоно дар рақами суратҳисоб.\n\n### `detect_bank_from_sheba(sheba: str) -> str | None`\nМуайян кардани номи бонк аз рӯи рамзи дохили суратҳисоб.\n\n### `is_valid_postal_code(code: str) -> bool`\nСанҷиши сохтори 10-рақамаи рамзи почта.\n\n### `format_postal_code(code: str) -> str`\nҚолаббандии рамзи почта ба шакли ду бахши панҷрақама (`XXXXX-XXXXX`).\n\n### `is_valid_corporate_id(corp_id: str) -> bool`\nСанҷиши рамзи 11-рақамаи шахсони ҳуқуқӣ ва ширкатҳо.\n\n### `is_valid_bill_and_payment(bill_id: str, pay_id: str) -> bool`\nСанҷиши эътибори рамзи пардохт ва ҳисобномаҳои хидматрасонӣ.\n\n### `extract_bill_details(bill_id: str, pay_id: str) -> dict`\nИстихроҷи навъи хидмат, маблағи пардохт ва давраи ҳисобнома.\n\n### `is_valid_plate(plate: str) -> bool`\nСанҷиши сохтори рақами давлатии воситаҳои нақлиёт.\n\n### `parse_plate(plate: str) -> dict`\nТаҳлили рақамҳо, ҳарфи мобайн ва рамзи минтақаи рақами мошин.\n\n### `detect(text: str) -> str | None`\nТашхиси худкор ва ҳушманди навъи маълумоти воридшуда (`national_code`, `mobile`, `card`, `sheba`, `email`, `url`, `ip`).\n",
    "headings": [
      {
        "id": "маълумотномаи-модули-эътиборсанҷӣ-parsikit-validators",
        "text": "Маълумотномаи модули эътиборсанҷӣ (parsikit.validators)",
        "level": 1
      },
      {
        "id": "функсияҳои-асосӣ",
        "text": "Функсияҳои асосӣ",
        "level": 2
      },
      {
        "id": "isvalidnationalcode-code-str-strict-bool-true-bool",
        "text": "isvalidnationalcode(code: str, strict: bool = True) -> bool",
        "level": 3
      },
      {
        "id": "formatnationalcode-code-str-str",
        "text": "formatnationalcode(code: str) -> str",
        "level": 3
      },
      {
        "id": "detectnationalcodelocation-code-str-dict-none",
        "text": "detectnationalcodelocation(code: str) -> dict | None",
        "level": 3
      },
      {
        "id": "isvalidmobile-phone-str-bool",
        "text": "isvalidmobile(phone: str) -> bool",
        "level": 3
      },
      {
        "id": "normalizemobile-phone-str-prefix-str-0-str",
        "text": "normalizemobile(phone: str, prefix: str = \"0\") -> str",
        "level": 3
      },
      {
        "id": "detectmobileoperator-phone-str-str-none",
        "text": "detectmobileoperator(phone: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidlandline-phone-str-bool",
        "text": "isvalidlandline(phone: str) -> bool",
        "level": 3
      },
      {
        "id": "detectlandlineprovince-phone-str-str-none",
        "text": "detectlandlineprovince(phone: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidcardnumber-card-str-bool",
        "text": "isvalidcardnumber(card: str) -> bool",
        "level": 3
      },
      {
        "id": "formatcardnumber-card-str-separator-str-str",
        "text": "formatcardnumber(card: str, separator: str = \"-\") -> str",
        "level": 3
      },
      {
        "id": "detectbankfromcard-card-str-str-none",
        "text": "detectbankfromcard(card: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidsheba-sheba-str-bool",
        "text": "isvalidsheba(sheba: str) -> bool",
        "level": 3
      },
      {
        "id": "formatsheba-sheba-str-chunksize-int-4-str",
        "text": "formatsheba(sheba: str, chunksize: int = 4) -> str",
        "level": 3
      },
      {
        "id": "detectbankfromsheba-sheba-str-str-none",
        "text": "detectbankfromsheba(sheba: str) -> str | None",
        "level": 3
      },
      {
        "id": "isvalidpostalcode-code-str-bool",
        "text": "isvalidpostalcode(code: str) -> bool",
        "level": 3
      },
      {
        "id": "formatpostalcode-code-str-str",
        "text": "formatpostalcode(code: str) -> str",
        "level": 3
      },
      {
        "id": "isvalidcorporateid-corpid-str-bool",
        "text": "isvalidcorporateid(corpid: str) -> bool",
        "level": 3
      },
      {
        "id": "isvalidbillandpayment-billid-str-payid-str-bool",
        "text": "isvalidbillandpayment(billid: str, payid: str) -> bool",
        "level": 3
      },
      {
        "id": "extractbilldetails-billid-str-payid-str-dict",
        "text": "extractbilldetails(billid: str, payid: str) -> dict",
        "level": 3
      },
      {
        "id": "isvalidplate-plate-str-bool",
        "text": "isvalidplate(plate: str) -> bool",
        "level": 3
      },
      {
        "id": "parseplate-plate-str-dict",
        "text": "parseplate(plate: str) -> dict",
        "level": 3
      },
      {
        "id": "detect-text-str-str-none",
        "text": "detect(text: str) -> str | None",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/tg/api/validators.md",
    "counterparts": {
      "fa": "api/validators",
      "en": "api/validators",
      "prs-af": "api/validators"
    },
    "counterpartSlug": "api/validators"
  },
  {
    "id": "tg-faq",
    "slug": "faq",
    "lang": "tg",
    "category": "getting-started",
    "title": "Саволҳои маъмул (FAQ)",
    "summary": "ParsiKit аз Python версияи 3.10 ва болотар (аз ҷумла 3.10, 3.11, 3.12 ва 3.13) комилан пуштибонӣ менамояд.",
    "content": "# Саволҳои маъмул (FAQ)\n\n### 1. ParsiKit аз кадом версияҳои Python пуштибонӣ мекунад?\nParsiKit аз Python версияи **3.10 ва болотар** (аз ҷумла 3.10, 3.11, 3.12 ва 3.13) комилан пуштибонӣ менамояд.\n\n---\n\n### 2. Оё ParsiKit вобастагиҳои беруна дорад?\nНе. ParsiKit 100% бо забони тозаи Python (Pure Python) навишта шудааст ва ҳеҷ гуна вобастагии иҷроии ҳатмӣ надорад. Абзорҳои ихтиёрӣ — ба мисли `pydantic>=2.0` ё китобхонаҳои графикии беруна (`tkinter`, `CustomTkinter`, `PyQt5/6`, `PySide2/6` барои `bind_persian_input`) — танҳо ҳангоми истифода дар барномаи шумо лозим мешаванд.\n\n---\n\n### 3. ParsiKit аз дигар абзорҳо (ба мисли Hazm) чӣ фарқ дорад?\n- **Hazm** ба коркарди забони табиӣ (NLP), таҳлили морфологӣ ва грамматикӣ нигаронида шудааст.\n- **ParsiKit** як зерсохтори умумии нармафзорӣ барои системаҳои веб, ҳисобҳои молиявӣ, пойгоҳҳои додаҳо, санҷиши эътибори ҳуҷҷатҳо ва амнияти маълумоти ҳассос мебошад.\n\n---\n\n### 4. Оё ParsiKit дар муҳитҳои бисёрриштагӣ (Thread-safe) бехатар аст?\nБале. Танзимоти саросарӣ ва кэши дохилии китобхона бо истифода аз қулфҳои бозворидии Python (`threading.RLock`) ҳифз карда мешаванд ва дар веб-серверҳои бисёрриштагӣ ба монанди Gunicorn ва Uvicorn бехатар фаъолият мекунанд.\n\n---\n\n### 5. Оё ParsiKit маълумоти шахсии корбаронро дар логҳо ифшо мекунад?\nНе. Истисноҳои санҷишӣ (монанди `InvalidCardNumberError`, `InvalidNationalCodeError`, `InvalidMobileError`, `InvalidShebaError` ва `InvalidPlateError`) маълумоти ҳассосро бо ниқоббандии эҳтиёткорона поксозӣ мекунанд ва ҳамаи моделҳо хосияти `.masked`-ро барои сабти бехатар дар логҳо фароҳам овардаанд. Таваҷҷуҳ намоед, ки функсияҳои ниқоббандӣ (`mask_*`) барои пинҳонсозии намоишӣ/логӣ пешбинӣ шудаанд ва ҷойгузини рамзгузорӣ (encryption) нестанд.\n\n---\n\n### 6. Иҷозатномаи истифодаи ин нармафзор чист?\nParsiKit таҳти иҷозатномаи озод ва эътирофшудаи **MIT** нашр шудааст. Шумо метавонед онро дар ҳама гуна лоиҳаҳои тиҷоратӣ, кушодаасос ва шахсӣ озодона истифода баред.\n",
    "headings": [
      {
        "id": "саволҳои-маъмул-faq",
        "text": "Саволҳои маъмул (FAQ)",
        "level": 1
      },
      {
        "id": "1-parsikit-аз-кадом-версияҳои-python-пуштибонӣ-мекунад",
        "text": "1. ParsiKit аз кадом версияҳои Python пуштибонӣ мекунад?",
        "level": 3
      },
      {
        "id": "2-оё-parsikit-вобастагиҳои-беруна-дорад",
        "text": "2. Оё ParsiKit вобастагиҳои беруна дорад?",
        "level": 3
      },
      {
        "id": "3-parsikit-аз-дигар-абзорҳо-ба-мисли-hazm-чӣ-фарқ-дорад",
        "text": "3. ParsiKit аз дигар абзорҳо (ба мисли Hazm) чӣ фарқ дорад?",
        "level": 3
      },
      {
        "id": "4-оё-parsikit-дар-муҳитҳои-бисёрриштагӣ-thread-safe-бехатар-аст",
        "text": "4. Оё ParsiKit дар муҳитҳои бисёрриштагӣ (Thread-safe) бехатар аст?",
        "level": 3
      },
      {
        "id": "5-оё-parsikit-маълумоти-шахсии-корбаронро-дар-логҳо-ифшо-мекунад",
        "text": "5. Оё ParsiKit маълумоти шахсии корбаронро дар логҳо ифшо мекунад?",
        "level": 3
      },
      {
        "id": "6-иҷозатномаи-истифодаи-ин-нармафзор-чист",
        "text": "6. Иҷозатномаи истифодаи ин нармафзор чист?",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/tg/faq.md",
    "counterparts": {
      "fa": "faq",
      "en": "faq",
      "prs-af": "faq"
    },
    "counterpartSlug": "faq"
  },
  {
    "id": "tg-guides-forms_and_security",
    "slug": "guides/forms_and_security",
    "lang": "tg",
    "category": "guides",
    "title": "Роҳнамо: Санҷиши формаҳо ва амнияти додаҳои ҳассос",
    "summary": "Мудирияти маълумоти мушаххаси шахсӣ (PII) ба монанди рамзҳои шиносоӣ, рақамҳои корти бонкӣ ва рақамҳои телефон риояи меъёрҳои қатъии амниятиро талаб мекунад, то аз фош шудани онҳо дар сабти рӯйдодҳо (логҳо) ва панелҳои и",
    "content": "# Роҳнамо: Санҷиши формаҳо ва амнияти додаҳои ҳассос\n\nМудирияти маълумоти мушаххаси шахсӣ (PII) ба монанди рамзҳои шиносоӣ, рақамҳои корти бонкӣ ва рақамҳои телефон риояи меъёрҳои қатъии амниятиро талаб мекунад, то аз фош шудани онҳо дар сабти рӯйдодҳо (логҳо) ва панелҳои идоракунӣ ҷилавгирӣ шавад.\n\n---\n\n## 1. Поксозии додаҳои воридотӣ пеш аз сабт\n\nҲамеша матнҳои воридкардаи корбаронро қабл аз ворид кардан ба пойгоҳи додаҳо стандартсозӣ намоед:\n\n```python\nimport parsikit\n\ndef sanitize_user_input(raw_full_name: str, raw_address: str):\n    return {\n        \"full_name\": parsikit.clean_text(raw_full_name),\n        \"address\": parsikit.beautify_persian_spacing(parsikit.clean_text(raw_address)),\n    }\n```\n\n---\n\n## 2. Пешгирӣ аз ихроҷи иттилооти ҳассос дар логҳо\n\nҲангоми сабти амалиёт ва рӯйдодҳо, ҳаргиз рақамҳои хоми кортҳо ё рамзҳои шахсиро нанависед. Аз хосияти `.masked` ё функсияҳои `mask_*` истифода намоед:\n\n```python\nimport logging\nimport parsikit\n\nlogger = logging.getLogger(\"payment\")\n\ndef process_payment(card_number_raw: str, national_code_raw: str):\n    card = parsikit.BankCard(card_number_raw)\n    nc = parsikit.NationalCode(national_code_raw)\n\n    # Сабти амн бо иттилооти ниқоббаста\n    logger.info(\n        \"Пардохти корбар (Рамз: %s) бо корти: %s (%s)\",\n        nc.masked,\n        card.masked,\n        card.bank[\"name\"] if card.bank else \"Номаълум\",\n    )\n```\n\n---\n\n## 3. Мудирияти бехатари истисноҳо\n\nПаёмҳои хатогии истисноҳо (`InvalidCardNumberError`, `InvalidNationalCodeError`, `InvalidMobileError`, `InvalidShebaError`, `InvalidPlateError`) ба таври пешфарз поксозӣ мешаванд ва барои вурудоти кӯтоҳ ё нодуруст ниқоббандии пурраро татбиқ мекунанд, то маълумоти махфӣ дар Stack Traces намоён нашавад.\n\n> **Доираи истифода ва санҷиш:** Функсияҳои `mask_*` ва `.masked` барои пинҳонсозӣ дар логҳо ва намоиш тарҳрезӣ шудаанд, на барои рамзгузории криптографӣ. Ҳамчунин `mask_card()` сохтори 16-рақама (на чек-сами Luhn), `mask_national_code()` сохтори 8–10 рақама (на модули 11) ва `mask_email()` сохтори қисми маҳаллӣ/доменро (на пурраи RFC 5322) месанҷанд ва барои доменҳои нодуруст ё аломатҳои контролӣ `\"***@***\"` бармегардонанд; барои санҷиши қатъӣ аз `BankCard`, `NationalCode` ё `is_valid_*` истифода баред.\n\n```python\nimport parsikit\n\ntry:\n    card = parsikit.BankCard(\"6037991122339999\")\nexcept parsikit.InvalidCardNumberError as exc:\n    # Паёми истисно рақамҳои махфии кортро дар бар намегирад\n    logger.warning(\"Хатогӣ дар пардохт: %s\", exc)\n```\n",
    "headings": [
      {
        "id": "роҳнамо-санҷиши-формаҳо-ва-амнияти-додаҳои-ҳассос",
        "text": "Роҳнамо: Санҷиши формаҳо ва амнияти додаҳои ҳассос",
        "level": 1
      },
      {
        "id": "1-поксозии-додаҳои-воридотӣ-пеш-аз-сабт",
        "text": "1. Поксозии додаҳои воридотӣ пеш аз сабт",
        "level": 2
      },
      {
        "id": "2-пешгирӣ-аз-ихроҷи-иттилооти-ҳассос-дар-логҳо",
        "text": "2. Пешгирӣ аз ихроҷи иттилооти ҳассос дар логҳо",
        "level": 2
      },
      {
        "id": "3-мудирияти-бехатари-истисноҳо",
        "text": "3. Мудирияти бехатари истисноҳо",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/guides/forms_and_security.md",
    "counterparts": {
      "fa": "guides/forms_and_security",
      "en": "guides/forms_and_security",
      "prs-af": "guides/forms_and_security"
    },
    "counterpartSlug": "guides/forms_and_security"
  },
  {
    "id": "tg-guides-gui_integration",
    "slug": "guides/gui_integration",
    "lang": "tg",
    "category": "guides",
    "title": "Роҳнамо: Интегратсия бо интерфейсҳои графикӣ (GUI) ва расмкашӣ",
    "summary": "Расмкашии матнҳои рости шарқӣ дар барномаҳои мизи корӣ (Tkinter, PyQt, PySide) ё китобхонаҳои коркарди тасвир (Pillow, OpenCV) омодасозии махсуси пайвасти ҳарфҳоро тақозо мекунад.",
    "content": "# Роҳнамо: Интегратсия бо интерфейсҳои графикӣ (GUI) ва расмкашӣ\n\nРасмкашии матнҳои рости шарқӣ дар барномаҳои мизи корӣ (Tkinter, PyQt, PySide) ё китобхонаҳои коркарди тасвир (Pillow, OpenCV) омодасозии махсуси пайвасти ҳарфҳоро тақозо мекунад.\n\n---\n\n## 1. Расмкашии тасвир ва матн дар Pillow ва OpenCV\n\nБарои муҳаррикҳое, ки пайвасти хатти шаклиро пуштибонӣ намекунанд, аз `reshape_for_graphics` истифода баред:\n\n```python\nfrom PIL import Image, ImageDraw, ImageFont\nimport parsikit\n\n# Сохтани тасвири холӣ\nimage = Image.new(\"RGB\", (600, 200), color=(255, 255, 255))\ndraw = ImageDraw.Draw(image)\n\n# Бозсозии матн барои расмкашӣ\ntext = \"Системаи идоракунии ҳуҷҷатҳо\"\nreshaped = parsikit.reshape_for_graphics(text)\n\n# draw.text((50, 80), reshaped, fill=(0, 0, 0))\n```\n\n---\n\n## 2. Тақсимбандии бандҳои дароз (`reshape_paragraph_for_graphics`)\n\nБарои қуттиҳои матнии бисёрсатра:\n\n```python\nimport parsikit\n\nparagraph = (\n    \"Китобхонаи ParsiKit маҷмӯаи асбобҳои стандартсозӣ ва \"\n    \"санҷиши додаҳо барои таҳиягарони Python мебошад.\"\n)\n\nwrapped_lines = parsikit.reshape_paragraph_for_graphics(paragraph, max_chars_per_line=30)\nfor line in wrapped_lines:\n    print(line)\n```\n\n---\n\n## 3. Мудирияти навишти мустақим дар Tkinter ва CustomTkinter\n\nИслоҳи худкори навишт ҳангоми чоп кардани корбар бе ҷаҳиши курсор:\n\n```python\nimport tkinter as tk\nimport parsikit\n\nroot = tk.Tk()\nroot.title(\"Вуруди ҳушманди форсӣ\")\n\nentry = tk.Entry(root, font=(\"Vazirmatn\", 14), width=35)\nentry.pack(padx=20, pady=20)\n\n# Пайваст кардани ёвари навишт бо ҳифзи курсор ва ихтисорот\nparsikit.bind_persian_input(\n    entry,\n    input_type=\"text\",\n    digit_style=\"persian\",\n    smart_spacing=True,\n    snippets={\"қ.з\": \"қабл аз зӯҳр\", \"б.з\": \"баъд аз зӯҳр\"},\n    enable_shortcuts=True\n)\n\nroot.mainloop()\n```\n\n---\n\n## 4. Пайвастшавӣ бо PyQt ва PySide\n\nИстифода бо виҷетҳои Qt (`QLineEdit`, `QTextEdit`):\n\n```python\nfrom PyQt6.QtWidgets import QApplication, QLineEdit, QVBoxLayout, QWidget\nimport parsikit\n\napp = QApplication([])\nwindow = QWidget()\nlayout = QVBoxLayout()\n\ncard_input = QLineEdit()\ncard_input.setPlaceholderText(\"Рақами корт...\")\nparsikit.bind_persian_input(card_input, input_type=\"card_number\")\n\nlayout.addWidget(card_input)\nwindow.setLayout(layout)\nwindow.show()\napp.exec()\n```\n\nҚиматҳои дастгиришаванда барои `input_type`: `\"text\"`, `\"national_code\"`, `\"card_number\"`, `\"postal_code\"`, `\"sheba\"`.\n\n> **Вобастагиҳои ихтиёрӣ ва муҳити беэкран:** ParsiKit китобхонаҳои GUI-ро дар дохили худ надорад; `tkinter`, `customtkinter` (`CTkEntry` / `CTkTextbox`), ё `PySide6`/`PyQt6`-ро алоҳида насб кунед ва барои санҷиши беэкрани Qt аз `QT_QPA_PLATFORM=offscreen` истифода баред.\n\n---\n\n## 5. Қатъи бехатари пайваст (`unbind_persian_input`)\n\nБарои қатъи амалиёти назорат ҳангоми бастани виҷет:\n\n```python\nparsikit.unbind_persian_input(entry)\n```\n",
    "headings": [
      {
        "id": "роҳнамо-интегратсия-бо-интерфейсҳои-графикӣ-gui-ва-расмкашӣ",
        "text": "Роҳнамо: Интегратсия бо интерфейсҳои графикӣ (GUI) ва расмкашӣ",
        "level": 1
      },
      {
        "id": "1-расмкашии-тасвир-ва-матн-дар-pillow-ва-opencv",
        "text": "1. Расмкашии тасвир ва матн дар Pillow ва OpenCV",
        "level": 2
      },
      {
        "id": "2-тақсимбандии-бандҳои-дароз-reshapeparagraphforgraphics",
        "text": "2. Тақсимбандии бандҳои дароз (reshapeparagraphforgraphics)",
        "level": 2
      },
      {
        "id": "3-мудирияти-навишти-мустақим-дар-tkinter-ва-customtkinter",
        "text": "3. Мудирияти навишти мустақим дар Tkinter ва CustomTkinter",
        "level": 2
      },
      {
        "id": "4-пайвастшавӣ-бо-pyqt-ва-pyside",
        "text": "4. Пайвастшавӣ бо PyQt ва PySide",
        "level": 2
      },
      {
        "id": "5-қатъи-бехатари-пайваст-unbindpersianinput",
        "text": "5. Қатъи бехатари пайваст (unbindpersianinput)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/guides/gui_integration.md",
    "counterparts": {
      "fa": "guides/gui_integration",
      "en": "guides/gui_integration",
      "prs-af": "guides/gui_integration"
    },
    "counterpartSlug": "guides/gui_integration"
  },
  {
    "id": "tg-guides-web_backends",
    "slug": "guides/web_backends",
    "lang": "tg",
    "category": "guides",
    "title": "Роҳнамо: Бек-эндҳои веб (FastAPI ва Django)",
    "summary": "Роҳнамои пайвастшавӣ ва истифодаи ParsiKit дар фреймворкҳои муосири веби Python:",
    "content": "# Роҳнамо: Бек-эндҳои веб (FastAPI ва Django)\n\nРоҳнамои пайвастшавӣ ва истифодаи ParsiKit дар фреймворкҳои муосири веби Python:\n\n---\n\n## 1. Истифода дар FastAPI\n\nАз сабаби дастгирии моделҳои ParsiKit аз нақшаҳои Pydantic v2, метавонед онҳоро мустақиман дар схемаҳо ё параметрҳои масирҳо истифода намоед:\n\n```python\nfrom fastapi import FastAPI\nimport parsikit\nfrom pydantic import BaseModel\n\napp = FastAPI(title=\"API-и харид ва хизматрасонӣ\")\n\nclass CheckoutRequest(BaseModel):\n    customer_name: str\n    national_code: parsikit.NationalCode\n    mobile: parsikit.MobileNumber\n    sheba: parsikit.Sheba\n\n@app.post(\"/api/checkout\")\ndef checkout(payload: CheckoutRequest):\n    # Дурустии додаҳо пешакӣ комилан санҷида шудааст\n    return {\n        \"status\": \"success\",\n        \"customer\": parsikit.standardize_persian(payload.customer_name),\n        \"national_code_masked\": payload.national_code.masked,\n        \"mobile\": payload.mobile.to_national(),\n        \"bank\": payload.sheba.bank[\"name\"] if payload.sheba.bank else None,\n    }\n```\n\n---\n\n## 2. Истифода дар Django (Моделҳо ва формаҳо)\n\nИстифодаи функсияҳои санҷиши эътибор дар майдонҳои махсус ё методи `clean`:\n\n```python\nfrom django.core.exceptions import ValidationError\nfrom django.db import models\nimport parsikit\n\nclass NationalCodeField(models.CharField):\n    description = \"Рамзи миллии 10-рақама\"\n\n    def __init__(self, *args, **kwargs):\n        kwargs['max_length'] = 10\n        super().__init__(*args, **kwargs)\n\n    def validate(self, value, model_instance):\n        super().validate(value, model_instance)\n        if not parsikit.is_valid_national_code(value):\n            raise ValidationError(\n                \"Рамзи воридшуда нодуруст аст.\",\n                code=\"invalid_national_code\"\n            )\n```\n\n---\n\n## 3. Мидлвейри ҳамоҳангсозии ҷустуҷӯ дар пойгоҳи додаҳо\n\nБарои мутобиқати дақиқи сатрҳои ҷустуҷӯ бо сабтҳои пойгоҳи додаҳо:\n\n```python\ndef normalize_search_query(user_query: str) -> str:\n    clean = parsikit.standardize_persian(user_query, strip_diacritics_opt=True)\n    return clean\n```\n",
    "headings": [
      {
        "id": "роҳнамо-бек-эндҳои-веб-fastapi-ва-django",
        "text": "Роҳнамо: Бек-эндҳои веб (FastAPI ва Django)",
        "level": 1
      },
      {
        "id": "1-истифода-дар-fastapi",
        "text": "1. Истифода дар FastAPI",
        "level": 2
      },
      {
        "id": "2-истифода-дар-django-моделҳо-ва-формаҳо",
        "text": "2. Истифода дар Django (Моделҳо ва формаҳо)",
        "level": 2
      },
      {
        "id": "3-мидлвейри-ҳамоҳангсозии-ҷустуҷӯ-дар-пойгоҳи-додаҳо",
        "text": "3. Мидлвейри ҳамоҳангсозии ҷустуҷӯ дар пойгоҳи додаҳо",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/guides/web_backends.md",
    "counterparts": {
      "fa": "guides/web_backends",
      "en": "guides/web_backends",
      "prs-af": "guides/web_backends"
    },
    "counterpartSlug": "guides/web_backends"
  },
  {
    "id": "tg-index",
    "slug": "index",
    "lang": "tg",
    "category": "getting-started",
    "title": "Ҳуҷҷатгузории расмии ParsiKit (версияи 3.3.4)",
    "summary": "Салом таҳиягари гиромӣ! Ба ҳуҷҷатгузории расмии китобхонаи ParsiKit хуш омадед.",
    "content": "# Ҳуҷҷатгузории расмии ParsiKit (версияи 3.3.4)\n\nСалом таҳиягари гиромӣ! Ба ҳуҷҷатгузории расмии китобхонаи **ParsiKit** хуш омадед.  \nИн лоиҳа аз ҷониби **Алӣ Комронӣ (Ali Kamrani / MRThugh)** бо мақсади сохтани як зерсохтори мукаммал, стандартӣ, баландсуръат ва холиси Python барои коркарди додаҳо ва матнҳо офарида шудааст.\n\n---\n\n## ParsiKit чист ва чӣ корбурдҳое дорад?\n\nҲангоми кор бо додаҳои матнӣ ва рақамӣ дар Python, барномасозон ҳамеша бо чунин мушкилот рӯ ба рӯ мешаванд:\n- Ҳарфҳои номувофиқ аз сабаби тарҳбандии гуногуни сафҳакалидҳо (ба мисли истифодаи «ي» ва «ك»-и арабӣ ба ҷои ҳарфҳои расмӣ), ки ҷустуҷӯро дар пойгоҳи додаҳо қатъ месозад.\n- Набудани нимафосилаҳои дуруст (ZWNJ) барои пешвандҳо (монанди «ме») ва пасвандҳо (монанди «ҳо»).\n- Омезиши рақамҳои англисӣ ва шарқӣ дар матнҳо ва ҳисобномаҳо.\n- Зарурати санҷиши эътибори рақамҳои кортҳои бонкӣ, рамзҳои миллӣ, суратҳисобҳои байналмилалӣ (IBAN), рақамҳои нақлиёт ва рамзҳои почта.\n- Ниёз ба табдили дақиқи санаҳои милодӣ ба тақвими ҳиҷрии шамсӣ ва муайян кардани солҳои кабиса.\n- Ҳисоби маблағҳо, андоз аз арзиши иловашуда ва табдили рақамҳо ба калимаҳои хаттӣ.\n\n**ParsiKit** ҳамаи ин талаботро дар як бастаи сабук ва холиси Python (Pure Python) бидуни ҳеҷ гуна вобастагии беруна (Zero-Dependency) таъмин менамояд.\n\n---\n\n## Маҳдудиятҳои корбарии ParsiKit\n\nФаҳмидани доираи масъулияти китобхона хеле муҳим аст:\n1. **Санҷиши дурустии сохтор ва алгоритми чек-сам, на санҷиши шахсият:**  \n   Функсияи `is_valid_national_code` танҳо дарозӣ ва дурустии математикии чек-самро месанҷад. Китобхона ба пойгоҳи давлатии сабти асноди шаҳрвандӣ пайваст нест ва шахсияти соҳиби рамзро тасдиқ намекунад.\n2. **Санҷиши корти бонкӣ дар асоси алгоритми Лун (Luhn):**  \n   ParsiKit дурустии рақами 16-рақамаро аз рӯи алгоритми Лун тасдиқ карда, бонки содиркунандаро аз рӯи 6 рақами аввал муайян мекунад, аммо бақияи ҳисоб ё баста будани кортро тафтиш карда наметавонад.\n\n---\n\n## Нақшаи ҳуҷҷатгузорӣ ва роҳнамоҳо\n\n- 🚀 **[Роҳнамои насб ва танзим (Installation)](installation.md)** — Усулҳои насб тавассути pip, асбобҳои идораи лоиҳа ё аз рӯи рамзи ибтидоӣ.\n- ⚡ **[Оғози фаврӣ (Quickstart)](quickstart.md)** — Кор бо намунаҳои амалӣ дар камтар аз 5 дақиқа.\n- 📚 **Дастурҳои омӯзишӣ (Tutorials):**\n  - [Муҳаррики тақвими бисёркишварӣ ва истихроҷи додаҳо](tutorials/calendar.md)\n  - [Коркарди матн ва танзими нимафосила](tutorials/text_processing.md)\n  - [Санҷиши эътибори рамзи миллӣ, телефон ва кортҳо](tutorials/validation.md)\n  - [Кор бо рақамҳо ва амалиёти молиявӣ](tutorials/numbers_and_currency.md)\n  - [Тақвими шамсӣ, соли кабиса ва вақти нисбӣ](tutorials/datetime.md)\n  - [Моделҳои объекти нигаронидашуда ва кор бо Pydantic](tutorials/models.md)\n- 🛠 **Роҳнамоҳои амалӣ (Guides):**\n  - [Истифода дар бек-эндҳои веб (FastAPI ва Django)](guides/web_backends.md)\n  - [Амнияти формаҳо ва ниқоббандии додаҳои ҳассос](guides/forms_and_security.md)\n  - [Интегратсия бо интерфейсҳои графикӣ ва расмкашӣ (GUI)](guides/gui_integration.md)\n- 📖 **[Маълумотномаи мукаммали API](api/index.md)**\n- 🔧 **[Рафъи мушкилот ва хатогиҳо (Troubleshooting)](troubleshooting.md)**\n- ❓ **[Саволҳои маъмул (FAQ)](faq.md)**\n",
    "headings": [
      {
        "id": "ҳуҷҷатгузории-расмии-parsikit-версияи-3-3-4",
        "text": "Ҳуҷҷатгузории расмии ParsiKit (версияи 3.3.4)",
        "level": 1
      },
      {
        "id": "parsikit-чист-ва-чӣ-корбурдҳое-дорад",
        "text": "ParsiKit чист ва чӣ корбурдҳое дорад?",
        "level": 2
      },
      {
        "id": "маҳдудиятҳои-корбарии-parsikit",
        "text": "Маҳдудиятҳои корбарии ParsiKit",
        "level": 2
      },
      {
        "id": "нақшаи-ҳуҷҷатгузорӣ-ва-роҳнамоҳо",
        "text": "Нақшаи ҳуҷҷатгузорӣ ва роҳнамоҳо",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/index.md",
    "counterparts": {
      "fa": "index",
      "en": "index",
      "prs-af": "index"
    },
    "counterpartSlug": "index"
  },
  {
    "id": "tg-installation",
    "slug": "installation",
    "lang": "tg",
    "category": "getting-started",
    "title": "Роҳнамои насб ва танзими ParsiKit",
    "summary": "Китобхонаи ParsiKit ба забони барномасозии Python версияи 3.10 ё болотар ниёз дорад ва бидуни вобастагиҳои беруна (Zero External Dependencies) кор мекунад.",
    "content": "# Роҳнамои насб ва танзими ParsiKit\n\nКитобхонаи ParsiKit ба забони барномасозии Python версияи **3.10** ё болотар ниёз дорад ва бидуни вобастагиҳои беруна (Zero External Dependencies) кор мекунад.\n\n---\n\n## 1. Насб тавассути PyPI\n\nРоҳи осонтарини насби китобхона истифодаи менеҷери бастаҳои `pip` мебошад:\n\n```bash\npip install parsikit\n```\n\nБарои навсозӣ ба версияи устувори охирин:\n```bash\npip install --upgrade parsikit\n```\n\n---\n\n## 2. Насб дар муҳитҳои маҷозӣ (Virtual Environments)\n\n### Бо истифода аз маҷмӯаи расмии `venv`\n```bash\npython3 -m venv .venv\nsource .venv/bin/activate  # Дар Windows: .venv\\Scripts\\activate\npip install parsikit\n```\n\n### Бо истифода аз Poetry\n```bash\npoetry add parsikit\n```\n\n### Бо истифода аз uv\n```bash\nuv pip install parsikit\n```\n\n---\n\n## 3. Насб мустақиман аз рамзи ибтидоӣ (Source)\n\nБарои рушд, таҳия ё истифода аз тағйироти охирин дар шохаи асосии GitHub:\n\n```bash\ngit clone https://github.com/MRThugh/ParsiKit.git\ncd ParsiKit\npip install -e .\n```\n\n---\n\n## 4. Бастаҳои ихтиёрӣ (Pydantic ва GUI)\n\nЯдрои ParsiKit бидуни вобастагиҳои ҳатмӣ кор мекунад. Дар сурати ниёз метавонед имконоти иловагиро насб намоед:\n- **Дастгирии Pydantic v2**: `pip install \"parsikit[pydantic]\"`\n- **Интегратсияи GUI (`parsikit.gui`)**: Китобхонаҳои мизи корӣ (`tkinter`, `customtkinter`, `PySide6`, `PyQt6`, `PySide2`, `PyQt5`) ихтиёрӣ буда, танҳо ҳангоми истифодаи интерфейсҳои графикӣ насб карда мешаванд.\n\n---\n\n## 5. Санҷиши дурустии насб\n\nБарои боварӣ ҳосил кардан аз дурустии насб, фармони зеринро дар консол иҷро намоед:\n\n```bash\npython3 -c \"import parsikit; print('ParsiKit version:', parsikit.__version__)\"\n```\n\nНатиҷа бояд версияи `3.3.4`-ро нишон диҳад.\n",
    "headings": [
      {
        "id": "роҳнамои-насб-ва-танзими-parsikit",
        "text": "Роҳнамои насб ва танзими ParsiKit",
        "level": 1
      },
      {
        "id": "1-насб-тавассути-pypi",
        "text": "1. Насб тавассути PyPI",
        "level": 2
      },
      {
        "id": "2-насб-дар-муҳитҳои-маҷозӣ-virtual-environments",
        "text": "2. Насб дар муҳитҳои маҷозӣ (Virtual Environments)",
        "level": 2
      },
      {
        "id": "бо-истифода-аз-маҷмӯаи-расмии-venv",
        "text": "Бо истифода аз маҷмӯаи расмии venv",
        "level": 3
      },
      {
        "id": "бо-истифода-аз-poetry",
        "text": "Бо истифода аз Poetry",
        "level": 3
      },
      {
        "id": "бо-истифода-аз-uv",
        "text": "Бо истифода аз uv",
        "level": 3
      },
      {
        "id": "3-насб-мустақиман-аз-рамзи-ибтидоӣ-source",
        "text": "3. Насб мустақиман аз рамзи ибтидоӣ (Source)",
        "level": 2
      },
      {
        "id": "4-бастаҳои-ихтиёрӣ-pydantic-ва-gui",
        "text": "4. Бастаҳои ихтиёрӣ (Pydantic ва GUI)",
        "level": 2
      },
      {
        "id": "5-санҷиши-дурустии-насб",
        "text": "5. Санҷиши дурустии насб",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/installation.md",
    "counterparts": {
      "fa": "installation",
      "en": "installation",
      "prs-af": "installation"
    },
    "counterpartSlug": "installation"
  },
  {
    "id": "tg-quickstart",
    "slug": "quickstart",
    "lang": "tg",
    "category": "getting-started",
    "title": "Оғози фаврӣ бо ParsiKit (Quickstart)",
    "summary": "Дар камтар аз 5 дақиқа бо бахшҳои асосии китобхонаи ParsiKit ошно шавед ва аввалин рамзҳоро иҷро намоед.",
    "content": "# Оғози фаврӣ бо ParsiKit (Quickstart)\n\nДар камтар аз 5 дақиқа бо бахшҳои асосии китобхонаи ParsiKit ошно шавед ва аввалин рамзҳоро иҷро намоед.\n\n---\n\n## 1. Ҳамоҳангсозӣ ва ислоҳи матн\n\n```python\nimport parsikit\n\n# Ислоҳи ҳарфҳои нодуруст ва танзими фосилаҳо\nraw_text = \"ي كافيه كتاب ها رو برداري و بري\"\nclean_text = parsikit.standardize_persian(raw_text)\n\nprint(clean_text)\n# Натиҷа: ی کافیه کتاب‌ها رو برداری و بری\n```\n\n---\n\n## 2. Санҷиши эътибори рамзи миллӣ\n\n```python\nimport parsikit\n\ncode = \"0010123458\"\nnc = parsikit.NationalCode(code)\n\nprint(nc.is_valid)   # True (мувофиқи алгоритми чек-сам)\nprint(nc.formatted)  # '001-012345-8'\nprint(nc.masked)     # '001-****45-8' (барои сабти бехатар дар логҳо)\nprint(nc.location)   # {'province': 'تهران', 'city': 'تهران مرکزی'}\n```\n\n---\n\n## 3. Рақамҳо ва амалиёти молиявӣ\n\n```python\nimport parsikit\n\namount = 1500000\n\n# Қолаббандӣ бо ҷудокунандаи ҳазорҳо\nformatted = parsikit.format_currency(amount, \"toman\", persian_digits=True)\nprint(formatted)\n# Натиҷа: ۱،۵۰۰،۰۰۰ تومان\n\n# Табдил ба калимаҳои хаттӣ\nwords = parsikit.number_to_words(amount)\nprint(f\"{words} تومان\")\n# Натиҷа: یک میلیون و پانصد هزار تومان\n```\n\n---\n\n## 4. Тақвими шамсӣ ва вақти нисбӣ\n\n```python\nimport parsikit\n\n# Табдили санаи милодӣ ба шамсӣ\njy, jm, jd = parsikit.gregorian_to_jalali(2026, 7, 6)\nmonth_name = parsikit.get_jalali_month_name(jm)\nprint(f\"{jd} {month_name} {jy}\")\n# Натиҷа: 15 تیر 1405\n\n# Ифодаи вақти нисбӣ бо сухани табиӣ\nimport datetime\nfive_mins_ago = datetime.datetime.now() - datetime.timedelta(minutes=5)\nprint(parsikit.humanize_relative_time(five_mins_ago))\n# Натиҷа: ۵ دقیقه پیش\n```\n\n---\n\n## 5. Рақамҳои телефон ва кортҳои бонкӣ\n\n```python\nimport parsikit\n\n# Рақами телефони мобилӣ\nmobile = parsikit.MobileNumber(\"09123456789\")\nprint(mobile.to_international())  # '+989123456789'\nprint(mobile.operator)            # 'MCI'\nprint(mobile.masked)              # '0912***6789'\n\n# Корти бонкӣ\ncard = parsikit.BankCard(\"6037991122334455\")\nprint(card.bank[\"name\"] if card.bank else None)  # 'بانک ملی ایران'\nprint(card.formatted)                            # '6037-9911-2233-4455'\nprint(card.masked)                               # '6037-99**-****-4455'\n```\n",
    "headings": [
      {
        "id": "оғози-фаврӣ-бо-parsikit-quickstart",
        "text": "Оғози фаврӣ бо ParsiKit (Quickstart)",
        "level": 1
      },
      {
        "id": "1-ҳамоҳангсозӣ-ва-ислоҳи-матн",
        "text": "1. Ҳамоҳангсозӣ ва ислоҳи матн",
        "level": 2
      },
      {
        "id": "2-санҷиши-эътибори-рамзи-миллӣ",
        "text": "2. Санҷиши эътибори рамзи миллӣ",
        "level": 2
      },
      {
        "id": "3-рақамҳо-ва-амалиёти-молиявӣ",
        "text": "3. Рақамҳо ва амалиёти молиявӣ",
        "level": 2
      },
      {
        "id": "4-тақвими-шамсӣ-ва-вақти-нисбӣ",
        "text": "4. Тақвими шамсӣ ва вақти нисбӣ",
        "level": 2
      },
      {
        "id": "5-рақамҳои-телефон-ва-кортҳои-бонкӣ",
        "text": "5. Рақамҳои телефон ва кортҳои бонкӣ",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/quickstart.md",
    "counterparts": {
      "fa": "quickstart",
      "en": "quickstart",
      "prs-af": "quickstart"
    },
    "counterpartSlug": "quickstart"
  },
  {
    "id": "tg-troubleshooting",
    "slug": "troubleshooting",
    "lang": "tg",
    "category": "getting-started",
    "title": "Роҳнамои рафъи мушкилот ва хатогиҳо (Troubleshooting)",
    "summary": "Роҳҳои ҳалли мушкилоти маъмуле, ки ҳангоми истифодаи ParsiKit рух дода метавонанд:",
    "content": "# Роҳнамои рафъи мушкилот ва хатогиҳо (Troubleshooting)\n\nРоҳҳои ҳалли мушкилоти маъмуле, ки ҳангоми истифодаи ParsiKit рух дода метавонанд:\n\n---\n\n## 1. Хатогии SyntaxError дар Python 3.10 ва 3.11\n\n### Сабаби мушкилот\nПеш аз баромади Python 3.12, гузоштани аломати хатти моили чаппа (`\\`) дар дохили ифодаҳои f-string аз ҷониби грамматикаи Python манъ буд (PEP 701). Дар версияи v3.3.0 дар функсияи `debug_text` чунин ифода мавҷуд буд, ки дар Python 3.10 ва 3.11 боиси хатогӣ мегардид.\n\n### Роҳи ҳал\nИн камбудӣ аз версияи v3.3.1 ба баъд комилан бартараф карда шудааст. Китобхонаро ба версияи охирин навсозӣ намоед:\n```bash\npip install --upgrade parsikit\n```\n\n---\n\n## 2. Намоиши нодурусти аломатҳо ё аломати савол дар терминал\n\n### Сабаби мушкилот\nҲангоме ки рамзгузории (Encoding) баромади консол ба UTF-8 таъин нашудааст, аломатҳо метавонанд ба шакли аломати савол ё рамзҳои нохоно намоиш дода шаванд.\n\n### Роҳи ҳал\nРамзгузории муҳити кориро ба UTF-8 танзим намоед:\n\nДар Linux ва macOS:\n```bash\nexport PYTHONIOENCODING=utf-8\n```\n\nДар Windows PowerShell:\n```powershell\n$env:PYTHONIOENCODING=\"utf-8\"\n[Console]::OutputEncoding = [System.Text.Encoding]::UTF8\n```\n\n---\n\n## 3. Ҷудо мондан ё чаппа шудани ҳарфҳо дар Pillow ё OpenCV\n\n### Сабаби мушкилот\nМуҳаррикҳои графикии дученака (2D) ба таври пешфарз пайвастшавии хатти шарқӣ ва алгоритми дусамтаи Юникодро (BiDi) пуштибонӣ намекунанд ва матнро аз чап ба рост бо ҳарфҳои алоҳида расм мекунанд.\n\n### Роҳи ҳал\nАз модули бозсозии ParsiKit истифода намоед:\n```python\nimport parsikit\n\nraw = \"Коркарди тасвир\"\nreshaped = parsikit.reshape_for_graphics(raw)\n# Сатри reshaped-ро ба функсияи расмкашӣ равона созед\n```\n\n---\n\n## 4. Истиснои `InvalidNationalCodeError` барои воридоти 10-рақама\n\n### Сабаби мушкилот\nРақами 10-рақама дар ҳолатҳои зерин қабул намешавад:\n1. Ҳамаи рақамҳо якхела бошанд (масалан `1111111111`).\n2. Рақами охирин (даҳум) ба чек-сами алгоритми математикии тақсим ба 11 мувофиқат накунад.\n\n### Роҳи ҳал\nБоварӣ ҳосил кунед, ки рақами санҷишӣ дуруст ҳисоб карда шудааст (масалан барои рақамҳои аввали `001012345`, рақами чек-сами дуруст `8` мебошад: `0010123458`).\n\n---\n\n## 5. Фарқияти як рӯз дар соли кабисаи шамсӣ\n\n### Сабаби мушкилот\nДар тақвими ҳиҷрии шамсӣ солҳои кабиса аз рӯи давраи астрономӣ муайян мешаванд (`1399` ва `1403` солҳои 366-рӯза мебошанд, аммо `1400` ва `1404` солҳои муқаррарӣ ҳастанд).\n\n### Роҳи ҳал\nАз функсияи `is_jalali_leap` ва модули `parsikit.calendar` истифода баред:\n```python\nimport parsikit\n\nprint(parsikit.is_jalali_leap(1399))  # True\nprint(parsikit.is_jalali_leap(1400))  # False\nprint(parsikit.is_jalali_leap(1403))  # True\n```\n\n---\n\n## 6. Ниқоббандии пурраи вурудоти кӯтоҳ ё нодуруст\n\n### Савол\nЧаро `mask_mobile(\"0912\")`, `mask_mobile(\"0912345678\")`, `mask_card(\"6037\")` ё `mask_email(\"alice@localhost\")` ба ҷои нигоҳ доштани қисмҳои аввал танҳо аломатҳои ниқоб (`****` ё `***@***`)-ро бармегардонанд?\n\n### Ҷавоб\nФунксияҳои ниқоббандӣ танҳо вақте канорҳоро нигоҳ медоранд, ки вуруд ба сохтори стандартӣ ва қоидаҳои амниятии синтаксисӣ мувофиқ бошад (рақами мобилии 11-рақама, корти 16-рақама ё домени бисёрқисматии дуруст бе аломатҳои контролӣ). Вурудоти кӯтоҳ ё нодуруст — аз ҷумла `\"0912345678\"` ва доменҳои нодурусти почта ба монанди `\"alice@localhost\"` ё `\"alice@bad!domain.com\"` — ба таври эҳтиёткорона пурра ниқоббандӣ мешаванд:\n```python\nimport parsikit\n\nprint(parsikit.mask_mobile(\"0912\"))             # '****'\nprint(parsikit.mask_mobile(\"0912345678\"))       # '**********'\nprint(parsikit.mask_card(\"6037\"))               # '****'\nprint(parsikit.mask_email(\"alice@localhost\"))   # '***@***'\n```\n\n---\n\n## 7. Набудани китобхонаҳои графикӣ ё муҳити беэкран (Headless)\n\n### Сабаби мушкилот\nДар серверҳои Linux ё муҳитҳои CI бе экрани графикӣ (`DISPLAY`), китобхонаҳои иловагии GUI (`tkinter`, `PySide6`, `PyQt6`) метавонанд насб нашуда бошанд.\n\n### Роҳи ҳал\n- ParsiKit бастаҳои GUI-ро ҳамроҳ намеорад; танҳо дар мавриди зарурӣ онҳоро алоҳида насб кунед.\n- Барои санҷиши виҷетҳои Qt бо `bind_persian_input()` дар муҳити беэкран, тағйирёбандаи `QT_QPA_PLATFORM=offscreen`-ро таъин кунед.\n",
    "headings": [
      {
        "id": "роҳнамои-рафъи-мушкилот-ва-хатогиҳо-troubleshooting",
        "text": "Роҳнамои рафъи мушкилот ва хатогиҳо (Troubleshooting)",
        "level": 1
      },
      {
        "id": "1-хатогии-syntaxerror-дар-python-3-10-ва-3-11",
        "text": "1. Хатогии SyntaxError дар Python 3.10 ва 3.11",
        "level": 2
      },
      {
        "id": "сабаби-мушкилот",
        "text": "Сабаби мушкилот",
        "level": 3
      },
      {
        "id": "роҳи-ҳал",
        "text": "Роҳи ҳал",
        "level": 3
      },
      {
        "id": "2-намоиши-нодурусти-аломатҳо-ё-аломати-савол-дар-терминал",
        "text": "2. Намоиши нодурусти аломатҳо ё аломати савол дар терминал",
        "level": 2
      },
      {
        "id": "сабаби-мушкилот-2",
        "text": "Сабаби мушкилот",
        "level": 3
      },
      {
        "id": "роҳи-ҳал-2",
        "text": "Роҳи ҳал",
        "level": 3
      },
      {
        "id": "3-ҷудо-мондан-ё-чаппа-шудани-ҳарфҳо-дар-pillow-ё-opencv",
        "text": "3. Ҷудо мондан ё чаппа шудани ҳарфҳо дар Pillow ё OpenCV",
        "level": 2
      },
      {
        "id": "сабаби-мушкилот-3",
        "text": "Сабаби мушкилот",
        "level": 3
      },
      {
        "id": "роҳи-ҳал-3",
        "text": "Роҳи ҳал",
        "level": 3
      },
      {
        "id": "4-истиснои-invalidnationalcodeerror-барои-воридоти-10-рақама",
        "text": "4. Истиснои InvalidNationalCodeError барои воридоти 10-рақама",
        "level": 2
      },
      {
        "id": "сабаби-мушкилот-4",
        "text": "Сабаби мушкилот",
        "level": 3
      },
      {
        "id": "роҳи-ҳал-4",
        "text": "Роҳи ҳал",
        "level": 3
      },
      {
        "id": "5-фарқияти-як-рӯз-дар-соли-кабисаи-шамсӣ",
        "text": "5. Фарқияти як рӯз дар соли кабисаи шамсӣ",
        "level": 2
      },
      {
        "id": "сабаби-мушкилот-5",
        "text": "Сабаби мушкилот",
        "level": 3
      },
      {
        "id": "роҳи-ҳал-5",
        "text": "Роҳи ҳал",
        "level": 3
      },
      {
        "id": "6-ниқоббандии-пурраи-вурудоти-кӯтоҳ-ё-нодуруст",
        "text": "6. Ниқоббандии пурраи вурудоти кӯтоҳ ё нодуруст",
        "level": 2
      },
      {
        "id": "савол",
        "text": "Савол",
        "level": 3
      },
      {
        "id": "ҷавоб",
        "text": "Ҷавоб",
        "level": 3
      },
      {
        "id": "7-набудани-китобхонаҳои-графикӣ-ё-муҳити-беэкран-headless",
        "text": "7. Набудани китобхонаҳои графикӣ ё муҳити беэкран (Headless)",
        "level": 2
      },
      {
        "id": "сабаби-мушкилот-6",
        "text": "Сабаби мушкилот",
        "level": 3
      },
      {
        "id": "роҳи-ҳал-6",
        "text": "Роҳи ҳал",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/tg/troubleshooting.md",
    "counterparts": {
      "fa": "troubleshooting",
      "en": "troubleshooting",
      "prs-af": "troubleshooting"
    },
    "counterpartSlug": "troubleshooting"
  },
  {
    "id": "tg-tutorials-calendar",
    "slug": "tutorials/calendar",
    "lang": "tg",
    "category": "tutorials",
    "title": "Дарси амалӣ: Муҳаррики тақвими бисёркишварӣ ва истихроҷи додаҳо (v3.3.4)",
    "summary": "Дар ин дастур шумо тарзи истифодаи Муҳаррики модулии тақвим (TJ, IR, AF) ва Истихроҷгари додаҳои Эрон-ро дар ParsiKit v3.3.4 меомӯзед.",
    "content": "# Дарси амалӣ: Муҳаррики тақвими бисёркишварӣ ва истихроҷи додаҳо (v3.3.4)\n\nДар ин дастур шумо тарзи истифодаи **Муҳаррики модулии тақвим** (`TJ`, `IR`, `AF`) ва **Истихроҷгари додаҳои Эрон**-ро дар ParsiKit v3.3.4 меомӯзед.\n\n---\n\n## 1. Кор бо тақвимҳои Тоҷикистон, Эрон ва Афғонистон\n\n```python\nfrom parsikit import CalendarEngine\n\ntj = CalendarEngine(\"TJ\")  # Тақвими милодии Тоҷикистон, оғози ҳафта Душанбе\nir = CalendarEngine(\"IR\")  # Ҳиҷрии шамсии Эрон, оғози ҳафта Шанбе\naf = CalendarEngine(\"AF\")  # Ҳиҷрии шамсии Афғонистон, оғози ҳафта Шанбе\n\nprint(tj.format_date(2025, 3, 21, pattern=\"DD MMMM YYYY\")) # 21 март 2025\nprint(ir.format_date(1404, 1, 1, pattern=\"DD MMMM YYYY\"))  # ۰۱ فروردین ۱۴۰۴\nprint(af.format_date(1404, 1, 1, pattern=\"DD MMMM YYYY\"))  # ۰۱ حمل ۱۴۰۴\n```\n\n---\n\n## 2. Идҳои расмӣ, рӯзҳои корӣ ва ҷадвали моҳона\n\n```python\n# Идҳои Наврӯз (21-24 март) дар Тоҷикистон рӯзҳои ғайрикорӣ мебошанд\nprint(\"21 март ғайрикорӣ:\", tj.is_non_working_day(2025, 3, 21)) # True\n\n# Иди Сада (30 январ) ва Рӯзи Президент (16 ноябр) идҳои расмӣ, вале рӯзҳои корӣ мебошанд\nprint(\"2026-01-30 Иди Сада:\", tj.is_holiday(2026, 1, 30))              # True\nprint(\"2026-11-16 ид:\", tj.is_holiday(2026, 11, 16))                  # True\nprint(\"2026-11-16 ғайрикорӣ:\", tj.is_non_working_day(2026, 11, 16))    # False\n\n# Интиқоли рӯзҳои истироҳат дар соли 2026 (2 январ истироҳат <-> 10 январ корӣ)\nprint(\"2026-01-02 ғайрикорӣ:\", tj.is_non_working_day(2026, 1, 2))     # True\nprint(\"2026-01-10 ғайрикорӣ:\", tj.is_non_working_day(2026, 1, 10))    # False\n\n# Идҳои тасдиқшуда нисбат ба тахминӣ (масалан 1405-12-19 дар Эрон мақоми тахминӣ дорад)\nprint(\"IR 1405-12-19 (пешфарз):\", ir.is_holiday(1405, 12, 19))                          # False\nprint(\"IR 1405-12-19 (бо тахмин):\", ir.is_holiday(1405, 12, 19, include_estimated=True)) # True\n\n# Табдили ошкорои сана ба ҳиҷрии шамсӣ дар ҳолати зарурӣ\nprint(\"2025-03-21 ба ҳиҷрии шамсӣ:\", tj.convert_date(2025, 3, 21, \"iranian_solar_hijri\"))\n\n# Ҷадвали моҳона бо оғози ҳафта аз Душанбе барои Тоҷикистон\ngrid = tj.get_month_grid(2025, 3)\nprint([h.short_name for h in grid.weekday_headers])  # ['Дш', 'Сш', 'Чш', 'Пш', 'Ҷм', 'Шб', 'Яш']\n```\n\n---\n\n## 3. Истихроҷи додаҳо аз матнҳои омехта\n\n```python\nfrom parsikit import extract_iranian_data\n\ntext = \"Рақам: ۰۹۱۲۳۴۵۶۷۸۹, корт ۶۰۳۷-۹۹۱۱-۲۲۳۳-۴۴۵۵ ва Шебо IR062960000000100324200001\"\nfor match in extract_iranian_data(text, mask=True):\n    assert text[match.start:match.end] == match.raw_value\n    print(match.type, match.normalized_value, match.masked_value)\n```\n",
    "headings": [
      {
        "id": "дарси-амалӣ-муҳаррики-тақвими-бисёркишварӣ-ва-истихроҷи-додаҳо-v3-3-4",
        "text": "Дарси амалӣ: Муҳаррики тақвими бисёркишварӣ ва истихроҷи додаҳо (v3.3.4)",
        "level": 1
      },
      {
        "id": "1-кор-бо-тақвимҳои-тоҷикистон-эрон-ва-афғонистон",
        "text": "1. Кор бо тақвимҳои Тоҷикистон, Эрон ва Афғонистон",
        "level": 2
      },
      {
        "id": "2-идҳои-расмӣ-рӯзҳои-корӣ-ва-ҷадвали-моҳона",
        "text": "2. Идҳои расмӣ, рӯзҳои корӣ ва ҷадвали моҳона",
        "level": 2
      },
      {
        "id": "3-истихроҷи-додаҳо-аз-матнҳои-омехта",
        "text": "3. Истихроҷи додаҳо аз матнҳои омехта",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/tutorials/calendar.md",
    "counterparts": {
      "fa": "tutorials/calendar",
      "en": "tutorials/calendar",
      "prs-af": "tutorials/calendar"
    },
    "counterpartSlug": "tutorials/calendar"
  },
  {
    "id": "tg-tutorials-datetime",
    "slug": "tutorials/datetime",
    "lang": "tg",
    "category": "tutorials",
    "title": "Омӯзиш: Тақвими шамсӣ ва вақти нисбӣ",
    "summary": "Тақвими ҳиҷрии шамсӣ (ҷалолӣ) тақвими офтобӣ мебошад. ParsiKit алгоритмҳои дақиқи астрономиро бидуни вобастагиҳои иловагӣ таъмин менамояд.",
    "content": "# Омӯзиш: Тақвими шамсӣ ва вақти нисбӣ\n\nТақвими ҳиҷрии шамсӣ (ҷалолӣ) тақвими офтобӣ мебошад. ParsiKit алгоритмҳои дақиқи астрономиро бидуни вобастагиҳои иловагӣ таъмин менамояд.\n\n---\n\n## 1. Табдили санаи милодӣ ба шамсӣ\n\n```python\nimport parsikit\n\n# Табдили санаи милодӣ (сол, моҳ, рӯз)\njy, jm, jd = parsikit.gregorian_to_jalali(2026, 7, 6)\nprint(f\"Санаи шамсӣ: {jy}/{jm:02d}/{jd:02d}\")\n# Натиҷа: Санаи шамсӣ: 1405/04/15\n\n# Номи моҳ\nmonth_name = parsikit.get_jalali_month_name(jm)\nprint(f\"{jd} {month_name} {jy}\")\n# Натиҷа: 15 تیر 1405\n```\n\n---\n\n## 2. Табдили санаи шамсӣ ба милодӣ\n\n```python\nimport parsikit\n\ngy, gm, gd = parsikit.jalali_to_gregorian(1405, 4, 15)\nprint(f\"Санаи милодӣ: {gy}-{gm:02d}-{gd:02d}\")\n# Натиҷа: Санаи милодӣ: 2026-07-06\n```\n\n---\n\n## 3. Муайян кардани соли кабиса\n\nДар тақвими шамсӣ, солҳои оддӣ 365 рӯз ва солҳои кабиса 366 рӯз мебошанд:\n\n```python\nimport parsikit\n\nprint(parsikit.is_jalali_leap(1399))  # True\nprint(parsikit.is_jalali_leap(1400))  # False\nprint(parsikit.is_jalali_leap(1403))  # True\nprint(parsikit.is_jalali_leap(1404))  # False\n```\n\n---\n\n## 4. Ифодаи вақти нисбӣ бо сухани табиӣ\n\nТабдили сонияҳо ё объекти вақт ба ибораи фаҳмо:\n\n```python\nimport datetime\nimport parsikit\n\n# 5 дақиқа пеш\nprint(parsikit.humanize_relative_time(-300))\n# Натиҷа: ۵ دقیقه پیش\n\n# 3 соат пеш\nprint(parsikit.humanize_relative_time(-10800))\n# Натиҷа: ۳ ساعت پیش\n\n# Пас аз фардо\nprint(parsikit.humanize_relative_time(2 * 86400))\n# Натиҷа: پس‌فردا\n```\n",
    "headings": [
      {
        "id": "омӯзиш-тақвими-шамсӣ-ва-вақти-нисбӣ",
        "text": "Омӯзиш: Тақвими шамсӣ ва вақти нисбӣ",
        "level": 1
      },
      {
        "id": "1-табдили-санаи-милодӣ-ба-шамсӣ",
        "text": "1. Табдили санаи милодӣ ба шамсӣ",
        "level": 2
      },
      {
        "id": "2-табдили-санаи-шамсӣ-ба-милодӣ",
        "text": "2. Табдили санаи шамсӣ ба милодӣ",
        "level": 2
      },
      {
        "id": "3-муайян-кардани-соли-кабиса",
        "text": "3. Муайян кардани соли кабиса",
        "level": 2
      },
      {
        "id": "4-ифодаи-вақти-нисбӣ-бо-сухани-табиӣ",
        "text": "4. Ифодаи вақти нисбӣ бо сухани табиӣ",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/tutorials/datetime.md",
    "counterparts": {
      "fa": "tutorials/datetime",
      "en": "tutorials/datetime",
      "prs-af": "tutorials/datetime"
    },
    "counterpartSlug": "tutorials/datetime"
  },
  {
    "id": "tg-tutorials-models",
    "slug": "tutorials/models",
    "lang": "tg",
    "category": "tutorials",
    "title": "Омӯзиш: Моделҳои объекти нигаронидашуда (Domain Models)",
    "summary": "Китобхонаи ParsiKit моделҳои сохторёфтаи арзишманд (Value Objects) пешниҳод мекунад, ки сатрҳои хомро ба объектҳои санҷидашуда табдил медиҳанд.",
    "content": "# Омӯзиш: Моделҳои объекти нигаронидашуда (Domain Models)\n\nКитобхонаи ParsiKit моделҳои сохторёфтаи арзишманд (Value Objects) пешниҳод мекунад, ки сатрҳои хомро ба объектҳои санҷидашуда табдил медиҳанд.\n\n---\n\n## 1. Назари умумӣ ба моделҳо\n\nҲар як модел ҳангоми сохта шудан маълумотро месанҷад ва дар сурати нодурустӣ истиснои мушаххас медиҳад:\n\n| Модел | Навъи маълумот | Истисно дар сурати нодурустӣ |\n|---|---|---|\n| `NationalCode` | Рамзи миллии 10-рақама | `InvalidNationalCodeError` |\n| `MobileNumber` | Рақами телефони мобилӣ | `InvalidMobileError` |\n| `FixedLine` | Телефони доимӣ бо шинохти шаҳр | `ValidationError` |\n| `BankCard` | Корти бонкии 16-рақама | `InvalidCardNumberError` |\n| `Sheba` | Суратҳисоби бонкӣ (IBAN) | `InvalidShebaError` |\n| `VehiclePlate` | Рақами қайди давлатии нақлиёт | `InvalidPlateError` |\n| `PersianText` | Матн бо методҳои занҷирӣ | `ValueError` (барои ғайрисатр дар Pydantic) |\n\n---\n\n## 2. Истифода аз `NationalCode`\n\n```python\nimport parsikit\n\nnc = parsikit.NationalCode(\"0010123458\")\n\nprint(str(nc))        # '0010123458'\nprint(nc.formatted)   # '001-012345-8'\nprint(nc.masked)      # '001-****45-8' (барои логҳо)\nprint(nc.location)    # {'province': 'تهران', 'city': 'تهران مرکزی'}\n```\n\n---\n\n## 3. Истифода аз `MobileNumber`\n\n```python\nimport parsikit\n\nm = parsikit.MobileNumber(\"+989123456789\")\n\nprint(m.to_national())       # '09123456789'\nprint(m.to_international())  # '+989123456789'\nprint(m.operator)            # 'MCI'\nprint(m.masked)              # '0912***6789'\n```\n\n---\n\n## 4. Истифода аз `BankCard`\n\n```python\nimport parsikit\n\ncard = parsikit.BankCard(\"6037991122334455\")\n\nprint(card.bank[\"name\"] if card.bank else None)  # 'بانک ملی ایران'\nprint(card.formatted)                            # '6037-9911-2233-4455'\nprint(card.masked)                               # '6037-99**-****-4455'\n```\n\n---\n\n## 5. Ҳамоҳангӣ бо Pydantic v2 ва FastAPI\n\nМоделҳо протоколи `__get_pydantic_core_schema__`-ро татбиқ намудаанд:\n\n```python\nfrom pydantic import BaseModel\nimport parsikit\n\nclass UserProfileSchema(BaseModel):\n    name: str\n    national_code: parsikit.NationalCode\n    phone: parsikit.MobileNumber\n    card: parsikit.BankCard\n\nprofile = UserProfileSchema(\n    name=\"Рустам\",\n    national_code=\"0010123458\",\n    phone=\"09123456789\",\n    card=\"6037991122334455\",\n)\n\nprint(profile.model_dump())\n\n# Санҷиш ва табдили JSON дар Pydantic v2\nraw_json = profile.model_dump_json()\nrestored = UserProfileSchema.model_validate_json(raw_json)\nassert isinstance(restored.national_code, parsikit.NationalCode)\n```\n",
    "headings": [
      {
        "id": "омӯзиш-моделҳои-объекти-нигаронидашуда-domain-models",
        "text": "Омӯзиш: Моделҳои объекти нигаронидашуда (Domain Models)",
        "level": 1
      },
      {
        "id": "1-назари-умумӣ-ба-моделҳо",
        "text": "1. Назари умумӣ ба моделҳо",
        "level": 2
      },
      {
        "id": "2-истифода-аз-nationalcode",
        "text": "2. Истифода аз NationalCode",
        "level": 2
      },
      {
        "id": "3-истифода-аз-mobilenumber",
        "text": "3. Истифода аз MobileNumber",
        "level": 2
      },
      {
        "id": "4-истифода-аз-bankcard",
        "text": "4. Истифода аз BankCard",
        "level": 2
      },
      {
        "id": "5-ҳамоҳангӣ-бо-pydantic-v2-ва-fastapi",
        "text": "5. Ҳамоҳангӣ бо Pydantic v2 ва FastAPI",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/tutorials/models.md",
    "counterparts": {
      "fa": "tutorials/models",
      "en": "tutorials/models",
      "prs-af": "tutorials/models"
    },
    "counterpartSlug": "tutorials/models"
  },
  {
    "id": "tg-tutorials-numbers_and_currency",
    "slug": "tutorials/numbers_and_currency",
    "lang": "tg",
    "category": "tutorials",
    "title": "Омӯзиш: Рақамҳо ва ҳисобҳои молиявӣ дар Python",
    "summary": "Ин дастур табдили рақамҳо, адад ба калимаҳо, қолаббандии маблағҳо ва ҳисоби фоизҳои қарзро намоиш медиҳад.",
    "content": "# Омӯзиш: Рақамҳо ва ҳисобҳои молиявӣ дар Python\n\nИн дастур табдили рақамҳо, адад ба калимаҳо, қолаббандии маблағҳо ва ҳисоби фоизҳои қарзро намоиш медиҳад.\n\n---\n\n## 1. Табдили хатти рақамҳо\n\nТабдили рақамҳои шарқӣ (`۰-۹`), арабӣ (`٠-٩`) ва англисӣ (`0-9`):\n\n```python\nimport parsikit\n\n# Англисӣ ба шарқӣ\nprint(parsikit.english_to_persian(\"ID-и корбар: 1042\"))\n# 'ID-и корбар: ۱۰۴۲'\n\n# Шарқӣ/арабӣ ба англисӣ\nprint(parsikit.persian_to_english(\"Маблағ: ۲۵۰۰۰ ریال\"))\n# 'Маблағ: 25000 ریال'\n```\n\n---\n\n## 2. Табдили ададҳо ба калимаҳои хаттӣ\n\nТабдили зудамали ададҳои калон бо ёрии кэши дохилӣ:\n\n```python\nimport parsikit\n\nprint(parsikit.number_to_words(0))\n# 'صفر'\n\nprint(parsikit.number_to_words(1250000))\n# 'یک میلیون و دویست و پنجاه هزار'\n\nprint(parsikit.number_to_words(-42))\n# 'منفی چهل و دو'\n```\n\n---\n\n## 3. Табдили асъор (Риёл ва Тумон)\n\n```python\nimport parsikit\n\n# Риёл ба тумон (тақсим ба 10)\nprint(parsikit.rial_to_toman(500000))  # 50000\n\n# Тумон ба риёл (зарб ба 10)\nprint(parsikit.toman_to_rial(50000))   # 500000\n\n# Қолаббандӣ бо ҷудокунандаи серақама\nprint(parsikit.format_currency(12500000, \"toman\", persian_digits=True))\n# '۱۲،۵۰۰،۰۰۰ تومان'\n\n# Навиштани маблағ бо калимаҳо\nprint(parsikit.format_currency_to_words(12500000, \"toman\"))\n# 'دوازده میلیون و پانصد هزار تومان'\n```\n\n---\n\n## 4. Ҳисоби андоз аз арзиши иловашуда (ААИ)\n\nҲисоби андоз тибқи меъёри муқарраршуда (пешфарз: 10%):\n\n```python\nimport parsikit\n\ninvoice = parsikit.add_tax_and_toll(10000000)\nprint(f\"Маблағи асосӣ: {invoice['original_amount']:,}\")\nprint(f\"Андоз ({invoice['tax_rate']*100}%): {invoice['tax_amount']:,}\")\nprint(f\"Маблағи умумӣ: {invoice['total_amount']:,}\")\n```\n\n---\n\n## 5. Ҳисоби пардохтҳои моҳонаи қарз (Installments)\n\n```python\nimport parsikit\n\n# Қарзи 100 миллион бо фоизи солонаи 23% ба муҳлати 24 моҳ\nloan = parsikit.calculate_installments(100_000_000, 23.0, 24)\n\nprint(\"Пардохти моҳона:\", loan['monthly_installment'])\nprint(\"Бозпардохти умумӣ:\", loan['total_payment'])\nprint(\"Фоизи умумӣ:\", loan['total_interest'])\n```\n",
    "headings": [
      {
        "id": "омӯзиш-рақамҳо-ва-ҳисобҳои-молиявӣ-дар-python",
        "text": "Омӯзиш: Рақамҳо ва ҳисобҳои молиявӣ дар Python",
        "level": 1
      },
      {
        "id": "1-табдили-хатти-рақамҳо",
        "text": "1. Табдили хатти рақамҳо",
        "level": 2
      },
      {
        "id": "2-табдили-ададҳо-ба-калимаҳои-хаттӣ",
        "text": "2. Табдили ададҳо ба калимаҳои хаттӣ",
        "level": 2
      },
      {
        "id": "3-табдили-асъор-риёл-ва-тумон",
        "text": "3. Табдили асъор (Риёл ва Тумон)",
        "level": 2
      },
      {
        "id": "4-ҳисоби-андоз-аз-арзиши-иловашуда-ааи",
        "text": "4. Ҳисоби андоз аз арзиши иловашуда (ААИ)",
        "level": 2
      },
      {
        "id": "5-ҳисоби-пардохтҳои-моҳонаи-қарз-installments",
        "text": "5. Ҳисоби пардохтҳои моҳонаи қарз (Installments)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/tutorials/numbers_and_currency.md",
    "counterparts": {
      "fa": "tutorials/numbers_and_currency",
      "en": "tutorials/numbers_and_currency",
      "prs-af": "tutorials/numbers_and_currency"
    },
    "counterpartSlug": "tutorials/numbers_and_currency"
  },
  {
    "id": "tg-tutorials-text_processing",
    "slug": "tutorials/text_processing",
    "lang": "tg",
    "category": "tutorials",
    "title": "Омӯзиш: Коркарди матн ва танзими нимафосилаҳо",
    "summary": "Идораи дурусти матн дар нармафзорҳо ҳалли ихтилофи сафҳакалидҳо, нимафосилаҳо, эъроб ва рақамҳои омехтаро талаб мекунад.",
    "content": "# Омӯзиш: Коркарди матн ва танзими нимафосилаҳо\n\nИдораи дурусти матн дар нармафзорҳо ҳалли ихтилофи сафҳакалидҳо, нимафосилаҳо, эъроб ва рақамҳои омехтаро талаб мекунад.\n\n---\n\n## 1. Ҳамоҳангсозии ҳарфҳо\n\nКорбарон аксар вақт бо сабаби сафҳакалид ҳарфҳои нодуруст ворид мекунанд:\n- Ҳарфи «ي»-и арабӣ ба ҷои «ی»\n- Ҳарфи «ك»-и арабӣ ба ҷои «ک»\n\nФунксияи `standardize_persian` ин ҳарфҳоро ба шакли расмӣ медарорад:\n\n```python\nimport parsikit\n\ndirty = \"اين يك متن پيچيده با كد است.\"\nclean = parsikit.standardize_persian(dirty)\nprint(clean)\n# 'این یک متن پیچیده با کد است.'\n```\n\n---\n\n## 2. Танзими нимафосилаҳо (ZWNJ)\n\nПешвандҳо ва пасвандҳо ниёз ба нимафосила (`\\u200C`) доранд:\n\n```python\nimport parsikit\n\nraw = \"کتاب ها می روند و بر می گردند\"\nclean = parsikit.standardize_persian(raw)\nprint(clean)\n# 'کتاب‌ها می‌روند و برمی‌گردند'\n```\n\n---\n\n## 3. Ҳазфи эъроб ва аломатҳои ҳаракат\n\n```python\nimport parsikit\n\nvowelized = \"سَلامٌ عَلَیکُم وَ رَحمَةُ الله\"\nclean = parsikit.strip_diacritics(vowelized)\nprint(clean)\n# 'سلام علیکم و رحمة الله'\n```\n\n---\n\n## 4. Ислоҳи матни бо сафҳакалиди англисӣ чопшуда\n\n```python\nimport parsikit\n\nmistyped = \"sghl phgaj,k ],ji?\"\npersian = parsikit.correct_keyboard_layout(mistyped)\nprint(persian)\n# 'سلام حالتون چطوره؟'\n```\n\n---\n\n## 5. Тавлиди сатрҳои СЭО (`slugify`)\n\n```python\nimport parsikit\n\ntitle = \"Муаррифии версияи нави ParsiKit\"\nslug = parsikit.slugify(title)\nprint(slug)\n```\n\n---\n\n## 6. Ниқоббандии маълумоти ҳассос\n\nБарои пинҳонсозии намоишӣ ва бехатарӣ дар логҳо (на ҷойгузини рамзгузорӣ):\n\n```python\nprint(parsikit.mask_mobile(\"09123456789\"))          # '0912***6789'\nprint(parsikit.mask_mobile(\"0912345678\"))           # '**********' (вуруди нодуруст пурра ниқобпӯш мешавад)\nprint(parsikit.mask_card(\"6037991122334455\"))       # '6037-99**-****-4455'\nprint(parsikit.mask_national_code(\"7730123452\"))    # '773-****45-2'\nprint(parsikit.mask_email(\"kamrani.exe@gmail.com\")) # 'ka********e@gmail.com'\n```\n\n",
    "headings": [
      {
        "id": "омӯзиш-коркарди-матн-ва-танзими-нимафосилаҳо",
        "text": "Омӯзиш: Коркарди матн ва танзими нимафосилаҳо",
        "level": 1
      },
      {
        "id": "1-ҳамоҳангсозии-ҳарфҳо",
        "text": "1. Ҳамоҳангсозии ҳарфҳо",
        "level": 2
      },
      {
        "id": "2-танзими-нимафосилаҳо-zwnj",
        "text": "2. Танзими нимафосилаҳо (ZWNJ)",
        "level": 2
      },
      {
        "id": "3-ҳазфи-эъроб-ва-аломатҳои-ҳаракат",
        "text": "3. Ҳазфи эъроб ва аломатҳои ҳаракат",
        "level": 2
      },
      {
        "id": "4-ислоҳи-матни-бо-сафҳакалиди-англисӣ-чопшуда",
        "text": "4. Ислоҳи матни бо сафҳакалиди англисӣ чопшуда",
        "level": 2
      },
      {
        "id": "5-тавлиди-сатрҳои-сэо-slugify",
        "text": "5. Тавлиди сатрҳои СЭО (slugify)",
        "level": 2
      },
      {
        "id": "6-ниқоббандии-маълумоти-ҳассос",
        "text": "6. Ниқоббандии маълумоти ҳассос",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/tutorials/text_processing.md",
    "counterparts": {
      "fa": "tutorials/text_processing",
      "en": "tutorials/text_processing",
      "prs-af": "tutorials/text_processing"
    },
    "counterpartSlug": "tutorials/text_processing"
  },
  {
    "id": "tg-tutorials-validation",
    "slug": "tutorials/validation",
    "lang": "tg",
    "category": "tutorials",
    "title": "Омӯзиш: Санҷиши эътибори рамзҳо ва ҳуҷҷатҳои расмӣ",
    "summary": "Муҳаррикҳои санҷиши эътибори ParsiKit барои муайян кардани дурустии сохтори ҳуҷҷатҳо:",
    "content": "# Омӯзиш: Санҷиши эътибори рамзҳо ва ҳуҷҷатҳои расмӣ\n\nМуҳаррикҳои санҷиши эътибори ParsiKit барои муайян кардани дурустии сохтори ҳуҷҷатҳо:\n\n---\n\n## 1. Рамзи миллӣ (National Code)\n\nРамзи миллӣ шумораи 10-рақама мебошад, ки рақами даҳуми он чек-сами расмӣ дар асоси бақияи тақсим ба 11 бо вазнҳои аз 10 то 2 мебошад:\n\n```python\nimport parsikit\n\n# Санҷиши эътибор\nprint(parsikit.is_valid_national_code(\"0010123458\"))  # True\nprint(parsikit.is_valid_national_code(\"1111111111\"))  # False (рақамҳои такрорӣ)\nprint(parsikit.is_valid_national_code(\"0010123451\"))  # False (чек-сами нодуруст)\n\n# Қолаббандӣ\nprint(parsikit.format_national_code(\"0010123458\"))    # '001-012345-8'\n\n# Муайян кардани маҳалли судур\nprint(parsikit.detect_national_code_location(\"0010123458\"))\n# {'province': 'تهران', 'city': 'تهران مرکزی'}\n```\n\n---\n\n## 2. Рақамҳои телефони мобилӣ\n\n```python\nimport parsikit\n\nphone = \"+989123456789\"\nprint(parsikit.is_valid_mobile(phone))           # True\nprint(parsikit.normalize_mobile(phone, \"0\"))     # '09123456789'\nprint(parsikit.detect_mobile_operator(phone))    # 'MCI'\n```\n\n---\n\n## 3. Кортҳои бонкӣ ва рақами суратҳисоб (IBAN)\n\n### Кортҳои 16-рақама\nСанҷиши алгоритми Лун ва муайян кардани бонки содиркунанда:\n\n```python\nimport parsikit\n\ncard = \"6037991122334455\"\nprint(parsikit.is_valid_card_number(card))       # True\nprint(parsikit.format_card_number(card))         # '6037-9911-2233-4455'\nprint(parsikit.detect_bank_from_card(card))      # 'بانک ملی ایران'\n```\n\n### Суратҳисоби бонкӣ (IBAN / Sheba)\nСанҷиши 24 рақам тибқи ISO 7064 Mod 97-10:\n\n```python\nimport parsikit\n\nsheba = \"IR120170000000123456789012\"\nprint(parsikit.is_valid_sheba(sheba))             # True\nprint(parsikit.detect_bank_from_sheba(sheba))     # 'بانک ملی ایران'\n```\n\n---\n\n## 4. Рамзи почта ва ҳисобномаҳо\n\n```python\nimport parsikit\n\n# Рамзи почтаи 10-рақама\nprint(parsikit.is_valid_postal_code(\"1417466191\"))  # True\nprint(parsikit.format_postal_code(\"1417466191\"))    # '14174-66191'\n\n# Рамзи пардохт ва ҳисобнома\nbill_id = \"982765410123\"\npay_id = \"12500345\"\n```\n",
    "headings": [
      {
        "id": "омӯзиш-санҷиши-эътибори-рамзҳо-ва-ҳуҷҷатҳои-расмӣ",
        "text": "Омӯзиш: Санҷиши эътибори рамзҳо ва ҳуҷҷатҳои расмӣ",
        "level": 1
      },
      {
        "id": "1-рамзи-миллӣ-national-code",
        "text": "1. Рамзи миллӣ (National Code)",
        "level": 2
      },
      {
        "id": "2-рақамҳои-телефони-мобилӣ",
        "text": "2. Рақамҳои телефони мобилӣ",
        "level": 2
      },
      {
        "id": "3-кортҳои-бонкӣ-ва-рақами-суратҳисоб-iban",
        "text": "3. Кортҳои бонкӣ ва рақами суратҳисоб (IBAN)",
        "level": 2
      },
      {
        "id": "кортҳои-16-рақама",
        "text": "Кортҳои 16-рақама",
        "level": 3
      },
      {
        "id": "суратҳисоби-бонкӣ-iban-sheba",
        "text": "Суратҳисоби бонкӣ (IBAN / Sheba)",
        "level": 3
      },
      {
        "id": "4-рамзи-почта-ва-ҳисобномаҳо",
        "text": "4. Рамзи почта ва ҳисобномаҳо",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/tg/tutorials/validation.md",
    "counterparts": {
      "fa": "tutorials/validation",
      "en": "tutorials/validation",
      "prs-af": "tutorials/validation"
    },
    "counterpartSlug": "tutorials/validation"
  },
  {
    "id": "en-development-AUDIT_GUI_MASKING_3.3.4",
    "slug": "development/AUDIT_GUI_MASKING_3.3.4",
    "lang": "en",
    "category": "development",
    "title": "Engineering Audit Report: GUI & Masking Systems (ParsiKit 3.3.4)",
    "summary": "Target Release: 3.3.4 (from 3.3.3)",
    "content": "# Engineering Audit Report: GUI & Masking Systems (ParsiKit 3.3.4)\n\n**Target Release:** `3.3.4` (from `3.3.3`)  \n**Audited Subsystems:** `parsikit/gui.py`, masking utilities in `parsikit/text.py`, model/extraction masking integration in `parsikit/models.py` & `parsikit/extraction/iranian.py`, and four-language documentation.  \n**Python Baseline:** `>=3.10` (zero mandatory external dependencies)\n\n---\n\n## Executive Summary\n\nA source-level inspection of `parsikit/gui.py`, `parsikit/text.py`, `parsikit/models.py`, `parsikit/extraction/iranian.py`, existing test suites, and localized documentation across `en`, `fa`, `fa-AF`, and `tg` identified **18 confirmed issues** (4 Critical, 8 High, 5 Medium, 1 Low) and **3 architectural/weakness observations**.\n\nKey findings:\n1. **GUI (`parsikit/gui.py`)**:\n   - `_bind_tkinter` overwrites existing `<KeyRelease>` and `<Shift-space>` callbacks by omitting `add=\"+\"`, intercepts `Ctrl+A`/`Ctrl+C`/`Tab`/`Return` shortcuts, destroys active selections and undo state by unconditionally running `delete(0, \"end\"); insert(0, new_val)`, and fails when `smart_spacing=True` because `smart_persian_spacing()` strips trailing spaces while the user is actively typing.\n   - `_format_sheba()` erases manual typing of `\"I\"` / `\"IR\"` prefix, and `_compute_structured_cursor_pos()` misplaces the cursor when `\"IR\"` is auto-prepended or when invalid characters are stripped before the cursor.\n   - `_compute_text_cursor_pos()` jumps the cursor when simultaneous changes occur before and after the cursor (e.g., Arabic letter normalization + snippet expansion), and `_bind_qt` uses `QString` UTF-16 `cursorPosition()` directly as Python code-point indices and unconditionally calls `setText()`, wiping Qt's undo stack and selection.\n   - Documentation claims support for `tk.Text`, `QTextEdit`, `QPlainTextEdit`, `input_type=\"mobile\"`, `input_type=\"card\"`, `digit_style=\"auto\"`, and `enable_shortcuts=True` default — none of which actually match `parsikit/gui.py`.\n2. **Masking (`parsikit/text.py`, `parsikit/models.py`, `parsikit/extraction/iranian.py`)**:\n   - `mask_mobile()`, `mask_card()`, and `mask_national_code()` contain fallback branches that **leak raw sensitive digits** on short/malformed/8–9-digit inputs (e.g., `mask_national_code(\"123456\")` returns `\"123456\"` completely unmasked; `mask_card(\"6037\")` returns `\"6037******\"`; `mask_mobile(\"0912345\")` returns `\"0912***345\"` with zero hidden digits).\n   - None of the four `mask_*` functions validate `mask_char` (passing `\"\"`, whitespace, digits, or multi-character strings silently produces unmasked or misleading output).\n   - `mask_email()` leaks malformed `@` structures (`\"user@\"` -> `\"us***r@\"`, `\"a@b@c.com\"` -> `\"a*@b@c.com\"`) and does not return `\"\"` for whitespace-only inputs or `str` for non-string `None`.\n   - `parsikit/models.py` bypasses masking for `< 6` digit invalid inputs (`if len(self._clean) >= 6 else self._raw`) in `NationalCode`, `MobileNumber`, `FixedLine`, and `BankCard` exceptions, and `Sheba.__init__` leaks all 8 chars for 8-char invalid inputs.\n\n---\n\n## Part 1 — Confirmed Defects: GUI System (`parsikit/gui.py`)\n\n### GUI-001 — `_bind_tkinter` overwrites existing widget callbacks\n- **Affected module & function:** `parsikit/gui.py` → `_bind_tkinter()`, `unbind_persian_input()`\n- **Current behavior:** Lines 214 and 222 call `widget.bind(\"<KeyRelease>\", on_key_release)` and `widget.bind(\"<Shift-space>\", on_shift_space)` without `add=\"+\"`.\n- **Reproduction scenario:** Attach an application callback `entry.bind(\"<KeyRelease>\", app_cb)` and then call `bind_persian_input(entry)`. `app_cb` is silently replaced and never fires again.\n- **Expected behavior:** `bind_persian_input()` must preserve pre-existing application bindings (`add=\"+\"`) and `unbind_persian_input()` must remove only ParsiKit-managed callbacks without disturbing other handlers or crashing on repeated unbinds / destroyed widgets.\n- **Severity:** High\n- **Backward compatibility:** Non-breaking (fixes broken application coexistence).\n- **Proposed engineering solution:** Use `widget.bind(seq, wrapper, add=\"+\")` where `wrapper` tracks an active flag or uses safe Tkinter binding removal (`unbind` with `funcid` or managed handler flag/cleanup that restores/preserves non-ParsiKit bindings even on mock or real `tk` widgets), and catch `(tk.TclError / RuntimeError / AttributeError)` explicitly instead of `except Exception`.\n- **Required tests:** Test pre-existing `<KeyRelease>` callback continues firing after `bind_persian_input()` and after `unbind_persian_input()`; test repeated bind, repeated unbind, and destroyed-widget `unbind_persian_input()`.\n\n### GUI-002 — `_bind_tkinter` interferes with Ctrl/Alt editing shortcuts, selection, and navigation keys\n- **Affected module & function:** `parsikit/gui.py` → `_bind_tkinter()` (`on_key_release`, `on_shift_space`, `nav_or_mod_keys`)\n- **Current behavior:** `nav_or_mod_keys` only checks a subset of keysyms (`Left`, `Right`, `Up`, `Down`, `Home`, `End`, `Prior`, `Next`, modifiers). Pressing `Ctrl+A`, `Ctrl+C`, `Tab`, `ISO_Left_Tab`, `Return`, `Escape`, `F1`–`F12`, or keypad navigation keys (`KP_Left`, etc.) triggers `on_key_release`. If `old_val != new_val`, `delete(0, \"end\"); insert(0, new_val)` runs and wipes out the selection (e.g., breaking `Ctrl+A` Select All). Also, `on_shift_space` calls `widget.insert(\"insert\", \"\\u200C\")` without replacing active selection.\n- **Reproduction scenario:** Bind `text` with `digit_style=\"persian\"`, put `\"123\"` in entry programmatically, press `Ctrl+A`. Selection is immediately destroyed.\n- **Expected behavior:** Navigation, function, tab/enter/escape keys, and non-mutating Control/Alt/Command chords (`Ctrl+A`, `Ctrl+C`, `Ctrl+Z`, `Ctrl+Y`, etc.) must not trigger reformatting. Formatting should only run when text actually needs normalization, preserving selection when no text change occurs and minimizing edits when text changes. `Shift+Space` should replace any active selection before inserting `\\u200C`.\n- **Severity:** High\n- **Backward compatibility:** Non-breaking.\n- **Proposed engineering solution:** Expand non-mutating keysym ignore set (`Tab`, `ISO_Left_Tab`, `Return`, `KP_Enter`, `Escape`, `KP_*` nav, `F1`–`F24`, `Insert`, `Menu`, `Pause`, `Print`, `Meta_*`) and ignore events where Control/Alt/Command modifier bits are set except paste/cut (`v`, `V`, `x`, `X`). Add selection-aware replacement in `Shift+Space` and minimal-diff editing in Tkinter when `selection_present` / `delete`/`insert` are used.\n- **Required tests:** Unit and integration tests for `Ctrl+A`, `Ctrl+C`, `Tab`, `Return`, `Left`/`Right`/`Home`/`End`, `Shift+Left`, and `Shift+Space` with active selection.\n\n### GUI-003 — `smart_spacing=True` deletes trailing spaces during live typing\n- **Affected module & function:** `parsikit/gui.py` → `_build_pipeline_formatter()` (`pipeline`)\n- **Current behavior:** Line 165 calls `smart_persian_spacing(current)`, which executes `_MULTI_SPACE_PATTERN.sub(\" \", text).strip()` (`parsikit/text.py:483`).\n- **Reproduction scenario:** Bind a widget with `bind_persian_input(w, input_type=\"text\", smart_spacing=True)`. User types `\"سلام \"` (trailing space before typing next word) or `\"می \"` (prefix + space). `smart_persian_spacing(\"سلام \")` strips the trailing space and returns `\"سلام\"`.\n- **Expected behavior:** Live GUI formatting must preserve intentional leading/trailing whitespace while typing (e.g., `\"سلام \"` stays `\"سلام \"`, and `\"کتاب  \"` collapses to `\"کتاب \"` without deleting the space).\n- **Severity:** Critical\n- **Backward compatibility:** Non-breaking (fixes unusable live typing with `smart_spacing=True`).\n- **Proposed engineering solution:** In GUI's `smart_spacing` pipeline step, preserve trailing single space (and leading whitespace if present) while still applying `smart_persian_spacing` to the interior content, without modifying `smart_persian_spacing()`'s batch-text `.strip()` contract.\n- **Required tests:** Test `\"سلام \"`, `\"می \"`, `\"کتاب  ها \"` with `smart_spacing=True` in `bind_persian_input` pipeline.\n\n### GUI-004 — `_format_sheba()` erases manual `\"I\"` / `\"IR\"` typing\n- **Affected module & function:** `parsikit/gui.py` → `_format_sheba()`\n- **Current behavior:** Lines 50–57 strip `'I'` when `clean == \"I\"` because `clean.startswith(\"IR\")` is `False`, falling into `clean = \"\".join(c for c in clean if c.isdigit())[:24]`, returning `\"\"`.\n- **Reproduction scenario:** User clicks an empty `sheba` field and types `'i'` or `'I'`. The field immediately clears to `\"\"`.\n- **Expected behavior:** Partial `\"I\"` and `\"IR\"` prefixes must be preserved so users can type `\"I\"` → `\"IR\"` → `\"IR05...\"` naturally, while invalid unrelated letters are ignored and bare digits still auto-prepend `\"IR\"`.\n- **Severity:** High\n- **Backward compatibility:** Non-breaking (existing full/digit inputs produce identical output).\n- **Proposed engineering solution:** If `clean == \"I\"`, return `\"I\"`; if `clean.startswith(\"IR\")`, format `\"IR\" + digits[:24]`; otherwise keep digits[:24] and prepend `\"IR\"` if non-empty.\n- **Required tests:** Test `_format_sheba(\"i\") == \"I\"`, `_format_sheba(\"I\") == \"I\"`, `_format_sheba(\"ir\") == \"IR\"`, `_format_sheba(\"ir05\") == \"IR05\"`, and full 24-digit inputs.\n\n### GUI-005 — `_compute_structured_cursor_pos()` misplaces cursor for `sheba` auto-prefix and stripped invalid characters\n- **Affected module & function:** `parsikit/gui.py` → `_compute_structured_cursor_pos()`, `_build_pipeline_formatter()`\n- **Current behavior:** Line 89 counts all characters in `old_val[:old_cursor]` not in `(\"-\", \" \")`.\n  1. When invalid characters (e.g., `'a'`, `'!'`) before the cursor are stripped by `_format_card_number` / `_format_national_code`, `content_count` over-counts them and jumps the cursor forward past subsequent valid digits.\n  2. When `_format_sheba` auto-prepends `\"IR\"` to bare digits (e.g. `\"0\"` → `\"IR0\"` at `old_cursor=1`), `content_count=1` places `new_cursor=1` (`\"I|R0\"`) instead of `3` (`\"IR0|\"`).\n- **Reproduction scenario:**\n  - `card_number`: `old_val=\"6037-a991\"`, `old_cursor=6` → `new_val=\"6037-991\"`, `new_cursor` becomes `6` (`\"6037-9|91\"`) instead of `5` (`\"6037-|991\"`).\n  - `sheba`: `old_val=\"05\"`, `old_cursor=2` → `new_val=\"IR05\"`, `new_cursor` becomes `2` (`\"IR|05\"`) instead of `4` (`\"IR05|\"`).\n- **Expected behavior:** Count only semantic content characters that survive formatting (or handle auto-inserted `\"IR\"` prefix offset for `sheba`), so stripped invalid characters do not advance the cursor and auto-prepended `\"IR\"` places the cursor after the typed digits.\n- **Severity:** High\n- **Backward compatibility:** Preserve existing signature and behavior on valid inputs (`_compute_structured_cursor_pos(\"6037\", \"6037-\", 4) == 5`).\n- **Proposed engineering solution:** Add optional `content_filter` / `sheba` prefix-aware cursor helper used by `_build_pipeline_formatter` while keeping `_compute_structured_cursor_pos(old_val, new_val, old_cursor, separators=...)` backward-compatible and fixing stripped-char / prefix counting.\n- **Required tests:** Regression tests for stripped invalid chars before cursor in `card_number`/`national_code`/`postal_code` and bare-digit `\"IR\"` prefixing in `sheba`.\n\n### GUI-006 — `_compute_text_cursor_pos()` jumps cursor when edits occur on both sides of the cursor\n- **Affected module & function:** `parsikit/gui.py` → `_compute_text_cursor_pos()`\n- **Current behavior:** Uses single longest common prefix (`prefix_len`) and single longest common suffix (`suffix_len`). When both the start (before cursor) and end (after cursor) of `old_val` change in the same pass (e.g., Arabic `ي` at index 0 → `ی` AND snippet `//salam` at end → `سلام و درود`), `prefix_len == 0` and `suffix_len == 0`, so line 137 applies total length `diff = len(new_val) - len(old_val)` to `old_cursor`, jumping the cursor forward by the length of an expansion that occurred *after* the cursor.\n- **Reproduction scenario:** `old_val = \"ي سلام //salam\"`, `old_cursor = 6` (`\"ي سلام| //salam\"`), `new_val = \"ی سلام سلام و درود\"`. `_compute_text_cursor_pos` returns `6 + 4 = 10` (`\"ی سلام سلا|م و درود\"`) instead of `6` (`\"ی سلام| سلام و درود\"`).\n- **Expected behavior:** Changes occurring strictly after the cursor must not shift the cursor position.\n- **Severity:** High\n- **Backward compatibility:** Non-breaking (improves accuracy while matching existing single-edit cases).\n- **Proposed engineering solution:** Use `difflib.SequenceMatcher(None, old_val, new_val).get_opcodes()` (standard library) to map `old_cursor` across aligned unchanged blocks and replacement spans, or track cursor per pipeline stage.\n- **Required tests:** Test simultaneous prefix normalization + suffix snippet expansion, combining diacritics (`ۀ` → `هٔ`), ZWNJ insertion, and multi-space collapsing with cursor in the middle.\n\n### GUI-007 — Qt integration uses Python string indices instead of UTF-16 code units and wipes undo history via `setText()`\n- **Affected module & function:** `parsikit/gui.py` → `_bind_qt()`, `unbind_persian_input()`\n- **Current behavior:**\n  1. `widget.cursorPosition()` and `widget.setCursorPosition()` in Qt operate on UTF-16 code units, whereas `pipeline()` operates on Python Unicode code points. Any supplementary-plane character (e.g. emoji `😀`, U+1F600) before the cursor causes a +1 offset mismatch per emoji.\n  2. Unconditionally calling `widget.setText(new_val)` clears Qt's undo/redo history and selection on every formatting pass.\n  3. `unbind_persian_input()` uses `except Exception: pass` which can hide unrelated errors, and `_bind_qt()` does not guard against deleted Qt C++ wrapper objects (`RuntimeError`) when `textEdited` fires or unbinds.\n  4. `enable_shortcuts` is silently ignored on Qt widgets.\n- **Reproduction scenario:** Put `\"😀 ی\"` or `\"😀123\"` in `QLineEdit` with `digit_style=\"persian\"`, cursor after `123` (Qt UTF-16 pos = 6, Python index = 5). `pipeline` treats cursor as 6 and misaligns cursor calculations. Calling `setText()` makes `widget.isUndoAvailable() == False`.\n- **Expected behavior:** Convert UTF-16 offsets ↔ Python indices at the Qt boundary; apply minimal edits (`setSelection` + `insert` when supported by `QLineEdit`, falling back to `setText` for minimal mock objects) so undo history is preserved; catch `(TypeError, RuntimeError)` cleanly.\n- **Severity:** High\n- **Backward compatibility:** Fully compatible with `MockQLineEdit` and real `QLineEdit`.\n- **Proposed engineering solution:** Add pure-Python `_py_to_utf16_index()` and `_utf16_to_py_index()` helpers, implement minimal-diff edit on Qt widgets exposing `setSelection`/`insert` (preserving undo stack), and support `QTextEdit` / `QPlainTextEdit` or explicitly scope and document supported widgets.\n- **Required tests:** Unit tests for UTF-16 surrogate pairs (`😀`), minimal-edit undo preservation mock, deleted Qt object `RuntimeError` handling, and repeated bind/unbind.\n\n### GUI-008 — Configuration options (`digit_style`, `snippets`, boolean flags) are unvalidated, and documented widget/parameter claims diverge from code\n- **Affected module & function:** `parsikit/gui.py` → `bind_persian_input()`, plus `docs/*/api/dev_and_gui.md`, `docs/*/guides/gui_integration.md`\n- **Current behavior:**\n  1. `digit_style=\"auto\"` (documented in all 4 languages!), or any invalid string like `digit_style=\"invalid\"`, is silently accepted and ignored without error.\n  2. `docs/*/api/dev_and_gui.md` documents `input_type` values `\"mobile\"` and `\"card\"` (actual code: `\"card_number\"`, `\"postal_code\"`, `\"national_code\"`, `\"sheba\"`, `\"text\"`), default `enable_shortcuts: bool = True` (actual code: `False`), and support for `tk.Text`, `QTextEdit`, and `QPlainTextEdit` (actual code crashes with `TclError`/`AttributeError` on `tk.Text` and raises `TypeError` on `QTextEdit`/`QPlainTextEdit`).\n- **Reproduction scenario:** Calling `bind_persian_input(entry, digit_style=\"auto\")` silently does nothing. Calling `bind_persian_input(tk_text, ...)` fails at runtime on `<KeyRelease>`. Calling `bind_persian_input(q_text_edit, ...)` raises `TypeError`.\n- **Expected behavior:** Validate `digit_style` (raise `ValueError` on unknown values) and `snippets` (validate mapping/str types); either implement clean adapters for `tk.Text`, `QTextEdit`, and `QPlainTextEdit` or explicitly document only verified widgets. Wait: implementing lightweight, tested adapters for `tk.Text`, `QTextEdit`, and `QPlainTextEdit` makes the library actually fulfill its documented contract safely, while removing nonexistent `\"mobile\"`/`\"card\"`/\"`auto\"` doc inaccuracies (or supporting documented `\"auto\"`/`\"card\"`? Wait: `\"card\"` is not in `_FORMATTERS`; `\"card_number\"` is, and `\"auto\"`/`\"mobile\"` were doc typos from v3.3.1 — synchronize docs accurately to actual supported `input_type`s and defaults, and verify every advertised widget!).\n- **Severity:** High\n- **Backward compatibility:** Preserves all existing `bind_persian_input` signatures and defaults (`enable_shortcuts=False`, `digit_style=None`). Raising `ValueError` on invalid `digit_style` catches silent misconfiguration early.\n- **Proposed engineering solution:** Validate `digit_style` against `(None, \"persian\", \"english\", \"native\", \"none\")` and validate `snippets`; add clean multiline adapters for `tk.Text` (`\"1.0\"`, `\"end-1c\"`, `mark_set(\"insert\", ...)`) and Qt `QTextEdit`/`QPlainTextEdit` (`textChanged`, `toPlainText()`, `textCursor()`), and synchronize all 4 language docs to exact signatures, defaults, and supported widgets.\n- **Required tests:** Validation tests for invalid `digit_style`, invalid `snippets`, `tk.Text` mock & real tests, `QTextEdit`/`QPlainTextEdit` mock & real tests.\n\n### GUI-009 — Unused imports and duplicated translation tables in `parsikit/gui.py`\n- **Affected module & function:** `parsikit/gui.py`\n- **Current behavior:** `re`, `standardize_persian`, `beautify_persian_spacing` are imported but unused; `_TO_ENGLISH` translation table is reconstructed inside every call to `_format_national_code`, `_format_card_number`, `_format_postal_code`, `_format_sheba`, and `_format_text_default` rebuilds `str.maketrans(...)` on every keystroke.\n- **Severity:** Low\n- **Backward compatibility:** Non-breaking.\n- **Proposed engineering solution:** Hoist precomputed translation tables to module constants and remove unused imports.\n- **Required tests:** Existing formatter tests + benchmark throughput check.\n\n---\n\n## Part 2 — Confirmed Defects: Masking System (`parsikit/text.py`, `parsikit/models.py`, `parsikit/extraction/iranian.py`)\n\n### MASK-001 — `mask_mobile()` fallback leaks full/nearly-full digits on short and malformed inputs\n- **Affected module & function:** `parsikit/text.py` → `mask_mobile()` (lines 937–956)\n- **Current behavior:**\n  - `mask_mobile(\"0912345\")` (7 chars) hits `cleaned.startswith(\"09\") and len(cleaned) >= 7` → returns `\"0912***345\"` (**all 7 digits exposed!**).\n  - `mask_mobile(\"09123456\")` (8 chars) → `\"0912***456\"` (**7 of 8 digits exposed**).\n  - `mask_mobile(\"0912\")` (4 chars, documented in `docs/fa/troubleshooting.md` as `\"****\"`) → `\"0***\"` (leaks `'0'`, only 3 asterisks).\n  - `mask_mobile(\"0\")` (1 char) → `\"0***\"` (**leaks entire input**).\n  - `mask_mobile(\"   \")` (whitespace) → `\"***\"` instead of `\"\"`.\n- **Reproduction scenario:** `mask_mobile(\"0912345\") == \"0912***345\"`.\n- **Expected behavior:** Valid mobiles mask to `0912***6789`. Invalid 10-digit `09...` numbers (for backward-compatible exception masking of 1-digit-short typos like `\"0912345678\"`) mask middle 3 digits (`\"0912***678\"`). Any shorter (`< 10` digits), overlong, or unclassifiable input must be fully masked without exposing prefix/suffix digits (e.g., `\"0912\"` → `\"****\"`). Whitespace-only returns `\"\"`.\n- **Severity:** Critical\n- **Backward compatibility:** Preserves `\"0912***6789\"` for valid mobiles and `\"0912***678\"` for 10-digit `\"0912345678\"` (`test_v331_regressions.py`); fixes unsafe leaks on short/malformed inputs and aligns with `docs/fa/troubleshooting.md`.\n- **Proposed engineering solution:** Validate `mask_char`; strip whitespace returning `\"\"` if empty; use `normalize_mobile` for valid mobiles; allow 10-digit `09...` typo masking only when all chars are digits/separators and `len(digits) == 10`; fully mask all other non-empty inputs.\n- **Required tests:** Matrix tests for valid (09, +98, 0098, 98, Persian/Arabic digits, formatted), 10-digit invalid `09...`, `<10` digits (`0912`, `0912345`, `09`, `0`), overlong (`09123456789012`), non-digit junk, whitespace, repeated masking.\n\n### MASK-002 — `mask_card()` fallback exposes all digits of short inputs and trailing digits of overlong/malformed inputs\n- **Affected module & function:** `parsikit/text.py` → `mask_card()` (lines 959–976)\n- **Current behavior:**\n  - `mask_card(\"6037\")` returns `\"6037******\"` (**exposes all 4 digits**; docs claim `'****'`).\n  - `mask_card(\"60379911\")` returns `\"6037******1\"` (exposes 5 of 8 digits).\n  - `mask_card(\"603799112233445566\")` (18 digits) returns `\"603799******445566\"` (**exposes 12 digits, including 6 trailing digits**).\n  - `mask_card(\"6037991122334455xyz\")` strips `\"xyz\"` and formats as `\"6037-99**-****-4455\"` (pretending malformed alphanumeric input is a 16-digit card).\n  - `mask_card(\"   \")` returns `\"******\"` instead of `\"\"`.\n- **Reproduction scenario:** `mask_card(\"6037\") == \"6037******\"`.\n- **Expected behavior:** Only inputs consisting solely of digits (ASCII/Persian/Arabic) and standard card separators (`-`, space) with exactly 16 digits mask to `XXXX-XX**-****-XXXX`. All other non-empty inputs (short, overlong, or containing unexpected characters) must be fully masked without leaking prefix/suffix digits. Whitespace-only returns `\"\"`.\n- **Severity:** Critical\n- **Backward compatibility:** Preserves `\"6037-99**-****-4455\"` for valid 16-digit cards (and Luhn-invalid 16-digit cards like `\"6037991122334456\"` in `test_security.py`).\n- **Proposed engineering solution:** Validate `mask_char`; reject non-digit/non-separator characters into full-mask fallback; check `len(digits) == 16`; return bounded full-mask (`mask_char * max(4, min(len, 16))`, so `\"6037\"` → `\"****\"`) on fallback.\n- **Required tests:** Matrix tests for 16-digit English/Persian/Arabic/formatted/Luhn-invalid, `<16` digits, `>16` digits, junk letters, already-masked, whitespace.\n\n### MASK-003 — `mask_national_code()` returns short inputs (`<= 6` chars) completely unmasked and leaks 8–9-digit codes\n- **Affected module & function:** `parsikit/text.py` → `mask_national_code()` (lines 979–996)\n- **Current behavior:**\n  - `mask_national_code(\"123456\")` returns `\"123456\"` (**0% masked — complete plaintext exposure!**).\n  - `mask_national_code(\"1234567\")` returns `\"123****567\"` (6 of 7 chars exposed).\n  - `mask_national_code(\"10123458\")` (valid 8-digit national code with omitted leading zeros) hits fallback and returns `\"101****458\"` instead of standard layout.\n  - `mask_national_code(\"7730123452abc\")` strips `\"abc\"` and formats as `\"773-****45-2\"`.\n- **Reproduction scenario:** `mask_national_code(\"123456\") == \"123456\"`.\n- **Expected behavior:** Only clean 10-digit (or 8–9 digit with leading-zero padding? Wait: let's document exact policy — padding 8–9 digit codes or requiring 10 digits? Wait: if 8 digits `\"10123458\"` is padded to `\"0010123458\"`, `\"001-****45-8\"` exposes `1`, `4`, `5`, `8` and hides `0,1,2,3` (4 of 8 digits hidden), matching `format_national_code(\"10123458\") == \"001-012345-8\"`! Whereas `< 8` digits or `> 10` digits or junk characters must be **fully masked**, never returned unmasked!).\n- **Severity:** Critical\n- **Backward compatibility:** Preserves `\"773-****45-2\"` for all 10-digit inputs; fixes plaintext exposure on `<= 6` chars and 7-char leaks.\n- **Proposed engineering solution:** Validate `mask_char`; reject strings with non-digit/non-separator characters into full-mask fallback; accept 8–10 clean digits (zfill to 10) for `XXX-****XX-X` masking; return bounded full-mask (`mask_char * max(4, min(len, 10))`) for `< 8` or `> 10` digits or malformed inputs.\n- **Required tests:** Test `10`-digit, `8`-digit, `9`-digit, `<=6`-digit (`\"123\"`, `\"123456\"`), `7`-digit, `11+`-digit, Persian/Arabic digits, formatted, junk chars, whitespace.\n\n### MASK-004 — `mask_email()` mishandles malformed `@` inputs, whitespace, and non-str inputs\n- **Affected module & function:** `parsikit/text.py` → `mask_email()` (lines 999–1019)\n- **Current behavior:**\n  - `mask_email(\"user@\")` returns `\"us***r@\"` (leaks 3 chars of local part despite missing domain).\n  - `mask_email(\"@example.com\")` returns `\"*@example.com\"`.\n  - `mask_email(\"a@b@c.com\")` splits on first `@` and returns `\"a*@b@c.com\"`.\n  - `mask_email(\"ali @ example.com\")` masks whitespace into `\"al*** @ example.com\"`.\n  - `mask_email(\"   \")` returns `\"   \"` instead of `\"\"`.\n  - `mask_email(None)` returns `None` instead of `\"\"`.\n  - Uses broad `except Exception: return cleaned`.\n- **Reproduction scenario:** `mask_email(\"secretuser@\") == \"se*******r@\"`.\n- **Expected behavior:** Empty/whitespace-only returns `\"\"`. Valid single-`@` emails with non-empty local part, non-empty domain (no whitespace in local or domain) mask the local part while preserving domain (supporting subdomains and Unicode/IDN domains). Malformed `@` inputs (missing local, missing domain, multiple `@`, internal whitespace) must be safely masked (e.g., `mask_char * 4` or `***@***` — fully masking local part and avoiding broken `@` leakage) without exposing partial characters. Inputs with no `@` (e.g. `\"not-an-email\"`) preserve backward-compatible behavior or wait — if `\"not-an-email\"` is tested in `test_text.py:138`, preserve `\"not-an-email\"` for `@`-less strings while clearly documenting this behavior!\n- **Severity:** High\n- **Backward compatibility:** Preserves all existing `test_text.py` assertions (`ali@example.com`, `kamrani.exe@gmail.com`, `ax@example.com`, `a@example.com`, `\"\"`, `\"not-an-email\"`).\n- **Proposed engineering solution:** Validate `mask_char`; handle `None` / empty / whitespace cleanly; parse strictly for single `@` with non-empty, whitespace-free `username` and `domain`; fully mask malformed `@` addresses (e.g. `f\"{mask_char * 3}@{mask_char * 3}\"` or `mask_char * 4`); remove broad `except Exception`.\n- **Required tests:** Test 1-char, 2-char, 3-char, long usernames, subdomains, Unicode/IDN emails, `\"user@\"`, `\"@domain.com\"`, `\"a@b@c.com\"`, `\"ali @ gmail.com\"`, `\"   \"`, `\"not-an-email\"`.\n\n### MASK-005 — Lack of `mask_char` validation across all masking functions\n- **Affected module & function:** `parsikit/text.py` → `mask_mobile()`, `mask_card()`, `mask_national_code()`, `mask_email()`\n- **Current behavior:** Passing `mask_char=\"\"`, `mask_char=\" \"`, `mask_char=\"0\"`, or `mask_char=\"***\"` succeeds silently, producing unmasked outputs (`\"09126789\"`), digit-ambiguous outputs (`\"09120006789\"`), or distorted chunk widths.\n- **Reproduction scenario:** `mask_card(\"6037991122334455\", mask_char=\"\")` → `\"6037-99-4455\"`; `mask_mobile(\"09123456789\", mask_char=\"0\")` → `\"09120006789\"`.\n- **Expected behavior:** Raise `ValueError` if `mask_char` is not a `str` of length `1`, is whitespace, is a digit (`0-9`, `۰-۹`, `٠-٩`), or is a control character.\n- **Severity:** High\n- **Backward compatibility:** Non-breaking for valid mask characters (`\"*\"`, `\"X\"`, `\"#\"`, `\"•\"`, etc.); prevents insecure/ambiguous configurations.\n- **Proposed engineering solution:** Centralize `_validate_mask_char(mask_char: str) -> str` in `parsikit/text.py`.\n- **Required tests:** Test `ValueError` for `\"\"`, `\"**\"`, `\" \"`, `\"\\n\"`, `\"0\"`, `\"۵\"`, `\"٥\"`, non-string `mask_char`; test valid chars `\"*\"`, `\"X\"`, `\"#\"`, `\"•\"`.\n\n### MASK-006 — Domain models bypass masking for `< 6` digit inputs in exceptions and have inconsistent `.masked` fallbacks\n- **Affected module & function:** `parsikit/models.py` → `NationalCode.__init__`, `NationalCode.masked`, `MobileNumber.__init__`, `MobileNumber.masked`, `FixedLine.__init__`, `BankCard.__init__`, `BankCard.masked`, `Sheba.__init__`, `VehiclePlate.__init__`\n- **Current behavior:**\n  - Lines 167, 229, 289, 350 use `if len(self._clean) >= 6 else self._raw`, exposing up to 5 raw digits unmasked in exception messages.\n  - `NationalCode(\"123\", strict=False).masked` calls `mask_national_code(\"0000000123\")` → `\"000-****12-3\"`, exposing all 3 input digits due to `.zfill(10)`.\n  - `MobileNumber(\"12345\", strict=False).masked` calls `mask_mobile(\"012345\")`.\n  - `BankCard(\"abc\", strict=False).masked` returns `self._raw` (`\"abc\"`) unmasked.\n  - `Sheba(\"IR123456\").__init__` (`len == 8`) formats `f\"{self._clean[:4]}****{self._clean[-4:]}\"` → `\"IR12****3456\"`, exposing all 8 characters.\n  - `VehiclePlate.__init__` includes raw `self._raw` in `InvalidPlateError`.\n- **Reproduction scenario:** `NationalCode(\"12345\")` raises `InvalidNationalCodeError(\"The national code '12345' is invalid.\")`. `Sheba(\"IR123456\")` raises `InvalidShebaError(\"The Sheba code 'IR12****3456' is invalid.\")`.\n- **Expected behavior:** Exception messages and `.masked` properties must never leak raw values when invalid/short; `NationalCode.masked` should not `zfill` invalid `< 8` digit codes before masking; `Sheba` exception masking should require `len >= 12` before keeping 4+4 edges; `VehiclePlate` should mask plate digits/text in `InvalidPlateError`.\n- **Severity:** High\n- **Backward compatibility:** Preserves all existing valid/invalid model behaviors and `test_v331_regressions.py` / `test_security.py` / `test_v332_regressions.py` assertions.\n- **Proposed engineering solution:** Remove the `>= 6` bypass in model `__init__` methods (always use `mask_*`), guard `.masked` on invalid short inputs, update `Sheba` exception masking threshold to `>= 12`, and mask `VehiclePlate` in `InvalidPlateError`.\n- **Required tests:** Security tests checking no raw PII appears in exceptions for short/malformed `NationalCode`, `MobileNumber`, `FixedLine`, `BankCard`, `Sheba`, `VehiclePlate`, and `.masked` under `strict=False`.\n\n### MASK-007 — Extraction masking edge cases (`parsikit/extraction/iranian.py`)\n- **Affected module & function:** `parsikit/extraction/iranian.py` → `_mask_sheba()`, `_mask_landline()`, `_mask_digits_keep_edges()`\n- **Current behavior:**\n  - `_mask_sheba` slices `clean[:4]` + `****` + `clean[-4:]` without checking `len(clean) >= 12` (safe for regex-matched 26-char Shebas, unsafe if called directly on short values).\n  - `_mask_landline` slices `norm_phone[:3] + \"****\" + norm_phone[-4:]` without short-length guard.\n  - `_mask_digits_keep_edges(bill_id, 3, 2)` on a 6-digit bill ID reveals 5 of 6 digits (`left + right = 5`), masking only 1 digit.\n- **Severity:** Medium\n- **Backward compatibility:** Preserves 26-char Sheba, 11-digit landline, 10-digit postal, 11-digit corporate ID masking formats; hardens short-length guards and minimum masked-digit ratio for 6-digit bill IDs.\n- **Proposed engineering solution:** Guard `_mask_sheba` and `_mask_landline` against short strings, and in `_mask_digits_keep_edges` ensure at least 2 (or `>= len // 3`) digits are masked for short 6-digit bill IDs.\n- **Required tests:** Unit and security tests for `extract_iranian_data(..., mask=True, include_invalid=True)` across all 9 entity types including short bill IDs.\n\n---\n\n## Part 3 — Documentation Discrepancies\n\n### DOC-001 — `docs/{en,fa,fa-AF,tg}/api/dev_and_gui.md` and `guides/gui_integration.md` document non-existent parameters, defaults, and unverified widgets\n- **Affected files:** `docs/en/api/dev_and_gui.md`, `docs/fa/api/dev_and_gui.md`, `docs/fa-AF/api/dev_and_gui.md`, `docs/tg/api/dev_and_gui.md`, `docs/*/guides/gui_integration.md`, `docs/fa/troubleshooting.md`\n- **Discrepancies found:**\n  1. `digit_style: str = \"auto\"` documented; code has `digit_style: Literal[\"persian\", \"english\", \"native\", \"none\"] | None = None` (`\"auto\"` does not exist).\n  2. `enable_shortcuts: bool = True` documented; code has `enable_shortcuts: bool = False`.\n  3. `input_type` documented as `\"text\"`, `\"national_code\"`, `\"mobile\"`, `\"card\"`, `\"sheba\"`; code supports `\"text\"`, `\"national_code\"`, `\"card_number\"`, `\"postal_code\"`, `\"sheba\"` (`\"mobile\"` and `\"card\"` do not exist).\n  4. `tk.Text`, `QTextEdit`, `QPlainTextEdit` documented as supported, but fail at runtime in v3.3.3.\n  5. `docs/fa/troubleshooting.md:124-125` documents `mask_mobile(\"0912\") == \"****\"` and `mask_card(\"6037\") == \"****\"`, which actual v3.3.3 code failed to return.\n- **Severity:** Medium\n- **Proposed engineering solution:** Align code & docs: implement verified `tk.Text`, `QTextEdit`, `QPlainTextEdit` support (with tests) AND fix all 4 language docs to accurately reflect `bind_persian_input()` parameters, defaults, supported `input_type`s, known limitations, and masking behavior.\n\n---\n\n## Prioritized Implementation Plan for ParsiKit 3.3.4\n\n1. **P0 — Masking Security & Policy Consistency (`parsikit/text.py`, `parsikit/models.py`, `parsikit/extraction/iranian.py`)**:\n   - Implement centralized `_validate_mask_char()` and consistent empty/whitespace/malformed fallback policies across `mask_mobile`, `mask_card`, `mask_national_code`, `mask_email`.\n   - Fix short/invalid leaks in `models.py` (`__init__` exceptions and `strict=False` `.masked`) and `extraction/iranian.py` edge helpers.\n2. **P1 — GUI Core Architecture, Formatters & Cursor Engine (`parsikit/gui.py`)**:\n   - Separate internal responsibilities cleanly: config validation, input formatting (fixing `_format_sheba` `\"I\"`/`\"IR\"` typing and live-typing `smart_spacing`), cursor/selection engine (`difflib.SequenceMatcher`-based text cursor mapping, semantic-token structured cursor mapping, UTF-16 <-> Python index helpers).\n3. **P1 — Tkinter & Qt Widget Adapters (`parsikit/gui.py`)**:\n   - Fix Tkinter callback coexistence (`add=\"+\"`), safe unbinding, shortcut/navigation key filtering, selection preservation, and `tk.Text` multiline adapter.\n   - Fix Qt UTF-16 indexing, minimal-edit undo preservation (`setSelection`+`insert` with `setText` fallback), deleted-widget `RuntimeError` safety, and `QTextEdit`/`QPlainTextEdit` adapters.\n4. **P2 — Comprehensive Tests & Benchmarks**:\n   - Expand `tests/unit/test_gui.py`, `tests/unit/test_text.py`, add `tests/security/test_masking.py`, `tests/integration/test_gui_integration.py`, `tests/regression/test_gui_masking_regressions.py`.\n   - Create `benchmarks/gui_benchmark.py` and `benchmarks/masking_benchmark.py` using `time.perf_counter_ns()`.\n5. **P2 — Four-Language Documentation & Final Engineering Report**:\n   - Synchronize `en`, `fa`, `fa-AF`, and `tg` API/guide/troubleshooting docs and produce `docs/development/GUI_MASKING_UPGRADE_3.3.4.md`.\n\n---\n\n## Part 4 — Updated Hardening Issue List (Verification Pass)\n\nVerification against the updated source code (`parsikit/gui.py`, `parsikit/text.py`, `parsikit/models.py`, `parsikit/extraction/iranian.py`), regression suites, benchmarks, and all 100+ documentation files identified **6 remaining issues** requiring resolution before `3.3.4` completion:\n\n### MASK-H01 — 10-digit invalid mobile numbers still leak 7 of 10 digits (`\"0912345678\"` → `\"0912***678\"`)\n- **Affected file & function:** `parsikit/text.py` → `mask_mobile()` (lines 976–980); `tests/regression/test_v331_regressions.py` → `test_regression_exception_privacy_masking` (lines 219–222)\n- **Actual root cause:** `parsikit.validators.is_valid_mobile` / `normalize_mobile` (`parsikit/validators.py:266–289`) strictly enforce `^(?:\\+98|0098|98|0)?9\\d{9}$` (exact 10 digits after optional trunk/country prefix, i.e., 11-digit national format `09XXXXXXXXX`). However, `mask_mobile()` kept a compatibility branch `if digits.startswith(\"09\") and len(digits) == 10:` solely to satisfy the legacy `\"0912***678\"` assertion in `tests/regression/test_v331_regressions.py`.\n- **Reproduction case:** `mask_mobile(\"0912345678\")` returns `\"0912***678\"`, and `MobileNumber(\"0912345678\")` raises `InvalidMobileError(\"The mobile number '0912***678' is invalid.\")`, revealing 70% of an invalid candidate.\n- **Expected behavior:** Only inputs accepted by ParsiKit's official mobile rules (`is_valid_mobile` / `normalize_mobile`) may use partial `\"0912***6789\"` masking. Any invalid mobile-like input — including 10-digit `\"0912345678\"` — must be conservatively full-masked (`\"**********\"`).\n- **Severity:** High\n- **Required fix:** Remove the 10-digit `09...` partial-masking branch from `mask_mobile()` so all non-valid inputs fall into `_bounded_full_mask(...)`; replace the `\"0912***678\"` assertion in `tests/regression/test_v331_regressions.py` with non-exposure assertions (`\"**********\"`, `notIn(\"0912345678\")`, `notIn(\"0912\")`) and document the security rationale.\n- **Required regression test:** Security & regression tests asserting `mask_mobile(\"0912345678\") == \"**********\"` and `MobileNumber(\"0912345678\")` exception message neither contains `\"0912345678\"` nor `\"0912***678\"`.\n\n### MASK-H02 — Domain model and extraction edge-keeping thresholds are too permissive for short invalid IBAN/landline inputs\n- **Affected file & function:** `parsikit/models.py` → `Sheba.__init__` (lines 421–427), `FixedLine.__init__` (lines 293–295); `parsikit/extraction/iranian.py` → `_mask_sheba()` (lines 108–116), `_mask_landline()` (lines 119–127)\n- **Actual root cause:** `Sheba.__init__` and `_mask_sheba()` keep 4 leading and 4 trailing characters whenever `len >= 12` (exposing 8 of 12 characters = 67% on malformed 12-char inputs like `\"IR1234567890\"`). Similarly `_mask_landline()` keeps 3+3=6 of 10 digits for 10-digit inputs, and `FixedLine.__init__` delegates to `mask_mobile()`.\n- **Reproduction case:** `Sheba(\"IR1234567890\")` raises `InvalidShebaError(\"The Sheba code 'IR12****7890' is invalid.\")` exposing 8 of 12 chars; `_mask_landline(\"2188888888\")` returns `\"218****888\"`.\n- **Expected behavior:** Require `len >= 20` (near full 26-char IBAN length) before preserving `IRxx...xxxx` edges in `Sheba` exceptions and `_mask_sheba()`, and require full 11-digit normalized landline length before preserving 3+4 edges in `_mask_landline()`, using conservative full masking for shorter invalid lengths. Also document `mask_email(\"not-an-email\")` `@`-less contract explicitly as display-safe redaction scope.\n- **Severity:** Medium\n- **Required fix:** Raise edge-keeping threshold to `>= 20` in `Sheba.__init__` and `_mask_sheba()`, tighten `_mask_landline()` to keep edges only for `len(clean) == 11`, and verify `FixedLine` non-leakage on all invalid inputs.\n- **Required regression test:** Security tests for 12–19 char `Sheba` values (while verifying 26-char invalid `Sheba` still yields `IR00****...`) and 10-digit invalid `_mask_landline`.\n\n### GUI-H01 — Tkinter event filtering omits Alt/Command chords & OS IME layout keys, and misses `CTkTextbox` unwrapping\n- **Affected file & function:** `parsikit/gui.py` → `_should_ignore_tk_event()` (lines 32–46, 433–442), `bind_persian_input()` (line 808), `unbind_persian_input()` (line 693)\n- **Actual root cause:** `_should_ignore_tk_event` checks `_TK_CTRL_MASK` (`0x0004`) only, so `Alt+A`, `Alt+Left`, or OS keyboard-layout switching keys (`ISO_Next_Group`, `ISO_Prev_Group`, `Mode_switch`, `Multi_key`, `XF86*`) can trigger `on_key_release` and clear active selection or run formatting unexpectedly. Additionally, widget unwrapping checks `_entry` (`CTkEntry`) but not `_textbox` (`CTkTextbox`).\n- **Reproduction case:** Bind a `RealisticTkEntry`, select text, emit `Alt+a` (`state=0x0008` on X11 or `0x20000` on Windows) or `ISO_Next_Group`; formatting fires unnecessarily when `old_val != new_val` and clears selection. Bind a mock `CTkTextbox` (`_textbox=...`); raises `TypeError` instead of attaching to `_textbox`.\n- **Expected behavior:** Ignore `Alt` modifier chords (`state & 0x20008`) and IME/layout/XF86 keysyms without interfering with `Shift`, `CapsLock`, or `NumLock` typing; unwrap `CTkTextbox` (`_textbox`) alongside `CTkEntry` (`_entry`).\n- **Severity:** Medium\n- **Required fix:** Update `_should_ignore_tk_event` and `_TK_NON_EDIT_KEYSYMS`, and add shared `_unwrap_widget()` helper used by both `bind_persian_input` and `unbind_persian_input`.\n- **Required regression test:** Tests for `Alt+a` (`0x0008` and `0x20000`), `Shift+A` / `CapsLock` (`0x0002`) / `NumLock` (`0x0010`) still formatting, `ISO_Next_Group`, and `CTkTextbox` (`_textbox`) bind/unbind.\n\n### GUI-H02 — Qt `QShortcut` cleanup does not detach C++ parent and real-toolkit offscreen tests are absent\n- **Affected file & function:** `parsikit/gui.py` → `unbind_persian_input()` (lines 758–768); `tests/integration/test_gui_integration.py`\n- **Actual root cause:** On repeated `bind_persian_input(..., enable_shortcuts=True)` / `unbind_persian_input()`, `_parsikit_qt_shortcut` disables and disconnects the `QShortcut`, but does not call `setParent(None)` / `deleteLater()` when available. Moreover, `tests/integration/test_gui_integration.py` defines a real Tkinter test but has no `QT_QPA_PLATFORM=offscreen` real `PySide6`/`PyQt6`/`PySide2`/`PyQt5` test harness.\n- **Reproduction case:** Repeatedly bind/unbind a real Qt widget with `enable_shortcuts=True`; disabled `QShortcut` children stay parented to the widget until widget destruction. Running the suite with `PySide6` or `PyQt6` installed exercises mocks rather than real Qt widgets.\n- **Expected behavior:** Detach/schedule deletion on `QShortcut` during `unbind_persian_input()` when methods exist, and include clean `skipUnless`-gated real Qt offscreen integration tests across `QLineEdit`, `QTextEdit`, and `QPlainTextEdit`.\n- **Severity:** Medium\n- **Required fix:** Call `setParent(None)` / `deleteLater()` safely inside `unbind_persian_input()`, and add real Qt offscreen tests gated on Qt availability in `tests/integration/test_gui_integration.py`.\n- **Required regression test:** Mock test confirming shortcut `setParent(None)` / `deleteLater()` invocation on unbind, plus gated real-Qt offscreen tests.\n\n### DOC-H01 — Four-language documentation synchronization gaps and missing automated semantic checks\n- **Affected files:** `README.tg.md`, `README*.md`, `CHANGELOG.md`, `docs/{en,fa,fa-AF,tg}/{installation.md,troubleshooting.md,faq.md,api/text.md,api/dev_and_gui.md,api/models.md,api/extraction.md,api/reshaper.md,guides/forms_and_security.md,guides/gui_integration.md,tutorials/text_processing.md}`, `scripts/validate_docs.py`\n- **Actual root cause:** Previous doc edits touched only 3 pages (`dev_and_gui.md`, `text.md`, `gui_integration.md`), leaving stale `3.3.2` references in `installation.md` (`fa`, `fa-AF`, `tg`), `troubleshooting.md`, `forms_and_security.md`, `faq.md`, and `reshaper.md`; missing GUI binding section in `README.tg.md`; missing masking section in `en`/`fa-AF`/`tg` `tutorials/text_processing.md`; missing sections #5/#6 in `en`/`fa-AF`/`tg` `troubleshooting.md`; and missing automated signature/value consistency validation in `scripts/validate_docs.py`.\n- **Severity:** Medium\n- **Required fix:** Perform full four-language documentation audit (`docs/development/DOCUMENTATION_AUDIT_3.3.4.md`), synchronize all affected pages in natural English, Iranian Persian, Afghan Dari, and Tajik Cyrillic, and add semantic/signature assertions to `scripts/validate_docs.py`.\n- **Required regression test:** `python3 scripts/validate_docs.py` and `tests/unit/test_docs.py` enforcing 0 broken links, 4-language parity, and no stale API claims.\n\n### BENCH-H01 — Benchmark suite omits adapter-dispatch comparison, malformed 10-digit mobile case, and baseline provenance note\n- **Affected files:** `benchmarks/gui_benchmark.py`, `benchmarks/masking_benchmark.py`\n- **Actual root cause:** `benchmarks/gui_benchmark.py` measures formatting/cursor helpers accurately, but does not separate pure formatter/pipeline microbenchmarks from simulated widget dispatch overhead or document the absence of an inline `3.3.3` git history commit in this workspace. `benchmarks/masking_benchmark.py` also does not benchmark the newly hardened 10-digit invalid mobile fallback (`\"0912345678\"`).\n- **Severity:** Low\n- **Required fix:** Keep pure microbenchmarks clearly grouped, add simulated widget-handler benchmark cases and `\"0912345678\"` masking case, and include explicit JSON metadata recording why no live `3.3.3` baseline commit comparison is fabricated.\n- **Required regression test:** Executing both benchmark scripts with `--json` succeeds and produces deterministic structured telemetry.\n\n---\n\n## Part 5 — Final Remediation Issue Inventory\n\nIndependent verification against the codebase, test suites, benchmarks, and documentation identified **4 remaining issues** addressed in this final remediation phase:\n\n### MASK-R01 — `mask_email()` lacks domain-label validation, length bounds, and pre-strip control-character rejection\n- **Affected file & function:** `parsikit/text.py` → `mask_email()` (lines 1028–1064)\n- **Reproduction case:**\n  - `mask_email(\"alice@bad!domain.com\")` → `'al***e@bad!domain.com'`\n  - `mask_email(\"alice@-bad.com\")` → `'al***e@-bad.com'`\n  - `mask_email(\"alice@bad-.com\")` → `'al***e@bad-.com'`\n  - `mask_email(\"alice@localhost\")` → `'al***e@localhost'`\n  - `mask_email(\"alice\\x00@example.com\")` → `'al***\\x00@example.com'`\n  - `mask_email(\"alice@example.com\\n\")` → `'al***e@example.com'` (control character stripped instead of rejected)\n- **Actual root cause:** `mask_email()` only checks for whitespace, leading/trailing dots, and `\"..\"`, relying on none of DNS hostname label rules (`[L/N]` boundaries, no leading/trailing `-`, valid characters, `>= 2` labels with alphabetic TLD, valid IDNA Punycode), omits length bounds (`<= 254` total, `<= 64` local, `<= 253` domain, `<= 63` label), and calls `.strip()` before scanning for Unicode category `\"C\"` control/format characters.\n- **Expected behavior:** Any control/format character anywhere in input, malformed local parts, invalid/single-label/numeric-only/overlong domains, or failed IDNA conversion must conservatively return `f\"{mask_char * 3}@{mask_char * 3}\"` (or bounded full mask for `@`-less strings with control chars), while preserving standard emails, subdomains, `+` tags, valid Unicode/IDN domains (e.g., `\"علی@مثال.ایران\"`), and backward-compatible trimmed `@`-less non-email strings (`\"not-an-email\"`).\n- **Severity:** High\n- **Implementation plan:** Add `_has_control_or_format_char()`, `_is_valid_email_local()`, and `_is_valid_email_domain()` (combining strict Unicode/ASCII label validation with `idna` encoding validation for non-ASCII domains) and enforce pre-strip control checks and length bounds in `mask_email()`.\n- **Regression test:** Exhaustive matrix in `tests/security/test_masking.py`, `tests/unit/test_text.py`, and `tests/regression/test_gui_masking_regressions.py`.\n\n### MASK-R02 — Control/newline handling in `mask_mobile`/`mask_card`/`mask_national_code` and docstring/doc precision on structural vs checksum validation\n- **Affected file & function:** `parsikit/text.py` → `mask_mobile()`, `mask_card()`, `mask_national_code()` (lines 956–1026)\n- **Reproduction case:**\n  - `mask_card(\"6037\\n991122334455\")` → `'6037-99**-****-4455'` (matches `\\s` in `[\\d\\s\\-]+` instead of treating `\\n` as malformed)\n  - `mask_mobile(\"09123456789\\n\")` → `'0912***6789'` (trailing newline stripped by `.strip()`)\n- **Actual root cause:** `.strip()` runs without checking raw input for control/format characters (`\\n`, `\\r`, `\\x00`, etc.), and regexes use `\\s` (which includes `\\n`, `\\r`, `\\t`, `\\v`, `\\f`) instead of horizontal space `\" \"`. Additionally, docstrings should explicitly clarify that `mask_card()` checks 16-digit structure (not Luhn), `mask_national_code()` checks 8–10 digit structure (not national-code checksum), and `mask_email()` checks structural syntax (not full RFC 5322).\n- **Expected behavior:** Reject control/invisible format characters (`Cc`/`Cf`/`Cs`) before trimming, accept only space `\" \"` and `\"-\"` (plus `\"()\"` in mobile fallback) as formatting separators, fall back to conservative full masking on control-char inputs, and document exact validation boundaries accurately.\n- **Severity:** Medium\n- **Implementation plan:** Check raw input control/format characters in `mask_mobile`, `mask_card`, `mask_national_code`, restrict separator regexes to horizontal spaces, and refine docstrings.\n- **Regression test:** Security tests verifying newline/null-byte inputs to `mask_mobile`, `mask_card`, and `mask_national_code` produce conservative full masks without exposing digits or injecting newlines.\n\n### GUI-R01 — Qt zero-length selection guard & incomplete real-toolkit integration test matrix\n- **Affected file & function:** `parsikit/gui.py` → `_bind_qt_line_edit()` (lines 592–600); `tests/integration/test_gui_integration.py` (lines 450–507)\n- **Reproduction case:** On `QLineEdit` pure insertions (`utf16_del_len == 0`), calling `setSelection(utf16_start, 0)` relies on Qt's implicit 0-length clear behavior instead of explicitly positioning cursor with `setCursorPosition(utf16_start)` before `insert()`. Meanwhile, `_REAL_QT` / `_HAS_REAL_TK` integration tests only exercise simple forward typing instead of the full editing matrix (backspace/delete, paste, undo/redo, selection replacement, combining characters, repeated bind/unbind, destroyed cleanup).\n- **Actual root cause:** Early real-widget hooks only covered smoke checks rather than full editing lifecycles.\n- **Expected behavior:** Explicitly call `setCursorPosition(utf16_start)` when `utf16_del_len == 0` in `_bind_qt_line_edit()`, and expand both simulated and `skipUnless`-gated real Tkinter/Qt integration tests across typing, middle edits, backspace/delete, selection replacement, paste, undo/redo, emojis, combining chars, smart spacing, ZWNJ, empty input, and repeated bind/unbind.\n- **Severity:** Medium\n- **Implementation plan:** Refine `_bind_qt_line_edit` zero-delete branch cleanly, and expand `tests/integration/test_gui_integration.py` (keeping real-toolkit tests strictly gated so environment blocks are reported honestly as skipped).\n- **Regression test:** Expanded `TestGuiIntegration` simulated and `skipUnless`-gated real widget test methods.\n\n### DOC-R01 — Complete README coverage (`docs/README.md`), masking policy precision, and automated doc validation gaps\n- **Affected files:** `docs/README.md`, `README*.md`, `CHANGELOG.md`, `docs/{en,fa,fa-AF,tg}/*`, `docs/development/DOCUMENTATION_AUDIT_3.3.4.md`, `scripts/validate_docs.py`\n- **Reproduction case:** `docs/README.md` does not index the `3.3.4` audit/remediation reports; localized API docs (`api/text.md`, `troubleshooting.md`, `guides/forms_and_security.md`) do not yet detail the hardened `mask_email()` domain/control rules or explicitly clarify structural-vs-checksum boundaries (`mask_card` != Luhn, `mask_national_code` != checksum, `mask_email` != full RFC 5322); and `scripts/validate_docs.py` omits checks on `docs/README.md` and email/redaction semantic checks.\n- **Expected behavior:** Every README (including `docs/README.md`) and all 4-language pages accurately document the real implemented behavior, optional external GUI toolkit requirement, non-cryptographic redaction scope, and verification boundaries, with `validate_docs.py` enforcing them automatically.\n- **Severity:** Medium\n- **Implementation plan:** Synchronize `docs/README.md`, `README*.md`, `CHANGELOG.md`, and affected `docs/{en,fa,fa-AF,tg}/*` pages, update `DOCUMENTATION_AUDIT_3.3.4.md` with complete per-file inventory, and strengthen `scripts/validate_docs.py`.\n- **Regression test:** `python3 scripts/validate_docs.py` and `tests/unit/test_docs.py`.\n\n\n",
    "headings": [
      {
        "id": "engineering-audit-report-gui-masking-systems-parsikit-3-3-4",
        "text": "Engineering Audit Report: GUI & Masking Systems (ParsiKit 3.3.4)",
        "level": 1
      },
      {
        "id": "executive-summary",
        "text": "Executive Summary",
        "level": 2
      },
      {
        "id": "part-1-confirmed-defects-gui-system-parsikit-gui-py",
        "text": "Part 1 — Confirmed Defects: GUI System (parsikit/gui.py)",
        "level": 2
      },
      {
        "id": "gui-001-bindtkinter-overwrites-existing-widget-callbacks",
        "text": "GUI-001 — bindtkinter overwrites existing widget callbacks",
        "level": 3
      },
      {
        "id": "gui-002-bindtkinter-interferes-with-ctrl-alt-editing-shortcuts-selection-and-navigation-keys",
        "text": "GUI-002 — bindtkinter interferes with Ctrl/Alt editing shortcuts, selection, and navigation keys",
        "level": 3
      },
      {
        "id": "gui-003-smartspacing-true-deletes-trailing-spaces-during-live-typing",
        "text": "GUI-003 — smartspacing=True deletes trailing spaces during live typing",
        "level": 3
      },
      {
        "id": "gui-004-formatsheba-erases-manual-i-ir-typing",
        "text": "GUI-004 — formatsheba() erases manual \"I\" / \"IR\" typing",
        "level": 3
      },
      {
        "id": "gui-005-computestructuredcursorpos-misplaces-cursor-for-sheba-auto-prefix-and-stripped-invalid-characters",
        "text": "GUI-005 — computestructuredcursorpos() misplaces cursor for sheba auto-prefix and stripped invalid characters",
        "level": 3
      },
      {
        "id": "gui-006-computetextcursorpos-jumps-cursor-when-edits-occur-on-both-sides-of-the-cursor",
        "text": "GUI-006 — computetextcursorpos() jumps cursor when edits occur on both sides of the cursor",
        "level": 3
      },
      {
        "id": "gui-007-qt-integration-uses-python-string-indices-instead-of-utf-16-code-units-and-wipes-undo-history-via-settext",
        "text": "GUI-007 — Qt integration uses Python string indices instead of UTF-16 code units and wipes undo history via setText()",
        "level": 3
      },
      {
        "id": "gui-008-configuration-options-digitstyle-snippets-boolean-flags-are-unvalidated-and-documented-widget-parameter-claims-diverge-from-code",
        "text": "GUI-008 — Configuration options (digitstyle, snippets, boolean flags) are unvalidated, and documented widget/parameter claims diverge from code",
        "level": 3
      },
      {
        "id": "gui-009-unused-imports-and-duplicated-translation-tables-in-parsikit-gui-py",
        "text": "GUI-009 — Unused imports and duplicated translation tables in parsikit/gui.py",
        "level": 3
      },
      {
        "id": "part-2-confirmed-defects-masking-system-parsikit-text-py-parsikit-models-py-parsikit-extraction-iranian-py",
        "text": "Part 2 — Confirmed Defects: Masking System (parsikit/text.py, parsikit/models.py, parsikit/extraction/iranian.py)",
        "level": 2
      },
      {
        "id": "mask-001-maskmobile-fallback-leaks-full-nearly-full-digits-on-short-and-malformed-inputs",
        "text": "MASK-001 — maskmobile() fallback leaks full/nearly-full digits on short and malformed inputs",
        "level": 3
      },
      {
        "id": "mask-002-maskcard-fallback-exposes-all-digits-of-short-inputs-and-trailing-digits-of-overlong-malformed-inputs",
        "text": "MASK-002 — maskcard() fallback exposes all digits of short inputs and trailing digits of overlong/malformed inputs",
        "level": 3
      },
      {
        "id": "mask-003-masknationalcode-returns-short-inputs-6-chars-completely-unmasked-and-leaks-8-9-digit-codes",
        "text": "MASK-003 — masknationalcode() returns short inputs (<= 6 chars) completely unmasked and leaks 8–9-digit codes",
        "level": 3
      },
      {
        "id": "mask-004-maskemail-mishandles-malformed-inputs-whitespace-and-non-str-inputs",
        "text": "MASK-004 — maskemail() mishandles malformed @ inputs, whitespace, and non-str inputs",
        "level": 3
      },
      {
        "id": "mask-005-lack-of-maskchar-validation-across-all-masking-functions",
        "text": "MASK-005 — Lack of maskchar validation across all masking functions",
        "level": 3
      },
      {
        "id": "mask-006-domain-models-bypass-masking-for-6-digit-inputs-in-exceptions-and-have-inconsistent-masked-fallbacks",
        "text": "MASK-006 — Domain models bypass masking for < 6 digit inputs in exceptions and have inconsistent .masked fallbacks",
        "level": 3
      },
      {
        "id": "mask-007-extraction-masking-edge-cases-parsikit-extraction-iranian-py",
        "text": "MASK-007 — Extraction masking edge cases (parsikit/extraction/iranian.py)",
        "level": 3
      },
      {
        "id": "part-3-documentation-discrepancies",
        "text": "Part 3 — Documentation Discrepancies",
        "level": 2
      },
      {
        "id": "doc-001-docs-en-fa-fa-af-tg-api-devandgui-md-and-guides-guiintegration-md-document-non-existent-parameters-defaults-and-unverified-widgets",
        "text": "DOC-001 — docs/{en,fa,fa-AF,tg}/api/devandgui.md and guides/guiintegration.md document non-existent parameters, defaults, and unverified widgets",
        "level": 3
      },
      {
        "id": "prioritized-implementation-plan-for-parsikit-3-3-4",
        "text": "Prioritized Implementation Plan for ParsiKit 3.3.4",
        "level": 2
      },
      {
        "id": "part-4-updated-hardening-issue-list-verification-pass",
        "text": "Part 4 — Updated Hardening Issue List (Verification Pass)",
        "level": 2
      },
      {
        "id": "mask-h01-10-digit-invalid-mobile-numbers-still-leak-7-of-10-digits-0912345678-0912678",
        "text": "MASK-H01 — 10-digit invalid mobile numbers still leak 7 of 10 digits (\"0912345678\" → \"0912678\")",
        "level": 3
      },
      {
        "id": "mask-h02-domain-model-and-extraction-edge-keeping-thresholds-are-too-permissive-for-short-invalid-iban-landline-inputs",
        "text": "MASK-H02 — Domain model and extraction edge-keeping thresholds are too permissive for short invalid IBAN/landline inputs",
        "level": 3
      },
      {
        "id": "gui-h01-tkinter-event-filtering-omits-alt-command-chords-os-ime-layout-keys-and-misses-ctktextbox-unwrapping",
        "text": "GUI-H01 — Tkinter event filtering omits Alt/Command chords & OS IME layout keys, and misses CTkTextbox unwrapping",
        "level": 3
      },
      {
        "id": "gui-h02-qt-qshortcut-cleanup-does-not-detach-c-parent-and-real-toolkit-offscreen-tests-are-absent",
        "text": "GUI-H02 — Qt QShortcut cleanup does not detach C++ parent and real-toolkit offscreen tests are absent",
        "level": 3
      },
      {
        "id": "doc-h01-four-language-documentation-synchronization-gaps-and-missing-automated-semantic-checks",
        "text": "DOC-H01 — Four-language documentation synchronization gaps and missing automated semantic checks",
        "level": 3
      },
      {
        "id": "bench-h01-benchmark-suite-omits-adapter-dispatch-comparison-malformed-10-digit-mobile-case-and-baseline-provenance-note",
        "text": "BENCH-H01 — Benchmark suite omits adapter-dispatch comparison, malformed 10-digit mobile case, and baseline provenance note",
        "level": 3
      },
      {
        "id": "part-5-final-remediation-issue-inventory",
        "text": "Part 5 — Final Remediation Issue Inventory",
        "level": 2
      },
      {
        "id": "mask-r01-maskemail-lacks-domain-label-validation-length-bounds-and-pre-strip-control-character-rejection",
        "text": "MASK-R01 — maskemail() lacks domain-label validation, length bounds, and pre-strip control-character rejection",
        "level": 3
      },
      {
        "id": "mask-r02-control-newline-handling-in-maskmobile-maskcard-masknationalcode-and-docstring-doc-precision-on-structural-vs-checksum-validation",
        "text": "MASK-R02 — Control/newline handling in maskmobile/maskcard/masknationalcode and docstring/doc precision on structural vs checksum validation",
        "level": 3
      },
      {
        "id": "gui-r01-qt-zero-length-selection-guard-incomplete-real-toolkit-integration-test-matrix",
        "text": "GUI-R01 — Qt zero-length selection guard & incomplete real-toolkit integration test matrix",
        "level": 3
      },
      {
        "id": "doc-r01-complete-readme-coverage-docs-readme-md-masking-policy-precision-and-automated-doc-validation-gaps",
        "text": "DOC-R01 — Complete README coverage (docs/README.md), masking policy precision, and automated doc validation gaps",
        "level": 3
      }
    ],
    "filePath": "repo_data/docs/development/AUDIT_GUI_MASKING_3.3.4.md",
    "counterparts": {}
  },
  {
    "id": "en-development-DOCUMENTATION_AUDIT_3.3.4",
    "slug": "development/DOCUMENTATION_AUDIT_3.3.4",
    "lang": "en",
    "category": "development",
    "title": "Documentation Synchronization Audit: ParsiKit 3.3.4 (Complete Inventory)",
    "summary": "Scope: Complete repository-wide documentation audit and synchronization across all 5 READMEs (README.md, README.fa.md, README.fa-AF.md, README.tg.md, docs/README.md), CHANGELOG.md, scripts/validatedocs.py, examples/.py, ",
    "content": "# Documentation Synchronization Audit: ParsiKit 3.3.4 (Complete Inventory)\n\n**Scope:** Complete repository-wide documentation audit and synchronization across **all 5 READMEs** (`README.md`, `README.fa.md`, `README.fa-AF.md`, `README.tg.md`, `docs/README.md`), `CHANGELOG.md`, `scripts/validate_docs.py`, `examples/*.py`, and **all 100 localized documentation pages** (`25` canonical pages × `4` languages: `en`, `fa`, `fa-AF`, `tg`).  \n**Baseline Package Version:** `3.3.3` (`parsikit/__init__.py:__version__`, kept unchanged per task scope).\n\n---\n\n## 1. Summary of Findings & Applied Fixes\n\n1. **Stale Version References (`3.3.2` claiming to be current):**\n   - Removed stale `3.3.2` output/version claims in `docs/{fa,fa-AF,tg}/installation.md`, `docs/*/troubleshooting.md`, `docs/*/faq.md`, `docs/*/guides/forms_and_security.md`, and `docs/{en,fa}/api/reshaper.md`. Verified `0` remaining `\"3.3.2\"` references across `docs/{en,fa,fa-AF,tg}/*.md`.\n2. **All 5 READMEs Synchronized (`README*.md` + `docs/README.md`):**\n   - Added missing Cross-Framework GUI Binding (`bind_persian_input`) section to `README.tg.md`.\n   - Added explicit optional external GUI dependency notes, `mask_email` structural domain/control-char masking behavior (`\"***@***\"`), and display/logging redaction caveats across `README.md`, `README.fa.md`, `README.fa-AF.md`, and `README.tg.md`.\n   - Updated `docs/README.md` to index `AUDIT_GUI_MASKING_3.3.4.md`, `DOCUMENTATION_AUDIT_3.3.4.md`, and `FINAL_REMEDIATION_REPORT_3.3.4.md`, plus runtime & masking scope notes.\n3. **Masking Policy & Structural-vs-Checksum Precision:**\n   - Synchronized `api/text.md`, `troubleshooting.md`, `guides/forms_and_security.md`, and `tutorials/text_processing.md` across all 4 languages to document:\n     - `mask_mobile`: official `is_valid_mobile` formats only (`0912***6789`); invalid 10-digit `\"0912345678\"` -> `\"**********\"`.\n     - `mask_card`: 16-digit structural check (explicitly NOT Luhn checksum validation); malformed/control inputs -> full mask.\n     - `mask_national_code`: 8–10 digit structural check (explicitly NOT modulo-11 checksum validation); `< 8` / `> 10` / control inputs -> full mask.\n     - `mask_email`: structural local (`<= 64`) and domain-label (`<= 253`, multi-label `1..63`, alphabetic TLD `>= 2`, IDNA-valid for non-ASCII, NOT full RFC 5322) checks, pre-strip control/format char rejection (`\\n`, `\\r`, `\\x00`, `\\u200c`), malformed `@` strings -> `\"***@***\"`, `@`-less control-free strings trimmed (`\"not-an-email\"`), `@`-less strings with control chars full-masked.\n     - Non-cryptographic display/logging redaction caveat across `api/text.md`, `guides/forms_and_security.md`, and `README*.md`.\n   - Updated `api/models.md` and `api/extraction.md` for `Sheba` `>= 20` edge threshold, `_mask_landline` 11-digit threshold, `< 6` raw bypass removal, `VehiclePlate` masked exceptions, and `strict=False` `.masked`.\n4. **GUI Documentation Parity & Honest Compatibility Claims:**\n   - Synchronized `api/dev_and_gui.md` and `guides/gui_integration.md` across all 4 languages with exact signatures (`digit_style: None | \"persian\" | \"english\" | \"native\" | \"none\"`, `enable_shortcuts: bool = False`), all 5 `input_type` values (`\"text\"`, `\"national_code\"`, `\"card_number\"`, `\"postal_code\"`, `\"sheba\"`), `tk.Text`/`CTkEntry`/`CTkTextbox`/`QTextEdit`/`QPlainTextEdit`, optional external toolkit installation, and headless `QT_QPA_PLATFORM=offscreen` notes.\n5. **Automated Enforcement (`scripts/validate_docs.py`):**\n   - Added validation for `docs/README.md`, `CHANGELOG.md` `## [Unreleased]`, cross-language `mask_email` `\"***@***\"` and non-RFC-5322 caveat checks, banned stale GUI/mobile leak patterns, Cyrillic/Perso-Arabic script checks, and full internal Markdown link resolution.\n\n---\n\n## 2. Inventory: All 5 READMEs, Changelog, Scripts & Examples\n\n| Path | Language | APIs / Topics Covered | Updated | Reason | Verification Status |\n|---|---|---|---|---|---|\n| `README.md` | `en` | Package overview, installation, `bind_persian_input`, `mask_*`, models, calendar | Yes | Added optional GUI toolkit scope & updated `mask_email` malformed/control-char redaction note (`v3.3.3` preserved) | Verified (`validate_docs.py`, `test_docs.py`) |\n| `README.fa.md` | `fa` | Iranian Persian package overview, `bind_persian_input`, `mask_*` | Yes | Added optional GUI toolkit note & updated `mask_email` domain/control-char redaction note in Persian | Verified (`validate_docs.py`, `test_docs.py`) |\n| `README.fa-AF.md` | `fa-AF` | Afghan Dari package overview, `bind_persian_input`, `mask_*` | Yes | Added optional GUI toolkit note & updated `mask_email` domain/control-char redaction note in Dari | Verified (`validate_docs.py`, `test_docs.py`) |\n| `README.tg.md` | `tg` | Tajik Cyrillic overview, `bind_persian_input`, `mask_*` | Yes | Added missing `bind_persian_input` GUI section + optional toolkit & updated `mask_email` redaction note in Cyrillic Tajik | Verified (`validate_docs.py`, `test_docs.py`) |\n| `docs/README.md` | Multilingual (`en`/`fa`/`fa-AF`/`tg`) | 4-language hub matrix, root README links, dev & audit index | Yes | Indexed `AUDIT_GUI_MASKING_3.3.4.md`, `DOCUMENTATION_AUDIT_3.3.4.md`, `FINAL_REMEDIATION_REPORT_3.3.4.md`; added runtime/redaction scope note | Verified (`validate_docs.py`, 0 broken links) |\n| `CHANGELOG.md` | `en` | Release history & `[Unreleased]` 3.3.4 notes | Yes | Documented masking (`mask_email`, `mask_mobile`, models, extraction), GUI cursor/lifecycle, test, benchmark, and doc updates | Verified (`validate_docs.py`) |\n| `scripts/validate_docs.py` | Python | Doc coverage, scripts, links, semantic checks | Yes | Added `docs/README.md`, `CHANGELOG.md`, `mask_email`/`***@***`/RFC-5322-caveat, and anti-regression checks | Executed (`exit 0`) |\n| `examples/*.py` | Python | Quickstart, form validation, calendar, extraction, reshaper | No | Already compatible with hardened `3.3.4` APIs; no breaking signature changes | Executed (all 5 scripts `exit 0`) |\n\n---\n\n## 3. Complete Per-File Inventory: All 100 Localized Pages (`25` × `4` Languages)\n\n| Canonical Page | Language | Path | APIs / Topics Covered | Updated | Reason | Verification Status |\n|---|---|---|---|---|---|---|\n| `index.md` | `en` | `docs/en/index.md` | Feature overview, module index | No | Accurate module links; no stale GUI/masking/version claims | Verified (`validate_docs.py`, links OK) |\n| `index.md` | `fa` | `docs/fa/index.md` | Feature overview, module index | No | Accurate module links; no stale GUI/masking/version claims | Verified (`validate_docs.py`, links OK) |\n| `index.md` | `fa-AF` | `docs/fa-AF/index.md` | Feature overview, module index | No | Accurate module links; no stale GUI/masking/version claims | Verified (`validate_docs.py`, links OK) |\n| `index.md` | `tg` | `docs/tg/index.md` | Feature overview, module index | No | Accurate module links; no stale GUI/masking/version claims | Verified (`validate_docs.py`, links OK) |\n| `installation.md` | `en` | `docs/en/installation.md` | `pip install`, optional GUI & `pydantic` extras | Yes | Clarified optional external GUI toolkits & `pydantic` extra | Verified (`validate_docs.py`) |\n| `installation.md` | `fa` | `docs/fa/installation.md` | `pip install`, version check, optional extras | Yes | Fixed stale `3.3.2` claim -> `3.3.3`; added optional GUI toolkit note | Verified (`validate_docs.py`) |\n| `installation.md` | `fa-AF` | `docs/fa-AF/installation.md` | `pip install`, version check, optional extras | Yes | Fixed stale `3.3.2` claim -> `3.3.3`; added optional GUI toolkit note | Verified (`validate_docs.py`) |\n| `installation.md` | `tg` | `docs/tg/installation.md` | `pip install`, version check, optional extras | Yes | Fixed stale `3.3.2` claim -> `3.3.3`; added optional GUI toolkit note | Verified (`validate_docs.py`) |\n| `quickstart.md` | `en` | `docs/en/quickstart.md` | Text, validation, models (`MobileNumber.masked`), calendar | No | Only demonstrates valid `MobileNumber.masked` (`'0912***6789'`); matches code | Verified (`validate_docs.py`, examples OK) |\n| `quickstart.md` | `fa` | `docs/fa/quickstart.md` | Text, validation, models (`MobileNumber.masked`), calendar | No | Only demonstrates valid `MobileNumber.masked` (`'0912***6789'`); matches code | Verified (`validate_docs.py`, examples OK) |\n| `quickstart.md` | `fa-AF` | `docs/fa-AF/quickstart.md` | Text, validation, models (`MobileNumber.masked`), calendar | No | Only demonstrates valid `MobileNumber.masked` (`'0912***6789'`); matches code | Verified (`validate_docs.py`, examples OK) |\n| `quickstart.md` | `tg` | `docs/tg/quickstart.md` | Text, validation, models (`MobileNumber.masked`), calendar | No | Only demonstrates valid `MobileNumber.masked` (`'0912***6789'`); matches code | Verified (`validate_docs.py`, examples OK) |\n| `faq.md` | `en` | `docs/en/faq.md` | Dependencies, license, GUI deps, masking/redaction scope | Yes | Removed stale `v3.3.2`, added redaction scope & optional GUI dep FAQ | Verified (`validate_docs.py`) |\n| `faq.md` | `fa` | `docs/fa/faq.md` | Dependencies, license, GUI deps, masking/redaction scope | Yes | Removed stale `v3.3.2`, added redaction scope & optional GUI dep FAQ | Verified (`validate_docs.py`) |\n| `faq.md` | `fa-AF` | `docs/fa-AF/faq.md` | Dependencies, license, GUI deps, masking/redaction scope | Yes | Removed stale `v3.3.2`, added redaction scope & optional GUI dep FAQ | Verified (`validate_docs.py`) |\n| `faq.md` | `tg` | `docs/tg/faq.md` | Dependencies, license, GUI deps, masking/redaction scope | Yes | Removed stale `v3.3.2`, added redaction scope & optional GUI dep FAQ | Verified (`validate_docs.py`) |\n| `troubleshooting.md` | `en` | `docs/en/troubleshooting.md` | Python 3.10/3.11, UTF-8, reshaper, national code, leap year, masking, headless GUI | Yes | Added leap year, `mask_mobile`/`mask_card`/`mask_email` (`***@***`), headless Qt/Tk sections; removed `3.3.2` | Verified (`validate_docs.py`) |\n| `troubleshooting.md` | `fa` | `docs/fa/troubleshooting.md` | Python 3.10/3.11, UTF-8, reshaper, national code, leap year, masking, headless GUI | Yes | Synced `mask_email` (`***@***`), 10-digit `mask_mobile`, headless GUI sections; removed `3.3.2` | Verified (`validate_docs.py`) |\n| `troubleshooting.md` | `fa-AF` | `docs/fa-AF/troubleshooting.md` | Python 3.10/3.11, UTF-8, reshaper, national code, leap year, masking, headless GUI | Yes | Added leap year, `mask_mobile`/`mask_card`/`mask_email` (`***@***`), headless GUI sections; removed `3.3.2` | Verified (`validate_docs.py`) |\n| `troubleshooting.md` | `tg` | `docs/tg/troubleshooting.md` | Python 3.10/3.11, UTF-8, reshaper, national code, leap year, masking, headless GUI | Yes | Added leap year, `mask_mobile`/`mask_card`/`mask_email` (`***@***`), headless GUI sections; removed `3.3.2` | Verified (`validate_docs.py`) |\n| `api/index.md` | `en` | `docs/en/api/index.md` | Top-level API module directory | No | Accurate module links; no stale parameter claims | Verified (`validate_docs.py`) |\n| `api/index.md` | `fa` | `docs/fa/api/index.md` | Top-level API module directory | No | Accurate module links; no stale parameter claims | Verified (`validate_docs.py`) |\n| `api/index.md` | `fa-AF` | `docs/fa-AF/api/index.md` | Top-level API module directory | No | Accurate module links; no stale parameter claims | Verified (`validate_docs.py`) |\n| `api/index.md` | `tg` | `docs/tg/api/index.md` | Top-level API module directory | No | Accurate module links; no stale parameter claims | Verified (`validate_docs.py`) |\n| `api/cache.md` | `en` | `docs/en/api/cache.md` | LRU cache utilities (`parsikit.cache`) | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `api/cache.md` | `fa` | `docs/fa/api/cache.md` | LRU cache utilities (`parsikit.cache`) | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `api/cache.md` | `fa-AF` | `docs/fa-AF/api/cache.md` | LRU cache utilities (`parsikit.cache`) | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `api/cache.md` | `tg` | `docs/tg/api/cache.md` | LRU cache utilities (`parsikit.cache`) | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `api/calendar.md` | `en` | `docs/en/api/calendar.md` | Multi-country calendar API (`parsikit.calendar`) | No | Calendar out of scope for 3.3.4 upgrade; verified links OK | Verified (`validate_docs.py`) |\n| `api/calendar.md` | `fa` | `docs/fa/api/calendar.md` | Multi-country calendar API (`parsikit.calendar`) | No | Calendar out of scope for 3.3.4 upgrade; verified links OK | Verified (`validate_docs.py`) |\n| `api/calendar.md` | `fa-AF` | `docs/fa-AF/api/calendar.md` | Multi-country calendar API (`parsikit.calendar`) | No | Calendar out of scope for 3.3.4 upgrade; verified links OK | Verified (`validate_docs.py`) |\n| `api/calendar.md` | `tg` | `docs/tg/api/calendar.md` | Multi-country calendar API (`parsikit.calendar`) | No | Calendar out of scope for 3.3.4 upgrade; verified links OK | Verified (`validate_docs.py`) |\n| `api/datetime.md` | `en` | `docs/en/api/datetime.md` | Jalali date/datetime/holiday API (`parsikit.datetime`) | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `api/datetime.md` | `fa` | `docs/fa/api/datetime.md` | Jalali date/datetime/holiday API (`parsikit.datetime`) | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `api/datetime.md` | `fa-AF` | `docs/fa-AF/api/datetime.md` | Jalali date/datetime/holiday API (`parsikit.datetime`) | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `api/datetime.md` | `tg` | `docs/tg/api/datetime.md` | Jalali date/datetime/holiday API (`parsikit.datetime`) | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `api/dev_and_gui.md` | `en` | `docs/en/api/dev_and_gui.md` | `bind_persian_input`, `unbind_persian_input`, `parsikit.dev` | Yes | Fixed parameters/defaults, 5 `input_type`s, `CTkTextbox`, Alt/IME, Qt UTF-16 & `setCursorPosition` minimal edit | Verified (`validate_docs.py`) |\n| `api/dev_and_gui.md` | `fa` | `docs/fa/api/dev_and_gui.md` | `bind_persian_input`, `unbind_persian_input`, `parsikit.dev` | Yes | Same GUI signature, widget & cursor/lifecycle synchronization in Persian | Verified (`validate_docs.py`) |\n| `api/dev_and_gui.md` | `fa-AF` | `docs/fa-AF/api/dev_and_gui.md` | `bind_persian_input`, `unbind_persian_input`, `parsikit.dev` | Yes | Same GUI signature, widget & cursor/lifecycle synchronization in Dari | Verified (`validate_docs.py`) |\n| `api/dev_and_gui.md` | `tg` | `docs/tg/api/dev_and_gui.md` | `bind_persian_input`, `unbind_persian_input`, `parsikit.dev` | Yes | Same GUI signature, widget & cursor/lifecycle synchronization in Tajik Cyrillic | Verified (`validate_docs.py`) |\n| `api/extraction.md` | `en` | `docs/en/api/extraction.md` | `extract_iranian_data` (`mask=True` rules) | Yes | Documented `Sheba >= 20`, 11-digit landline, bill-ID conservative masking | Verified (`validate_docs.py`) |\n| `api/extraction.md` | `fa` | `docs/fa/api/extraction.md` | `extract_iranian_data` (`mask=True` rules) | Yes | Documented extraction `mask=True` edge thresholds in Persian | Verified (`validate_docs.py`) |\n| `api/extraction.md` | `fa-AF` | `docs/fa-AF/api/extraction.md` | `extract_iranian_data` (`mask=True` rules) | Yes | Documented extraction `mask=True` edge thresholds in Dari | Verified (`validate_docs.py`) |\n| `api/extraction.md` | `tg` | `docs/tg/api/extraction.md` | `extract_iranian_data` (`mask=True` rules) | Yes | Documented extraction `mask=True` edge thresholds in Tajik Cyrillic | Verified (`validate_docs.py`) |\n| `api/models.md` | `en` | `docs/en/api/models.md` | `NationalCode`, `MobileNumber`, `FixedLine`, `BankCard`, `Sheba`, `VehiclePlate` | Yes | Documented `.masked` (`strict=False`) and exception masking thresholds (`Sheba >= 20`, `< 6` fix) | Verified (`validate_docs.py`) |\n| `api/models.md` | `fa` | `docs/fa/api/models.md` | Domain models & exception redaction | Yes | Documented hardened exception & `.masked` behavior in Persian | Verified (`validate_docs.py`) |\n| `api/models.md` | `fa-AF` | `docs/fa-AF/api/models.md` | Domain models & exception redaction | Yes | Documented hardened exception & `.masked` behavior in Dari | Verified (`validate_docs.py`) |\n| `api/models.md` | `tg` | `docs/tg/api/models.md` | Domain models & exception redaction | Yes | Documented hardened exception & `.masked` behavior in Tajik Cyrillic | Verified (`validate_docs.py`) |\n| `api/number_and_currency.md` | `en` | `docs/en/api/number_and_currency.md` | `parsikit.number`, `parsikit.currency` | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `api/number_and_currency.md` | `fa` | `docs/fa/api/number_and_currency.md` | `parsikit.number`, `parsikit.currency` | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `api/number_and_currency.md` | `fa-AF` | `docs/fa-AF/api/number_and_currency.md` | `parsikit.number`, `parsikit.currency` | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `api/number_and_currency.md` | `tg` | `docs/tg/api/number_and_currency.md` | `parsikit.number`, `parsikit.currency` | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `api/reshaper.md` | `en` | `docs/en/api/reshaper.md` | `reshape_for_graphics`, `reshape_paragraph_for_graphics` | Yes | Removed stale `3.3.2` string & synced `bind_persian_input` note | Verified (`validate_docs.py`) |\n| `api/reshaper.md` | `fa` | `docs/fa/api/reshaper.md` | `reshape_for_graphics`, `reshape_paragraph_for_graphics` | Yes | Removed stale `3.3.2` string & synced `bind_persian_input` note | Verified (`validate_docs.py`) |\n| `api/reshaper.md` | `fa-AF` | `docs/fa-AF/api/reshaper.md` | `reshape_for_graphics`, `reshape_paragraph_for_graphics` | Yes | Synced `bind_persian_input` cross-reference note | Verified (`validate_docs.py`) |\n| `api/reshaper.md` | `tg` | `docs/tg/api/reshaper.md` | `reshape_for_graphics`, `reshape_paragraph_for_graphics` | Yes | Synced `bind_persian_input` cross-reference note | Verified (`validate_docs.py`) |\n| `api/text.md` | `en` | `docs/en/api/text.md` | `parsikit.text` including `mask_mobile`, `mask_card`, `mask_national_code`, `mask_email` | Yes | Documented `mask_char`, control-char rejection, IDN/domain rules, `***@***`, non-RFC-5322 & structural-vs-checksum bounds | Verified (`validate_docs.py`) |\n| `api/text.md` | `fa` | `docs/fa/api/text.md` | `parsikit.text` masking & text normalization | Yes | Synced all `mask_*` rules, `***@***`, structural-vs-checksum & redaction caveats in Persian | Verified (`validate_docs.py`) |\n| `api/text.md` | `fa-AF` | `docs/fa-AF/api/text.md` | `parsikit.text` masking & text normalization | Yes | Synced all `mask_*` rules, `***@***`, structural-vs-checksum & redaction caveats in Dari | Verified (`validate_docs.py`) |\n| `api/text.md` | `tg` | `docs/tg/api/text.md` | `parsikit.text` masking & text normalization | Yes | Synced all `mask_*` rules, `***@***`, structural-vs-checksum & redaction caveats in Tajik Cyrillic | Verified (`validate_docs.py`) |\n| `api/validators.md` | `en` | `docs/en/api/validators.md` | `parsikit.validators` | No | Verified consistent (`is_valid_mobile` matches masking official rules) | Verified (`validate_docs.py`) |\n| `api/validators.md` | `fa` | `docs/fa/api/validators.md` | `parsikit.validators` | No | Verified consistent (`is_valid_mobile` matches masking official rules) | Verified (`validate_docs.py`) |\n| `api/validators.md` | `fa-AF` | `docs/fa-AF/api/validators.md` | `parsikit.validators` | No | Verified consistent (`is_valid_mobile` matches masking official rules) | Verified (`validate_docs.py`) |\n| `api/validators.md` | `tg` | `docs/tg/api/validators.md` | `parsikit.validators` | No | Verified consistent (`is_valid_mobile` matches masking official rules) | Verified (`validate_docs.py`) |\n| `guides/forms_and_security.md` | `en` | `docs/en/guides/forms_and_security.md` | Form sanitization, log redaction, safe exceptions | Yes | Clarified structural-vs-checksum scope, `mask_email` `***@***`, and non-cryptographic redaction scope | Verified (`validate_docs.py`) |\n| `guides/forms_and_security.md` | `fa` | `docs/fa/guides/forms_and_security.md` | Security boundaries, log masking, safe exceptions | Yes | Clarified structural-vs-checksum scope, `mask_email` `***@***`, and non-cryptographic redaction scope in Persian | Verified (`validate_docs.py`) |\n| `guides/forms_and_security.md` | `fa-AF` | `docs/fa-AF/guides/forms_and_security.md` | Form sanitization, log redaction, safe exceptions | Yes | Clarified structural-vs-checksum scope, `mask_email` `***@***`, and non-cryptographic redaction scope in Dari | Verified (`validate_docs.py`) |\n| `guides/forms_and_security.md` | `tg` | `docs/tg/guides/forms_and_security.md` | Form sanitization, log redaction, safe exceptions | Yes | Clarified structural-vs-checksum scope, `mask_email` `***@***`, and non-cryptographic redaction scope in Tajik | Verified (`validate_docs.py`) |\n| `guides/gui_integration.md` | `en` | `docs/en/guides/gui_integration.md` | Tkinter, CustomTkinter, Qt integration & reshaper | Yes | Updated widget list (`CTkTextbox`, `tk.Text`, `QTextEdit`/`QPlainTextEdit`), defaults, optional toolkits & offscreen notes | Verified (`validate_docs.py`) |\n| `guides/gui_integration.md` | `fa` | `docs/fa/guides/gui_integration.md` | Tkinter, CustomTkinter, Qt integration & reshaper | Yes | Synced widget list, defaults, optional external toolkit & offscreen notes in Persian | Verified (`validate_docs.py`) |\n| `guides/gui_integration.md` | `fa-AF` | `docs/fa-AF/guides/gui_integration.md` | Tkinter, CustomTkinter, Qt integration & reshaper | Yes | Synced widget list, defaults, optional external toolkit & offscreen notes in Dari | Verified (`validate_docs.py`) |\n| `guides/gui_integration.md` | `tg` | `docs/tg/guides/gui_integration.md` | Tkinter, CustomTkinter, Qt integration & reshaper | Yes | Synced widget list, defaults, optional external toolkit & offscreen notes in Tajik | Verified (`validate_docs.py`) |\n| `guides/web_backends.md` | `en` | `docs/en/guides/web_backends.md` | FastAPI/Django backend usage | No | Unrelated to GUI/masking edge changes; verified accurate | Verified (`validate_docs.py`) |\n| `guides/web_backends.md` | `fa` | `docs/fa/guides/web_backends.md` | FastAPI/Django backend usage | No | Unrelated to GUI/masking edge changes; verified accurate | Verified (`validate_docs.py`) |\n| `guides/web_backends.md` | `fa-AF` | `docs/fa-AF/guides/web_backends.md` | FastAPI/Django backend usage | No | Unrelated to GUI/masking edge changes; verified accurate | Verified (`validate_docs.py`) |\n| `guides/web_backends.md` | `tg` | `docs/tg/guides/web_backends.md` | FastAPI/Django backend usage | No | Unrelated to GUI/masking edge changes; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/calendar.md` | `en` | `docs/en/tutorials/calendar.md` | Multi-country calendar tutorial | No | Out of scope; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/calendar.md` | `fa` | `docs/fa/tutorials/calendar.md` | Multi-country calendar tutorial | No | Out of scope; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/calendar.md` | `fa-AF` | `docs/fa-AF/tutorials/calendar.md` | Multi-country calendar tutorial | No | Out of scope; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/calendar.md` | `tg` | `docs/tg/tutorials/calendar.md` | Multi-country calendar tutorial | No | Out of scope; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/datetime.md` | `en` | `docs/en/tutorials/datetime.md` | Jalali date/time tutorial | No | Out of scope; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/datetime.md` | `fa` | `docs/fa/tutorials/datetime.md` | Jalali date/time tutorial | No | Out of scope; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/datetime.md` | `fa-AF` | `docs/fa-AF/tutorials/datetime.md` | Jalali date/time tutorial | No | Out of scope; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/datetime.md` | `tg` | `docs/tg/tutorials/datetime.md` | Jalali date/time tutorial | No | Out of scope; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/models.md` | `en` | `docs/en/tutorials/models.md` | OOP domain models & Pydantic tutorial | No | Uses valid model inputs (`0912***6789`); accurate | Verified (`validate_docs.py`) |\n| `tutorials/models.md` | `fa` | `docs/fa/tutorials/models.md` | OOP domain models & Pydantic tutorial | No | Uses valid model inputs (`0912***6789`); accurate | Verified (`validate_docs.py`) |\n| `tutorials/models.md` | `fa-AF` | `docs/fa-AF/tutorials/models.md` | OOP domain models & Pydantic tutorial | No | Uses valid model inputs (`0912***6789`); accurate | Verified (`validate_docs.py`) |\n| `tutorials/models.md` | `tg` | `docs/tg/tutorials/models.md` | OOP domain models & Pydantic tutorial | No | Uses valid model inputs (`0912***6789`); accurate | Verified (`validate_docs.py`) |\n| `tutorials/numbers_and_currency.md` | `en` | `docs/en/tutorials/numbers_and_currency.md` | Numbers & Rial/Toman currency tutorial | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/numbers_and_currency.md` | `fa` | `docs/fa/tutorials/numbers_and_currency.md` | Numbers & Rial/Toman currency tutorial | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/numbers_and_currency.md` | `fa-AF` | `docs/fa-AF/tutorials/numbers_and_currency.md` | Numbers & Rial/Toman currency tutorial | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/numbers_and_currency.md` | `tg` | `docs/tg/tutorials/numbers_and_currency.md` | Numbers & Rial/Toman currency tutorial | No | Unrelated to GUI/masking; verified accurate | Verified (`validate_docs.py`) |\n| `tutorials/text_processing.md` | `en` | `docs/en/tutorials/text_processing.md` | Text cleaning, digits, `mask_*` | Yes | Added Sensitive Data Masking section for 4-language parity | Verified (`validate_docs.py`) |\n| `tutorials/text_processing.md` | `fa` | `docs/fa/tutorials/text_processing.md` | Text cleaning, digits, `mask_*` | Yes | Updated conservative masking notes to match 3.3.4 policy | Verified (`validate_docs.py`) |\n| `tutorials/text_processing.md` | `fa-AF` | `docs/fa-AF/tutorials/text_processing.md` | Text cleaning, digits, `mask_*` | Yes | Added Sensitive Data Masking section in Dari for parity | Verified (`validate_docs.py`) |\n| `tutorials/text_processing.md` | `tg` | `docs/tg/tutorials/text_processing.md` | Text cleaning, digits, `mask_*` | Yes | Added Sensitive Data Masking section in Tajik Cyrillic for parity | Verified (`validate_docs.py`) |\n| `tutorials/validation.md` | `en` | `docs/en/tutorials/validation.md` | Iranian data validation tutorial | No | Verified accurate (`validators.py` unchanged) | Verified (`validate_docs.py`) |\n| `tutorials/validation.md` | `fa` | `docs/fa/tutorials/validation.md` | Iranian data validation tutorial | No | Verified accurate (`validators.py` unchanged) | Verified (`validate_docs.py`) |\n| `tutorials/validation.md` | `fa-AF` | `docs/fa-AF/tutorials/validation.md` | Iranian data validation tutorial | No | Verified accurate (`validators.py` unchanged) | Verified (`validate_docs.py`) |\n| `tutorials/validation.md` | `tg` | `docs/tg/tutorials/validation.md` | Iranian data validation tutorial | No | Verified accurate (`validators.py` unchanged) | Verified (`validate_docs.py`) |\n\n**Totals:** `5` READMEs (`100%` synced), `1` `CHANGELOG.md`, `1` validation script (`scripts/validate_docs.py`), `100` localized pages (`44` updated in 3.3.4, `56` verified unchanged = `100%` coverage across `en`, `fa`, `fa-AF`, `tg`), zero broken internal Markdown links, and zero stale `3.3.2` references in localized documentation.\n",
    "headings": [
      {
        "id": "documentation-synchronization-audit-parsikit-3-3-4-complete-inventory",
        "text": "Documentation Synchronization Audit: ParsiKit 3.3.4 (Complete Inventory)",
        "level": 1
      },
      {
        "id": "1-summary-of-findings-applied-fixes",
        "text": "1. Summary of Findings & Applied Fixes",
        "level": 2
      },
      {
        "id": "2-inventory-all-5-readmes-changelog-scripts-examples",
        "text": "2. Inventory: All 5 READMEs, Changelog, Scripts & Examples",
        "level": 2
      },
      {
        "id": "3-complete-per-file-inventory-all-100-localized-pages-25-4-languages",
        "text": "3. Complete Per-File Inventory: All 100 Localized Pages (25 × 4 Languages)",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/development/DOCUMENTATION_AUDIT_3.3.4.md",
    "counterparts": {}
  },
  {
    "id": "en-development-FINAL_REMEDIATION_REPORT_3.3.4",
    "slug": "development/FINAL_REMEDIATION_REPORT_3.3.4",
    "lang": "en",
    "category": "development",
    "title": "Final Remediation Report: ParsiKit 3.3.4 — GUI Integration, Masking Hardening & Complete Documentation Synchronization",
    "summary": "Repository: MRThugh/ParsiKit",
    "content": "# Final Remediation Report: ParsiKit 3.3.4 — GUI Integration, Masking Hardening & Complete Documentation Synchronization\n\n**Repository:** `MRThugh/ParsiKit`  \n**Current Package Version (`__version__`):** `3.3.3` (`parsikit/__init__.py`, unchanged per scope constraints)  \n**Target Engineering Milestone:** `3.3.4` (Pre-Release Final Remediation Review)  \n**Python Requirement:** `>=3.10`, zero mandatory external dependencies, MIT License\n\n---\n\n## 1. Executive Summary\n\nThis final remediation phase closes all remaining masking validation gaps, Qt cursor positioning edge cases, GUI editing test-matrix gaps, documentation parity/precision gaps, and benchmark provenance reporting before `3.3.4` release review:\n\n- **Email Domain, Length & Control-Character Validation (`MASK-R01`, `MASK-R02`):** `parsikit/text.py` now validates local-part bounds (`<= 64` chars, no leading/trailing/consecutive dots, safe allowed characters) and DNS/IDNA domain-label rules (`<= 253` chars total, `>= 2` labels of `1..63` chars without leading/trailing `-`, alphabetic TLD `>= 2` chars, valid Punycode conversion via `domain.encode(\"idna\")` for non-ASCII IDN domains). Control and invisible format characters (`Unicode` categories `Cc`/`Cf`/`Cs`, e.g., `\\n`, `\\r`, `\\x00`, `\\u200c`, lone surrogates) are rejected **before** `.strip()` across `mask_email()`, `mask_mobile()`, `mask_card()`, and `mask_national_code()`, and separator regexes were narrowed from `\\s` to horizontal spaces `\" \"`.\n- **Qt Pure-Insertion Cursor & GUI Editing Matrix (`GUI-R01`):** `parsikit/gui.py` (`_bind_qt_line_edit`) now calls `widget.setCursorPosition(utf16_start)` instead of `setSelection(utf16_start, 0)` on pure insertions (`utf16_del_len == 0`). `tests/integration/test_gui_integration.py` now exercises backspace, middle edits, selection replacement, paste, undo/redo, combining characters (`ۀ` -> `هٔ`), surrogate emojis, repeated bind/unbind, and `deleteLater()` across both simulated widgets and `skipUnless`-gated real Tkinter/Qt harnesses.\n- **Complete 5-README & 4-Language Synchronization (`DOC-R01`):** Synchronized `README.md`, `README.fa.md`, `README.fa-AF.md`, `README.tg.md`, `docs/README.md`, `CHANGELOG.md`, `docs/{en,fa,fa-AF,tg}/{api/text.md,troubleshooting.md,guides/forms_and_security.md}`, `docs/development/DOCUMENTATION_AUDIT_3.3.4.md`, and `scripts/validate_docs.py`.\n- **Honest Verification & Scope:** Across `Python 3.11.2`, `309` unit/integration/security/regression/docs tests ran (`298` passed, `11` skipped due to optional `pydantic`, `tkinter`/`DISPLAY`, and Qt bindings absent in container), `23` legacy tests in `test.py` passed, all `5` scripts in `examples/` passed, all `100` localized documentation pages and `5` READMEs passed `scripts/validate_docs.py`, and both JSON benchmarks executed cleanly. Live OS Tkinter/Qt event loops remain explicitly reported as **environment-blocked/skipped** in this container rather than fabricated.\n\n---\n\n## 2. Repository Inspection & Issue Inventory\n\nFull remediation-pass findings are catalogued in `docs/development/AUDIT_GUI_MASKING_3.3.4.md` (Part 5), complementing Parts 1–4 (`GUI-001`–`GUI-009`, `MASK-001`–`MASK-007`, `DOC-001`, `MASK-H01`–`MASK-H02`, `GUI-H01`–`GUI-H02`, `DOC-H01`, `BENCH-H01`):\n\n| Issue ID | Severity | Affected File & Function | Summary | Status |\n|---|---|---|---|---|\n| `MASK-R01` | High | `parsikit/text.py`: `_has_control_or_format_char`, `_is_valid_email_local`, `_is_valid_email_domain`, `mask_email` | Added DNS/IDNA domain-label validation, length limits (`254`/`64`/`253`/`63`), and pre-strip Unicode `\"C*\"` control/format rejection. | **Resolved** |\n| `MASK-R02` | Medium | `parsikit/text.py`: `mask_mobile`, `mask_card`, `mask_national_code`, docstrings | Added pre-strip Unicode `\"C*\"` rejection across numeric maskers, tightened `\\s` to `\" \"`, and clarified structural-vs-checksum boundaries in docstrings. | **Resolved** |\n| `GUI-R01` | Medium | `parsikit/gui.py`: `_bind_qt_line_edit`; `tests/integration/test_gui_integration.py` | Replaced 0-length `setSelection(utf16_start, 0)` with `setCursorPosition(utf16_start)` on pure inserts; expanded simulated + `skipUnless` real-widget editing matrix. | **Resolved** |\n| `DOC-R01` | Medium | `docs/README.md`, `README*.md`, `CHANGELOG.md`, `docs/{en,fa,fa-AF,tg}/*`, `scripts/validate_docs.py`, `DOCUMENTATION_AUDIT_3.3.4.md` | Indexed 3.3.4 audit/remediation docs in `docs/README.md`, synced email/redaction/checksum docs across 4 languages, added complete 100-page inventory & validator checks. | **Resolved** |\n\n---\n\n## 3. Root Causes\n\n1. **`mask_email()` Missing Hostname Label & Pre-Strip Control Rules (`MASK-R01`):** The earlier implementation validated only absence of whitespace, `\"..\"`, and leading/trailing dots. As a result, `\"alice@bad!domain.com\"`, `\"alice@-bad.com\"`, `\"alice@bad-.com\"`, `\"alice@localhost\"`, `\"alice@1.2.3.4\"`, `\"alice@bad..com\"`, and control-padded inputs such as `\"alice\\x00@example.com\"` or `\"alice@example.com\\n\"` either partially exposed the username + broken domain or silently stripped trailing `\\n` instead of flagging malformed input.\n2. **Permissive `\\s` and Pre-Trim Strip in Numeric Maskers (`MASK-R02`):** Calling `.strip()` unconditionally before control-character checks stripped `\\n`/`\\r`/`\\t`, and `[\\d\\s\\-]+` allowed embedded newlines/vertical tabs inside card or national-code inputs to be treated as harmless formatting spaces.\n3. **Zero-Length Qt Selection & Thin Integration Coverage (`GUI-R01`):** `_bind_qt_line_edit` used `setSelection(utf16_start, 0)` even when deleting zero characters instead of `setCursorPosition(utf16_start)`, and integration harnesses lacked combined coverage for middle backspaces, paste, undo, combining `ۀ -> هٔ`, and repeated bind/unbind cycles.\n4. **Documentation Indexing & Validator Gaps (`DOC-R01`):** `docs/README.md` did not index the 3.3.4 audit/remediation reports, `api/text.md` / `troubleshooting.md` / `guides/forms_and_security.md` lacked explicit `mask_email()` domain/control-char examples and structural-vs-checksum boundaries (`mask_card` != Luhn, `mask_national_code` != mod-11, `mask_email` != full RFC 5322), and `scripts/validate_docs.py` omitted checks on `docs/README.md` and `CHANGELOG.md`.\n\n---\n\n## 4. `mask_email` Validation Architecture & Design\n\n`parsikit/text.py` (lines 956–1136) structures email redaction into four pure-Python, zero-dependency stages:\n\n1. **Input & Control-Character Gate (Pre-Trim):**\n   - Validates `mask_char` via `_validate_mask_char(mask_char)` (single char, non-whitespace, non-control, non-digit).\n   - Non-string or blank strings (`not email.strip()`) return `\"\"`.\n   - Scans raw `email` **before** space trimming via `_has_control_or_format_char(email)` (`unicodedata.category(ch).startswith(\"C\")`). Inputs containing `\\n`, `\\r`, `\\x00`, `\\u200c`, or lone surrogates return `f\"{mask_char * 3}@{mask_char * 3}\"` when `\"@\"` is present, or `_bounded_full_mask(...)` when `\"@\"` is absent.\n2. **`@`-less Compatibility Handling:**\n   - Control-free strings without `\"@\"` (`\"not-an-email\"`) return `email.strip(\" \")`, preserving existing unit/security contracts.\n3. **Envelope & Local-Part Validation (`_is_valid_email_local`):**\n   - Rejects total lengths `> 254` or `email.count(\"@\") != 1`.\n   - Enforces `1 <= len(username) <= 64`, disallows leading/trailing `\".\"` and `\"..\"`, rejects spaces/control characters, and permits Unicode letters/numbers, combining nonspacing marks (`Mn`), and `._-+`.\n4. **Multi-Label & IDN Domain Validation (`_is_valid_email_domain`):**\n   - Enforces `3 <= len(domain) <= 253` and presence of at least two `.`-separated labels (`localhost` -> invalid).\n   - Each label must be `1..63` chars, cannot start or end with `-` (`-bad.com`, `bad-.com` -> invalid), must start with a Unicode letter/number (`L`/`N`), and contain only letters/numbers/`Mn`/`-` (`bad!domain.com` -> invalid).\n   - Final TLD label must be `>= 2` chars (`example.c` -> invalid) and contain at least one letter (`1.2.3.4` -> invalid).\n   - Non-ASCII domains (e.g., `\"علی@مثال.ایران\"`) are verified via `domain.encode(\"idna\").decode(\"ascii\")` to ensure Punycode label limits (`<= 63` ASCII chars per label, `<= 253` total) and valid IDNA mapping; invalid IDN labels fall back to `\"***@***\"`.\n   - Valid emails mask the local part (1–2 chars: `a*`, `ax` -> `a*`; >= 3 chars: `username[:2] + mask_char * max(3, len(username) - 3) + username[-1:]`) while preserving subdomains, `+` tags, Punycode, and Unicode IDN domains.\n\n---\n\n## 5. Consistency Across Masking & Extraction/Model Integration\n\n- **Uniform Control-Character Rejection (`parsikit/text.py`):** `mask_mobile`, `mask_card`, and `mask_national_code` check `_has_control_or_format_char(raw_str)` before trimming spaces (`strip(\" \")`) and accept only horizontal spaces `\" \"` and `\"-\"` (plus `\"()\"` in invalid-mobile full-mask sizing) instead of `\\s`. Newlines, carriage returns, tabs, null bytes, or invisible formatting chars force conservative bounded full masking.\n- **No Raw PII Leakage in Domain Models (`parsikit/models.py`):** `NationalCode`, `MobileNumber`, `FixedLine`, `BankCard`, `Sheba`, and `VehiclePlate` sanitize invalid values in exceptions without `< 6` digit raw bypasses; `Sheba` preserves `IRxx...xxxx` edges only for `len >= 20` and full-masks shorter values; `strict=False` `.masked` properties check structural eligibility rather than exposing short fragments via `.zfill()`.\n- **Extraction Pipeline Alignment (`parsikit/extraction/iranian.py`):** `_mask_sheba` (`>= 20`), `_mask_landline` (`== 11` digits), and `_mask_digits_keep_edges` align with the same conservative redaction rules.\n- **Structural vs Checksum Precision:** Docstrings and docs now explicitly distinguish structural checks from full validators (`mask_card` != Luhn; `mask_national_code` != modulo-11; `mask_email` != full RFC 5322).\n\n---\n\n## 6. GUI Compatibility, Lifecycle & Editing Fixes\n\n- **Qt Zero-Length Cursor Fix (`GUI-R01`, `parsikit/gui.py:596-600`):** Inside `_bind_qt_line_edit`, minimal diff application checks `if utf16_del_len > 0: widget.setSelection(utf16_start, utf16_del_len)` and `else: widget.setCursorPosition(utf16_start)` before calling `widget.insert(new_val[prefix:new_end])`.\n- **Previously Completed GUI Fixes Maintained & Re-Verified:**\n  - Safe Tkinter callback coexistence via `add=\"+\"` and ParsiKit-scoped binding teardown (`unbind_persian_input`).\n  - Filtering non-mutating navigation keys, `XF86*`, OS IME group switches (`ISO_Next_Group`, `ISO_Prev_Group`, `Mode_switch`, `Multi_key`), `Alt` chords (`0x20008`), and `Control` chords (except paste/cut `v`/`V`/`x`/`X`) while preserving `Shift`/`CapsLock`/`NumLock`.\n  - Shared `_unwrap_widget` covering both `CTkEntry` (`_entry`) and `CTkTextbox` (`_textbox`).\n  - Live-typing `smart_spacing` space preservation, partial `\"I\"`/`\"IR\"` typing in `_format_sheba`, structured cursor filtering of stripped characters, `difflib.SequenceMatcher` dual-sided text cursor mapping, Qt UTF-16 <-> Python code-point offset translation, undo-preserving `QLineEdit`/`QTextEdit`/`QPlainTextEdit` minimal edits, and Qt `QShortcut` parent detachment (`setParent(None)` + `deleteLater()`).\n\n---\n\n## 7. Unit, Security & Regression Test Expansion\n\n- **`tests/unit/test_text.py`:** Added coverage for valid subdomains (`user@mail.sub.example.com`), `+tag` addresses (`ali+work@example.com`), Punycode domains (`alice@xn--e1afmkfd.xn--p1ai`), trimmed email inputs, IDN domains (`علی@مثال.ایران`), and invalid domain fallbacks (`bad..com`, `bad!domain.com`, `-bad.com`, `bad-.com`, `localhost`).\n- **`tests/security/test_masking.py`:** Added comprehensive matrix for malformed email domains (`bad..com`, `bad!domain.com`, `-bad.com`, `bad-.com`, `localhost`, `1.2.3.4`, `example.c`), overlong local (`65` chars), overlong label (`64` chars), overlong total (`255` chars), custom `mask_char=\"#\"` -> `\"###@###\"`, pre-strip control/format chars (`\\n`, `\\r`, `\\t`, `\\x00`, `\\u200c`, `\\ud800`), `@`-less control-char strings, and `test_control_chars_rejected_across_numeric_maskers`.\n- **`tests/regression/test_gui_masking_regressions.py`:** Added `test_mask_r01_r02_email_domains_and_control_chars` and `test_gui_r01_qt_pure_insert_uses_cursor_position_not_zero_selection`.\n- **`tests/integration/test_gui_integration.py`:** Added `backspace`/`paste` to `RealisticTkEntry`, `undo` to `RealisticQLineEdit`, `test_simulated_editing_backspace_paste_undo_and_combining_chars` (verifying `ۀ` -> `هٔ`, undo stack preservation, and ZWNJ insertion), and expanded both `skipUnless`-gated real Tkinter and real Qt offscreen tests across repeated bind, double unbind, middle backspace, selection replacement, undo, combining characters, emojis, empty input, and `deleteLater()`.\n\n---\n\n## 8. Real-Toolkit Verification Results vs Blocked Environments\n\n| Toolkit / Integration | Implementation Target (`parsikit/gui.py`) | Simulated Verification | Real Toolkit Execution in This Container |\n|---|---|---|---|\n| `tkinter.Entry` / `ttk.Entry` & `tkinter.Text` | `_bind_tkinter_entry`, `_bind_tkinter_text` | **Passed** (`RealisticTkEntry`, `RealisticTkText` in `test_gui.py` & `test_gui_integration.py`) | **Environment-Blocked / Skipped** (`tkinter` and `DISPLAY` not available in container) |\n| `customtkinter.CTkEntry` & `CTkTextbox` | `_unwrap_widget` (`_entry`, `_textbox`) | **Passed** (unwrap bind/unbind tests in `test_gui.py` & `test_gui_integration.py`) | **Environment-Blocked / Skipped** (`customtkinter` not installed) |\n| Qt `QLineEdit`, `QTextEdit`, `QPlainTextEdit` (`PySide6`/`PyQt6`/`PySide2`/`PyQt5`) | `_bind_qt_line_edit`, `_bind_qt_text_edit`, `_attach_qt_zwnj_shortcut` | **Passed** (`RealisticQLineEdit`, `UndoableMockQLineEdit`, `MockQTextEdit`, `MockQPlainTextEdit`, `DeletedQtWidget`) | **Environment-Blocked / Skipped** (`PySide6`/`PyQt6`/`PySide2`/`PyQt5` not installed; offscreen `QT_QPA_PLATFORM=offscreen` harness ready) |\n| Pydantic v2 Integration (`parsikit.models`) | `__get_pydantic_core_schema__` | Masked models & non-Pydantic `.masked` / exception paths **Passed** | **Environment-Blocked / Skipped** (`9` `test_pydantic` tests skipped because `pydantic` not installed) |\n\n*No skipped real-toolkit or Pydantic test is counted as passed; real-toolkit execution must occur in a desktop/CI environment with `python3-tk` (plus `DISPLAY` or `xvfb-run`), `customtkinter`, `PySide6`/`PyQt6`, and `pydantic>=2.0` installed.*\n\n---\n\n## 9. Benchmark Design & Fresh JSON Results\n\nBoth `benchmarks/gui_benchmark.py` (`warmup=200`, `rounds=7`, `iterations=2,000`) and `benchmarks/masking_benchmark.py` (`warmup=300`, `rounds=7`, `iterations=5,000`) use `time.perf_counter_ns()` and emit machine-readable `--json` telemetry.\n\n- **Environment:** `Python 3.11.2`, `Linux-4.19.0-gvisor-x86_64`, `x86_64`, `4 CPUs`.\n\n### `benchmarks/gui_benchmark.py --json`\n| Group & Case | Median (µs) | Min (µs) | Max (µs) | Stdev (µs) | Throughput (ops/s) |\n|---|---:|---:|---:|---:|---:|\n| Pure: `format_card_number` | 4.475 | 4.243 | 5.291 | 0.453 | 223,465 |\n| Pure: `format_national_code` | 2.709 | 2.570 | 3.743 | 0.413 | 369,092 |\n| Pure: `format_postal_code` | 2.802 | 2.589 | 3.809 | 0.431 | 356,881 |\n| Pure: `format_sheba` | 9.273 | 8.703 | 12.238 | 1.246 | 107,843 |\n| Pure: `cursor_structured` | 7.016 | 6.809 | 9.575 | 1.076 | 142,541 |\n| Pure: `cursor_text_dual_edit` | 28.625 | 27.600 | 36.224 | 2.912 | 34,935 |\n| Pure: `utf16_roundtrip_emoji` | 2.386 | 2.266 | 2.893 | 0.233 | 419,179 |\n| Pure: `pipeline_text_default` | 34.015 | 31.198 | 41.351 | 3.314 | 29,399 |\n| Pure: `pipeline_text_smart_snippets_digits` | 163.996 | 150.251 | 192.423 | 13.797 | 6,098 |\n| Pure: `pipeline_card_number` | 17.807 | 16.597 | 22.874 | 2.404 | 56,158 |\n| Pure: `pipeline_sheba_bare_digits` | 31.864 | 29.029 | 39.247 | 3.550 | 31,383 |\n| Sim Widget: `sim_tk_ignored_nav_event` | 0.495 | 0.483 | 0.654 | 0.062 | 2,020,256 |\n| Sim Widget: `sim_tk_entry_card_roundtrip` | 22.365 | 19.654 | 31.347 | 3.924 | 44,712 |\n| Sim Widget: `sim_qt_line_edit_emoji_signal` | 20.012 | 19.342 | 25.004 | 2.025 | 49,971 |\n\n### `benchmarks/masking_benchmark.py --json` (including new `mask_email_idn` & `mask_email_invalid_domain`)\n| Case | Median (µs) | Min (µs) | Max (µs) | Stdev (µs) | Throughput (ops/s) |\n|---|---:|---:|---:|---:|---:|\n| `mask_mobile_valid` | 11.927 | 11.464 | 16.551 | 1.946 | 83,843 |\n| `mask_mobile_persian_intl` | 13.654 | 13.035 | 19.019 | 2.025 | 73,240 |\n| `mask_mobile_invalid_10_digit` | 14.354 | 13.704 | 17.136 | 1.251 | 69,666 |\n| `mask_mobile_malformed` | 12.530 | 11.787 | 14.819 | 1.041 | 79,808 |\n| `mask_card_valid` | 10.372 | 8.704 | 13.218 | 1.564 | 96,416 |\n| `mask_card_malformed` | 7.765 | 7.456 | 9.357 | 0.720 | 128,779 |\n| `mask_national_code_valid` | 7.046 | 6.809 | 8.953 | 0.808 | 141,924 |\n| `mask_national_code_8_digits` | 6.589 | 6.322 | 7.771 | 0.562 | 151,767 |\n| `mask_national_code_short` | 5.634 | 5.394 | 6.827 | 0.546 | 177,484 |\n| `mask_email_standard` | 15.370 | 14.922 | 20.692 | 2.078 | 65,063 |\n| `mask_email_idn` | 118.483 | 113.523 | 148.555 | 11.797 | 8,440 |\n| `mask_email_invalid_domain` | 10.634 | 10.273 | 12.531 | 0.848 | 94,039 |\n| `mask_email_malformed` | 4.565 | 4.358 | 6.425 | 0.788 | 219,070 |\n\n---\n\n## 10. Benchmark Comparison & Limitations\n\n- **Unavailable Pre-Upgrade Baseline:** No `.git` commit history or standalone `v3.3.3` checkout exists inside this workspace snapshot, so `baseline_comparison[\"note\"]` explicitly states: *\"Comparable before-and-after performance data is unavailable.\"* No fabricated percentage deltas are claimed.\n- **Expected Cost Profile:** Adding Unicode category control checks and multi-label/IDNA domain validation increases `mask_email` cost cleanly within microsecond budget (`15.37 µs` standard ASCII email, `10.63 µs` invalid-domain fallback, `118.48 µs` first-time IDNA encoding/validation on `\"علی@مثال.ایران\"`).\n- **Virtualization & Simulation Caveats:** Numbers come from a `gVisor` container and simulated widget callbacks (`widget_simulation_results`) rather than live C-level Tk/Qt GUI event loops or bare-metal hardware.\n\n---\n\n## 11. Complete README Synchronization Across All 5 READMEs\n\n| File | Updates Applied | Preserved Invariants |\n|---|---|---|\n| `README.md` (`en`) | Clarified `mask_email` malformed domain/control-char handling (`***@***`), non-cryptographic redaction scope, and optional external GUI dependencies. | `v3.3.3` badge & installation links intact |\n| `README.fa.md` (`fa`) | Synchronized Iranian Persian notes on optional GUI toolkits, malformed `mask_email` (`***@***`), and display/log redaction scope. | `v3.3.3` badge & RTL selector intact |\n| `README.fa-AF.md` (`fa-AF`) | Synchronized Afghan Dari notes on optional GUI toolkits, malformed `mask_email` (`***@***`), and display/log redaction scope. | `v3.3.3` badge & Dari terminology intact |\n| `README.tg.md` (`tg`) | Added `bind_persian_input` Cross-Framework GUI Binding section + optional GUI & `mask_email` redaction notes in Cyrillic Tajik. | `v3.3.3` badge & Cyrillic script intact |\n| `docs/README.md` (Hub) | Indexed `AUDIT_GUI_MASKING_3.3.4.md`, `DOCUMENTATION_AUDIT_3.3.4.md`, and `FINAL_REMEDIATION_REPORT_3.3.4.md`; added runtime & masking scope note linking all 4 root READMEs. | All 4-language matrix links preserved |\n\n---\n\n## 12. 4-Language Documentation Synchronization Inventory\n\n`docs/development/DOCUMENTATION_AUDIT_3.3.4.md` provides a **100% per-file audit table** covering all `5` READMEs, `CHANGELOG.md`, `scripts/validate_docs.py`, `examples/*.py`, and every single one of the **100 canonical localized files** (`25` canonical pages × `4` languages `en`, `fa`, `fa-AF`, `tg`):\n- **`44` localized pages updated** across `en`, `fa`, `fa-AF`, `tg`: `installation.md`, `troubleshooting.md`, `faq.md`, `api/dev_and_gui.md`, `api/text.md`, `api/models.md`, `api/extraction.md`, `api/reshaper.md`, `guides/forms_and_security.md`, `guides/gui_integration.md`, and `tutorials/text_processing.md`.\n- **`56` localized pages verified unchanged**: zero stale `3.3.2` claims, zero conflicting GUI/masking contracts, and 100% valid internal links.\n- **`CHANGELOG.md`**: Updated `[Unreleased]` with 3.3.4 masking (`mask_email`, `mask_mobile`, model/extraction hardening), GUI cursor/lifecycle, test, benchmark, and 5-README / 100-page documentation entries without bumping `parsikit/__init__.py:__version__`.\n\n---\n\n## 13. Documentation Audit & Link/Semantic Verification\n\n`scripts/validate_docs.py` enforces automatically:\n1. Presence, minimum size, cross-links, `bind_persian_input`, `mask_mobile`, official website URL, and `3.3.3` baseline reference on all 4 root READMEs.\n2. Presence, size >= 1000 bytes, links to all 4 root READMEs, and references to `AUDIT_GUI_MASKING_3.3.4.md`, `DOCUMENTATION_AUDIT_3.3.4.md`, and `FINAL_REMEDIATION_REPORT_3.3.4.md` in `docs/README.md`.\n3. Presence of `## [Unreleased]` in `CHANGELOG.md`.\n4. `100` canonical pages (`25 × 4`), Perso-Arabic script check (`fa`, `fa-AF`), Cyrillic script check (`tg`), and zero draft placeholders (`TODO`, `FIXME`, `TBD`, `LOREM IPSUM`, etc.).\n5. Zero stale `3.3.2` references in localized pages; zero banned GUI claims (`digit_style=\"auto\"`, `input_type=\"card\"`, `input_type=\"mobile\"`, `enable_shortcuts: bool = True`); presence of all 5 supported `input_type` values + `CTkTextbox`.\n6. Presence of `mask_email` (`***@***` + explicit non-RFC-5322 scope caveat) across all 4 `api/text.md` and `troubleshooting.md` files, absence of false Luhn/modulo-11/full-RFC-5322 claims, and absence of deprecated `\"0912***678\"` mobile leak examples.\n7. Full internal Markdown link resolution (`0` broken links across every `*.md` file).\n\n---\n\n## 14. Files Added & Modified\n\n- **Core Implementation:** `parsikit/text.py`, `parsikit/gui.py`, `parsikit/models.py`, `parsikit/extraction/iranian.py`\n- **Tests:** `tests/unit/test_text.py`, `tests/unit/test_gui.py`, `tests/security/test_masking.py`, `tests/integration/test_gui_integration.py`, `tests/regression/test_gui_masking_regressions.py`, `tests/regression/test_v331_regressions.py`\n- **Benchmarks & Scripts:** `benchmarks/gui_benchmark.py`, `benchmarks/masking_benchmark.py`, `scripts/validate_docs.py`\n- **READMEs & Changelog:** `README.md`, `README.fa.md`, `README.fa-AF.md`, `README.tg.md`, `docs/README.md`, `CHANGELOG.md`\n- **4-Language Docs (`en`, `fa`, `fa-AF`, `tg`):** `installation.md`, `troubleshooting.md`, `faq.md`, `api/dev_and_gui.md`, `api/text.md`, `api/models.md`, `api/extraction.md`, `api/reshaper.md`, `guides/forms_and_security.md`, `guides/gui_integration.md`, `tutorials/text_processing.md`\n- **Engineering Reports (`docs/development/`):** `AUDIT_GUI_MASKING_3.3.4.md`, `DOCUMENTATION_AUDIT_3.3.4.md`, `GUI_MASKING_UPGRADE_3.3.4.md`, `GUI_MASKING_HARDENING_3.3.4.md`, and `FINAL_REMEDIATION_REPORT_3.3.4.md` (this report)\n\n---\n\n## 15. Backward Compatibility & API Contract Impact\n\n- **Public Exports & Signatures Preserved:** No functions or classes were removed or renamed; `parsikit/__init__.py` exports and `__version__ == \"3.3.3\"` remain unchanged.\n- **Masking Backward Compatibility:** Valid 11-digit/normalized mobiles (`0912***6789`), valid 16-digit cards (`6037-99**-****-4455`), valid 8–10 digit national codes (`773-****45-2`, `001-****45-8`), standard/subdomain/`+tag`/Punycode/IDN emails (`ka********e@gmail.com`, `a*@example.com`, `عل***ی@مثال.ایران`), and control-free `@`-less non-email strings (`\"not-an-email\"`) retain exact expected outputs. Malformed inputs intentionally fall back to safer full masks (`**********`, `****`, `***@***`), and invalid `digit_style`/`mask_char` configurations raise explicit `ValueError`.\n\n---\n\n## 16. Security Boundary & Non-Goals\n\n- **Display/Logging Redaction Only:** ParsiKit's `mask_*` helpers and `.masked` properties reduce casual PII leakage in application logs, error traces, and UI views; they do **not** provide cryptographic hashing, encryption, or irreversible anonymization.\n- **Structural vs Full Validation:** `mask_card` checks 16-digit structure (not Luhn), `mask_national_code` checks 8–10 digit structure (not modulo-11), and `mask_email` checks structural local/domain/IDNA bounds (not full RFC 5322 quoted/comment syntax). Strict validation belongs in `parsikit.validators` and domain models.\n- **Explicit Out-of-Scope Items Unchanged:** No NLP functionality, no Calendar module upgrade, no unrelated module redesigns, no PyPI publishing, and no package version bump.\n\n---\n\n## 17. Remaining Known Limitations / Environment Blockers\n\n1. **Real GUI Frameworks & Display Absent in Container:** `tkinter`, `customtkinter`, `PySide6`/`PyQt6`/`PySide2`/`PyQt5`, and an X11/Wayland `DISPLAY` server are not installed inside the current container; real-widget tests cleanly skip via `@unittest.skipUnless`.\n2. **Pydantic Absent in Container:** `pydantic>=2.0` is optional and absent inside this container (`9` `test_pydantic` tests cleanly skip).\n3. **`/usr/bin/python3.10` OS Binary Issue in Container:** Starting `/usr/bin/python3.10` fails at dynamic link load (`libexpat` `XML_SetHashSalt16Bytes`); runtime verification executed on `Python 3.11.2`.\n4. **Control-Free `@`-less Non-Emails (`mask_email(\"not-an-email\")`):** Continues returning trimmed `\"not-an-email\"` per intentional existing contract (`test_text.py`, `test_security.py`).\n\n---\n\n## 18. Full Verification Commands & Exact Counts\n\nExecuted after all final code, test, benchmark, and documentation edits (`Python 3.11.2`):\n\n| Command | Outcome | Passed | Failed | Skipped | Notes |\n|---|---|---:|---:|---:|---|\n| `python3 -m unittest discover -s tests -v` | `OK` | 298 | 0 | 11 | `309` tests total (`9` `test_pydantic`, `1` real Tk, `1` real Qt offscreen skipped) |\n| `python3 test.py` | `OK` | 23 | 0 | 0 | Legacy root regression suite |\n| `python3 scripts/validate_docs.py` | `Pass` | All | 0 | 0 | `4` root READMEs, `docs/README.md`, `CHANGELOG.md`, `100` pages, `255` internal links |\n| `python3 -m compileall -q parsikit benchmarks tests` | `Pass` | All | 0 | 0 | Exit `0` |\n| `for f in examples/*.py; do python3 \"$f\"; done` | `Pass` | 5 | 0 | 0 | All 5 standalone example scripts exited `0` |\n| `python3 benchmarks/gui_benchmark.py --json` | `Pass` | 14 | 0 | 0 | 11 pure + 3 simulated widget cases |\n| `python3 benchmarks/masking_benchmark.py --json` | `Pass` | 13 | 0 | 0 | Includes `mask_email_idn` & `mask_email_invalid_domain` |\n\n*(Note: `pytest` CLI is not installed in the container; `unittest discover` runs the full suite equivalently, and `.github/workflows/ci.yml` targets `pytest` across Python `3.10`–`3.13`.)*\n\n---\n\n## 19. Reproduction Confirmation for Prior Defects\n\nAll four final-remediation defects were reproduced against `3.3.4` pre-fix code and subsequently eliminated in tests:\n- `mask_email(\"alice@bad..com\")`, `mask_email(\"alice@bad!domain.com\")`, `mask_email(\"alice@-bad.com\")`, `mask_email(\"alice@bad-.com\")`, `mask_email(\"alice@localhost\")`, `mask_email(\"alice@1.2.3.4\")`, `mask_email(\"alice@example.c\")`, `mask_email(\"alice\\x00@example.com\")`, `mask_email(\"alice@example.com\\n\")` -> **all return `\"***@***\"`** (confirmed via `tests/security/test_masking.py` & `tests/regression/test_gui_masking_regressions.py`).\n- `mask_card(\"6037\\n991122334455\")` -> `\"****************\"`, `mask_mobile(\"09123456789\\n\")` -> `\"***********\"`, `mask_national_code(\"7730123452\\x00\")` -> `\"**********\"` -> **all reject control chars pre-strip** (confirmed in `tests/security/test_masking.py`).\n- `_bind_qt_line_edit` pure insert on `\"6037\"` + `\"9\"` -> calls `setCursorPosition(4)` (not `setSelection(..., 0)`) before `insert(\"9\")` -> **confirmed in `tests/regression/test_gui_masking_regressions.py`**.\n\n---\n\n## 20. Artifact Integrity Check\n\n- `parsikit/__init__.py` `__version__ == \"3.3.3\"` verified unchanged.\n- Zero broken internal Markdown links across root `*.md` and `docs/**/*.md` verified via `scripts/validate_docs.py`.\n- Zero stale `\"3.3.2\"` references across `docs/{en,fa,fa-AF,tg}/*.md`.\n- Every `examples/*.py` runs standalone with exit code `0`.\n- Clean bytecode compilation (`compileall -q parsikit benchmarks tests`) with zero syntax or import errors.\n\n---\n\n## 21. Release-Readiness Verdict\n\n**Conditional Go for `3.3.4` Release Candidate Review.**  \nAll Python library code, masking security hardening, simulated GUI adapters, unit/security/regression suites (`298` passing tests + `23` passing legacy tests = `321` active passing checks), JSON benchmarks, 5 READMEs, `CHANGELOG.md`, and 100 four-language documentation pages are synchronized and verified in `Python 3.11.2`. Before cutting a release tag or publishing to PyPI (both out of scope here), run the already-wired `tests/integration/test_gui_integration.py` (including `test_real_tkinter_entry_and_text_widgets` and `QT_QPA_PLATFORM=offscreen` `test_real_qt_offscreen_widgets`) plus Pydantic v2 tests on a CI/desktop runner with `tkinter`, `PySide6`/`PyQt6`, and `pydantic>=2.0` installed.\n\n---\n\n## 22. Final Summary Checklist\n\n- [x] `mask_email()` hardened for local bounds, DNS/IDNA domain labels, TLD rules, length bounds, and pre-strip Unicode `\"C*\"` control/format chars (`MASK-R01`).\n- [x] `mask_mobile()`, `mask_card()`, `mask_national_code()` reject `\"C*\"` control/format chars pre-strip, narrow `\\s` to `\" \"`, and state structural-vs-checksum bounds (`MASK-R02`).\n- [x] `_bind_qt_line_edit()` uses explicit `setCursorPosition()` on pure inserts; simulated and `skipUnless`-gated real Tk/Qt editing matrices expanded (`GUI-R01`).\n- [x] All 5 READMEs (`README.md`, `README.fa.md`, `README.fa-AF.md`, `README.tg.md`, `docs/README.md`), `CHANGELOG.md`, all 100 localized docs, `DOCUMENTATION_AUDIT_3.3.4.md`, and `scripts/validate_docs.py` synchronized (`DOC-R01`).\n- [x] Benchmarks (`gui_benchmark.py`, `masking_benchmark.py`) and full verification suites executed cleanly with exact honest reporting.\n- [x] Scope limits strictly respected (no NLP, no calendar upgrade, no version bump, no PyPI publish).\n",
    "headings": [
      {
        "id": "final-remediation-report-parsikit-3-3-4-gui-integration-masking-hardening-complete-documentation-synchronization",
        "text": "Final Remediation Report: ParsiKit 3.3.4 — GUI Integration, Masking Hardening & Complete Documentation Synchronization",
        "level": 1
      },
      {
        "id": "1-executive-summary",
        "text": "1. Executive Summary",
        "level": 2
      },
      {
        "id": "2-repository-inspection-issue-inventory",
        "text": "2. Repository Inspection & Issue Inventory",
        "level": 2
      },
      {
        "id": "3-root-causes",
        "text": "3. Root Causes",
        "level": 2
      },
      {
        "id": "4-maskemail-validation-architecture-design",
        "text": "4. maskemail Validation Architecture & Design",
        "level": 2
      },
      {
        "id": "5-consistency-across-masking-extraction-model-integration",
        "text": "5. Consistency Across Masking & Extraction/Model Integration",
        "level": 2
      },
      {
        "id": "6-gui-compatibility-lifecycle-editing-fixes",
        "text": "6. GUI Compatibility, Lifecycle & Editing Fixes",
        "level": 2
      },
      {
        "id": "7-unit-security-regression-test-expansion",
        "text": "7. Unit, Security & Regression Test Expansion",
        "level": 2
      },
      {
        "id": "8-real-toolkit-verification-results-vs-blocked-environments",
        "text": "8. Real-Toolkit Verification Results vs Blocked Environments",
        "level": 2
      },
      {
        "id": "9-benchmark-design-fresh-json-results",
        "text": "9. Benchmark Design & Fresh JSON Results",
        "level": 2
      },
      {
        "id": "benchmarks-guibenchmark-py-json",
        "text": "benchmarks/guibenchmark.py --json",
        "level": 3
      },
      {
        "id": "benchmarks-maskingbenchmark-py-json-including-new-maskemailidn-maskemailinvaliddomain",
        "text": "benchmarks/maskingbenchmark.py --json (including new maskemailidn & maskemailinvaliddomain)",
        "level": 3
      },
      {
        "id": "10-benchmark-comparison-limitations",
        "text": "10. Benchmark Comparison & Limitations",
        "level": 2
      },
      {
        "id": "11-complete-readme-synchronization-across-all-5-readmes",
        "text": "11. Complete README Synchronization Across All 5 READMEs",
        "level": 2
      },
      {
        "id": "12-4-language-documentation-synchronization-inventory",
        "text": "12. 4-Language Documentation Synchronization Inventory",
        "level": 2
      },
      {
        "id": "13-documentation-audit-link-semantic-verification",
        "text": "13. Documentation Audit & Link/Semantic Verification",
        "level": 2
      },
      {
        "id": "14-files-added-modified",
        "text": "14. Files Added & Modified",
        "level": 2
      },
      {
        "id": "15-backward-compatibility-api-contract-impact",
        "text": "15. Backward Compatibility & API Contract Impact",
        "level": 2
      },
      {
        "id": "16-security-boundary-non-goals",
        "text": "16. Security Boundary & Non-Goals",
        "level": 2
      },
      {
        "id": "17-remaining-known-limitations-environment-blockers",
        "text": "17. Remaining Known Limitations / Environment Blockers",
        "level": 2
      },
      {
        "id": "18-full-verification-commands-exact-counts",
        "text": "18. Full Verification Commands & Exact Counts",
        "level": 2
      },
      {
        "id": "19-reproduction-confirmation-for-prior-defects",
        "text": "19. Reproduction Confirmation for Prior Defects",
        "level": 2
      },
      {
        "id": "20-artifact-integrity-check",
        "text": "20. Artifact Integrity Check",
        "level": 2
      },
      {
        "id": "21-release-readiness-verdict",
        "text": "21. Release-Readiness Verdict",
        "level": 2
      },
      {
        "id": "22-final-summary-checklist",
        "text": "22. Final Summary Checklist",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/development/FINAL_REMEDIATION_REPORT_3.3.4.md",
    "counterparts": {}
  },
  {
    "id": "en-development-GUI_MASKING_HARDENING_3.3.4",
    "slug": "development/GUI_MASKING_HARDENING_3.3.4",
    "lang": "en",
    "category": "development",
    "title": "Engineering Hardening & Verification Report: ParsiKit 3.3.4 — GUI, Masking & 4-Language Docs",
    "summary": "Scope: Completion, security hardening, real-widget harness expansion, benchmark improvement, and full four-language documentation synchronization (en, fa, fa-AF, tg) for ParsiKit 3.3.4 work on baseline 3.3.3.",
    "content": "# Engineering Hardening & Verification Report: ParsiKit 3.3.4 — GUI, Masking & 4-Language Docs\n\n**Scope:** Completion, security hardening, real-widget harness expansion, benchmark improvement, and full four-language documentation synchronization (`en`, `fa`, `fa-AF`, `tg`) for ParsiKit `3.3.4` work on baseline `3.3.3`.  \n**Package Version:** `3.3.3` (`parsikit/__init__.py:__version__`, kept unchanged).  \n**Python Compatibility Target:** `>=3.10`, zero mandatory external dependencies, MIT License.  \n**Final Remediation Status:** Updated metrics (`309` tests: `298` passed, `11` skipped), Part 5 remediation issues (`MASK-R01`, `MASK-R02`, `GUI-R01`, `DOC-R01`), `mask_email()` domain/IDN/control-char hardening, and complete 5-README reconciliation are documented in `docs/development/FINAL_REMEDIATION_REPORT_3.3.4.md`.\n\n---\n\n## 1. Executive Summary\n\nThis hardening pass resolved every remaining security, GUI lifecycle, verification-harness, benchmark, and cross-language documentation gap discovered after the initial 3.3.4 upgrade:\n\n- **Mobile & Domain Masking Security (`MASK-H01`, `MASK-H02`):** Eliminated the 10-digit invalid mobile partial-exposure leak (`mask_mobile(\"0912345678\") -> \"**********\"` instead of `\"0912***678\"`), tightened `Sheba` exception and extraction edge-keeping thresholds from `12` to `20` characters, restricted `_mask_landline` edge-keeping strictly to exact `11`-digit numbers, and updated `tests/regression/test_v331_regressions.py` with explicit security rationale.\n- **GUI Lifecycle & Framework Hardening (`GUI-H01`, `GUI-H02`):** Extended `_should_ignore_tk_event` for `Alt` chords (`0x20008`), `XF86*`, and OS IME/layout switch keys without interfering with `Shift`/`CapsLock`/`NumLock`; added shared `_unwrap_widget` covering both `CTkEntry` (`_entry`) and `CTkTextbox` (`_textbox`) in `bind_persian_input` and `unbind_persian_input`; added Qt `QShortcut` parent detachment (`setParent(None)` + `deleteLater()`) on unbind; and added a `QT_QPA_PLATFORM=offscreen` real-Qt test alongside the real-Tkinter test in `tests/integration/test_gui_integration.py`.\n- **Full 4-Language Synchronization & Validation (`DOC-H01`):** Audited every markdown doc (`docs/development/DOCUMENTATION_AUDIT_3.3.4.md`), synchronized all affected files across `en`, `fa`, `fa-AF`, `tg`, root `README*.md`, and `CHANGELOG.md` (`[Unreleased]`), and added semantic/anti-regression assertions to `scripts/validate_docs.py`.\n- **Verification Honesty:** `305` unit/integration/security/regression/docs tests (`294` passed, `11` skipped cleanly where optional `pydantic`, Tkinter/display, or PyQt/PySide are absent from the container), `23` legacy tests in `test.py` passed, all `5` runnable scripts in `examples/` passed, and `100` localized documentation pages + `243` internal links validated with zero errors.\n\n---\n\n## 2. Updated Issue List & Resolution Status\n\nFull root-cause, reproduction, and test entries are recorded in `docs/development/AUDIT_GUI_MASKING_3.3.4.md` (Part 4):\n\n| Issue ID | Severity | Affected Files & Functions | Resolution Status | Verification |\n|---|---|---|---|---|\n| `MASK-H01` | High | `parsikit/text.py` (`mask_mobile`), `tests/regression/test_v331_regressions.py` | **Resolved** — removed 10-digit `09...` partial-exposure exception; invalid mobiles always full-mask. | `tests/security/test_masking.py`, `tests/regression/test_v331_regressions.py`, `tests/regression/test_gui_masking_regressions.py` |\n| `MASK-H02` | Medium | `parsikit/models.py` (`Sheba.__init__`), `parsikit/extraction/iranian.py` (`_mask_sheba`, `_mask_landline`) | **Resolved** — raised IBAN edge threshold to `>= 20`; restricted `_mask_landline` edge-keeping to exact `11` digits. | `tests/security/test_masking.py`, `tests/regression/test_gui_masking_regressions.py` |\n| `GUI-H01` | Medium | `parsikit/gui.py` (`_should_ignore_tk_event`, `_unwrap_widget`, `bind_persian_input`, `unbind_persian_input`) | **Resolved** — added Alt/IME/XF86 filtering and `CTkTextbox` (`_textbox`) unwrapping. | `tests/unit/test_gui.py`, `tests/integration/test_gui_integration.py`, `tests/regression/test_gui_masking_regressions.py` |\n| `GUI-H02` | Medium | `parsikit/gui.py` (`unbind_persian_input`), `tests/integration/test_gui_integration.py` | **Resolved** — detaches `QShortcut` parent & schedules `deleteLater()`; added `QT_QPA_PLATFORM=offscreen` real-Qt harness (`skipUnless`). | Mock verified in `tests/unit/test_gui.py`; real Qt skipped in container (toolkit absent) |\n| `DOC-H01` | Medium | `README*.md`, `CHANGELOG.md`, `docs/{en,fa,fa-AF,tg}/*`, `scripts/validate_docs.py` | **Resolved** — 4-language parity + automated semantic/version validation rules. | `scripts/validate_docs.py`, `tests/unit/test_docs.py` |\n| `BENCH-H01` | Low | `benchmarks/gui_benchmark.py`, `benchmarks/masking_benchmark.py` | **Resolved** — separated pure vs simulated widget-dispatch benchmarks, added 10-digit invalid mobile case, and explicit baseline metadata. | `python3 benchmarks/*.py --json` |\n\n---\n\n## 3. Mobile Masking Security Policy & Rationale\n\n1. **Official Accepted Formats (`parsikit/validators.py`):** `is_valid_mobile()` and `normalize_mobile()` enforce `^(?:\\+98|0098|98|0)?9\\d{9}$` (national `09XXXXXXXXX`, `+989XXXXXXXXX`, `00989XXXXXXXXX`, `989XXXXXXXXX`, or bare `9XXXXXXXXX`). All valid variants normalize to 11 digits (`09XXXXXXXXX`) before operator detection.\n2. **Prior Weak Behavior (`\"0912345678\"` -> `\"0912***678\"`):** Preserved previously only to satisfy a legacy assertion in `tests/regression/test_v331_regressions.py`. Exposing 7 of 10 characters on an invalid/truncated candidate leaked excessive prefix+suffix information (70% exposure).\n3. **Final Hardened Policy:**\n   - **Valid mobile inputs** (normalized by `normalize_mobile()`): masked consistently as `XXXX***XXXX` (e.g., `\"0912***6789\"`).\n   - **All invalid, truncated, overlong, or malformed inputs** (including 10-digit `\"0912345678\"` and 9-digit `\"912345678\"`): rejected by `normalize_mobile()` and uniformly handled by `_bounded_full_mask(raw_compact, mask_char, max_len=11)` -> `\"**********\"`, exposing **zero** digits.\n   - **Test Update:** `tests/regression/test_v331_regressions.py` (`test_regression_exception_privacy_masking`) was intentionally updated to assert `\"**********\"` and absence of `\"0912***678\"` / `\"0912\"` in `MobileNumber(\"0912345678\")` error messages.\n   - **Scope Caveat:** Explicitly documented across all 4 languages that `mask_*` utilities provide log/UI redaction and are **not** cryptographic anonymization; `mask_email(\"not-an-email\")` intentionally preserves `@`-less non-email strings while malformed `@` strings mask to `\"***@***\"`.\n\n---\n\n## 4. GUI Toolkit Compatibility Matrix\n\n| Toolkit / Widget | Code Path (`parsikit/gui.py`) | Mock / Simulated Verification | Real Toolkit Verification | Environment Notes |\n|---|---|---|---|---|\n| `tkinter.Entry` / `ttk.Entry` | `_bind_tkinter_entry` | **Verified** (`RealisticTkEntry`, minimal `MockTkEntry` in `test_gui.py`, `test_gui_integration.py`) | **Environment-blocked** (`test_real_tkinter_entry_and_text_widgets` skipped) | Container lacks `tkinter` & X11 `DISPLAY`. |\n| `tkinter.Text` | `_bind_tkinter_text` | **Verified** (`RealisticTkText` multiline index & ZWNJ selection replacement tests) | **Environment-blocked** (`test_real_tkinter_entry_and_text_widgets` skipped) | Container lacks `tkinter` & X11 `DISPLAY`. |\n| `customtkinter.CTkEntry` | `_unwrap_widget` (`_entry`) -> `_bind_tkinter_entry` | **Verified** (`MockCTkEntry` unwrapping, bind & unbind) | **Environment-blocked** | `customtkinter` not installed in container. |\n| `customtkinter.CTkTextbox` | `_unwrap_widget` (`_textbox`) -> `_bind_tkinter_text` | **Verified** (`test_customtkinter_textbox_unwrap_and_unbind`) | **Environment-blocked** | `customtkinter` not installed in container. |\n| Qt `QLineEdit` (`PyQt5/6`, `PySide2/6`) | `_bind_qt_line_edit` (`textEdited`, UTF-16 <-> Python indices, `setSelection`+`insert`) | **Verified** (`UndoableMockQLineEdit`, `MockQLineEdit`, `DeletedQtWidget`, `MockQShortcut`) | **Environment-blocked** (`test_real_qt_offscreen_widgets` skipped) | `PySide6`/`PyQt6`/`PySide2`/`PyQt5` not installed; offscreen harness ready (`QT_QPA_PLATFORM=offscreen`). |\n| Qt `QTextEdit` | `_bind_qt_text_edit` (`textChanged`, `toPlainText`, `QTextCursor.beginEditBlock`) | **Verified** (`MockQTextEdit` UTF-16 emoji & undo-block tests) | **Environment-blocked** (`test_real_qt_offscreen_widgets` skipped) | `PySide6`/`PyQt6`/`PySide2`/`PyQt5` not installed in container. |\n| Qt `QPlainTextEdit` | `_bind_qt_text_edit` (`textChanged`, `toPlainText`, `QTextCursor.beginEditBlock`) | **Verified** (`MockQPlainTextEdit` roundtrip & unbind tests) | **Environment-blocked** (`test_real_qt_offscreen_widgets` skipped) | `PySide6`/`PyQt6`/`PySide2`/`PyQt5` not installed in container. |\n\n---\n\n## 5. Lifecycle, Shortcut, Cursor & Selection Hardening\n\n- **Tkinter Event Filtering (`_should_ignore_tk_event`):** Ignores non-mutating keys (`Tab`, `ISO_Left_Tab`, `Return`, `KP_Enter`, `Escape`, `Insert`, `F1`–`F24`, keypad navigation, `XF86*` multimedia/system keys) and OS IME/layout switches (`Multi_key`, `Mode_switch`, `ISO_Next_Group`, `ISO_Prev_Group`, `Execute`, `Help`, `Select`). Ignores `Alt`/`Meta` (`state & 0x20008`) and `Control` (`state & 0x0004`) except paste/cut (`v`, `V`, `x`, `X`), while keeping `Shift`, `CapsLock` (`0x0002`), and `NumLock` (`0x0010`) active.\n- **CustomTkinter Unwrapping (`_unwrap_widget`):** Shared across `bind_persian_input()` and `unbind_persian_input()` for both `_entry` (`CTkEntry`) and `_textbox` (`CTkTextbox`) with visited-set loop safety.\n- **Selection Preservation:** No-op events leave selections intact; when formatting mutates text on real widgets, Tkinter applies minimal common-prefix/suffix span replacement and `QLineEdit`/`QTextEdit`/`QPlainTextEdit` apply minimal diffs with undo-block grouping (`setSelection`+`insert` / `beginEditBlock`+`endEditBlock`). `Shift+Space` replaces any active selection with ZWNJ (`\\u200C`).\n- **Qt Shortcut Lifecycle:** `unbind_persian_input()` disables and disconnects `_parsikit_qt_shortcut`, calls `setParent(None)` and `deleteLater()` when exposed by Qt bindings, and wraps C++ teardown calls in `(TypeError, RuntimeError)` guards so destroyed widgets never crash repeated unbinds.\n\n---\n\n## 6. Security & Regression Test Summary\n\n- **`tests/security/test_masking.py`:** Covers `_validate_mask_char` rejections, short/overlong/junk non-exposure across `mask_mobile`, `mask_card`, `mask_national_code`, `mask_email`, `\"0912345678\"` / `\"912345678\"` full-masking (`MASK-H01`), 12–19 char `Sheba` non-leakage (`MASK-H02`), `_mask_landline` 10-digit vs 11-digit rules, `strict=False` `.masked` non-leakage, and domain-model exception redaction.\n- **`tests/regression/test_v331_regressions.py`:** Updated `test_regression_exception_privacy_masking` to align with `MASK-H01` (`\"**********\"` instead of `\"0912***678\"`).\n- **`tests/regression/test_gui_masking_regressions.py`:** Regressions for `GUI-001`–`GUI-007`, `GUI-H01` (Alt/IME preservation of selection), `MASK-001`–`MASK-007`, and `MASK-H01`–`MASK-H02`.\n- **`tests/unit/test_gui.py` & `tests/integration/test_gui_integration.py`:** Covers config validation, cursor dual-edit and structured `sheba` prefixing, UTF-16 emoji offsets, undo preservation, `CTkEntry`/`CTkTextbox` bind/unbind, Alt/CapsLock/NumLock filtering, `QShortcut` cleanup, and gated real-Tkinter + `QT_QPA_PLATFORM=offscreen` real-Qt tests.\n\n---\n\n## 7. Benchmark Methodology, Results & Baseline Notes\n\n- **Methodology:** High-resolution `time.perf_counter_ns()` timing after deterministic warmups (`gui_benchmark.py`: `warmup=200`, `rounds=7`, `iterations=2,000`; `masking_benchmark.py`: `warmup=300`, `rounds=7`, `iterations=5,000`). Both scripts emit deterministic `--json` output and human-readable tables.\n- **Baseline Notes (`BENCH-H01`):** No standalone `3.3.3` git history exists in this workspace snapshot (`.git` absent), so no fabricated before/after percentage deltas are reported. Instead, `benchmarks/gui_benchmark.py` clearly separates **pure helper microbenchmarks** (`results`: `2.35 µs`–`158.01 µs`) from **simulated widget-adapter dispatch overhead** (`widget_simulation_results`: `sim_tk_ignored_nav_event=0.50 µs`, `sim_tk_entry_card_roundtrip=19.86 µs`, `sim_qt_line_edit_emoji_signal=20.18 µs`), and `benchmarks/masking_benchmark.py` explicitly benchmarks `mask_mobile_invalid_10_digit` (`11.65 µs`). Exact tables are recorded in `docs/development/GUI_MASKING_UPGRADE_3.3.4.md` (Section 4.2).\n\n---\n\n## 8. Benchmark & Verification Limitations\n\n1. **Simulated Widget Dispatch:** Because `tkinter`, `customtkinter`, and Qt (`PySide6`/`PyQt6`/`PySide2`/`PyQt5`) are absent in the container, `widget_simulation_results` measure Python adapter dispatch overhead on realistic in-memory mock widgets rather than C/Tk/Qt event-loop IPC latency.\n2. **gVisor Container Environment:** Measurements reflect `Linux-4.19.0-gvisor-x86_64` virtualization and are self-consistent within the snapshot rather than directly comparable to bare-metal hardware.\n3. **Python 3.10 Binary in Container:** `/usr/bin/python3.10` in this container fails at process startup due to an OS `libexpat` symbol mismatch (`XML_SetHashSalt16Bytes`), whereas `python3` (`3.11.2`) runs normally; CI runs across `[\"3.10\", \"3.11\", \"3.12\", \"3.13\"]`.\n\n---\n\n## 9. Four-Language Documentation Synchronization Summary\n\nFull inventory is captured in `docs/development/DOCUMENTATION_AUDIT_3.3.4.md`:\n- **Root READMEs (`README.md`, `README.fa.md`, `README.fa-AF.md`, `README.tg.md`):** Added missing `bind_persian_input` GUI section to `README.tg.md`; synchronized optional external GUI toolkit notes and conservative invalid-input masking notes across all four editions while preserving `__version__ = \"3.3.3\"`.\n- **`CHANGELOG.md`:** Added `## [Unreleased]` summarizing GUI hardening, conservative masking, tests, benchmarks, and 4-language documentation sync without changing `parsikit/__init__.py` version.\n- **Canonical Docs (`docs/{en,fa,fa-AF,tg}/`):** Synchronized `installation.md`, `troubleshooting.md`, `faq.md`, `api/dev_and_gui.md`, `api/text.md`, `api/models.md`, `api/extraction.md`, `api/reshaper.md`, `guides/gui_integration.md`, `guides/forms_and_security.md`, and `tutorials/text_processing.md` across all four languages.\n\n---\n\n## 10. Documentation Audit & Consistency Check Results\n\n`python3 scripts/validate_docs.py` verified:\n- **4** root READMEs (`en`, `fa`, `fa-AF`, `tg`) with cross-links, `bind_persian_input`, `mask_mobile`, and `3.3.3` badge.\n- **100** localized pages (`25` canonical pages × `4` languages) with script checks (Cyrillic for `tg`, Perso-Arabic for `fa`/`fa-AF`) and zero draft placeholders.\n- **243** internal Markdown links resolved with **0 broken links**.\n- **Anti-regression semantic rules:** Zero stale `3.3.2` claims in `installation.md`, `troubleshooting.md`, `faq.md`, `guides/forms_and_security.md`, and `api/reshaper.md`; zero banned GUI claims (`digit_style=\"auto\"`, `input_type=\"card\"`, `input_type=\"mobile\"`, `enable_shortcuts: bool = True`); all 5 supported `input_type` values + `CTkTextbox` documented; no deprecated `\"0912***678\"` leak claim; masking tutorial parity across all 4 languages.\n\n---\n\n## 11. Files Modified & Added\n\n- **Core Code:** `parsikit/gui.py`, `parsikit/text.py`, `parsikit/models.py`, `parsikit/extraction/iranian.py`\n- **Tests:** `tests/unit/test_gui.py`, `tests/unit/test_text.py`, `tests/security/test_masking.py`, `tests/integration/test_gui_integration.py`, `tests/regression/test_gui_masking_regressions.py`, `tests/regression/test_v331_regressions.py`\n- **Benchmarks & Scripts:** `benchmarks/gui_benchmark.py`, `benchmarks/masking_benchmark.py`, `scripts/validate_docs.py`\n- **Documentation (`4` Languages + Root):** `README.md`, `README.fa.md`, `README.fa-AF.md`, `README.tg.md`, `CHANGELOG.md`, and under `docs/{en,fa,fa-AF,tg}/`: `installation.md`, `troubleshooting.md`, `faq.md`, `api/dev_and_gui.md`, `api/text.md`, `api/models.md`, `api/extraction.md`, `api/reshaper.md`, `guides/gui_integration.md`, `guides/forms_and_security.md`, `tutorials/text_processing.md`\n- **Engineering Reports:** `docs/development/AUDIT_GUI_MASKING_3.3.4.md`, `docs/development/DOCUMENTATION_AUDIT_3.3.4.md`, `docs/development/GUI_MASKING_UPGRADE_3.3.4.md`, `docs/development/GUI_MASKING_HARDENING_3.3.4.md`\n\n---\n\n## 12. Remaining Known Limitations / Out-of-Scope Items\n\n- **Not Modified (Per Scope):** NLP features, Calendar engine upgrade (`parsikit/calendar/`), PyPI publishing, and `parsikit/__init__.py` `__version__` (`\"3.3.3\"`).\n- **Non-Email `@`-less Strings (`mask_email`):** `\"not-an-email\"` intentionally returns trimmed `\"not-an-email\"` per existing unit/security contracts (`test_text.py`, `test_security.py`), explicitly documented as display/log redaction rather than cryptographic anonymization.\n- **Unverified in Live OS GUI Event Loop Inside Container:** Live C-level Tkinter/CustomTkinter and Qt (`PySide6`/`PyQt6`/`PySide2`/`PyQt5`) widget rendering and OS IME hardware loops require a local desktop or CI matrix with those optional packages installed.\n\n---\n\n## 13. Verification Commands & Exact Environment Breakdown\n\n| Command / Suite | Passed | Failed | Skipped | Environment-Blocked / Not Executed | Notes |\n|---|---:|---:|---:|---|---|\n| `python3 -m unittest discover -s tests -v` | 294 | 0 | 11 | `9` `test_pydantic` (`pydantic` absent), `1` `test_real_tkinter_entry_and_text_widgets` (`tkinter`/`DISPLAY` absent), `1` `test_real_qt_offscreen_widgets` (`PySide6`/`PyQt6`/`PySide2`/`PyQt5` absent) | Total `305` tests discovered (`0.50s`–`0.58s`). |\n| `python3 test.py` | 23 | 0 | 0 | — | Legacy regression suite (`0.007s`). |\n| `python3 scripts/validate_docs.py` | Pass | 0 | 0 | — | `4` READMEs, `100` localized pages, `243` links, semantic checks. |\n| `python3 -m compileall -q parsikit benchmarks tests` | Pass | 0 | 0 | — | Exit code `0`. |\n| `python3 examples/*.py` (`5` scripts) | 5 | 0 | 0 | — | All 5 demos exited `0`. |\n| `python3 benchmarks/gui_benchmark.py --json` | Pass | 0 | 0 | — | Pure + simulated dispatch suites completed. |\n| `python3 benchmarks/masking_benchmark.py --json` | Pass | 0 | 0 | — | All 11 masking cases completed. |\n| `pytest` CLI | — | — | — | Not installed in container | Covered equivalently via `unittest discover` (and configured in `.github/workflows/ci.yml`). |\n| `/usr/bin/python3.10` | — | — | — | Environment-blocked | OS `libexpat` symbol mismatch (`XML_SetHashSalt16Bytes`) prevents Python 3.10 binary startup in this container. |\n\n---\n\n## 14. Release-Readiness Verdict\n\n**Conditional Go for 3.3.4 Code & Documentation Merge; Desktop GUI Toolkit Smoke Check Recommended Pre-Tag.**  \nAll core Python 3.10+ logic, masking security policies, mock-simulated widget adapter harnesses, unit/security/regression suites (`294` active + `23` legacy = `317` passing checks), benchmarks, and four-language documentation (`100` pages, `243` links) pass cleanly in `Python 3.11.2`. Before tagging `3.3.4` on PyPI, run the existing `tests/integration/test_gui_integration.py` (including `test_real_tkinter_entry_and_text_widgets` and `QT_QPA_PLATFORM=offscreen` `test_real_qt_offscreen_widgets`) plus Pydantic v2 tests in an environment with `pydantic>=2.0`, `tkinter`, and `PySide6`/`PyQt6` installed, and bump `__version__` only when ready to cut the release.\n",
    "headings": [
      {
        "id": "engineering-hardening-verification-report-parsikit-3-3-4-gui-masking-4-language-docs",
        "text": "Engineering Hardening & Verification Report: ParsiKit 3.3.4 — GUI, Masking & 4-Language Docs",
        "level": 1
      },
      {
        "id": "1-executive-summary",
        "text": "1. Executive Summary",
        "level": 2
      },
      {
        "id": "2-updated-issue-list-resolution-status",
        "text": "2. Updated Issue List & Resolution Status",
        "level": 2
      },
      {
        "id": "3-mobile-masking-security-policy-rationale",
        "text": "3. Mobile Masking Security Policy & Rationale",
        "level": 2
      },
      {
        "id": "4-gui-toolkit-compatibility-matrix",
        "text": "4. GUI Toolkit Compatibility Matrix",
        "level": 2
      },
      {
        "id": "5-lifecycle-shortcut-cursor-selection-hardening",
        "text": "5. Lifecycle, Shortcut, Cursor & Selection Hardening",
        "level": 2
      },
      {
        "id": "6-security-regression-test-summary",
        "text": "6. Security & Regression Test Summary",
        "level": 2
      },
      {
        "id": "7-benchmark-methodology-results-baseline-notes",
        "text": "7. Benchmark Methodology, Results & Baseline Notes",
        "level": 2
      },
      {
        "id": "8-benchmark-verification-limitations",
        "text": "8. Benchmark & Verification Limitations",
        "level": 2
      },
      {
        "id": "9-four-language-documentation-synchronization-summary",
        "text": "9. Four-Language Documentation Synchronization Summary",
        "level": 2
      },
      {
        "id": "10-documentation-audit-consistency-check-results",
        "text": "10. Documentation Audit & Consistency Check Results",
        "level": 2
      },
      {
        "id": "11-files-modified-added",
        "text": "11. Files Modified & Added",
        "level": 2
      },
      {
        "id": "12-remaining-known-limitations-out-of-scope-items",
        "text": "12. Remaining Known Limitations / Out-of-Scope Items",
        "level": 2
      },
      {
        "id": "13-verification-commands-exact-environment-breakdown",
        "text": "13. Verification Commands & Exact Environment Breakdown",
        "level": 2
      },
      {
        "id": "14-release-readiness-verdict",
        "text": "14. Release-Readiness Verdict",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/development/GUI_MASKING_HARDENING_3.3.4.md",
    "counterparts": {}
  },
  {
    "id": "en-development-GUI_MASKING_UPGRADE_3.3.4",
    "slug": "development/GUI_MASKING_UPGRADE_3.3.4",
    "lang": "en",
    "category": "development",
    "title": "Engineering Upgrade Report: ParsiKit 3.3.4 — GUI & Masking Systems",
    "summary": "Scope: Deep engineering audit, upgrade, and hardening of parsikit/gui.py, text masking (parsikit/text.py), domain model exception/masking integration (parsikit/models.py), extraction masking helpers (parsikit/extraction/",
    "content": "# Engineering Upgrade Report: ParsiKit 3.3.4 — GUI & Masking Systems\n\n**Scope:** Deep engineering audit, upgrade, and hardening of `parsikit/gui.py`, text masking (`parsikit/text.py`), domain model exception/masking integration (`parsikit/models.py`), extraction masking helpers (`parsikit/extraction/iranian.py`), test suites, benchmarks, and four-language documentation (`en`, `fa`, `fa-AF`, `tg`).  \n**Baseline Package Version:** `3.3.3` (`parsikit/__init__.py:__version__`, kept unchanged per task scope); zero mandatory external dependencies; public exports in `parsikit/__init__.py` preserved unchanged.  \n**Superseded / Final Metrics:** Final email domain/control-char hardening (`MASK-R01`, `MASK-R02`), Qt cursor refinement (`GUI-R01`), expanded `309`-test suite (`298` passed, `11` skipped), fresh benchmark medians, and full 5-README / 100-page documentation reconciliation (`DOC-R01`) are recorded in `docs/development/FINAL_REMEDIATION_REPORT_3.3.4.md`.\n\n---\n\n## 1. Executive Summary\n\nAll 18 initial issues (`GUI-001`–`GUI-009`, `MASK-001`–`MASK-007`, `DOC-001`) and all 6 verification-pass hardening issues (`MASK-H01`, `MASK-H02`, `GUI-H01`, `GUI-H02`, `DOC-H01`, `BENCH-H01`) documented in `docs/development/AUDIT_GUI_MASKING_3.3.4.md` have been resolved cleanly without introducing third-party dependencies.\n\n- **GUI (`parsikit/gui.py`)**: Separated into internal responsibilities (widget/unwrapping & lifecycle detection, precomputed formatters, live-typing smart spacing, cursor & UTF-16 offset engine, config validation, and Tkinter/CustomTkinter/Qt adapters). Supports `tk.Entry`, `tk.Text`, `ctk.CTkEntry` (`_entry`), `ctk.CTkTextbox` (`_textbox`), `QLineEdit`, `QTextEdit`, and `QPlainTextEdit`, with Alt/IME/XF86 shortcut filtering and Qt `QShortcut` parent detachment on unbind.\n- **Masking (`parsikit/text.py`, `parsikit/models.py`, `parsikit/extraction/iranian.py`)**: Centralized strict `mask_char` validation, eliminated partial/full-digit leaks on short/malformed/whitespace inputs, removed the legacy 10-digit invalid mobile partial-exposure exception (`mask_mobile(\"0912345678\") == \"**********\"`), tightened `Sheba` edge-keeping to `>= 20` characters and `_mask_landline` edge-keeping to exact `11`-digit numbers, removed `< 6`-digit masking bypasses in domain model exceptions, and hardened `strict=False` `.masked` properties.\n- **Documentation (`en`, `fa`, `fa-AF`, `tg`)**: Synchronized root `README*.md`, `CHANGELOG.md` (`[Unreleased]`), `docs/{en,fa,fa-AF,tg}/*` (100 localized pages), and semantic/anti-regression rules in `scripts/validate_docs.py`.\n\n---\n\n## 2. GUI System Engineering (`parsikit/gui.py`)\n\n### 2.1 Architecture Separation\nWithout introducing heavy class hierarchies, `parsikit/gui.py` separates:\n1. **Lifecycle & Widget Detection**: `_unwrap_widget`, `_is_tk_text_widget`, `_is_tk_entry_widget`, `_is_qt_line_edit`, `_is_qt_text_edit`, `_get_tk_lifecycle_errors`.\n2. **Precomputed Tables & Formatters**: Module-level `_TO_ENGLISH`, `_ARABIC_CHAR_NORM`, `_format_national_code`, `_format_card_number`, `_format_postal_code`, `_format_sheba`, `_format_text_default`.\n3. **Live-Typing Pipeline**: `_apply_live_smart_spacing` and `_build_pipeline_formatter`.\n4. **Cursor, Selection & UTF-16 Engine**: `_py_to_utf16_index`, `_utf16_to_py_index`, `_compute_structured_cursor_pos`, `_compute_text_cursor_pos`, `_compute_minimal_diff`.\n5. **Configuration Validation**: `_validate_bind_config` validates `input_type`, `digit_style` (`None, \"persian\", \"english\", \"native\", \"none\"`), `smart_spacing`, `enable_shortcuts`, and `snippets`.\n6. **Toolkit Adapters & Cleanup**: `_bind_tkinter_entry`, `_bind_tkinter_text`, `_bind_qt_line_edit`, `_bind_qt_text_edit`, `_attach_qt_zwnj_shortcut`, `unbind_persian_input`.\n\n### 2.2 Key Defects Resolved\n- **`GUI-001` (Callback Coexistence & Cleanup)**: `_tk_safe_bind()` uses `add=\"+\"` when supported so application `<KeyRelease>` and `<Shift-space>` callbacks remain active, falling back cleanly for minimal 2-arg mocks. `unbind_persian_input()` unwraps `CTkEntry`/`CTkTextbox`, marks widget binding state inactive first, and unbinds only ParsiKit-managed binding IDs, catching specific lifecycle exceptions (`AttributeError`, `RuntimeError`, `ValueError`, `tkinter.TclError`).\n- **`GUI-002` & `GUI-H01` (Navigation, Alt/IME Shortcut Filtering, & `CTkTextbox`)**: `_should_ignore_tk_event()` ignores `Tab`, `ISO_Left_Tab`, `Return`, `KP_Enter`, `Escape`, `Insert`, `F1`–`F24`, keypad navigation, `XF86*`, OS IME/layout switches (`Multi_key`, `Mode_switch`, `ISO_Next_Group`, `ISO_Prev_Group`), Alt chords (`0x20008`), and Control chords except paste/cut (`v`, `V`, `x`, `X`), while keeping `Shift`, `CapsLock`, and `NumLock` typing working normally. `_unwrap_widget()` unwraps `_entry` (`CTkEntry`) and `_textbox` (`CTkTextbox`) in both bind and unbind paths.\n- **`GUI-003` (Live `smart_spacing=True`)**: `_apply_live_smart_spacing()` processes line by line and preserves active leading/trailing single typing spaces so typing `\"سلام \"` or `\"می \"` never eats the user's spacebar input.\n- **`GUI-004` & `GUI-005` (`_format_sheba` & Structured Cursor)**: `_format_sheba()` preserves partial `\"I\"` and `\"IR\"` typing while continuing to auto-prepend `\"IR\"` for bare digits. `_compute_structured_cursor_pos()` counts only surviving semantic characters (ignoring stripped junk letters before the cursor and accounting for auto-inserted `\"IR\"` prefixes).\n- **`GUI-006` (`_compute_text_cursor_pos`)**: Uses `difflib.SequenceMatcher(..., autojunk=False).get_opcodes()` so edits occurring after the cursor never shift the cursor position even when simultaneous normalization occurs before the cursor.\n- **`GUI-007` & `GUI-H02` (Qt UTF-16, Undo Stack, & Shortcut Cleanup)**: Translates Qt UTF-16 code-unit positions to/from Python Unicode code points (fixing surrogate-pair emoji offsets like `\"😀\"`), uses `setSelection()` + `insert()` (on `QLineEdit`) and `QTextCursor.beginEditBlock()` + minimal-diff `insertText()` (on `QTextEdit`/`QPlainTextEdit`) to preserve Qt undo history, detaches `QShortcut` C++ parent (`setParent(None)` / `deleteLater()`) in `unbind_persian_input()`, and catches deleted C++ wrapper `(TypeError, RuntimeError)`.\n\n---\n\n## 3. Masking Policy & Security Hardening\n\n### 3.1 Text Masking (`parsikit/text.py`)\n- **`_validate_mask_char()`**: Rejects non-string values, empty or multi-character strings, whitespace, control/invisible Unicode format characters (category `\"C*\"`), and digits (`0-9`, `۰-۹`, `٠-٩`) with `ValueError`.\n- **Empty & Whitespace Inputs**: Whitespace-only inputs normalize to `\"\"` across `mask_mobile`, `mask_card`, `mask_national_code`, and `mask_email`. Non-string falsy `mask_email(None)` returns `\"\"` instead of `None`.\n- **`mask_mobile()` (`MASK-001` & `MASK-H01`)**: Masks only officially valid Iranian mobile formats accepted by `normalize_mobile` (`09XXXXXXXXX`, `+989XXXXXXXXX`, `00989XXXXXXXXX`, `989XXXXXXXXX`, `9XXXXXXXXX`) to `\"0912***6789\"`. Removed the legacy 10-digit `09...` partial-masking branch (`\"0912345678\"` -> `\"**********\"`), so all invalid, short, overlong, or malformed inputs receive bounded full masks (`_bounded_full_mask`).\n- **`mask_card()`**: Requires strict digit/separator (`-`, space) characters and exact length `16` for `\"XXXX-XX**-****-XXXX\"` formatting; all other inputs return bounded full masks (`\"6037\"` → `\"****\"`, `\"6037991122334455xyz\"` → `\"****************\"`).\n- **`mask_national_code()`**: Requires strict digit/separator characters and length `8..10` (zero-padding 8–9 digit valid regional codes, e.g. `\"10123458\"` → `\"001-****45-8\"`); `< 8`, `> 10`, or junk inputs return bounded full masks (`\"123456\"` → `\"******\"` instead of leaking plaintext).\n- **`mask_email()`**: Parses strictly for a single `@` with non-empty, whitespace-free username and valid domain labels (supporting subdomains and Unicode/IDN domains). Malformed `@` structures (`\"user@\"`, `\"@domain.com\"`, `\"a@b@c.com\"`, `\"ali @ gmail.com\"`, `\"a@b..c\"`) return `\"***@***\"` without `except Exception`. Plain `@`-less strings remain trimmed for backward compatibility (`\"not-an-email\"`), and all masking utilities are explicitly documented as display/logging redaction rather than cryptographic anonymization.\n\n### 3.2 Domain Models & Extraction (`parsikit/models.py`, `parsikit/extraction/iranian.py`)\n- Removed `if len(self._clean) >= 6 else self._raw` exception bypasses in `NationalCode`, `MobileNumber`, `FixedLine`, and `BankCard`.\n- Prevented `NationalCode(\"123\", strict=False).masked`, `MobileNumber(\"12345\", strict=False).masked`, and `BankCard(\"abc\", strict=False).masked` from leaking short/unmasked inputs.\n- Raised `Sheba.__init__` and `_mask_sheba` edge-keeping threshold to `>= 20` (with bounded full masks for shorter invalid inputs), restricted `_mask_landline` edge-keeping to exact `11`-digit numbers, masked invalid `VehiclePlate` structures in `InvalidPlateError`, and improved masking ratio for 6-digit bill IDs.\n\n---\n\n## 4. Verification & Benchmark Results\n\n### 4.1 Test & Validation Runs (`Python 3.11.2`)\n- **`python3 -m unittest discover -s tests -v`**: **305 tests ran, OK** (`294` passed, `11` skipped due to optional extras/display not installed in container: `9` Pydantic v2 schema tests, `1` real Tkinter test, `1` real Qt offscreen test).\n- **`python3 test.py`**: **23 tests ran, OK**.\n- **`python3 scripts/validate_docs.py`**: **Passed** (4 root READMEs, 4 languages, 100 localized pages, 243 internal links verified, semantic/anti-regression rules enforced, 0 errors).\n- **`python3 -m compileall -q parsikit benchmarks tests`**: Passed with exit code `0`.\n\n*(Environment note: `/usr/bin/python3.10` in this container image fails at dynamic link startup with an OS `expat` `XML_SetHashSalt16Bytes` symbol mismatch unrelated to ParsiKit; all source code adheres strictly to Python 3.10+ stdlib and syntax. See `docs/development/GUI_MASKING_HARDENING_3.3.4.md` for full environment breakdown.)*\n\n### 4.2 Benchmark Measurements (`Python 3.11.2`, `Linux-4.19.0-gvisor-x86_64`, `4 CPUs`)\n\n**`benchmarks/gui_benchmark.py`** (`warmup=200`, `rounds=7`, `iterations=2,000`, `time.perf_counter_ns()`):\n\n| Category & Benchmark | Median (µs) | Min (µs) | Max (µs) | Stdev (µs) | Throughput (ops/s) |\n|---|---:|---:|---:|---:|---:|\n| Pure: `format_card_number` | 4.65 | 4.06 | 5.71 | 0.75 | 215,012 |\n| Pure: `format_national_code` | 2.80 | 2.52 | 3.88 | 0.48 | 357,833 |\n| Pure: `format_postal_code` | 3.07 | 2.66 | 3.81 | 0.38 | 325,576 |\n| Pure: `format_sheba` | 9.84 | 8.60 | 11.08 | 0.86 | 101,673 |\n| Pure: `cursor_structured` | 7.85 | 7.26 | 9.10 | 0.66 | 127,358 |\n| Pure: `cursor_text_dual_edit` | 29.57 | 28.85 | 34.26 | 2.09 | 33,815 |\n| Pure: `utf16_roundtrip_emoji` | 2.35 | 2.32 | 2.39 | 0.03 | 425,818 |\n| Pure: `pipeline_text_default` | 34.90 | 31.21 | 41.76 | 3.84 | 28,655 |\n| Pure: `pipeline_text_smart_snippets_digits` | 158.01 | 153.20 | 175.21 | 9.42 | 6,329 |\n| Pure: `pipeline_card_number` | 18.36 | 17.69 | 22.40 | 1.60 | 54,464 |\n| Pure: `pipeline_sheba_bare_digits` | 29.72 | 29.56 | 30.66 | 0.47 | 33,643 |\n| Sim Widget: `sim_tk_ignored_nav_event` | 0.50 | 0.49 | 0.55 | 0.02 | 2,005,513 |\n| Sim Widget: `sim_tk_entry_card_roundtrip` | 19.86 | 19.55 | 20.42 | 0.33 | 50,348 |\n| Sim Widget: `sim_qt_line_edit_emoji_signal` | 20.18 | 19.72 | 21.67 | 0.65 | 49,549 |\n\n**`benchmarks/masking_benchmark.py`** (`warmup=300`, `rounds=7`, `iterations=5,000`, `time.perf_counter_ns()`):\n\n| Benchmark | Median (µs) | Min (µs) | Max (µs) | Stdev (µs) | Throughput (ops/s) |\n|---|---:|---:|---:|---:|---:|\n| `mask_mobile_valid` | 9.19 | 9.00 | 10.24 | 0.45 | 108,814 |\n| `mask_mobile_persian_intl` | 9.66 | 9.56 | 10.06 | 0.20 | 103,501 |\n| `mask_mobile_invalid_10_digit` | 11.65 | 11.48 | 15.32 | 1.40 | 85,811 |\n| `mask_mobile_malformed` | 10.05 | 9.67 | 14.53 | 1.85 | 99,486 |\n| `mask_card_valid` | 5.61 | 5.48 | 6.14 | 0.23 | 178,372 |\n| `mask_card_malformed` | 3.48 | 3.11 | 3.71 | 0.20 | 287,436 |\n| `mask_national_code_valid` | 4.57 | 4.18 | 7.09 | 1.02 | 219,071 |\n| `mask_national_code_8_digits` | 4.09 | 3.99 | 4.25 | 0.09 | 244,395 |\n| `mask_national_code_short` | 3.85 | 3.73 | 5.13 | 0.51 | 259,622 |\n| `mask_email_standard` | 3.96 | 3.89 | 4.08 | 0.07 | 252,461 |\n| `mask_email_malformed` | 1.14 | 1.11 | 1.17 | 0.02 | 873,801 |\n\n---\n\n## 5. Modified & Added Files\n\n- **Core Implementation:** `parsikit/gui.py`, `parsikit/text.py`, `parsikit/models.py`, `parsikit/extraction/iranian.py`\n- **Tests:** `tests/unit/test_gui.py`, `tests/unit/test_text.py`, `tests/security/test_masking.py`, `tests/integration/test_gui_integration.py`, `tests/regression/test_gui_masking_regressions.py`, `tests/regression/test_v331_regressions.py`\n- **Benchmarks & Validation:** `benchmarks/gui_benchmark.py`, `benchmarks/masking_benchmark.py`, `scripts/validate_docs.py`\n- **Documentation & Reports:** `README*.md`, `CHANGELOG.md`, `docs/{en,fa,fa-AF,tg}/*`, `docs/development/AUDIT_GUI_MASKING_3.3.4.md`, `docs/development/DOCUMENTATION_AUDIT_3.3.4.md`, `docs/development/GUI_MASKING_UPGRADE_3.3.4.md`, `docs/development/GUI_MASKING_HARDENING_3.3.4.md`\n",
    "headings": [
      {
        "id": "engineering-upgrade-report-parsikit-3-3-4-gui-masking-systems",
        "text": "Engineering Upgrade Report: ParsiKit 3.3.4 — GUI & Masking Systems",
        "level": 1
      },
      {
        "id": "1-executive-summary",
        "text": "1. Executive Summary",
        "level": 2
      },
      {
        "id": "2-gui-system-engineering-parsikit-gui-py",
        "text": "2. GUI System Engineering (parsikit/gui.py)",
        "level": 2
      },
      {
        "id": "2-1-architecture-separation",
        "text": "2.1 Architecture Separation",
        "level": 3
      },
      {
        "id": "2-2-key-defects-resolved",
        "text": "2.2 Key Defects Resolved",
        "level": 3
      },
      {
        "id": "3-masking-policy-security-hardening",
        "text": "3. Masking Policy & Security Hardening",
        "level": 2
      },
      {
        "id": "3-1-text-masking-parsikit-text-py",
        "text": "3.1 Text Masking (parsikit/text.py)",
        "level": 3
      },
      {
        "id": "3-2-domain-models-extraction-parsikit-models-py-parsikit-extraction-iranian-py",
        "text": "3.2 Domain Models & Extraction (parsikit/models.py, parsikit/extraction/iranian.py)",
        "level": 3
      },
      {
        "id": "4-verification-benchmark-results",
        "text": "4. Verification & Benchmark Results",
        "level": 2
      },
      {
        "id": "4-1-test-validation-runs-python-3-11-2",
        "text": "4.1 Test & Validation Runs (Python 3.11.2)",
        "level": 3
      },
      {
        "id": "4-2-benchmark-measurements-python-3-11-2-linux-4-19-0-gvisor-x8664-4-cpus",
        "text": "4.2 Benchmark Measurements (Python 3.11.2, Linux-4.19.0-gvisor-x8664, 4 CPUs)",
        "level": 3
      },
      {
        "id": "5-modified-added-files",
        "text": "5. Modified & Added Files",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/development/GUI_MASKING_UPGRADE_3.3.4.md",
    "counterparts": {}
  },
  {
    "id": "en-development-RELEASE_AUDIT_3.3.2",
    "slug": "development/RELEASE_AUDIT_3.3.2",
    "lang": "en",
    "category": "development",
    "title": "ParsiKit v3.3.2 — Final Release Readiness Audit Report",
    "summary": "Package Name: parsikit",
    "content": "# ParsiKit v3.3.2 — Final Release Readiness Audit Report\n\n**Package Name:** `parsikit`  \n**Target Version:** `3.3.2` (Maintenance Release from `3.3.1`)  \n**Author & Maintainer:** Ali Kamrani (`MRThugh`)  \n**Audit Date:** 2026-12-11  \n**Container Environment:** Linux x86_64 (`Python 3.10.12`, `Python 3.11.2`; `Python 3.12` and `Python 3.13` unavailable locally)\n\n---\n\n## A. Executive Summary\n\nThis release audit records all code, packaging, documentation, and verification checks performed for **ParsiKit v3.3.2**.\n\nAll local engineering changes, four-language documentation alignment, wheel/source builds, `twine check`, isolated wheel installation, examples, and Python `3.10.12` / `3.11.2` test matrices (both zero-dependency and with Pydantic `2.14.4`) passed without errors. However, **Python 3.13** (a required matrix target) and **Python 3.12** are not installed in this container and could not be executed locally. Per release gate rules forbidding a ready verdict when any required check remains unverified, the final status is **`BLOCKED`** pending CI execution on Python 3.12 and 3.13.\n\n---\n\n## B. Complete Record of Changes Made\n\n### 1. Core Library Fixes (`parsikit/`)\n- **`parsikit/__init__.py`**: Updated `__version__ = \"3.3.2\"`.\n- **`parsikit/models.py`**:\n  - Replaced `core_schema.general_plain_validator_function(cls._validate_pydantic)` with `core_schema.no_info_plain_validator_function(cls._validate_pydantic)` inside `PydanticValidationMixin.__get_pydantic_core_schema__`, resolving the Pydantic v2 `TypeError` (`takes 2 positional arguments but 3 were given`).\n  - Replaced unvalidated `json_schema=core_schema.str_schema()` with `core_schema.no_info_after_validator_function(cls._validate_pydantic, core_schema.str_schema())` so `model_validate_json()` and `TypeAdapter.validate_json()` validate and instantiate domain models instead of returning raw `str`.\n  - Updated `_validate_pydantic` to reject non-string, non-model inputs (`None`, `bool`, `int`, `list`, `dict`) with `ValueError` instead of coercing them via `str(v)`.\n  - Aligned `NationalCode.__init__`, `BankCard.__init__`, and `Sheba.__init__` strict validation to evaluate `is_valid_*` against `self._raw` rather than pre-stripped `self._clean`.\n  - Masked invalid phone digits in `FixedLine.__init__` `ValidationError` messages via `mask_mobile`.\n  - Returned `NotImplemented` for non-`(str, StringLikeMixin)` operands in `StringLikeMixin` comparisons (`__eq__`, `__lt__`, `__le__`, `__gt__`, `__ge__`).\n- **`parsikit/gui.py`**: Fixed `_format_postal_code` Arabic-Indic translation string (`'89'` -> `'٨٩'`).\n- **`parsikit/dev.py`**: Fixed `pretty_print()` dict opening brace (`{}` -> `{`) and added `Has Persian Digits` output row in `debug_text()`.\n- **`parsikit/text.py`**: Restricted `_PREFIX_PATTERNS` / `_SUFFIX_PATTERNS` whitespace matching from `[\\s\\u200C]+` to `[ \\t\\xa0\\u200C]+` so newlines around affixes are preserved, and normalized Arabic `ي`/`ى`/`ك` and `یک‌صد` in `words_to_number()`.\n- **`parsikit/datetime.py`**: Enforced exact per-month day bounds in `gregorian_to_jalali` and `jalali_to_gregorian` (Gregorian and Jalali leap years), and preserved `dt.tzinfo` for default `reference=None` in `humanize_relative_time`.\n- **`parsikit/validators.py`**: Normalized Arabic `ي`/`ك` in `parse_plate()` and guarded `detect()` against non-`str` inputs.\n- **`parsikit/currency.py`**: Imported `Any` from `typing` for runtime `typing.get_type_hints(add_tax_and_toll)` and validated non-negative `tax_rate` and `annual_interest_rate`.\n\n### 2. Tests (`tests/` & `test.py`)\n- **`tests/unit/test_pydantic.py`**: Added 10 test methods (with subtests across all 7 domain models: `PersianText`, `NationalCode`, `MobileNumber`, `FixedLine`, `BankCard`, `Sheba`, `VehiclePlate`) covering `BaseModel`, `TypeAdapter`, `Optional`, JSON roundtrips, `model_json_schema()`, invalid/empty/whitespace inputs, Python & JSON type mismatches, masked error messages, and zero-dependency `pydantic_core` fallback.\n- **`tests/regression/test_v332_regressions.py`**: Added 11 regression tests covering all v3.3.2 library fixes.\n- **`tests/unit/test_dev.py` & `tests/unit/test_validators.py`**: Expanded tests for `pretty_print`, `persian_repr`, `validate_batch`, `pformat`, bill/payment extraction, corporate IDs, mobile operators, and `normalize_landline`.\n- **`test.py`**: Updated header reference to version `3.3.2`.\n\n### 3. Packaging, Metadata & CI (`pyproject.toml`, `setup.py`, `MANIFEST.in`, `.github/workflows/ci.yml`, `CHANGELOG.md`)\n- **`pyproject.toml`**: Synchronized `version = \"3.3.2\"`, updated Python `3.10`–`3.13` classifiers, declared `[project.optional-dependencies] pydantic = [\"pydantic>=2.0\"]`.\n- **`setup.py`**: Synchronized `version=\"3.3.2\"`, added `license=\"MIT\"`, updated Python `3.10`–`3.13` classifiers.\n- **`MANIFEST.in`**: Included `README.fa-AF.md` and `README.tg.md`, and explicitly excluded `.pytest_cache`, `.coverage`, `*.zip`, `*.tar.gz`, and `*.whl` in addition to `tests/`, `docs/`, `examples/`, `__pycache__/`, `*.py[cod]`, `.env*`, `.gitignore`, and `*.log`.\n- **`.github/workflows/ci.yml`**: Added explicit Pydantic v2 CI test step (`pytest -v tests/unit/test_pydantic.py tests/regression/test_v332_regressions.py`) and `python -m twine check dist/*`.\n- **`CHANGELOG.md`**: Added `## [3.3.2] - 2026-12-11` section while preserving historical `3.3.1` and earlier entries untouched.\n\n### 4. Documentation (`README*.md`, `docs/`, `scripts/validate_docs.py`)\n- Updated version references from `3.3.1` to `3.3.2` across `README.md`, `README.fa.md`, `README.fa-AF.md`, `README.tg.md`, `docs/README.md`, `docs/development/{architecture,contributing,release-process,testing}.md`, localized `docs/{en,fa,fa-AF,tg}/` pages, and `scripts/validate_docs.py`.\n- Added `Release Audit 3.3.2` link row in `docs/README.md` while keeping historical `Release Audit 3.3.1` (`docs/development/final-release-audit-3.3.1.md`) intact.\n- Corrected domain model API snippets across all 4 languages (`en`, `fa`, `fa-AF`, `tg`) in `quickstart.md`, `api/models.md`, `tutorials/models.md`, `guides/forms_and_security.md`, and `guides/web_backends.md` (`to_national()`, `to_international()`, `.bank`, `PersianText`, `VehiclePlate`, `FixedLine`, and `humanize_relative_time` `datetime` argument).\n\n---\n\n## C. Packaging Metadata, License & Source Archive Investigation\n\n### 1. MIT License & SPDX Migration Review\n- **`pyproject.toml` (`requires = [\"setuptools>=61.0.0\", \"wheel\"]`)** uses `license = { text = \"MIT\" }` and classifier `\"License :: OSI Approved :: MIT License\"`.\n- Under `setuptools 84.2.1`, building emits deprecation warnings recommending PEP 639 (`license = \"MIT\"` and `license-files = [\"LICENSE\"]`, available only on `setuptools>=77.0.0`, removal scheduled for 2027-02-18).\n- **Decision**: Retained `license = { text = \"MIT\" }` in `pyproject.toml` and added `license=\"MIT\"` in `setup.py` rather than migrating to PEP 639 SPDX string syntax. Migrating `project.license` to a bare `\"MIT\"` string breaks `setuptools` versions `61.0.0` through `76.x` (still explicitly declared in `[build-system] requires` and commonly shipped in Python 3.10/3.11 OS packages for `--no-build-isolation` and legacy `setup.py` workflows). `twine check` (`7.0.0`) confirms `PASSED` with `License: MIT` and `License-File: LICENSE` in `METADATA` (`Metadata-Version: 2.4`).\n\n### 2. Version Declaration Audit\n- Active package declarations are consistent at `3.3.2`:\n  - `parsikit/__init__.py`: `__version__ = \"3.3.2\"`\n  - `pyproject.toml`: `version = \"3.3.2\"`\n  - `setup.py`: `version=\"3.3.2\"`\n- `package.json` (`\"version\": \"3.3.1\"`) belongs to the pre-existing workspace Node server (`server.js`) rather than the Python distribution and was intentionally left untouched.\n\n### 3. `parsikit-3.3.1-release.zip` & Source Archive Hygiene\n- **Why `parsikit-3.3.1-release.zip` exists**: Inspection (`unzip -l`) shows it is a 103-file (165 KB) historical v3.3.1 repository snapshot timestamped `2026-10-10` (containing `parsikit/`, `docs/`, `examples/`, `server.js`, `package.json`, `README.md`, etc.) bundled in the imported workspace archive. It was retained untouched as a historical artifact.\n- **Exclusion verification**: Verified via `tar -ztvf dist/parsikit-3.3.2.tar.gz` and `unzip -l dist/parsikit-3.3.2-py3-none-any.whl` that `parsikit-3.3.1-release.zip`, `tests/`, `docs/`, `examples/`, `__pycache__/`, `.pytest_cache/`, `.coverage`, `.env*`, and `.gitignore` are strictly excluded from both the sdist and wheel. Explicit exclusions (`exclude *.zip`, `*.tar.gz`, `*.whl`, `.coverage`, `global-exclude .pytest_cache`) were added to `MANIFEST.in`.\n\n---\n\n## D. Commands Executed & Observed Results\n\n| Check | Command | Result |\n|---|---|---|\n| Local Python discovery | `which -a python3 python3.10 python3.11 python3.12 python3.13` | `3.10.12` and `3.11.2` present; `3.12` and `3.13` absent |\n| Bytecode compilation | `python3 -m compileall -q parsikit` | Exit 0 |\n| Legacy test suite (Py 3.11, zero-dep) | `python3 test.py` | **23 ran, 23 passed, 0 failed, 0 skipped** |\n| Modular suite (Py 3.11, zero-dep `unittest`) | `python3 -m unittest discover -s tests` | **206 ran, 197 passed, 0 failed, 9 skipped** (Pydantic absent); 55 subtests passed |\n| Modular suite (Py 3.10, zero-dep `unittest`) | `python3.10 -m unittest discover -s tests` | **206 ran, 197 passed, 0 failed, 9 skipped** (Pydantic absent); 55 subtests passed |\n| Full pytest + Pydantic 2.14.4 (Py 3.11) | `/tmp/dev-venv/bin/pytest -v --cov=parsikit --cov-report=term-missing tests` | **206 passed, 55 subtests passed, 0 failed, 0 skipped** (90% total coverage) |\n| Full pytest + Pydantic 2.14.4 (Py 3.10) | `/tmp/dev-venv-310/bin/pytest -v tests` | **206 passed, 55 subtests passed, 0 failed, 0 skipped** |\n| Complete suite on Python 3.13 | `N/A` (`python3.13` not installed) | **NOT VERIFIED** |\n| Complete suite on Python 3.12 | `N/A` (`python3.12` not installed) | **NOT VERIFIED** |\n| Documentation completeness & link check | `python3 scripts/validate_docs.py` | **PASS** (4 READMEs, 88 localized pages across `en`/`fa`/`fa-AF`/`tg`, 207 internal links, 0 broken links) |\n| Package build (`sdist` + `wheel`) | `rm -rf dist build *.egg-info && /tmp/dev-venv/bin/python -m build` | Built `parsikit-3.3.2-py3-none-any.whl` (57,216 bytes) & `parsikit-3.3.2.tar.gz` (82,389 bytes) |\n| Distribution metadata validation | `/tmp/dev-venv/bin/python -m twine check dist/*` | **`PASSED`** for both `.whl` and `.tar.gz` |\n| Archive inspection | `unzip -l dist/parsikit-3.3.2-py3-none-any.whl` & `tar -ztvf dist/parsikit-3.3.2.tar.gz` | Wheel: 18 files (`parsikit/` + `.dist-info/`); Sdist excludes archives, caches, `tests/`, `docs/`, `examples/`, `.env*` |\n| Clean wheel install & smoke test | `PYTHONSAFEPATH=1 /tmp/clean-wheel-audit/bin/python -c \"...\"` | Imported from `/tmp/clean-wheel-audit/.../parsikit/__init__.py`, verified `parsikit.__version__ == \"3.3.2\"` |\n| Project examples on installed wheel | `for f in examples/*.py; do PYTHONSAFEPATH=1 /tmp/clean-wheel-audit/bin/python \"$f\"; done` | **All 4 examples passed** (exit code 0) |\n\n---\n\n## E. Remaining Warnings, Limitations & Unperformed Checks\n\n1. **Python 3.13 (`NOT VERIFIED`)**: Required release-matrix Python 3.13 is not available in the container environment and could not be executed locally.\n2. **Python 3.12 (`NOT VERIFIED`)**: Optional local check for Python 3.12 could not be executed because Python 3.12 is not installed in the container environment.\n3. **Setuptools Deprecation Warnings**: Building with `setuptools 84.2.1` prints warnings for `project.license = { text = \"MIT\" }` and `\"License :: OSI Approved :: MIT License\"` (enforced starting 2027-02-18). Intentionally deferred until minimum supported `[build-system]` setuptools is raised to `>=77.0.0`.\n4. **Root Container Files**: `server.js`, `package.json` (`3.3.1`), and `parsikit-3.3.1-release.zip` remain untouched in the repository root.\n\n---\n\n## F. Final Release Status\n\n**BLOCKED**\n\n*Blocker*: **Python 3.13** (and **Python 3.12**) runtimes are absent in this environment, leaving the required Python 3.13 complete test matrix unverified locally. All code fixes, documentation checks, packaging builds, `twine check`, clean wheel installation, example runs, and Python 3.10.12 / 3.11.2 test suites (zero-dep and Pydantic v2) passed.\n",
    "headings": [
      {
        "id": "parsikit-v3-3-2-final-release-readiness-audit-report",
        "text": "ParsiKit v3.3.2 — Final Release Readiness Audit Report",
        "level": 1
      },
      {
        "id": "a-executive-summary",
        "text": "A. Executive Summary",
        "level": 2
      },
      {
        "id": "b-complete-record-of-changes-made",
        "text": "B. Complete Record of Changes Made",
        "level": 2
      },
      {
        "id": "1-core-library-fixes-parsikit",
        "text": "1. Core Library Fixes (parsikit/)",
        "level": 3
      },
      {
        "id": "2-tests-tests-test-py",
        "text": "2. Tests (tests/ & test.py)",
        "level": 3
      },
      {
        "id": "3-packaging-metadata-ci-pyproject-toml-setup-py-manifest-in-github-workflows-ci-yml-changelog-md",
        "text": "3. Packaging, Metadata & CI (pyproject.toml, setup.py, MANIFEST.in, .github/workflows/ci.yml, CHANGELOG.md)",
        "level": 3
      },
      {
        "id": "4-documentation-readme-md-docs-scripts-validatedocs-py",
        "text": "4. Documentation (README.md, docs/, scripts/validatedocs.py)",
        "level": 3
      },
      {
        "id": "c-packaging-metadata-license-source-archive-investigation",
        "text": "C. Packaging Metadata, License & Source Archive Investigation",
        "level": 2
      },
      {
        "id": "1-mit-license-spdx-migration-review",
        "text": "1. MIT License & SPDX Migration Review",
        "level": 3
      },
      {
        "id": "2-version-declaration-audit",
        "text": "2. Version Declaration Audit",
        "level": 3
      },
      {
        "id": "3-parsikit-3-3-1-release-zip-source-archive-hygiene",
        "text": "3. parsikit-3.3.1-release.zip & Source Archive Hygiene",
        "level": 3
      },
      {
        "id": "d-commands-executed-observed-results",
        "text": "D. Commands Executed & Observed Results",
        "level": 2
      },
      {
        "id": "e-remaining-warnings-limitations-unperformed-checks",
        "text": "E. Remaining Warnings, Limitations & Unperformed Checks",
        "level": 2
      },
      {
        "id": "f-final-release-status",
        "text": "F. Final Release Status",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/development/RELEASE_AUDIT_3.3.2.md",
    "counterparts": {}
  },
  {
    "id": "en-development-RELEASE_AUDIT_3.3.4",
    "slug": "development/RELEASE_AUDIT_3.3.4",
    "lang": "en",
    "category": "development",
    "title": "ParsiKit v3.3.4 — Final Release Readiness Audit Report",
    "summary": "Package Name: parsikit",
    "content": "# ParsiKit v3.3.4 — Final Release Readiness Audit Report\n\n**Package Name:** `parsikit`  \n**Previous Package Version:** `3.3.3`  \n**Target Package Version:** `3.3.4`  \n**Python Requirement:** `>=3.10`  \n**Dependencies:** Zero mandatory runtime dependencies (`pydantic>=2.0` optional extra)  \n**License:** MIT (`LICENSE`)  \n**Distribution Target:** PyPI (authorized version bump to `3.3.4`; **no PyPI upload performed**)  \n**Audit Environment:** Linux x86_64 (`Python 3.11.2`; `/usr/bin/python3.10` fails with OS `libexpat` symbol error `XML_SetHashSalt16Bytes`; `Python 3.12` and `3.13` not installed; `pip`, `build`, `wheel`, `setuptools`, `twine`, `pytest`, `pydantic`, `tkinter`, `customtkinter`, `PySide6`/`PyQt6` absent)\n\n---\n\n## 1. Previous Package Version\n\n- `3.3.3` (declared prior to this task in `parsikit/__init__.py`, `pyproject.toml`, and `setup.py`).\n\n## 2. New Package Version\n\n- `3.3.4`\n\n## 3. Authoritative Version Declarations\n\nAll authoritative Python package version declarations and workspace hub metadata were inspected and synchronized to `3.3.4`:\n\n| File | Field / Symbol | Value |\n|---|---|---|\n| `parsikit/__init__.py` | `__version__` | `\"3.3.4\"` |\n| `pyproject.toml` | `[project] version` | `\"3.3.4\"` |\n| `setup.py` | `setup(version=...)` | `\"3.3.4\"` |\n| `package.json` | `\"version\"` & `\"description\"` (workspace hub) | `\"3.3.4\"` (`ParsiKit v3.3.4`) |\n| `server.js` | Interactive Documentation & Verification Hub UI badges & Audit tab target (`docs/development/RELEASE_AUDIT_3.3.4.md`) | `v3.3.4` |\n\n## 4. All README Files Inspected\n\nEvery `README*.md` file in the repository was discovered and inspected:\n\n1. `README.md` (English)\n2. `README.fa.md` (Iranian Persian)\n3. `README.fa-AF.md` (Afghan Dari)\n4. `README.tg.md` (Tajik Cyrillic)\n5. `docs/README.md` (Central four-language documentation hub)\n\n## 5. README Files Updated\n\nAll **5** README files were updated for `3.3.4`:\n\n- **`README.md`**: Updated badge to `version-3.3.4-blue.svg`, added PyPI package link (`https://pypi.org/project/parsikit/`), added `pip install --upgrade parsikit`, and updated the overview and key pillars to describe `v3.3.4` (hardened live GUI input binding and PII masking) while preserving `v3.3.3` historical subsystem origin notes (`parsikit.calendar`, `parsikit.extraction`) and cross-language links.\n- **`README.fa.md`**: Updated badge to `version-3.3.4-blue.svg`, added PyPI link, and synchronized Iranian Persian overview and `v3.3.4` highlights while preserving RTL formatting, language switcher, and `v3.3.3` historical references.\n- **`README.fa-AF.md`**: Updated badge to `version-3.3.4-blue.svg`, added PyPI link, and synchronized Afghan Dari overview and `v3.3.4` highlights while preserving Dari terminology (`نگارش`, `پاک‌سازی`) and `v3.3.3` historical references.\n- **`README.tg.md`**: Updated badge to `version-3.3.4-blue.svg`, added PyPI link, and synchronized Tajik Cyrillic overview and `v3.3.4` highlights while preserving Tajik terminology and `v3.3.3` historical references.\n- **`docs/README.md`**: Updated title and runtime scope header to `v3.3.4`, added PyPI package link, and added a **Release Audit 3.3.4** navigation row pointing to `development/RELEASE_AUDIT_3.3.4.md` while keeping historical `3.3.2`, `3.3.1`, and `3.3.4` pre-release remediation reports indexed.\n\n## 6. Documentation Files Updated\n\n### Localized Four-Language Documentation (`docs/{en,fa,fa-AF,tg}/`)\nUpdated current-version references from `3.3.3` / `۳.۳.۳` to `3.3.4` / `۳.۳.۴` across:\n- `docs/en/index.md`, `docs/en/installation.md`, `docs/en/api/index.md`, `docs/en/api/reshaper.md`, `docs/en/tutorials/calendar.md`\n- `docs/fa/index.md`, `docs/fa/installation.md`, `docs/fa/api/index.md`, `docs/fa/api/reshaper.md`, `docs/fa/tutorials/calendar.md`\n- `docs/fa-AF/index.md`, `docs/fa-AF/installation.md`, `docs/fa-AF/api/index.md`, `docs/fa-AF/tutorials/calendar.md`\n- `docs/tg/index.md`, `docs/tg/installation.md`, `docs/tg/api/index.md`, `docs/tg/tutorials/calendar.md`\n\n### Development & Validation Files\n- `docs/development/architecture.md`, `docs/development/contributing.md`, `docs/development/release-process.md`, `docs/development/testing.md` (updated target version from `3.3.3` to `3.3.4` and documented 4-language/5-README + `scripts/validate_docs.py` verification in `release-process.md`)\n- `docs/development/RELEASE_AUDIT_3.3.4.md` (this report)\n- `scripts/validate_docs.py` (updated validator checks to require `3.3.4`, `RELEASE_AUDIT_3.3.4.md`, and `## [3.3.4]`, and added `\"3.3.3\"` to stale-version checks on non-historical localized pages)\n- Supporting runtime/test files synced to `3.3.4`: `tests/integration/test_calendar_extraction_v333.py` (`parsikit.__version__ == \"3.3.4\"`), `test.py` (docstring), `examples/calendar_and_extraction_demo.py` (docstring and console banner)\n\n## 7. Changelog Changes (`CHANGELOG.md`)\n\n- Replaced `## [Unreleased]` with `## [3.3.4]` (without inventing an unverified future/unapproved release date).\n- Organized verified `3.3.4` changes under `### Security`, `### GUI`, `### Testing`, and `### Documentation` matching `docs/development/FINAL_REMEDIATION_REPORT_3.3.4.md` and completed `parsikit/` code.\n- Preserved all historical changelog sections (`## [3.3.3] - 2026-12-14`, `## [3.3.2] - 2026-12-11`, `## [3.3.1] - 2026-10-10`, `## [3.3.0] - 2026-04-12`, `## [3.2.0] - 2025-11-05`, `## [3.1.0] - 2025-08-20`, `## [3.0.0] - 2025-05-15`) untouched.\n\n## 8. Packaging Metadata Changes\n\n- **`pyproject.toml`**:\n  - Updated `version = \"3.3.4\"`.\n  - Added `[project.urls]` (`Homepage`, `Documentation`, `Repository`, `Issues`).\n  - Preserved `requires-python = \">=3.10\"`, `license = { text = \"MIT\" }`, `[project.optional-dependencies] pydantic = [\"pydantic>=2.0\"]`, `[tool.setuptools.packages.find]` excluding `tests*`, `docs*`, `examples*`, and `[tool.setuptools.package-data]` (`calendar/datasets/*.json`, `calendar/datasets/*/*.json`, `calendar/locales/*.json`).\n- **`setup.py`**:\n  - Updated `version=\"3.3.4\"`.\n  - Added `url=\"https://github.com/MRThugh/ParsiKit\"` and matching `project_urls` (`Documentation`, `Repository`, `Issues`).\n  - Preserved `license=\"MIT\"`, `python_requires=\">=3.10\"`, `find_packages(exclude=[\"tests*\", \"docs*\", \"examples*\"])`, and `package_data`.\n- **`MANIFEST.in`**: Verified intact (`LICENSE`, `README.md`, `README.fa.md`, `README.fa-AF.md`, `README.tg.md`, `CHANGELOG.md`, `pyproject.toml`, `setup.py`, `recursive-include parsikit *.py *.json`; excludes `tests`, `docs`, `examples`, `__pycache__`, `.pytest_cache`, `*.py[cod]`, `.DS_Store`, `.env*`, `.gitignore`, `.coverage`, `*.log`, `*.zip`, `*.tar.gz`, `*.whl`).\n- **Packaged Data Verification**: Verified all 13 JSON dataset/locale files (`schema.json`, `iran/{events,overrides}.json`, `afghanistan/{events,overrides}.json`, `tajikistan/{events,overrides,workdays}.json`, `locales/{en,fa_IR,fa_AF,ps_AF,tg_TJ}.json`) exist on disk under `parsikit/calendar/`.\n\n## 9. CI and GitHub Changes\n\n- Inspected `.github/workflows/ci.yml`:\n  - Already tests Python matrix `[\"3.10\", \"3.11\", \"3.12\", \"3.13\"]`.\n  - Runs `test.py`, `pytest -v tests` (zero-dependency), `pytest -v tests/unit/test_pydantic.py tests/regression/test_v332_regressions.py` (with `pydantic>=2.0`), `python -m unittest discover -s tests -v`, all `examples/*.py`, `python -m build`, `python -m twine check dist/*`, clean wheel installation + packaged JSON verification + dynamic `parsikit.__version__` smoke check, `python scripts/validate_docs.py`, and internal Markdown link checks.\n  - No edits to `.github/workflows/ci.yml` were necessary; CI stays fully aligned with `3.3.4`.\n\n## 10. Historical References Intentionally Preserved\n\nPer release-integrity rules, historical version references, fixtures, and prior audit records were NOT overwritten:\n\n- `CHANGELOG.md` sections `[3.3.3]` through `[3.0.0]`.\n- Historical development & pre-release remediation reports: `docs/development/audit-3.3.1.md`, `docs/development/final-release-audit-3.3.1.md`, `docs/development/RELEASE_AUDIT_3.3.2.md`, `docs/development/AUDIT_GUI_MASKING_3.3.4.md`, `docs/development/DOCUMENTATION_AUDIT_3.3.4.md`, `docs/development/FINAL_REMEDIATION_REPORT_3.3.4.md`, `docs/development/GUI_MASKING_HARDENING_3.3.4.md`, `docs/development/GUI_MASKING_UPGRADE_3.3.4.md`.\n- `docs/README.md` rows for `Release Audit 3.3.2` and `Release Audit 3.3.1`.\n- `docs/{en,fa,fa-AF,tg}/api/calendar.md` origin note (`parsikit.calendar` introduced in `ParsiKit v3.3.3`).\n- `docs/{en,fa-AF,tg}/troubleshooting.md` historical `v3.3.1+` resolution note.\n- `parsikit/__init__.py` historical subsystem comments (`# Calendar Engine (v3.3.3)`, `# Universal Iranian Data Extraction (v3.3.3)`).\n- `tests/unit/test_extraction.py:84` extraction test fixture (`\"IP: 192.168.1.1, version 3.3.3, port 8080, ...\"`).\n- `tests/regression/test_v331_regressions.py`, `test_v332_regressions.py`, `test_v333_calendar_fixes.py`, `tests/integration/test_calendar_extraction_v333.py` historical docstrings referencing `v3.3.1`/`v3.3.2`/`v3.3.3` subsystems.\n- `benchmarks/calendar_benchmark.py` (`3.3.3` calendar baseline benchmark) and `baseline_comparison` notes in `benchmarks/gui_benchmark.py` and `benchmarks/masking_benchmark.py`.\n- `parsikit-3.3.1-release.zip` root archive (historical artifact; excluded from sdist via `MANIFEST.in`).\n\n## 11. Build Verification Results\n\n- **Static Build Metadata & Config Checks (`Passed`)**:\n  - `tomllib.load(open(\"pyproject.toml\", \"rb\"))`: parsed cleanly (`name=\"parsikit\"`, `version=\"3.3.4\"`, `requires-python=\">=3.10\"`, `license={\"text\": \"MIT\"}`, `urls`, `optional-dependencies.pydantic`).\n  - `ast.parse(open(\"setup.py\").read())`: parsed cleanly (`version=\"3.3.4\"`, `python_requires=\">=3.10\"`, `license=\"MIT\"`).\n  - `python3 -m compileall -q parsikit benchmarks tests examples scripts`: Exit `0`.\n- **Live Distribution Build & Metadata Check (`Environment-blocked` / `Not executed`)**:\n  - `python3 -m build`: **Environment-blocked** (`No module named build`, `setuptools`, `wheel`, `pip`, or `ensurepip` installed in container).\n  - `python3 -m twine check dist/*`: **Environment-blocked** (`No module named twine`; no `dist/` built).\n  - Clean wheel installation check (`pip install dist/*.whl`): **Environment-blocked** (`pip` and `dist/*.whl` unavailable).\n\n## 12. Wheel Metadata\n\n- **Declared Source Configuration (`pyproject.toml` & `setup.py`)**:\n  - `Name: parsikit`, `Version: 3.3.4`, `Requires-Python: >=3.10`, `License: MIT`, zero mandatory `Requires-Dist`, `Provides-Extra: pydantic` (`pydantic>=2.0`), `Project-URL` entries (`Homepage`, `Documentation`, `Repository`, `Issues`), `include-package-data = true`, and explicit JSON `package-data` for `parsikit/calendar/datasets/` and `parsikit/calendar/locales/`.\n- **Built `.whl` Inspection**: **Environment-blocked / Not executed** locally because `build` and `wheel` are not installed in the container. Must execute via GitHub Actions CI or a local build environment (`python -m build && unzip -l dist/*.whl && twine check dist/*`).\n\n## 13. Source Distribution Metadata\n\n- **Declared Source Configuration (`MANIFEST.in` & `pyproject.toml`)**:\n  - Includes `LICENSE`, `README.md`, `README.fa.md`, `README.fa-AF.md`, `README.tg.md`, `CHANGELOG.md`, `pyproject.toml`, `setup.py`, and `recursive-include parsikit *.py *.json`.\n  - Excludes `tests/`, `docs/`, `examples/`, `__pycache__/`, `.pytest_cache/`, `*.py[cod]`, `.DS_Store`, `.env*`, `.gitignore`, `.coverage`, `*.log`, `*.zip`, `*.tar.gz`, `*.whl`.\n- **Built `.tar.gz` Inspection**: **Environment-blocked / Not executed** locally because `build` is not installed in the container. Must execute in CI before release tagging.\n\n## 14. Test Results\n\nVerified on `Python 3.11.2` (`Linux x86_64`):\n\n| Category | Command / Scope | Passed | Failed | Skipped | Status |\n|---|---|---:|---:|---:|---|\n| Legacy root suite | `python3 test.py -v` | 23 | 0 | 0 | **Passed** |\n| Modular suite (`unittest`) | `python3 -m unittest discover -s tests -v` | 298 | 0 | 11 | **Passed** (309 total) |\n| Runnable examples | `for f in examples/*.py; do python3 \"$f\"; done` | 5 | 0 | 0 | **Passed** |\n| Workspace hub syntax | `node --check server.js` | 1 | 0 | 0 | **Passed** |\n| Benchmarks (`--json`) | `gui_benchmark.py`, `masking_benchmark.py`, `calendar_benchmark.py` | 3 | 0 | 0 | **Passed** |\n| Skipped tests (included in 11 above) | `tests/unit/test_pydantic.py` (`9` skipped, no `pydantic`), `test_real_tkinter_entry_and_text_widgets` (`1` skipped, no `tkinter`/`DISPLAY`), `test_real_qt_offscreen_widgets` (`1` skipped, no `PySide6`/`PyQt6`/`PySide2`/`PyQt5`) | 0 | 0 | 11 | **Skipped** (optional deps/GUI absent) |\n| `pytest` CLI | `pytest -v tests` | — | — | — | **Environment-blocked** (`pytest` not installed) |\n| Python `3.10`, `3.12`, `3.13` matrices | `/usr/bin/python3.10`, `python3.12`, `python3.13` | — | — | — | **Environment-blocked** (`3.10` `libexpat XML_SetHashSalt16Bytes` symbol error; `3.12`/`3.13` absent) |\n| PyPI publication | `twine upload` | — | — | — | **Not executed** (explicitly prohibited) |\n\n## 15. Documentation Validation Results\n\n- Command: `python3 scripts/validate_docs.py`\n- Scope verified:\n  - All 4 root READMEs (`README.md`, `README.fa.md`, `README.fa-AF.md`, `README.tg.md`) present, non-empty, cross-linked, containing `3.3.4`, `bind_persian_input`, `mask_mobile`, and official docs URL.\n  - `docs/README.md` links all 4 root READMEs and indexes `RELEASE_AUDIT_3.3.4.md` alongside 3.3.4 remediation reports and historical audits.\n  - `CHANGELOG.md` contains `## [3.3.4]` with all historical release headers intact.\n  - All `100` localized documentation pages (`25` canonical pages × `4` languages: `en`, `fa`, `fa-AF`, `tg`) pass script validation (`fa`/`fa-AF` Perso-Arabic, `tg` Cyrillic), draft-placeholder checks, stale `3.3.2`/`3.3.3` leak checks, API contract checks, and `0` broken internal Markdown links across root and `docs/` (`260` internal Markdown links checked).\n- Outcome: **Passed** (Exit `0`).\n\n## 16. Known Limitations\n\n1. Container has `Python 3.11.2` only (`/usr/bin/python3.10` fails dynamic linking on `XML_SetHashSalt16Bytes`; `3.12` and `3.13` are absent).\n2. Packaging & test tools (`pip`, `setuptools`, `wheel`, `build`, `twine`, `pytest`) are not installed in this container.\n3. Optional runtime dependencies (`pydantic>=2.0`, `tkinter`, `customtkinter`, `PySide6`/`PyQt6`) and GUI display servers are not installed in this container (`11` tests cleanly skipped).\n\n## 17. Remaining Release Risks\n\nBefore tagging `v3.3.4` or uploading to PyPI, the GitHub Actions workflow (`.github/workflows/ci.yml`) or a clean release workstation MUST execute and confirm green status for:\n\n1. `python -m build` and `python -m twine check dist/*`.\n2. Clean virtual-environment installation from `dist/parsikit-3.3.4-py3-none-any.whl` and `dist/parsikit-3.3.4.tar.gz`, verifying `parsikit.__version__ == \"3.3.4\"` and all 13 packaged `calendar/` JSON files.\n3. Full test matrix across Python `3.10`, `3.11`, `3.12`, and `3.13` including `pydantic>=2.0` (`test_pydantic.py`), plus real desktop/offscreen `tkinter` and `PySide6`/`PyQt6` integration tests (`test_gui_integration.py`).\n\n## 18. PyPI Publication Confirmation\n\n- **No PyPI publication occurred.** No `twine upload`, test-PyPI upload, credentials configuration, or package distribution upload was performed.\n\n---\n\n## Final Release Checklist\n\n- [x] Authoritative package version synchronized to `3.3.4` across `parsikit/__init__.py`, `pyproject.toml`, and `setup.py`.\n- [x] `parsikit.__version__` returns `\"3.3.4\"` (`Python >=3.10`, MIT license, zero mandatory deps preserved).\n- [x] All 5 README files (`README.md`, `README.fa.md`, `README.fa-AF.md`, `README.tg.md`, `docs/README.md`) synchronized with `3.3.4`.\n- [x] Localized 4-language documentation (`en`, `fa`, `fa-AF`, `tg`) and `docs/development/` metadata updated to `3.3.4`.\n- [x] `CHANGELOG.md` updated with `## [3.3.4]` (no fabricated release date) and historical sections preserved.\n- [x] Historical references, test fixtures, and prior audit/remediation reports preserved untouched.\n- [x] `scripts/validate_docs.py`, `unittest` (`298 passed, 0 failed, 11 skipped`), `test.py` (`23 passed`), and all `examples/*.py` (`5 passed`) verified after final edits.\n- [ ] Clean environment / CI run of `python -m build`, `twine check dist/*`, wheel install test, `pydantic>=2.0`, real Tk/Qt offscreen tests, and Python `3.10`/`3.12`/`3.13` matrix (blocked in local container; configured in `.github/workflows/ci.yml`).\n- [x] Confirmed zero PyPI upload occurred.\n",
    "headings": [
      {
        "id": "parsikit-v3-3-4-final-release-readiness-audit-report",
        "text": "ParsiKit v3.3.4 — Final Release Readiness Audit Report",
        "level": 1
      },
      {
        "id": "1-previous-package-version",
        "text": "1. Previous Package Version",
        "level": 2
      },
      {
        "id": "2-new-package-version",
        "text": "2. New Package Version",
        "level": 2
      },
      {
        "id": "3-authoritative-version-declarations",
        "text": "3. Authoritative Version Declarations",
        "level": 2
      },
      {
        "id": "4-all-readme-files-inspected",
        "text": "4. All README Files Inspected",
        "level": 2
      },
      {
        "id": "5-readme-files-updated",
        "text": "5. README Files Updated",
        "level": 2
      },
      {
        "id": "6-documentation-files-updated",
        "text": "6. Documentation Files Updated",
        "level": 2
      },
      {
        "id": "localized-four-language-documentation-docs-en-fa-fa-af-tg",
        "text": "Localized Four-Language Documentation (docs/{en,fa,fa-AF,tg}/)",
        "level": 3
      },
      {
        "id": "development-validation-files",
        "text": "Development & Validation Files",
        "level": 3
      },
      {
        "id": "7-changelog-changes-changelog-md",
        "text": "7. Changelog Changes (CHANGELOG.md)",
        "level": 2
      },
      {
        "id": "8-packaging-metadata-changes",
        "text": "8. Packaging Metadata Changes",
        "level": 2
      },
      {
        "id": "9-ci-and-github-changes",
        "text": "9. CI and GitHub Changes",
        "level": 2
      },
      {
        "id": "10-historical-references-intentionally-preserved",
        "text": "10. Historical References Intentionally Preserved",
        "level": 2
      },
      {
        "id": "11-build-verification-results",
        "text": "11. Build Verification Results",
        "level": 2
      },
      {
        "id": "12-wheel-metadata",
        "text": "12. Wheel Metadata",
        "level": 2
      },
      {
        "id": "13-source-distribution-metadata",
        "text": "13. Source Distribution Metadata",
        "level": 2
      },
      {
        "id": "14-test-results",
        "text": "14. Test Results",
        "level": 2
      },
      {
        "id": "15-documentation-validation-results",
        "text": "15. Documentation Validation Results",
        "level": 2
      },
      {
        "id": "16-known-limitations",
        "text": "16. Known Limitations",
        "level": 2
      },
      {
        "id": "17-remaining-release-risks",
        "text": "17. Remaining Release Risks",
        "level": 2
      },
      {
        "id": "18-pypi-publication-confirmation",
        "text": "18. PyPI Publication Confirmation",
        "level": 2
      },
      {
        "id": "final-release-checklist",
        "text": "Final Release Checklist",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/development/RELEASE_AUDIT_3.3.4.md",
    "counterparts": {}
  },
  {
    "id": "en-development-architecture",
    "slug": "development/architecture",
    "lang": "en",
    "category": "development",
    "title": "ParsiKit Architecture & Technical Design",
    "summary": "Project Owner: Ali Kamrani (MRThugh)",
    "content": "# ParsiKit Architecture & Technical Design\n\n**Project Owner:** Ali Kamrani (MRThugh)  \n**Version:** 3.3.4  \n**Target Platform:** Pure Python >= 3.10  \n\n---\n\n## 1. Architectural Philosophy\n\nParsiKit is built as a **zero-dependency, lightweight, high-performance infrastructure library** for Persian and regional computing (`IR`, `AF`, `TJ`) and Iranian domestic data structures.\n\nCore architectural principles:\n1. **Zero External Runtime Dependencies:** Standard Python library only (`re`, `datetime`, `math`, `json`, `importlib.resources`, `typing`, `logging`, `string`, `ipaddress`). Optional integrations (GUI widgets, Pydantic) use duck-typing and dynamic inspection.\n2. **Layered Separation of Concerns:** Pure transformation algorithms live in functional modules (`text`, `number`, `datetime`, `validators`), while rich object-oriented wrappers live in `models`, multi-country calendar infrastructure lives in `parsikit.calendar`, and structured entity extraction lives in `parsikit.extraction`.\n3. **Thread-Safe In-Memory Caching:** Computationally intensive astronomical date calculations, per-year indexed event lookups, and written number generation are cached using bounded thread-safe LRU primitives (`parsikit.cache`).\n4. **Defensive Validation & Safe Masking:** Differentiate strictly between checksum/syntax validation and authoritative identity verification, and strictly separate `official` calendar overrides from `estimated` lunar calculations.\n\n---\n\n## 2. Package Layering\n\n```text\n┌────────────────────────────────────────────────────────┐\n│             Developer Tools & UI Helpers               │\n│         (parsikit.dev, parsikit.gui, parsikit.config)  │\n├────────────────────────────────────────────────────────┤\n│     Regional Calendar & Structured Data Extraction     │\n│        (parsikit.calendar, parsikit.extraction)        │\n├────────────────────────────────────────────────────────┤\n│             Object-Oriented Domain Models              │\n│                  (parsikit.models)                     │\n├────────────────────────────────────────────────────────┤\n│           Domain Algorithms & Formatters               │\n│ (parsikit.text, parsikit.validators, parsikit.currency │\n│          parsikit.datetime, parsikit.reshaper)         │\n├────────────────────────────────────────────────────────┤\n│               Low-Level Infrastructure                 │\n│         (parsikit.cache, parsikit.exceptions)          │\n└────────────────────────────────────────────────────────┘\n```\n\n### Module Responsibilities\n\n| Module | Primary Responsibility |\n|---|---|\n| `parsikit.calendar` | Modular multi-country calendar engine (`IR`, `AF`, `TJ`), astronomical/proleptic math, country profiles, recurrence engine, official yearly overrides, O(1) indexed lookup, and 5-locale formatting. |\n| `parsikit.extraction` | Universal Iranian Data Extractor for unstructured Persian/English text with 1-to-1 span offset fidelity, overlap suppression, and PII masking. |\n| `parsikit.text` | Text normalization, Arabic-to-Persian character mapping, typography, ZWNJ fixing, sensitive data masking, Pinglish slugification. |\n| `parsikit.number` | Digit script translation (Latin <-> Persian <-> Arabic) and written number words up to 999 septillion. |\n| `parsikit.currency` | Rial/Toman conversions, currency formatting, VAT calculations, and loan installment amortization. |\n| `parsikit.datetime` | Legacy Gregorian <-> Jalali conversions, leap year calculations, relative time humanization (100% preserved compatibility). |\n| `parsikit.validators` | Checksum verification for National Codes, Card Numbers (Luhn), Sheba (IBAN Modulo-97), Plates, Postal Codes, and Bills. |\n| `parsikit.models` | OOP wrappers (`PersianText`, `NationalCode`, `MobileNumber`, `BankCard`, `Sheba`, `VehiclePlate`, `FixedLine`) with duck-typing. |\n| `parsikit.reshaper` | Unicode presentation forms shaper and BiDi text reversal for graphics engines without RTL support. |\n| `parsikit.gui` | Widget event binder for real-time input formatting in Tkinter and PyQt/PySide. |\n| `parsikit.dev` | Development tools: `inspect_text`, `debug_text`, `persian_repr`, `pformat`, `persian_fstring`, `validate_batch`. |\n| `parsikit.cache` | Thread-safe in-memory LRU cache decorator. |\n| `parsikit.config` | Global configuration options (`default_tax_rate`, `default_currency`, `enable_cache`). |\n| `parsikit.exceptions` | Hierarchy of domain exceptions inheriting from `ValidationError` and `ParsiKitError`. |\n\n---\n\n## 3. Backward Compatibility Contract\n\n- **Public Exports:** All symbols exported in `parsikit/__init__.__all__` and `parsikit.datetime` are guaranteed stable across releases.\n- **Duck-Typing:** Domain models inherit from `StringLikeMixin` and behave seamlessly as Python strings in equality, length, slicing, and dictionary keys.\n- **Pydantic Compatibility:** Models include `PydanticValidationMixin` to enable automatic coercion in Pydantic schemas without hard dependencies.\n",
    "headings": [
      {
        "id": "parsikit-architecture-technical-design",
        "text": "ParsiKit Architecture & Technical Design",
        "level": 1
      },
      {
        "id": "1-architectural-philosophy",
        "text": "1. Architectural Philosophy",
        "level": 2
      },
      {
        "id": "2-package-layering",
        "text": "2. Package Layering",
        "level": 2
      },
      {
        "id": "module-responsibilities",
        "text": "Module Responsibilities",
        "level": 3
      },
      {
        "id": "3-backward-compatibility-contract",
        "text": "3. Backward Compatibility Contract",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/development/architecture.md",
    "counterparts": {}
  },
  {
    "id": "en-development-audit-3.3.1",
    "slug": "development/audit-3.3.1",
    "lang": "en",
    "category": "development",
    "title": "ParsiKit v3.3.1 — Phase Zero Baseline Audit Report",
    "summary": "Author & Project Owner: Ali Kamrani (MRThugh)",
    "content": "# ParsiKit v3.3.1 — Phase Zero Baseline Audit Report\n\n**Author & Project Owner:** Ali Kamrani (MRThugh)  \n**Auditor:** ParsiKit QA & Release Engineering Team  \n**Audit Date:** 2026-10-10  \n**Environment:** Linux (x86_64), Python 3.10.12 (GCC 11.4.0)  \n**Target Release:** v3.3.1 (Patch Release from v3.3.0)\n\n---\n\n## 1. Executive Summary\n\nThis audit report documents the baseline state of the **ParsiKit** repository immediately following import.\nParsiKit is a pure Python library providing Persian data infrastructure: text standardization, typography, national validation algorithms (National Code, Mobile, Sheba, Bank Card, License Plates, Postal Codes, Bills), Jalali astronomical date utilities, currency calculations, rich domain models, and developer tools.\n\nDuring the Phase Zero baseline inspection, several critical findings were discovered:\n1. **Import Failure on Supported Python Versions (Python 3.10 / 3.11):**\n   `pyproject.toml` and `setup.py` both claim `requires-python = \">=3.10\"`. However, importing `parsikit` on Python 3.10 failed with a fatal `SyntaxError` in `parsikit/dev.py` line 366 due to backslash usage inside an f-string expression (PEP 701, only supported in Python >=3.12).\n2. **Initial Test Suite Failures (7 Failures, 2 Errors):**\n   Once the syntax error was addressed, executing the existing test suite (`test.py`) revealed 9 test issues:\n   - **National code checksum mismatch in test fixture:** Test used `0010123451` as a sample valid code, but mathematically its modulo-11 check digit is `8` (`0010123458`). This caused 2 errors (`test_national_code_model`, `test_string_like_behavior_and_duck_typing`) and 1 failure (`test_validate_batch`).\n   - **Visual alignment and zero-width non-joiner (ZWNJ):** Test input `\"کتاب‌‌ها\"` contained accidental duplicate ZWNJs (`\\u200C\\u200C`), causing visual length calculation discrepancies in `pformat`.\n   - **Thousand grouping separator with Persian digits:** `PersianFormatter` formatted thousand-separated numbers with ASCII commas (e.g. `۱۵,۰۰۰`) instead of standard Persian commas (`۱۵،۰۰۰`), failing `test_persian_fstring_capturing`.\n   - **Pinglish dictionary omission:** The word `\"نسخه\"` (\"neskheh\") was missing from `_COMMON_WORDS_PINGLISH`, causing fallback to character-by-character transliteration `nskhh` and failing `test_slugify`.\n   - **Relative time formatting numerals:** `humanize_relative_time` used ASCII numerals in several branches (e.g. `5 دقیقه پیش`) rather than Persian numerals (`۵ دقیقه پیش`), failing `test_humanize_relative_time`.\n   - **Email masking discrepancy:** `mask_email(\"kamrani.exe@gmail.com\")` produced 8 asterisks (`ka********e@gmail.com`) due to 1-to-1 character masking of the 8 middle characters (`mrani.ex`), while the test expected 6 asterisks (`ka******e@gmail.com`) due to an eyeballed fixture count.\n   - **Numeral detection in text inspection:** `test_inspect_text` asserted `has_english_digits` on `\"ي كافيه ك کتاب ها ميباشد ۱۲۳\"`, which contained Persian numerals (`۱۲۳`) rather than English numerals (`123`).\n3. **Subtle Algorithmic and Structural Defects Found:**\n   - **Jalali Leap Year Calculation Off-by-One:** `is_jalali_leap()` returned `False` for real astronomical leap years (e.g. 1399, 1403) and `True` for non-leap years (1400, 1404), while `jalali_to_gregorian` handled leap days correctly.\n   - **Postal Code Formatting Copy-Paste Bug:** `format_postal_code` formatted 10-digit postal codes as `XXX-XXXXXX-X` (the 3-6-1 national code layout) rather than `XXXXX-XXXXX` (5-5 layout) as described in its docstring and Iranian postal specifications.\n4. **Packaging and Build Environment:**\n   No build/packaging tools were pre-installed in the bare Python environment.\n\n---\n\n## 2. Environment and Baseline Test Run\n\n### Command\n```bash\npython3 test.py\n```\n\n### Initial Run Output (Prior to Fixes)\n```text\nTraceback (most recent call last):\n  File \"/app/applet/test.py\", line 8, in <module>\n    import parsikit\n  File \"/app/applet/parsikit/__init__.py\", line 47, in <module>\n    from .dev import (\n  File \"/app/applet/parsikit/dev.py\", line 366\n    print(f\"  Raw Text: {colored(f'\\\"{text}\\\"', COLOR_GREEN)}\")\n                                                              ^\nSyntaxError: f-string expression part cannot include a backslash\n```\n\n### Secondary Run Output (After dev.py syntax fix, running original test.py)\n```text\nRan 23 tests in 0.019s\nFAILED (failures=7, errors=2)\nPassed: 14 / 23\n```\n\nDetailed failure breakdown:\n| Test Name | Status | Root Cause |\n|---|---|---|\n| `test_string_like_behavior_and_duck_typing` | ERROR | Fixture `0010123451` has invalid check digit (expected `8`) |\n| `test_national_code_model` | ERROR | Same invalid fixture `0010123451` |\n| `test_validate_batch` | FAIL | Batch expects 2 valid codes, but fixture `0010123451` failed validation |\n| `test_inspect_text` | FAIL | Text had Persian digits `۱۲۳`, test asserted `has_english_digits` |\n| `test_mask_utilities` | FAIL | `mask_email` 8 masked chars vs test expecting 6 stars |\n| `test_persian_fstring_capturing` | FAIL | ASCII comma `,` instead of Persian comma `،` in `:,fa` spec |\n| `test_pformat_and_persian_aware_alignment` | FAIL | Accidental double ZWNJ `\\u200C\\u200C` in `\"کتاب‌‌ها\"` |\n| `test_slugify` | FAIL | `\"نسخه\"` missing in Pinglish dictionary, producing `nskhh` |\n| `test_humanize_relative_time` | FAIL | Format string used raw int instead of `english_to_persian` |\n\n---\n\n## 3. Inventory of Public Modules and APIs\n\nThe public API is exposed from `parsikit/__init__.py` and defined in 11 core modules:\n\n### 1. Configuration & Exceptions\n- `parsikit.config`: `ParsiKitConfig` instance managing `default_tax_rate`, `default_currency`, `enable_cache`.\n- `parsikit.exceptions`: `ParsiKitError`, `ValidationError`, `InvalidNationalCodeError`, `InvalidMobileError`, `InvalidCardNumberError`, `InvalidShebaError`, `InvalidPostalCodeError`, `InvalidPlateError`, `InvalidBillError`.\n\n### 2. Domain Models (`parsikit.models`)\n- `PersianText`: Rich text model supporting standardization, diacritic stripping, keyboard layout correction, entity extraction, and word-to-number parsing.\n- `NationalCode`: Value object with loose/strict validation, formatting (`XXX-XXXXXX-X`), and location detection.\n- `MobileNumber`: Iranian mobile representation with national (`09...`) and international (`+989...`) formatting and operator detection.\n- `FixedLine`: Fixed landline telephone model with province and area code detection.\n- `BankCard`: 16-digit debit/credit card model with Luhn check, bank identification, and chunk formatting.\n- `Sheba`: IBAN representation with check digit validation, bank identification, and clean account extraction.\n- `VehiclePlate`: Iranian vehicle plate model with category and province parsing.\n\n### 3. Text Processing (`parsikit.text`)\n- `standardize_persian(text, *, strip_diacritics_opt=False)`: Standardizes Arabic characters (ي/ك/ة), ZWNJ prefixes/suffixes, and redundant whitespace.\n- `strip_diacritics(text)`: Removes Arabic/Persian diacritics.\n- `is_persian(text)`: Checks if string contains Persian/Arabic characters.\n- `correct_keyboard_layout(text)`: Converts mistyped English layout text to Persian.\n- `persian_sort_key(s)`: Alphabetical sorting key matching Persian collation.\n- `persian_sorted(iterable, *, reverse=False)`: Persian alphabetical sort.\n- `beautify_persian_spacing(text)`: Punctuation spacing and parenthesis balancing.\n- `extract_mobiles(text)`: Regex extraction and validation of mobile numbers.\n- `extract_national_codes(text)`: Regex extraction and checksum validation of national codes.\n- `words_to_number(text)`: Parses written Persian words (e.g. \"سی و دو هزار\") into integers.\n- `slugify(text, separator=\"-\")`: Generates SEO-friendly Finglish URL slugs.\n- `clean_text(text)`: Comprehensive text cleaner.\n- `normalize_whitespace(text, keep_paragraphs=True)`: Standardizes spacing and newlines.\n- `convert_numbers(text, to=\"persian\")`: Bidirectional digit script translation.\n- `mask_mobile(phone, mask_char=\"*\")`: Masks mobile numbers (`0912***6789`).\n- `mask_card(card, mask_char=\"*\")`: Masks card numbers (`6037-99**-****-4455`).\n- `mask_national_code(code, mask_char=\"*\")`: Masks national codes (`773-****45-2`).\n- `mask_email(email, mask_char=\"*\")`: Masks email usernames.\n\n### 4. Numbers & Currency (`parsikit.number`, `parsikit.currency`)\n- `english_to_persian(text)`, `persian_to_english(text)`: Digit translation tables.\n- `number_to_words(number)`: Converts integers up to 999 septillion into written Persian words.\n- `format_currency(amount, currency=None, *, persian_digits=False)`: Formats amounts with labels (تومان / ریال).\n- `rial_to_toman(amount)`, `toman_to_rial(amount)`: Rial <-> Toman conversion.\n- `format_currency_to_words(amount, currency=None)`: Written Persian currency strings.\n- `add_tax_and_toll(amount, tax_rate=None)`: VAT calculation.\n- `calculate_installments(principal, annual_interest_rate, months)`: Monthly loan amortization.\n\n### 5. Validation & Parsing (`parsikit.validators`)\n- `is_valid_national_code`, `format_national_code`, `detect_national_code_location`\n- `is_valid_mobile`, `normalize_mobile`, `detect_mobile_operator`\n- `is_valid_landline`, `normalize_landline`, `detect_landline_province`\n- `is_valid_card_number`, `format_card_number`, `detect_bank_from_card`\n- `is_valid_sheba`, `format_sheba`, `detect_bank_from_sheba`, `extract_account_number_from_sheba`\n- `is_valid_corporate_id`: 11-digit legal entity validation.\n- `is_valid_postal_code`, `format_postal_code`\n- `is_valid_bill_and_payment`, `extract_bill_details`\n- `is_valid_plate`, `parse_plate`, `format_plate`\n- `detect(text)`: Auto-detection of data type.\n\n### 6. Datetime (`parsikit.datetime`)\n- `gregorian_to_jalali(gy, gm, gd)`: Gregorian to Jalali astronomical date conversion.\n- `jalali_to_gregorian(jy, jm, jd)`: Jalali to Gregorian date conversion.\n- `format_jalali(jy, jm, jd, pattern=\"YYYY/MM/DD\")`: Jalali string formatting.\n- `get_jalali_month_name(month)`: Persian month name.\n- `is_jalali_leap(jy)`: Jalali leap year check.\n- `humanize_relative_time(dt_or_seconds, reference=None)`: Friendly relative time in Persian.\n\n### 7. Reshaping & GUI (`parsikit.reshaper`, `parsikit.gui`)\n- `reshape_for_graphics(text, reverse=True)`: Persian letter shaping & BiDi reversal for graphics engines.\n- `reshape_paragraph_for_graphics(text, max_chars_per_line, reverse=True)`: Multi-line wrapped shaping.\n- `bind_persian_input(widget, input_type=\"text\")`: Live typing assistant for Tkinter/CustomTkinter/Qt.\n\n### 8. Developer Tools (`parsikit.dev`)\n- `inspect_text(text)`: Structural layout and typography diagnostics.\n- `debug_text(text)`: Colored terminal diagnostics report.\n- `validate_batch(items, model_class, silent=False)`: Batch evaluation of domain models.\n- `persian_repr(obj)`: Unicode-preserving string representation.\n- `setup_logging(level=\"INFO\")`: Configures Persian-friendly stream logger.\n- `pformat(template, *args, **kwargs)`: Visual alignment and `:fa`/`:p` format specifier.\n- `persian_fstring(template, **kwargs)`: Context-capturing Persian f-string.\n\n---\n\n## 4. Remediation Plan for v3.3.1\n\n1. **Bug Fixes:**\n   - Fix f-string syntax in `parsikit/dev.py` for Python 3.10 and 3.11 compatibility.\n   - Fix `is_jalali_leap` calculation to match the astronomical calendar and `jalali_to_gregorian`.\n   - Fix `format_postal_code` in `parsikit/validators.py` to format as `XXXXX-XXXXX`.\n   - Fix `PersianFormatter` in `parsikit/dev.py` to convert `,` to Persian comma `،` when formatting with `fa`/`p`.\n   - Add `\"نسخه\": \"neskheh\"` to `_COMMON_WORDS_PINGLISH` in `parsikit/text.py`.\n   - Convert numeric values in `humanize_relative_time` in `parsikit/datetime.py` to Persian numerals.\n   - Clarify `mask_email` docstring and test expectation (1-to-1 character masking).\n   - Add `has_persian_digits` detection to `inspect_text`.\n2. **Security Hardening:**\n   - Add `.masked` property to `BankCard`, `MobileNumber`, and `NationalCode` models.\n   - Mask sensitive values in `InvalidCardNumberError` and `InvalidNationalCodeError` exception messages.\n   - Ensure safe fallbacks for short inputs in all masking utilities.\n3. **Test Reorganization:**\n   - Establish `tests/unit/`, `tests/integration/`, `tests/regression/`, `tests/security/`, and `tests/fixtures/`.\n   - Add regression tests for all fixed bugs.\n   - Provide shared synthetic fixtures (no real PII or bank cards).\n4. **Documentation:**\n   - Write comprehensive Persian and English documentation covering every public API.\n   - Provide runnable examples.\n5. **Packaging:**\n   - Ensure version consistency across `__init__.py`, `pyproject.toml`, and `setup.py`.\n",
    "headings": [
      {
        "id": "parsikit-v3-3-1-phase-zero-baseline-audit-report",
        "text": "ParsiKit v3.3.1 — Phase Zero Baseline Audit Report",
        "level": 1
      },
      {
        "id": "1-executive-summary",
        "text": "1. Executive Summary",
        "level": 2
      },
      {
        "id": "2-environment-and-baseline-test-run",
        "text": "2. Environment and Baseline Test Run",
        "level": 2
      },
      {
        "id": "command",
        "text": "Command",
        "level": 3
      },
      {
        "id": "initial-run-output-prior-to-fixes",
        "text": "Initial Run Output (Prior to Fixes)",
        "level": 3
      },
      {
        "id": "secondary-run-output-after-dev-py-syntax-fix-running-original-test-py",
        "text": "Secondary Run Output (After dev.py syntax fix, running original test.py)",
        "level": 3
      },
      {
        "id": "3-inventory-of-public-modules-and-apis",
        "text": "3. Inventory of Public Modules and APIs",
        "level": 2
      },
      {
        "id": "1-configuration-exceptions",
        "text": "1. Configuration & Exceptions",
        "level": 3
      },
      {
        "id": "2-domain-models-parsikit-models",
        "text": "2. Domain Models (parsikit.models)",
        "level": 3
      },
      {
        "id": "3-text-processing-parsikit-text",
        "text": "3. Text Processing (parsikit.text)",
        "level": 3
      },
      {
        "id": "4-numbers-currency-parsikit-number-parsikit-currency",
        "text": "4. Numbers & Currency (parsikit.number, parsikit.currency)",
        "level": 3
      },
      {
        "id": "5-validation-parsing-parsikit-validators",
        "text": "5. Validation & Parsing (parsikit.validators)",
        "level": 3
      },
      {
        "id": "6-datetime-parsikit-datetime",
        "text": "6. Datetime (parsikit.datetime)",
        "level": 3
      },
      {
        "id": "7-reshaping-gui-parsikit-reshaper-parsikit-gui",
        "text": "7. Reshaping & GUI (parsikit.reshaper, parsikit.gui)",
        "level": 3
      },
      {
        "id": "8-developer-tools-parsikit-dev",
        "text": "8. Developer Tools (parsikit.dev)",
        "level": 3
      },
      {
        "id": "4-remediation-plan-for-v3-3-1",
        "text": "4. Remediation Plan for v3.3.1",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/development/audit-3.3.1.md",
    "counterparts": {}
  },
  {
    "id": "en-development-contributing",
    "slug": "development/contributing",
    "lang": "en",
    "category": "development",
    "title": "Contributing to ParsiKit",
    "summary": "Project Owner: Ali Kamrani (MRThugh)",
    "content": "# Contributing to ParsiKit\n\n**Project Owner:** Ali Kamrani (MRThugh)  \n**License:** MIT License  \n**Target Version:** 3.3.4  \n\nWe welcome contributions from developers interested in improving Persian and regional computational linguistics, typography, and data infrastructure in Python!\n\n---\n\n## 1. Development Principles\n\n1. **Zero Runtime Dependencies:** ParsiKit must always remain pure Python without mandatory external runtime dependencies.\n2. **Conservative & Evidence-Driven:** Every bug fix must include a reproducing regression test in `tests/`.\n3. **Persian & Regional Typography Excellence:** Respect standard zero-width non-joiners (نیم‌فاصله), standard Persian characters (ی instead of ي, ک instead of ك), and correct numeral handling across Iranian Persian, Afghan Dari, and Tajikistan Tajik.\n4. **Security & Privacy:** Never commit real national codes, phone numbers, credentials, or bank card numbers. Use fictitious fixtures only.\n5. **Four-Language Documentation Integrity:** Maintain cross-language consistency across all four supported documentation editions (`docs/en/`, `docs/fa/`, `docs/fa-AF/`, `docs/tg/`) and their respective root README files (`README.md`, `README.fa.md`, `README.fa-AF.md`, `README.tg.md`).\n\n---\n\n## 2. Setting Up Local Environment\n\nClone the repository and install development dependencies in editable mode:\n\n```bash\ngit clone https://github.com/MRThugh/ParsiKit.git\ncd ParsiKit\npython3 -m venv .venv\nsource .venv/bin/activate  # On Windows: .venv\\Scripts\\activate\npip install -e .\n```\n\n---\n\n## 3. Running the Test Suite\n\nRun the full automated test suite:\n\n```bash\npython3 -m unittest discover -s tests -v\n# or using pytest\npytest -v tests\n```\n\nOr run the root regression test suite:\n\n```bash\npython3 test.py\n```\n\nRun the documentation validation check:\n\n```bash\npython3 scripts/validate_docs.py\n```\n\n---\n\n## 4. Submitting a Pull Request\n\n1. Create a feature branch: `git checkout -b fix/your-bug-fix`\n2. Write unit and regression tests in `tests/`.\n3. Verify that all existing and new tests pass: `python3 -m unittest discover -s tests`.\n4. Update documentation in all four language editions (`docs/fa/`, `docs/fa-AF/`, `docs/tg/`, `docs/en/`) and root README files if public behavior or APIs are affected.\n5. Verify internal Markdown links and documentation coverage: `python3 scripts/validate_docs.py`.\n6. Record changes in `CHANGELOG.md`.\n7. Submit a clean Pull Request with a clear rationale.\n",
    "headings": [
      {
        "id": "contributing-to-parsikit",
        "text": "Contributing to ParsiKit",
        "level": 1
      },
      {
        "id": "1-development-principles",
        "text": "1. Development Principles",
        "level": 2
      },
      {
        "id": "2-setting-up-local-environment",
        "text": "2. Setting Up Local Environment",
        "level": 2
      },
      {
        "id": "3-running-the-test-suite",
        "text": "3. Running the Test Suite",
        "level": 2
      },
      {
        "id": "4-submitting-a-pull-request",
        "text": "4. Submitting a Pull Request",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/development/contributing.md",
    "counterparts": {}
  },
  {
    "id": "en-development-final-release-audit-3.3.1",
    "slug": "development/final-release-audit-3.3.1",
    "lang": "en",
    "category": "development",
    "title": "ParsiKit v3.3.1 — Final Release Audit, Packaging & Quality Report",
    "summary": "Package Name: parsikit",
    "content": "# ParsiKit v3.3.1 — Final Release Audit, Packaging & Quality Report\n\n**Package Name:** `parsikit`  \n**Target Version:** `3.3.1`  \n**Author & Maintainer:** Ali Kamrani (`MRThugh`)  \n**Audit Date:** 2026-10-10  \n**Environment:** Linux x86_64, Python 3.10.12 & Python 3.11.2, Node.js v22.23.2  \n**Final Verdict:** **APPROVED FOR PRODUCTION RELEASE (RELEASE-READY)**\n\n---\n\n## 1. Executive Summary\n\nThis final release audit documents the stabilization, quality hardening, security review, documentation completion, and packaging verification of **ParsiKit v3.3.1**.\n\nAll planned audit phases have been completed without breaking backwards compatibility or altering the established public API:\n1. **Automated Test Integrity**: 100% of all unit, integration, regression, and security tests pass across both Python 3.10 and Python 3.11.\n2. **Secret Hygiene**: Zero hardcoded credentials or API keys exist in the codebase. Safe template `.env.example` created. Distributable packages strictly exclude local environment files.\n3. **Artifact Hygiene**: All `__pycache__` directories and `.pyc` files have been purged and excluded via `.gitignore` and `MANIFEST.in`. Redundant files (`README-fa.md`, `docs/examples/`) were consolidated into canonical sources.\n4. **Documentation**: All 74 internal Markdown documentation links have been validated (0 broken links). Standalone bilingual API reference pages have been authored for `parsikit.cache` and `parsikit.reshaper`. Stale version references to 3.3.0 have been updated to 3.3.1.\n5. **Distribution Packaging**: Both binary wheel (`.whl`) and source distribution (`.tar.gz`) were built, inspected, and verified. The wheel was installed into a clean, isolated environment and verified to import exclusively from site-packages.\n6. **Executable Examples**: All 4 canonical examples in `examples/` were executed against the isolated installed package with exit code 0.\n\n---\n\n## 2. Test Execution & Verification\n\n### Initial Test Results\n- Discovery in `tests/`: 95 passed, 0 failed, 0 skipped.\n- Legacy regression suite (`test.py`): 23 passed, 0 failed, 0 skipped.\n\n### Final Test Results\n- **Modular Test Suite (`pytest -v tests`)**:\n  - Total tests executed: 95\n  - Passed: 95\n  - Failed: 0\n  - Skipped: 0\n  - Execution time: 0.22s\n- **Legacy Regression Suite (`python3 test.py`)**:\n  - Total tests executed: 23\n  - Passed: 23\n  - Failed: 0\n  - Skipped: 0\n  - Execution time: 0.01s\n- **Combined Test Count**: 118 tests executed with 100% success rate.\n\n### Test Categories Covered\n- `tests/unit/test_text.py`: Standardization, diacritics, ZWNJ, sort keys, slugify, masking, words-to-number.\n- `tests/unit/test_validators.py`: National code, mobile, landline, card Luhn, Sheba, postal code, bills, plates, detector.\n- `tests/unit/test_models.py`: Domain models (`PersianText`, `NationalCode`, `MobileNumber`, `FixedLine`, `BankCard`, `Sheba`, `VehiclePlate`).\n- `tests/unit/test_number.py`: Digit translations, number-to-words for negative, small, and multi-billion values.\n- `tests/unit/test_currency.py`: Rial/Toman conversions, VAT calculations, loan installment amortization.\n- `tests/unit/test_datetime.py`: Gregorian-Jalali conversions, astronomical leap years, month names, relative time.\n- `tests/unit/test_reshaper.py`: Persian cursive letter shaping, Lam-Alef ligatures, BiDi block preservation.\n- `tests/unit/test_cache.py`: `ThreadSafeLRUCache` operations and `@memoize` decorator.\n- `tests/unit/test_dev.py`: `pformat` visual alignment, `inspect_text`, `validate_batch`, `persian_repr`.\n- `tests/unit/test_gui.py`: GUI event bindings and live input formatters.\n- `tests/integration/test_batch_validation.py`: High-volume data validation pipelines.\n- `tests/integration/test_oop_workflow.py`: End-to-end domain model instantiation and serialization.\n- `tests/regression/test_v331_regressions.py`: Protection against all v3.3.1 identified regressions.\n- `tests/security/test_security.py`: PII masking, exception sanitization, and checksum verification bounds.\n\n---\n\n## 3. Secret Hygiene & Security Review\n\n### Audit Findings\n- An automated recursive credential search was performed across all source files, test fixtures, documentation, examples, and configuration.\n- No active API keys, secrets, or credentials were found committed to the source tree.\n- The supplied development archive contained references to local environment variables.\n\n### Remediation Actions Taken\n1. **Repository Containment**:\n   - Created `/.gitignore` explicitly ignoring `.env`, `.env.*`, `*.env`, and `.env.local`.\n   - Created `/MANIFEST.in` explicitly excluding `exclude .env*`.\n   - Verified that neither the binary wheel nor the source distribution includes any `.env` file.\n2. **Safe Placeholder Configuration**:\n   - Authored `/.env.example` containing only generic placeholders:\n     ```env\n     PARSIKIT_ENV=development\n     PARSIKIT_DEFAULT_TAX_RATE=0.10\n     PARSIKIT_DEFAULT_CURRENCY=toman\n     PARSIKIT_ENABLE_CACHE=true\n     GEMINI_API_KEY=your_gemini_api_key_here\n     ```\n3. **Sensitive Data Protection within Library**:\n   - `BankCard`, `MobileNumber`, and `NationalCode` expose a `.masked` property for safe display.\n   - Exception messages in `InvalidCardNumberError` and `InvalidNationalCodeError` sanitize raw inputs to prevent leaking PII into application error logs.\n4. **Maintainer Notice Regarding Credentials**:\n   - *Security advisory for repository owner (Ali Kamrani)*: Any API key or secret that was previously stored in local development archives or past git commits must be revoked or rotated immediately through the service provider's console (e.g., Google AI Studio / Google Cloud Console). Deleting a local file does not invalidate an active key.\n\n---\n\n## 4. Project Structure & Artifact Cleanup\n\n### Consolidated Duplicates\n1. **Persian README**:\n   - `README-fa.md` and `README.fa.md` were compared and confirmed byte-for-byte identical.\n   - `README.fa.md` is the canonical file referenced by `README.md`.\n   - `README-fa.md` was removed to eliminate redundant maintenance overhead.\n2. **Examples Directory**:\n   - `docs/examples/` and `examples/` contained identical scripts with minor relative import differences.\n   - `examples/` was established as the single canonical directory for runnable examples (consistent with CI workflows).\n   - Redundant directory `docs/examples/` was removed.\n3. **Caches and Build Residue**:\n   - Purged all `__pycache__/` directories and `.pyc` bytecode files.\n   - Added ignore rules to prevent future tracking.\n\n---\n\n## 5. Documentation & Link Validation\n\n### Markdown Link Validation\nAn automated script scanned all Markdown files in the repository:\n- **Total internal links checked**: 74\n- **Broken links before remediation**: 3\n  - `docs/README.md` -> `fa/api/overview.md`\n  - `docs/README.md` -> `en/api/overview.md`\n  - `docs/fa/index.md` -> `api/overview.md`\n- **Broken links after remediation**: 0 (100% valid)\n\n### New & Improved API Documentation\n1. **`parsikit.cache`**:\n   - Created `docs/en/api/cache.md` and `docs/fa/api/cache.md`.\n   - Fully documents `ThreadSafeLRUCache`, `@memoize`, thread-safety guarantees, cache invalidation, and integration with `parsikit.config.enable_cache`.\n2. **`parsikit.reshaper`**:\n   - Created `docs/en/api/reshaper.md` and `docs/fa/api/reshaper.md`.\n   - Documents `reshape_for_graphics`, `reshape_paragraph_for_graphics`, Lam-Alef ligatures, diacritics handling, and Bidirectional (BiDi) block preservation for graphic engines.\n3. **API Indexes**:\n   - Updated `docs/en/api/index.md` and `docs/fa/api/index.md` to reference both modules.\n4. **Version Alignment**:\n   - Updated stale references in `test.py`, `README.md`, and `README.fa.md` from `3.3.0` to `3.3.1`.\n\n---\n\n## 6. Distribution Artifacts & Build Verification\n\nThe distribution packages were built using `python3 -m build` (setuptools build backend):\n\n### 1. Binary Wheel (`dist/parsikit-3.3.1-py3-none-any.whl`)\n- **Uncompressed Size:** 154,049 bytes\n- **File Count:** 18 files\n- **Contents Verification (`unzip -l`):**\n  - `parsikit/__init__.py`\n  - `parsikit/cache.py`\n  - `parsikit/config.py`\n  - `parsikit/currency.py`\n  - `parsikit/datetime.py`\n  - `parsikit/dev.py`\n  - `parsikit/exceptions.py`\n  - `parsikit/gui.py`\n  - `parsikit/models.py`\n  - `parsikit/number.py`\n  - `parsikit/reshaper.py`\n  - `parsikit/text.py`\n  - `parsikit/validators.py`\n  - `parsikit-3.3.1.dist-info/licenses/LICENSE`\n  - `parsikit-3.3.1.dist-info/METADATA`\n  - `parsikit-3.3.1.dist-info/WHEEL`\n  - `parsikit-3.3.1.dist-info/top_level.txt`\n  - `parsikit-3.3.1.dist-info/RECORD`\n- **Exclusion Check:** Strictly excludes tests, documentation, examples, environment files, `.pyc`, and dev tooling.\n\n### 2. Source Distribution (`dist/parsikit-3.3.1.tar.gz`)\n- **Compressed Size:** ~60 KB\n- **Contents Verification (`tar -ztvf`):**\n  - Contains only root project metadata (`CHANGELOG.md`, `LICENSE`, `MANIFEST.in`, `README.fa.md`, `README.md`, `pyproject.toml`, `setup.py`) and runtime package `parsikit/`.\n\n### 3. Isolated Wheel Installation & Smoke Testing\n- Installed the wheel into a completely isolated environment (`/tmp/test-parsikit-env`) with `--no-index`.\n- Verified import from outside the repository directory:\n  ```text\n  Imported parsikit from: /tmp/test-parsikit-env/lib/python3.11/site-packages/parsikit/__init__.py\n  Version: 3.3.1\n  Confirmed: Loaded exclusively from isolated site-packages!\n  ```\n- Tested all core modules (text standardization, national code, mobile operator, bank card Luhn check, number to words, Jalali astronomical calendar, font reshaper). All returned accurate outputs.\n\n---\n\n## 7. Example Script Executions\n\nAll scripts in `examples/` were executed against the isolated installed wheel:\n| Script | Description | Result | Exit Code |\n|---|---|---|---|\n| `examples/quickstart_demo.py` | Basic text, validation, currency, and date demonstration | PASS | `0` |\n| `examples/form_validation_demo.py` | User registration pipeline with NationalCode, Mobile, and Card | PASS | `0` |\n| `examples/invoice_currency_demo.py` | Financial invoicing, VAT, and words-to-number transformation | PASS | `0` |\n| `examples/datetime_humanize_demo.py` | Jalali calendar formatting and relative-time humanization | PASS | `0` |\n\n---\n\n## 8. Python Version Compatibility & CI Configuration\n\n### Locally Verified Environments\n- **Python 3.10.12 (GCC 11.4.0)**: 100% of tests passed.\n- **Python 3.11.2**: 100% of tests passed.\n\n### Continuous Integration (`.github/workflows/ci.yml`)\nUpdated GitHub Actions workflow to run across:\n- **Matrix**: Python `3.10`, `3.11`, `3.12`, `3.13`\n- **Pipeline Steps**:\n  1. `actions/checkout@v4` & `actions/setup-python@v5`\n  2. Install build tools, pytest, and package\n  3. Execute legacy regression suite (`python test.py`)\n  4. Execute comprehensive test suite (`pytest -v tests`)\n  5. Execute discovery unit tests (`python -m unittest discover -s tests`)\n  6. Execute runnable examples (`examples/*.py`)\n  7. Build source distribution and wheel (`python -m build`)\n  8. Force reinstall from built wheel and verify package version\n  9. Run automated Markdown link validation\n\n---\n\n## 9. Remaining Risks and Limitations\n\n1. **Python 3.12 and 3.13 Local Testing**: The local testing environment contained Python 3.10.12 and 3.11.2. Python 3.12 and 3.13 will be tested automatically by GitHub Actions CI upon push.\n2. **External Key Rotation**: The maintainer must verify and rotate any third-party credentials that may have been present in pre-import archives or local `.env` files outside this repository.\n\n---\n\n## 10. Release Verdict\n\n**VERDICT: APPROVED FOR PRODUCTION RELEASE (v3.3.1)**\n\nParsiKit v3.3.1 satisfies all release engineering requirements:\n- Clean and consistent versioning across all package metadata files.\n- Zero broken documentation links across both Persian and English docs.\n- 100% pass rate across all 118 automated tests.\n- High-quality, clean distribution wheel and source tarball containing zero unintended artifacts.\n- Safe secret hygiene and verified privacy masking utilities.\n",
    "headings": [
      {
        "id": "parsikit-v3-3-1-final-release-audit-packaging-quality-report",
        "text": "ParsiKit v3.3.1 — Final Release Audit, Packaging & Quality Report",
        "level": 1
      },
      {
        "id": "1-executive-summary",
        "text": "1. Executive Summary",
        "level": 2
      },
      {
        "id": "2-test-execution-verification",
        "text": "2. Test Execution & Verification",
        "level": 2
      },
      {
        "id": "initial-test-results",
        "text": "Initial Test Results",
        "level": 3
      },
      {
        "id": "final-test-results",
        "text": "Final Test Results",
        "level": 3
      },
      {
        "id": "test-categories-covered",
        "text": "Test Categories Covered",
        "level": 3
      },
      {
        "id": "3-secret-hygiene-security-review",
        "text": "3. Secret Hygiene & Security Review",
        "level": 2
      },
      {
        "id": "audit-findings",
        "text": "Audit Findings",
        "level": 3
      },
      {
        "id": "remediation-actions-taken",
        "text": "Remediation Actions Taken",
        "level": 3
      },
      {
        "id": "4-project-structure-artifact-cleanup",
        "text": "4. Project Structure & Artifact Cleanup",
        "level": 2
      },
      {
        "id": "consolidated-duplicates",
        "text": "Consolidated Duplicates",
        "level": 3
      },
      {
        "id": "5-documentation-link-validation",
        "text": "5. Documentation & Link Validation",
        "level": 2
      },
      {
        "id": "markdown-link-validation",
        "text": "Markdown Link Validation",
        "level": 3
      },
      {
        "id": "new-improved-api-documentation",
        "text": "New & Improved API Documentation",
        "level": 3
      },
      {
        "id": "6-distribution-artifacts-build-verification",
        "text": "6. Distribution Artifacts & Build Verification",
        "level": 2
      },
      {
        "id": "1-binary-wheel-dist-parsikit-3-3-1-py3-none-any-whl",
        "text": "1. Binary Wheel (dist/parsikit-3.3.1-py3-none-any.whl)",
        "level": 3
      },
      {
        "id": "2-source-distribution-dist-parsikit-3-3-1-tar-gz",
        "text": "2. Source Distribution (dist/parsikit-3.3.1.tar.gz)",
        "level": 3
      },
      {
        "id": "3-isolated-wheel-installation-smoke-testing",
        "text": "3. Isolated Wheel Installation & Smoke Testing",
        "level": 3
      },
      {
        "id": "7-example-script-executions",
        "text": "7. Example Script Executions",
        "level": 2
      },
      {
        "id": "8-python-version-compatibility-ci-configuration",
        "text": "8. Python Version Compatibility & CI Configuration",
        "level": 2
      },
      {
        "id": "locally-verified-environments",
        "text": "Locally Verified Environments",
        "level": 3
      },
      {
        "id": "continuous-integration-github-workflows-ci-yml",
        "text": "Continuous Integration (.github/workflows/ci.yml)",
        "level": 3
      },
      {
        "id": "9-remaining-risks-and-limitations",
        "text": "9. Remaining Risks and Limitations",
        "level": 2
      },
      {
        "id": "10-release-verdict",
        "text": "10. Release Verdict",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/development/final-release-audit-3.3.1.md",
    "counterparts": {}
  },
  {
    "id": "en-development-release-process",
    "slug": "development/release-process",
    "lang": "en",
    "category": "development",
    "title": "ParsiKit Release Process",
    "summary": "Author & Maintainer: Ali Kamrani (MRThugh)",
    "content": "# ParsiKit Release Process\n\n**Author & Maintainer:** Ali Kamrani (MRThugh)  \n**Target Version:** 3.3.4  \n\n---\n\n## 1. Release Checklist\n\nBefore tagging or distributing a new patch release:\n\n1. **Verify Baseline Tests:**\n   Run `python3 -m unittest discover -s tests -v` and `python3 test.py`. All tests must pass with 0 failures and 0 errors.\n2. **Version Synchronization:**\n   Ensure the target version (e.g. `3.3.4`) matches across:\n   - `parsikit/__init__.py` (`__version__`)\n   - `pyproject.toml` (`version`)\n   - `setup.py` (`version`)\n   - `CHANGELOG.md`\n3. **Distribution Construction & Check:**\n   Build both source distribution (`sdist`) and binary wheel (`bdist_wheel`) and verify metadata:\n   ```bash\n   python3 -m build\n   python3 -m twine check dist/*\n   ```\n4. **Inspect Artifact Contents:**\n   Inspect the wheel contents using `unzip -l dist/*.whl` to confirm:\n   - Only `parsikit/` is packaged.\n   - `tests/` and scratch files are strictly excluded.\n   - `LICENSE` and metadata are included.\n5. **Clean Installation Test:**\n   Install the built wheel in a clean virtual environment and verify import:\n   ```bash\n   pip install dist/parsikit-*.whl\n   python3 -c \"import parsikit; print(parsikit.__version__)\"\n   ```\n6. **Documentation Synchronization:**\n   Verify that all four documentation editions (`docs/en/`, `docs/fa/`, `docs/fa-AF/`, `docs/tg/`), all five READMEs, and examples are synchronized with current behavior (`python3 scripts/validate_docs.py`).\n7. **Authorization & Publishing:**\n   Never publish or tag without explicit maintainer authorization.\n",
    "headings": [
      {
        "id": "parsikit-release-process",
        "text": "ParsiKit Release Process",
        "level": 1
      },
      {
        "id": "1-release-checklist",
        "text": "1. Release Checklist",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/development/release-process.md",
    "counterparts": {}
  },
  {
    "id": "en-development-testing",
    "slug": "development/testing",
    "lang": "en",
    "category": "development",
    "title": "ParsiKit Testing Guide",
    "summary": "Target Version: 3.3.4",
    "content": "# ParsiKit Testing Guide\n\n**Target Version:** 3.3.4  \n**Test Runner:** `unittest` (Standard Library) / `pytest` Compatible  \n\n---\n\n## 1. Test Suite Architecture\n\nThe test suite is organized into distinct categories under the `tests/` directory:\n\n```text\ntests/\n├── unit/            # Isolated tests for individual functions and classes\n├── integration/     # End-to-end workflows connecting multiple modules\n├── regression/      # Verified tests for previously reported bug fixes\n├── security/        # Privacy, masking, sensitive data, and boundary tests\n├── fixtures/        # Shared synthetic, non-sensitive fixtures\n├── conftest.py      # Shared pytest configuration and state reset\n└── __init__.py\n```\n\n---\n\n## 2. Test Execution Commands\n\n### Run all tests with standard library unittest:\n```bash\npython3 -m unittest discover -s tests -v\n```\n\n### Run specific test suites:\n```bash\npython3 -m unittest discover -s tests/unit -v\npython3 -m unittest discover -s tests/integration -v\npython3 -m unittest discover -s tests/regression -v\npython3 -m unittest discover -s tests/security -v\n```\n\n### Run baseline test entrypoint:\n```bash\npython3 test.py\n```\n\n---\n\n## 3. Test Standards & Guidelines\n\n1. **Deterministic:** Tests must not depend on network access, current system clock (use explicit `reference` arguments in date humanization), or specific OS environments.\n2. **Synthetic Data Only:** Real personal identifiers (کد ملی), bank cards, or phone numbers must NEVER appear in test fixtures or assertions.\n3. **Descriptive Names:** Test methods should clearly describe what property is being evaluated.\n4. **Regression Guarantee:** When fixing a defect, add a corresponding test method in `tests/regression/` (such as `tests/regression/test_v332_regressions.py` or a dedicated module like `tests/unit/test_pydantic.py`).\n",
    "headings": [
      {
        "id": "parsikit-testing-guide",
        "text": "ParsiKit Testing Guide",
        "level": 1
      },
      {
        "id": "1-test-suite-architecture",
        "text": "1. Test Suite Architecture",
        "level": 2
      },
      {
        "id": "2-test-execution-commands",
        "text": "2. Test Execution Commands",
        "level": 2
      },
      {
        "id": "run-all-tests-with-standard-library-unittest",
        "text": "Run all tests with standard library unittest:",
        "level": 3
      },
      {
        "id": "run-specific-test-suites",
        "text": "Run specific test suites:",
        "level": 3
      },
      {
        "id": "run-baseline-test-entrypoint",
        "text": "Run baseline test entrypoint:",
        "level": 3
      },
      {
        "id": "3-test-standards-guidelines",
        "text": "3. Test Standards & Guidelines",
        "level": 2
      }
    ],
    "filePath": "repo_data/docs/development/testing.md",
    "counterparts": {}
  }
];
