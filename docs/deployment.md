# راه‌اندازی GitHub Pages

مخزن RTD اکنون workflow انتشار از GitHub Actions دارد. برای نخستین انتشار، خود قابلیت Pages باید یک‌بار در تنظیمات مخزن فعال شود؛ توکن workflow در این محیط اجازه ایجاد اولیه Pages site را ندارد.

## فعال‌سازی اولیه

1. وارد [Settings → Pages مخزن RTD](https://github.com/Shaiinarab/zand-ce-roadmap-rtd/settings/pages) شوید.
2. در بخش **Build and deployment**، مقدار **Source** را روی **GitHub Actions** بگذارید.
3. به زبانه **Actions** بروید و workflow با نام **Build and deploy RTD Roadmap** را اجرا کنید؛ یا یک commit جدید روی شاخه main ثبت کنید.
4. پس از موفقیت jobهای Build و Deploy، وب‌سایت در نشانی زیر منتشر می‌شود:
   https://shaiinarab.github.io/zand-ce-roadmap-rtd/

## اگر انتشار متوقف شد

- خطای **Get Pages site failed / Not Found**: قابلیت Pages هنوز در تنظیمات مخزن فعال نشده است؛ مرحله‌های بالا را انجام دهید.
- خطای **Resource not accessible by integration** هنگام ایجاد Pages site: تنظیم اولیه را از صفحه Settings → Pages انجام دهید؛ workflow به‌تنهایی مجوز کافی برای ایجاد سایت جدید ندارد.
- خطای **Missing or empty required file**: فایل مفقود را در repository بررسی کنید؛ مرحله اعتبارسنجی پیش از ساخت artifact اجرا می‌شود.
- وضعیت آخرین build و deploy را در [GitHub Actions](https://github.com/Shaiinarab/zand-ce-roadmap-rtd/actions) ببینید.

## انتشار و مسیر فایل‌ها

Workflow خروجی ایستا را در مسیر dist/ آماده می‌کند و سپس با actions/upload-pages-artifact و actions/deploy-pages منتشر می‌کند. فایل‌های Markdown، قالب‌ها و manifest نیز همراه خروجی کپی می‌شوند. وب‌سایت به Node، Go، API خارجی یا build service پولی در زمان اجرا وابسته نیست.
