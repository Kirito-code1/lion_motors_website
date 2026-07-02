export type Lang = "EN" | "RU" | "UZ";

export const LANGS: { code: Lang; flag: string }[] = [
  { code: "UZ", flag: "🇺🇿" },
  { code: "RU", flag: "🇷🇺" },
  { code: "EN", flag: "🇬🇧" },
];

export const DEFAULT_LANG: Lang = "EN";

type Dict = Record<string, string>;

const en: Dict = {
  // Nav
  "nav.vehicles": "Vehicles",
  "nav.service": "Service",
  "nav.parts": "Parts",
  "nav.about": "About",
  "nav.contact": "Contact",
  "nav.getInTouch": "Get In Touch",

  // Hero
  "hero.eyebrow": "Official Commercial Vehicle Dealer — Uzbekistan",
  "hero.title1": "Driving",
  "hero.title2": "Business",
  "hero.title3": "Forward",
  "hero.subtitle":
    "Premium commercial vehicles, certified servicing, and genuine spare parts — powering Uzbekistan's fleet since 2008.",
  "hero.explore": "Explore Vehicles →",
  "hero.service": "Service Center →",
  "hero.scroll": "Scroll",
  "hero.stat1": "Years of Trust",
  "hero.stat2": "Vehicles Delivered",
  "hero.stat3": "Client Satisfaction",

  // Featured Vehicles
  "featured.eyebrow": "Fleet Solutions",
  "featured.title": "Featured Vehicles",
  "featured.viewAll": "View all models →",

  // Vehicle Card
  "card.viewSpecs": "View Specifications →",

  // Service Section
  "service.eyebrow": "Service Center",
  "service.title": "Certified Maintenance & Repair",
  "service.subtitle":
    "Our factory-trained technicians use only genuine parts and diagnostic equipment to keep your fleet running at peak performance.",
  "service.roadside": "Roadside Assistance",
  "service.f1.title": "Preventive Maintenance Programs",
  "service.f1.body":
    "Scheduled service intervals tailored to your operational needs and mileage patterns.",
  "service.f2.title": "Advanced Diagnostics",
  "service.f2.body":
    "OEM-level computer diagnostics for engine, transmission, ABS, and ECU systems.",
  "service.f3.title": "Express Repair Bays",
  "service.f3.body":
    "Dedicated fast-track service for common repairs — most completed within 4 hours.",
  "service.f4.title": "Fleet Management Integration",
  "service.f4.body":
    "Digital service records, automated reminders, and fleet health dashboards.",

  // Parts Section
  "parts.eyebrow": "Genuine Parts",
  "parts.title": "Spare Parts Catalog",
  "parts.subtitle":
    "OEM-certified components with full warranty coverage, available from our centralized warehouse with same-day dispatch.",
  "parts.c1.title": "Engine Components",
  "parts.c1.body": "Pistons, gaskets, turbochargers, and injection systems",
  "parts.c2.title": "Brake Systems",
  "parts.c2.body": "Pads, rotors, drums, air brakes, and ABS sensors",
  "parts.c3.title": "Body & Cabin",
  "parts.c3.body": "Bumpers, mirrors, lights, interior trim, and glass",
  "parts.c4.title": "Electrical Systems",
  "parts.c4.body": "Batteries, alternators, starters, wiring harnesses",

  // Track Record
  "track.eyebrow": "By The Numbers",
  "track.title": "Our Track Record",
  "track.stat1": "Years in Market",
  "track.stat2": "Vehicles Sold",
  "track.stat3": "Fleet Clients",
  "track.stat4": "Satisfaction Rate",

  // Contact Section
  "contact.eyebrow": "Get In Touch",
  "contact.title": "Contact Our Team",
  "contact.subtitle":
    "Ready to find the right vehicle for your business? Reach out and we'll get back to you within 24 hours.",
  "contact.phone": "Phone",
  "contact.email": "Email",
  "contact.address": "Address",
  "contact.hours": "Hours",
  "contact.addressValue": "Tashkent, Uzbekistan",
  "contact.hoursValue": "Mon–Sat: 9:00–18:00",
  "contact.formTitle": "Send a Request",
  "contact.formSubtitle":
    "Fill in the form below and our sales team will contact you.",
  "contact.fullName": "Full Name",
  "contact.phonePlaceholder": "Phone Number",
  "contact.interestedIn": "Interested In...",
  "contact.message": "Message (optional)",
  "contact.submit": "Submit Request",
  "contact.sent": "Request Sent",
  "contact.sentBody":
    "Thank you — our team will reach out within 24 hours.",
  "contact.i1": "Heavy Duty Trucks",
  "contact.i2": "Medium Duty Trucks",
  "contact.i3": "Light Commercial Vehicles",
  "contact.i4": "Spare Parts",
  "contact.i5": "Service & Maintenance",

  // Footer
  "footer.about":
    "Official commercial vehicle dealer in Uzbekistan. Sales, service, and genuine parts since 2008.",
  "footer.vehicles": "Vehicles",
  "footer.v1": "Heavy Duty",
  "footer.v2": "Medium Duty",
  "footer.v3": "Light Commercial",
  "footer.v4": "Special Vehicles",
  "footer.services": "Services",
  "footer.s1": "Maintenance",
  "footer.s2": "Repairs",
  "footer.s3": "Diagnostics",
  "footer.s4": "Roadside Help",
  "footer.company": "Company",
  "footer.c1": "About Us",
  "footer.c2": "Careers",
  "footer.c3": "News",
  "footer.contact": "Contact",
  "footer.rights": "© 2024 Lion Motors. All rights reserved.",
  "footer.privacy": "Privacy Policy",
  "footer.terms": "Terms of Service",

  // Vehicles Catalog
  "catalog.breadcrumbHome": "Home",
  "catalog.breadcrumbVehicles": "Vehicles",
  "catalog.title": "Vehicle Catalog",
  "catalog.subtitle":
    "Browse our complete lineup of commercial and passenger vehicles with detailed specs and pricing.",
  "catalog.type": "Vehicle Type",
  "catalog.price": "Price Range",
  "catalog.transmission": "Transmission",
  "catalog.fuel": "Fuel Type",
  "catalog.allTypes": "All Types",
  "catalog.allPrices": "All Prices",
  "catalog.all": "All",
  "catalog.under10": "Under $10,000",
  "catalog.price10to15": "$10,000 - $15,000",
  "catalog.price15to20": "$15,000 - $20,000",
  "catalog.over20": "Over $20,000",
  "catalog.showing": "Showing",
  "catalog.of": "of",
  "catalog.vehicles": "vehicles",
  "catalog.reset": "Reset Filters",
  "catalog.noResults": "No vehicles found",
  "catalog.noResultsBody": "Try adjusting your filters to see more results.",

  // Vehicle Detail
  "detail.startingPrice": "Starting Price",
  "detail.requestPrice": "Request Price",
  "detail.bookTestDrive": "Book Test Drive",
  "detail.whyPrefix": "Why",
  "detail.whyTitle": "Built for the Modern Driver",
  "detail.whySubtitle":
    "Every detail engineered for confidence, efficiency and everyday convenience.",
  "detail.specs": "Specifications",
  "detail.specsTitle": "Full Technical Details",
  "detail.gallery": "Gallery",
  "detail.galleryTitle": "Every Angle",
  "detail.pricing": "Pricing",
  "detail.trimTitle": "Choose Your Trim",
  "detail.trimSubtitle":
    "Flexible configurations to match your budget and needs. Prices exclude taxes and dealer options.",
  "detail.mostPopular": "Most Popular",
  "detail.select": "Select",
  "detail.ctaTitle": "Ready to Experience the",
  "detail.ctaSubtitle":
    "Book a test drive at our Tashkent showroom or request a personalized quote today.",
  "detail.callUs": "Call Us Now",

  // Privacy Policy
  "privacy.title": "Privacy Policy",
  "privacy.updated": "Last updated",
  "privacy.intro": "At Lion Motors, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information.",
  "privacy.section1.title": "1. Information We Collect",
  "privacy.section1.body": "We collect information you provide directly to us, including name, phone number, email address, and any other information you choose to provide when contacting us or submitting a request through our website.",
  "privacy.section2.title": "2. How We Use Your Information",
  "privacy.section2.body": "We use the information we collect to respond to your inquiries, provide customer support, send promotional communications (with your consent), and improve our services.",
  "privacy.section3.title": "3. Information Sharing",
  "privacy.section3.body": "We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as required by law or to fulfill your requests.",
  "privacy.section4.title": "4. Data Security",
  "privacy.section4.body": "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.",
  "privacy.section5.title": "5. Your Rights",
  "privacy.section5.body": "You have the right to access, correct, or delete your personal information. You may also object to or restrict certain processing of your data. Contact us at info@lionmotors.uz to exercise your rights.",
  "privacy.section6.title": "6. Cookies",
  "privacy.section6.body": "Our website uses cookies to enhance your browsing experience. You can control cookie settings through your browser preferences.",
  "privacy.section7.title": "7. Changes to This Policy",
  "privacy.section7.body": "We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page.",
  "privacy.section8.title": "8. Contact Us",
  "privacy.section8.body": "If you have any questions about this Privacy Policy, please contact us at info@lionmotors.uz or +998 71 123 45 67.",
};

const ru: Dict = {
  // Nav
  "nav.vehicles": "Автомобили",
  "nav.service": "Сервис",
  "nav.parts": "Запчасти",
  "nav.about": "О нас",
  "nav.contact": "Контакты",
  "nav.getInTouch": "Связаться",

  // Hero
  "hero.eyebrow": "Официальный дилер коммерческого транспорта — Узбекистан",
  "hero.title1": "Двигаем",
  "hero.title2": "Бизнес",
  "hero.title3": "Вперёд",
  "hero.subtitle":
    "Премиальный коммерческий транспорт, сертифицированное обслуживание и оригинальные запчасти — обеспечиваем автопарк Узбекистана с 2008 года.",
  "hero.explore": "Смотреть автомобили →",
  "hero.service": "Сервисный центр →",
  "hero.scroll": "Листайте",
  "hero.stat1": "Лет доверия",
  "hero.stat2": "Авто продано",
  "hero.stat3": "Довольных клиентов",

  // Featured Vehicles
  "featured.eyebrow": "Решения для автопарка",
  "featured.title": "Популярные автомобили",
  "featured.viewAll": "Все модели →",

  // Vehicle Card
  "card.viewSpecs": "Смотреть характеристики →",

  // Service Section
  "service.eyebrow": "Сервисный центр",
  "service.title": "Сертифицированное обслуживание и ремонт",
  "service.subtitle":
    "Нашими сертифицированными механиками используются только оригинальные запчасти и диагностическое оборудование, чтобы ваш автопарк работал на максимальной мощности.",
  "service.roadside": "Помощь на дороге",
  "service.f1.title": "Программы профилактического обслуживания",
  "service.f1.body":
    "Плановое обслуживание с учётом ваших эксплуатационных потребностей и пробега.",
  "service.f2.title": "Продвинутая диагностика",
  "service.f2.body":
    "Компьютерная диагностика уровня OEM для двигателя, трансмиссии, ABS и ЭБУ.",
  "service.f3.title": "Экспресс-ремонт",
  "service.f3.body":
    "Выделенная быстрая линия обслуживания — большинство работ выполняется за 4 часа.",
  "service.f4.title": "Интеграция управления автопарком",
  "service.f4.body":
    "Цифровые сервисные записи, автоматические напоминания и панели мониторинга.",

  // Parts Section
  "parts.eyebrow": "Оригинальные запчасти",
  "parts.title": "Каталог запчастей",
  "parts.subtitle":
    "Сертифицированные OEM-компоненты с полной гарантией, доступны на нашем центральном складе с отправкой в день заказа.",
  "parts.c1.title": "Компоненты двигателя",
  "parts.c1.body": "Поршни, прокладки, турбокомпрессоры и системы впрыска",
  "parts.c2.title": "Тормозные системы",
  "parts.c2.body": "Колодки, диски, барабаны, пневмотормоза и датчики ABS",
  "parts.c3.title": "Кузов и салон",
  "parts.c3.body": "Бамперы, зеркала, фары, отделка салона и стёкла",
  "parts.c4.title": "Электросистемы",
  "parts.c4.body": "Аккумуляторы, генераторы, стартеры, проводка",

  // Track Record
  "track.eyebrow": "В цифрах",
  "track.title": "Наши достижения",
  "track.stat1": "Лет на рынке",
  "track.stat2": "Авто продано",
  "track.stat3": "Корпоративных клиентов",
  "track.stat4": "Уровень удовлетворённости",

  // Contact Section
  "contact.eyebrow": "Связаться с нами",
  "contact.title": "Свяжитесь с нашей командой",
  "contact.subtitle":
    "Готовы найти подходящий автомобиль для вашего бизнеса? Свяжитесь с нами, и мы ответим в течение 24 часов.",
  "contact.phone": "Телефон",
  "contact.email": "Эл. почта",
  "contact.address": "Адрес",
  "contact.hours": "Часы работы",
  "contact.addressValue": "Ташкент, Узбекистан",
  "contact.hoursValue": "Пн–Сб: 9:00–18:00",
  "contact.formTitle": "Отправить заявку",
  "contact.formSubtitle":
    "Заполните форму ниже, и наша команда продаж свяжется с вами.",
  "contact.fullName": "Полное имя",
  "contact.phonePlaceholder": "Номер телефона",
  "contact.interestedIn": "Интересует...",
  "contact.message": "Сообщение (необязательно)",
  "contact.submit": "Отправить заявку",
  "contact.sent": "Заявка отправлена",
  "contact.sentBody":
    "Спасибо — наша команда свяжется с вами в течение 24 часов.",
  "contact.i1": "Грузовики большой грузоподъёмности",
  "contact.i2": "Грузовики средней грузоподъёмности",
  "contact.i3": "Лёгкий коммерческий транспорт",
  "contact.i4": "Запчасти",
  "contact.i5": "Сервис и обслуживание",

  // Footer
  "footer.about":
    "Официальный дилер коммерческого транспорта в Узбекистане. Продажи, сервис и оригинальные запчасти с 2008 года.",
  "footer.vehicles": "Автомобили",
  "footer.v1": "Большой класс",
  "footer.v2": "Средний класс",
  "footer.v3": "Лёгкий коммерческий",
  "footer.v4": "Спецтранспорт",
  "footer.services": "Услуги",
  "footer.s1": "Обслуживание",
  "footer.s2": "Ремонт",
  "footer.s3": "Диагностика",
  "footer.s4": "Помощь на дороге",
  "footer.company": "Компания",
  "footer.c1": "О нас",
  "footer.c2": "Вакансии",
  "footer.c3": "Новости",
  "footer.contact": "Контакты",
  "footer.rights": "© 2024 Lion Motors. Все права защищены.",
  "footer.privacy": "Политика конфиденциальности",
  "footer.terms": "Условия использования",

  // Vehicles Catalog
  "catalog.breadcrumbHome": "Главная",
  "catalog.breadcrumbVehicles": "Автомобили",
  "catalog.title": "Каталог автомобилей",
  "catalog.subtitle":
    "Просмотрите нашу полную линейку коммерческого и пассажирского транспорта с подробными характеристиками и ценами.",
  "catalog.type": "Тип авто",
  "catalog.price": "Цена",
  "catalog.transmission": "Трансмиссия",
  "catalog.fuel": "Топливо",
  "catalog.allTypes": "Все типы",
  "catalog.allPrices": "Все цены",
  "catalog.all": "Все",
  "catalog.under10": "До $10,000",
  "catalog.price10to15": "$10,000 - $15,000",
  "catalog.price15to20": "$15,000 - $20,000",
  "catalog.over20": "Свыше $20,000",
  "catalog.showing": "Показано",
  "catalog.of": "из",
  "catalog.vehicles": "авто",
  "catalog.reset": "Сбросить фильтры",
  "catalog.noResults": "Авто не найдено",
  "catalog.noResultsBody": "Попробуйте изменить фильтры для большего количества результатов.",

  // Vehicle Detail
  "detail.startingPrice": "Начальная цена",
  "detail.requestPrice": "Запросить цену",
  "detail.bookTestDrive": "Тест-драйв",
  "detail.whyPrefix": "Почему",
  "detail.whyTitle": "Создан для современного водителя",
  "detail.whySubtitle":
    "Каждая деталь разработана для уверенности, эффективности и повседневного удобства.",
  "detail.specs": "Характеристики",
  "detail.specsTitle": "Полные технические данные",
  "detail.gallery": "Галерея",
  "detail.galleryTitle": "Со всех ракурсов",
  "detail.pricing": "Цены",
  "detail.trimTitle": "Выберите комплектацию",
  "detail.trimSubtitle":
    "Гибкие конфигурации под ваш бюджет и потребности. Цены указаны без учёта налогов и доп. опций.",
  "detail.mostPopular": "Популярная",
  "detail.select": "Выбрать",
  "detail.ctaTitle": "Готовы попробовать",
  "detail.ctaSubtitle":
    "Запишитесь на тест-драйв в нашем шоуруме в Ташкенте или запросите персональное предложение.",
  "detail.callUs": "Позвонить",

  // Privacy Policy
  "privacy.title": "Политика конфиденциальности",
  "privacy.updated": "Последнее обновление",
  "privacy.intro": "В Lion Motors мы стремимся защищать вашу конфиденциальность. Эта Политика конфиденциальности объясняет, как мы собираем, используем и защищаем вашу личную информацию.",
  "privacy.section1.title": "1. Информация, которую мы собираем",
  "privacy.section1.body": "Мы собираем информацию, которую вы предоставляете нам напрямую, включая имя, номер телефона, адрес электронной почты и любую другую информацию, которую вы решите предоставить при обращении к нам или отправке запроса через наш веб-сайт.",
  "privacy.section2.title": "2. Как мы используем вашу информацию",
  "privacy.section2.body": "Мы используем собранную информацию для ответа на ваши запросы, предоставления поддержки клиентов, отправки рекламных сообщений (с вашего согласия) и улучшения наших услуг.",
  "privacy.section3.title": "3. Передача информации",
  "privacy.section3.body": "Мы не продаём, не передаём и иным образом не передаём вашу личную информацию третьим лицам без вашего согласия, за исключением случаев, требуемых законом или для выполнения ваших запросов.",
  "privacy.section4.title": "4. Безопасность данных",
  "privacy.section4.body": "Мы внедряем соответствующие технические и организационные меры для защиты вашей личной информации от несанкционированного доступа, изменения, раскрытия или уничтожения.",
  "privacy.section5.title": "5. Ваши права",
  "privacy.section5.body": "Вы имеете право на доступ, исправление или удаление вашей личной информации. Вы также можете возражать или ограничивать определённую обработку ваших данных. Свяжитесь с нами по адресу info@lionmotors.uz для осуществления своих прав.",
  "privacy.section6.title": "6. Файлы cookie",
  "privacy.section6.body": "Наш веб-сайт использует файлы cookie для улучшения вашего опыта просмотра. Вы можете контролировать настройки cookie через настройки вашего браузера.",
  "privacy.section7.title": "7. Изменения в этой политике",
  "privacy.section7.body": "Мы можем время от времени обновлять эту Политику конфиденциальности. Мы уведомим вас о любых изменениях, разместив новую политику на этой странице.",
  "privacy.section8.title": "8. Свяжитесь с нами",
  "privacy.section8.body": "Если у вас есть вопросы об этой Политике конфиденциальности, свяжитесь с нами по адресу info@lionmotors.uz или +998 71 123 45 67.",

  // Credit Calculator
  "calculator.title": "Кредитный калькулятор",
  "calculator.downPayment": "Первоначальный взнос",
  "calculator.loanTerm": "Срок кредита",
  "calculator.interestRate": "Процентная ставка",
  "calculator.months": "мес.",
  "calculator.monthlyPayment": "Ежемесячный платёж",
  "calculator.totalInterest": "Переплата",
  "calculator.totalAmount": "Итого к оплате",
  "calculator.applyNow": "Оформить кредит →",

  // Test Drive
  "testdrive.title": "Запись на тест-драйв",
  "testdrive.name": "Ваше имя",
  "testdrive.phone": "Номер телефона",
  "testdrive.date": "Желаемая дата",
  "testdrive.time": "Желаемое время",
  "testdrive.selectTime": "Выберите время",
  "testdrive.vehicle": "Автомобиль",
  "testdrive.message": "Сообщение (необязательно)",
  "testdrive.submit": "Записаться на тест-драйв",
  "testdrive.submitted": "Заявка отправлена!",
  "testdrive.submittedBody": "Наша команда свяжется с вами в течение 24 часов для подтверждения тест-драйва.",

  // Compare
  "compare.eyebrow": "Сравнение",
  "compare.title": "Сравнить автомобили",
  "compare.subtitle": "Выберите до 3 автомобилей для сравнения характеристик и цен.",
  "compare.empty": "Вы ещё не выбрали автомобили для сравнения.",
  "compare.browseVehicles": "Смотреть каталог →",
  "compare.addVehicle": "Добавить автомобиль",
  "compare.selectVehicle": "Выберите автомобиль",
  "compare.specification": "Характеристика",
  "compare.price": "Цена",
  "compare.category": "Класс",
  "compare.fuel": "Топливо",
  "compare.transmission": "Трансмиссия",
  "compare.viewDetails": "Подробнее →",
};

const uz: Dict = {
  // Nav
  "nav.vehicles": "Avtomobillar",
  "nav.service": "Xizmat",
  "nav.parts": "Ehtiyot qismlar",
  "nav.about": "Biz haqimizda",
  "nav.contact": "Aloqa",
  "nav.getInTouch": "Bog'lanish",

  // Hero
  "hero.eyebrow": "Rasmiy tijorat transporti dileri — O'zbekiston",
  "hero.title1": "Biznesni",
  "hero.title2": "Oldinga",
  "hero.title3": "Sürmoqda",
  "hero.subtitle":
    "Premium tijorat transportlari, sertifikatlangan xizmat va original ehtiyot qismlar — 2008-yildan beri O'zbekiston avtoparkini ta'minlamoqda.",
  "hero.explore": "Avtomobillarni ko'rish →",
  "hero.service": "Xizmat markazi →",
  "hero.scroll": "Suring",
  "hero.stat1": "Ishonch yili",
  "hero.stat2": "Yetkazilgan avto",
  "hero.stat3": "Mijoz mamnunligi",

  // Featured Vehicles
  "featured.eyebrow": "Avtopark yechimlari",
  "featured.title": "Taniqli avtomobillar",
  "featured.viewAll": "Barcha modellar →",

  // Vehicle Card
  "card.viewSpecs": "Xususiyatlarni ko'rish →",

  // Service Section
  "service.eyebrow": "Xizmat markazi",
  "service.title": "Sertifikatlangan texnik xizmat va ta'mir",
  "service.subtitle":
    "Bizning sertifikatlangan mutaxassislarimiz avtoparkingizni eng yuqori samarada ishlashi uchun faqat original qismlar va diagnostika uskunalarni ishlatadilar.",
  "service.roadside": "Yo'l bo'yida yordam",
  "service.f1.title": "Profilaktik xizmat dasturlari",
  "service.f1.body":
    "Operatsion ehtiyojlaringiz va yurish naqshlariga moslashtirilgan rejalashtirilgan xizmat intervalgallari.",
  "service.f2.title": "Murakkab diagnostika",
  "service.f2.body":
    "Dvigatel, transmissiya, ABS va ECU tizimlari uchun OEM darajadagi kompyuter diagnostikasi.",
  "service.f3.title": "Tezkor ta'mir zonasi",
  "service.f3.body":
    "Tej-tej ta'mirlar uchun maxsus tezkor xizmat — aksariyati 4 soat ichida bajariladi.",
  "service.f4.title": "Avtopark boshqaruvi integratsiyasi",
  "service.f4.body":
    "Raqamli xizmat yozuvlari, avtomatik eslatmalar va avtopark salomatligi panellari.",

  // Parts Section
  "parts.eyebrow": "Original ehtiyot qismlar",
  "parts.title": "Ehtiyot qismlar katalogi",
  "parts.subtitle":
    "To'liq kafolat bilan OEM sertifikatlangan komponentlar, markaziy ombodimizdan shu kuni jo'natma bilan.",
  "parts.c1.title": "Dvigatel komponentlari",
  "parts.c1.body": "Porshenlar, prokladkalar, turbo kompressorlar va inyeksiya tizimlari",
  "parts.c2.title": "Tormoz tizimlari",
  "parts.c2.body": "Kolodkalar, diskilar, barabanlar, havo tormozlari va ABS sensorlari",
  "parts.c3.title": "Kuzov va salon",
  "parts.c3.body": "Bamperlar, oynalar, faralar, salon bezaklari va oynalar",
  "parts.c4.title": "Elektr tizimlari",
  "parts.c4.body": "Batareyalar, generatorlar, starterlar, sim ulagichlari",

  // Track Record
  "track.eyebrow": "Raqamlarda",
  "track.title": "Bizning yutuqlarimiz",
  "track.stat1": "Bozorda yillar",
  "track.stat2": "Sotilgan avto",
  "track.stat3": "Korporativ mijozlar",
  "track.stat4": "Mamnunlik darajasi",

  // Contact Section
  "contact.eyebrow": "Bog'lanish",
  "contact.title": "Bizning jamoamiz bilan bog'laning",
  "contact.subtitle":
    "Biznesingiz uchun to'g'ri avtomobilni topishga tayyormisiz? Bog'laning va 24 soat ichida javob beramiz.",
  "contact.phone": "Telefon",
  "contact.email": "Email",
  "contact.address": "Manzil",
  "contact.hours": "Ish soatlari",
  "contact.addressValue": "Toshkent, O'zbekiston",
  "contact.hoursValue": "Dush–Shan: 9:00–18:00",
  "contact.formTitle": "So'rov yuboring",
  "contact.formSubtitle":
    "Quyidagi shaklni to'ldiring, bizning savdo jamoamiz siz bilan bog'lanadi.",
  "contact.fullName": "To'liq ism",
  "contact.phonePlaceholder": "Telefon raqami",
  "contact.interestedIn": "Qiziqish...",
  "contact.message": "Xabar (ixtiyoriy)",
  "contact.submit": "So'rov yuborish",
  "contact.sent": "So'rov yuborildi",
  "contact.sentBody":
    "Rahmat — jamoamiz 24 soat ichida siz bilan bog'lanadi.",
  "contact.i1": "Og'ir yuk avtomobillar",
  "contact.i2": "O'rta yuk avtomobillar",
  "contact.i3": "Yengil tijorat transportlari",
  "contact.i4": "Ehtiyot qismlar",
  "contact.i5": "Xizmat va ta'mir",

  // Footer
  "footer.about":
    "O'zbekistonda rasmiy tijorat transporti dileri. 2008-yildan beri savdo, xizmat va original ehtiyot qismlar.",
  "footer.vehicles": "Avtomobillar",
  "footer.v1": "Og'ir sinf",
  "footer.v2": "O'rta sinf",
  "footer.v3": "Yengil tijorat",
  "footer.v4": "Maxsus transport",
  "footer.services": "Xizmatlar",
  "footer.s1": "Texnik xizmat",
  "footer.s2": "Ta'mir",
  "footer.s3": "Diagnostika",
  "footer.s4": "Yo'l yordami",
  "footer.company": "Kompaniya",
  "footer.c1": "Biz haqimizda",
  "footer.c2": "Vakansiyalar",
  "footer.c3": "Yangiliklar",
  "footer.contact": "Aloqa",
  "footer.rights": "© 2024 Lion Motors. Barcha huquqlar himoyalangan.",
  "footer.privacy": "Maxfiylik siyosati",
  "footer.terms": "Foydalanish shartlari",

  // Vehicles Catalog
  "catalog.breadcrumbHome": "Bosh sahifa",
  "catalog.breadcrumbVehicles": "Avtomobillar",
  "catalog.title": "Avtomobillar katalogi",
  "catalog.subtitle":
    "Batafsil xususiyatlar va narxlar bilan tijorat va yo'lovchi transportlarining to'liq assortimentini ko'ring.",
  "catalog.type": "Avtomobil turi",
  "catalog.price": "Narx oralig'i",
  "catalog.transmission": "Transmissiya",
  "catalog.fuel": "Yoqilg'i turi",
  "catalog.allTypes": "Barcha turlar",
  "catalog.allPrices": "Barcha narxlar",
  "catalog.all": "Barchasi",
  "catalog.under10": "$10,000 gacha",
  "catalog.price10to15": "$10,000 - $15,000",
  "catalog.price15to20": "$15,000 - $20,000",
  "catalog.over20": "$20,000 dan yuqori",
  "catalog.showing": "Ko'rsatilmoqda",
  "catalog.of": "/",
  "catalog.vehicles": "avto",
  "catalog.reset": "Filtrlarni tiklash",
  "catalog.noResults": "Avtomobil topilmadi",
  "catalog.noResultsBody":
    "Ko'proq natijalar uchun filtrlarni o'zgartirib ko'ring.",

  // Vehicle Detail
  "detail.startingPrice": "Boshlang'ich narx",
  "detail.requestPrice": "Narx so'rash",
  "detail.bookTestDrive": "Test-drive",
  "detail.whyPrefix": "Nega",
  "detail.whyTitle": "Zamonaviy haydovchi uchun yaratilgan",
  "detail.whySubtitle":
    "Har bir detal ishonch, samaradorlik va kundalik qulaylik uchun muhandislik qilingan.",
  "detail.specs": "Xususiyatlar",
  "detail.specsTitle": "To'liq texnik ma'lumotlar",
  "detail.gallery": "Galereya",
  "detail.galleryTitle": "Har tomondan",
  "detail.pricing": "Narxlar",
  "detail.trimTitle": "Komplektatsiyani tanlang",
  "detail.trimSubtitle":
    "Byudjetingiz va ehtiyojingizga mos moslashuvchan konfiguratsiyalar. Narxlar soliq va qo'shimcha opsiyalarni o'z ichiga olmaydi.",
  "detail.mostPopular": "Mashhur",
  "detail.select": "Tanlash",
  "detail.ctaTitle": "Sinashga tayyormisiz",
  "detail.ctaSubtitle":
    "Toshkentdagi shourumimizda test-drivega yoziling yoki shaxsiy taklif so'rang.",
  "detail.callUs": "Qo'ng'iroq qilish",

  // Privacy Policy
  "privacy.title": "Maxfiylik siyosati",
  "privacy.updated": "Oxirgi yangilangan",
  "privacy.intro": "Lion Motors kompaniyasida biz sizning maxfiyligingizni himoya qilishga intilamiz. Ushbu Maxfiylik siyosati bizning shaxsiy ma'lumotlaringizni qanday to'plash, ishlatish va himoya qilishimizni tushuntiradi.",
  "privacy.section1.title": "1. To'planadigan ma'lumotlar",
  "privacy.section1.body": "Biz siz to'g'ridan-to'g'ri taqdim etgan ma'lumotlarni to'playmiz, jumladan ism, telefon raqami, elektron pochta manzili va veb-saytimiz orqali bizga murojaat qilganingizda yoki so'rov yuborganingizda taqdim etishni tanlagan boshqa ma'lumotlar.",
  "privacy.section2.title": "2. Ma'lumotlardan foydalanish",
  "privacy.section2.body": "Biz to'plangan ma'lumotlardan so'rovlaringizga javob berish, mijozlarni qo'llab-quvvatlash, reklama xabarlarni yuborish (sizning roziligingiz bilan) va xizmatlarimizni yaxshilash uchun foydalanamiz.",
  "privacy.section3.title": "3. Ma'lumotlarni uzatish",
  "privacy.section3.body": "Biz sizning shaxsiy ma'lumotlaringizni sizning roziligingizsiz uchinchi shaxslarga sotmaymiz, almashmaymiz yoki boshqa tarzda uzatmaymiz, qonun talab qiladigan holatlar yoki so'rovlaringizni bajarish bundan mustasno.",
  "privacy.section4.title": "4. Ma'lumotlar xavfsizligi",
  "privacy.section4.body": "Biz shaxsiy ma'lumotlaringizni ruxsatsiz kirish, o'zgartirish, oshkor qilish yoki yo'q qilishdan himoya qilish uchun tegishli texnik va tashkiliy choralarni amalga oshiramiz.",
  "privacy.section5.title": "5. Sizning huquqlaringiz",
  "privacy.section5.body": "Siz shaxsiy ma'lumotlaringizga kirish, tuzatish yoki o'chirish huquqiga egasiz. Shuningdek, ma'lumotlaringizni qayta ishlashga e'tiroz bildirishingiz yoki cheklashingiz mumkin. Huquqlaringizni amalga oshirish uchun info@lionmotors.uz manziliga bog'laning.",
  "privacy.section6.title": "6. Cookie fayllar",
  "privacy.section6.body": "Bizning veb-saytimiz ko'rish tajribangizni yaxshilash uchun cookie fayllardan foydalanadi. Siz brauzer sozlamalari orqali cookie sozlamalarini boshqarishingiz mumkin.",
  "privacy.section7.title": "7. Siyosatdagi o'zgarishlar",
  "privacy.section7.body": "Biz ushbu Maxfiylik siyosatini vaqti-vaqti bilan yangilashimiz mumkin. Biz har qanday o'zgarishlar haqida yangi siyosatni ushbu sahifada joylashtirish orqali xabar beramiz.",
  "privacy.section8.title": "8. Biz bilan bog'lanish",
  "privacy.section8.body": "Agar sizda ushbu Maxfiylik siyosati bo'yicha savollar bo'lsa, info@lionmotors.uz yoki +998 71 123 45 67 orqali biz bilan bog'laning.",

  // Credit Calculator
  "calculator.title": "Kredit kalkulyatori",
  "calculator.downPayment": "Dastlabki to'lov",
  "calculator.loanTerm": "Kredit muddati",
  "calculator.interestRate": "Foiz stavkasi",
  "calculator.months": "oy",
  "calculator.monthlyPayment": "Oylik to'lov",
  "calculator.totalInterest": "Jami foiz",
  "calculator.totalAmount": "Jami to'lov",
  "calculator.applyNow": "Kreditga rasmiylashtirish →",

  // Test Drive
  "testdrive.title": "Test-drivega yozilish",
  "testdrive.name": "Ismingiz",
  "testdrive.phone": "Telefon raqami",
  "testdrive.date": "Tanlangan sana",
  "testdrive.time": "Tanlangan vaqt",
  "testdrive.selectTime": "Vaqt tanlang",
  "testdrive.vehicle": "Avtomobil",
  "testdrive.message": "Xabar (ixtiyoriy)",
  "testdrive.submit": "Test-drivega yozilish",
  "testdrive.submitted": "So'rov yuborildi!",
  "testdrive.submittedBody": "Jamoamiz 24 soat ichida test-driveni tasdiqlash uchun siz bilan bog'lanadi.",

  // Compare
  "compare.eyebrow": "Taqqoslash",
  "compare.title": "Avtomobillarni taqqoslang",
  "compare.subtitle": "Xususiyatlar va narxlarni taqqoslash uchun 3 tagacha avtomobil tanlang.",
  "compare.empty": "Siz hali taqqoslash uchun avtomobil tanlamadingiz.",
  "compare.browseVehicles": "Katalogni ko'rish →",
  "compare.addVehicle": "Avtomobil qo'shish",
  "compare.selectVehicle": "Avtomobil tanlang",
  "compare.specification": "Xususiyat",
  "compare.price": "Narx",
  "compare.category": "Kategoriya",
  "compare.fuel": "Yoqilg'i",
  "compare.transmission": "Transmissiya",
  "compare.viewDetails": "Batafsil →",
};

export const dictionaries: Record<Lang, Dict> = { EN: en, RU: ru, UZ: uz };
