// Texts of the privacy policy and cookie policy, per language.
// Controller details: Webbond, CVR 44894181, København, info@webbond.dk.

export type LegalSection = { h: string; p?: string[]; list?: string[] };
export type LegalDoc = { title: string; updated: string; intro: string; sections: LegalSection[] };
type Locale = "da" | "en" | "uk" | "ru";

const CONTROLLER = "Webbond, CVR 44894181, København, Danmark, info@webbond.dk";

export const privacy: Record<Locale, LegalDoc> = {
  da: {
    title: "Privatlivspolitik",
    updated: "Senest opdateret: 15. december 2026",
    intro:
      "Her kan du læse, hvordan Webbond behandler dine personoplysninger, når du besøger webbond.dk eller kontakter os. Vi følger databeskyttelsesforordningen (GDPR) og den danske databeskyttelseslov.",
    sections: [
      { h: "1. Dataansvarlig", p: [CONTROLLER] },
      {
        h: "2. Hvilke oplysninger vi behandler",
        list: [
          "Kontaktformular: navn, telefonnummer, e-mail, valgt ydelse og din besked.",
          "E-mail og telefon: de oplysninger, du selv sender os.",
          "Besøg på hjemmesiden: teknisk information som IP-adresse, browser og enhed (serverlogs hos vores hostingudbyder).",
          "Statistik og marketing: kun hvis du har givet samtykke til cookies, se vores cookiepolitik.",
        ],
      },
      {
        h: "3. Formål og retsgrundlag",
        list: [
          "At besvare din henvendelse og give dig et tilbud: GDPR art. 6, stk. 1, litra b (forhandling og indgåelse af aftale).",
          "At drive og sikre hjemmesiden: GDPR art. 6, stk. 1, litra f (legitim interesse).",
          "Statistik og marketing via cookies: GDPR art. 6, stk. 1, litra a (samtykke), jf. cookiebekendtgørelsen.",
          "Bogføring af fakturaer for kunder: GDPR art. 6, stk. 1, litra c (bogføringsloven).",
        ],
      },
      {
        h: "4. Modtagere og databehandlere",
        p: [
          "Vi sælger aldrig dine oplysninger. Vi bruger følgende leverandører, som behandler data på vores vegne:",
        ],
        list: [
          "Vercel Inc. (hosting af hjemmesiden), USA – overførsel sker under EU-U.S. Data Privacy Framework.",
          "Telegram (intern notifikation, når kontaktformularen sendes) – uden for EU; overførslen er nødvendig for at kunne behandle din henvendelse (GDPR art. 49, stk. 1, litra b).",
          "Google Ireland Ltd. (Google Workspace e-mail og, med samtykke, Google Tag Manager / Analytics).",
          "Spline (3D-grafik på forsiden hentes fra prod.spline.design; din IP-adresse sendes til deres server).",
        ],
      },
      {
        h: "5. Opbevaring",
        list: [
          "Henvendelser via formular og e-mail: op til 12 måneder efter sidste kontakt, hvis der ikke indgås aftale.",
          "Kundedata og fakturaer: 5 år efter regnskabsårets udløb (bogføringsloven).",
          "Cookies: se cookiepolitikken.",
        ],
      },
      {
        h: "6. Dine rettigheder",
        p: [
          "Du har ret til indsigt, berigtigelse, sletning, begrænsning, dataportabilitet og til at gøre indsigelse. Har du givet samtykke, kan du til enhver tid trække det tilbage via linket “Cookie-indstillinger” nederst på siden. Skriv til info@webbond.dk for at bruge dine rettigheder.",
          "Du kan klage til Datatilsynet, Carl Jacobsens Vej 35, 2500 Valby, www.datatilsynet.dk.",
        ],
      },
      { h: "7. Ændringer", p: ["Vi opdaterer denne politik, når det er nødvendigt. Datoen øverst viser den seneste version."] },
    ],
  },
  en: {
    title: "Privacy policy",
    updated: "Last updated: 15 December 2026",
    intro:
      "This policy explains how Webbond processes your personal data when you visit webbond.dk or contact us. We comply with the GDPR and the Danish Data Protection Act.",
    sections: [
      { h: "1. Data controller", p: [CONTROLLER] },
      {
        h: "2. What we process",
        list: [
          "Contact form: name, phone number, email, chosen service and your message.",
          "Email and phone: the information you send us yourself.",
          "Website visits: technical data such as IP address, browser and device (server logs at our hosting provider).",
          "Statistics and marketing: only if you have consented to cookies, see our cookie policy.",
        ],
      },
      {
        h: "3. Purposes and legal basis",
        list: [
          "Answering your request and giving you an offer: GDPR Art. 6(1)(b).",
          "Running and securing the website: GDPR Art. 6(1)(f) (legitimate interest).",
          "Statistics and marketing cookies: GDPR Art. 6(1)(a) (consent) and the Danish Cookie Order.",
          "Bookkeeping for clients: GDPR Art. 6(1)(c) (Danish Bookkeeping Act).",
        ],
      },
      {
        h: "4. Recipients and processors",
        p: ["We never sell your data. We use these providers, who process data on our behalf:"],
        list: [
          "Vercel Inc. (website hosting), USA – transfers under the EU-U.S. Data Privacy Framework.",
          "Telegram (internal notification when the contact form is sent) – outside the EU; the transfer is necessary to handle your request (GDPR Art. 49(1)(b)).",
          "Google Ireland Ltd. (Google Workspace email and, with consent, Google Tag Manager / Analytics).",
          "Spline (3D graphics on the home page are loaded from prod.spline.design; your IP address is sent to their server).",
        ],
      },
      {
        h: "5. Retention",
        list: [
          "Form and email requests: up to 12 months after the last contact if no agreement is made.",
          "Client data and invoices: 5 years after the end of the financial year (Bookkeeping Act).",
          "Cookies: see the cookie policy.",
        ],
      },
      {
        h: "6. Your rights",
        p: [
          "You have the right of access, rectification, erasure, restriction, data portability and to object. You can withdraw consent at any time via “Cookie settings” at the bottom of the page. Write to info@webbond.dk to use your rights.",
          "You can complain to the Danish Data Protection Agency (Datatilsynet), Carl Jacobsens Vej 35, 2500 Valby, www.datatilsynet.dk.",
        ],
      },
      { h: "7. Changes", p: ["We update this policy when needed. The date at the top shows the latest version."] },
    ],
  },
  uk: {
    title: "Політика конфіденційності",
    updated: "Останнє оновлення: 15 грудня 2026",
    intro:
      "Тут пояснено, як Webbond обробляє ваші персональні дані, коли ви відвідуєте webbond.dk або звертаєтеся до нас. Ми дотримуємося GDPR та данського закону про захист даних.",
    sections: [
      { h: "1. Контролер даних", p: [CONTROLLER] },
      {
        h: "2. Які дані ми обробляємо",
        list: [
          "Контактна форма: ім'я, телефон, e-mail, обрана послуга та ваше повідомлення.",
          "E-mail і телефон: дані, які ви самі нам надсилаєте.",
          "Відвідування сайту: технічні дані (IP-адреса, браузер, пристрій) у журналах нашого хостингу.",
          "Статистика та маркетинг: лише за вашою згодою на cookies, див. політику cookies.",
        ],
      },
      {
        h: "3. Мета та правова підстава",
        list: [
          "Відповідь на запит і підготовка пропозиції: GDPR ст. 6(1)(b).",
          "Робота та безпека сайту: GDPR ст. 6(1)(f) (законний інтерес).",
          "Статистичні та маркетингові cookies: GDPR ст. 6(1)(a) (згода) і данські правила щодо cookies.",
          "Бухгалтерський облік для клієнтів: GDPR ст. 6(1)(c).",
        ],
      },
      {
        h: "4. Отримувачі та обробники",
        p: ["Ми ніколи не продаємо ваші дані. Ми користуємося такими постачальниками:"],
        list: [
          "Vercel Inc. (хостинг сайту), США – передача на підставі EU-U.S. Data Privacy Framework.",
          "Telegram (внутрішнє сповіщення про нову заявку) – поза ЄС; передача необхідна для обробки вашого запиту (GDPR ст. 49(1)(b)).",
          "Google Ireland Ltd. (пошта Google Workspace і, за згодою, Google Tag Manager / Analytics).",
          "Spline (3D-графіка на головній завантажується з prod.spline.design; ваша IP-адреса передається їхньому серверу).",
        ],
      },
      {
        h: "5. Строк зберігання",
        list: [
          "Заявки з форми та листи: до 12 місяців після останнього контакту, якщо договір не укладено.",
          "Дані клієнтів і рахунки: 5 років після закінчення фінансового року.",
          "Cookies: див. політику cookies.",
        ],
      },
      {
        h: "6. Ваші права",
        p: [
          "Ви маєте право на доступ, виправлення, видалення, обмеження обробки, перенесення даних і заперечення. Згоду можна відкликати будь-коли через «Налаштування cookies» внизу сторінки. Пишіть на info@webbond.dk.",
          "Ви можете подати скаргу до данського органу із захисту даних (Datatilsynet), Carl Jacobsens Vej 35, 2500 Valby, www.datatilsynet.dk.",
        ],
      },
      { h: "7. Зміни", p: ["Ми оновлюємо цю політику за потреби. Дата вгорі показує актуальну версію."] },
    ],
  },
  ru: {
    title: "Политика конфиденциальности",
    updated: "Последнее обновление: 15 декабря 2026",
    intro:
      "Здесь описано, как Webbond обрабатывает ваши персональные данные, когда вы посещаете webbond.dk или связываетесь с нами. Мы соблюдаем GDPR и датский закон о защите данных.",
    sections: [
      { h: "1. Контролёр данных", p: [CONTROLLER] },
      {
        h: "2. Какие данные мы обрабатываем",
        list: [
          "Контактная форма: имя, телефон, e-mail, выбранная услуга и ваше сообщение.",
          "E-mail и телефон: данные, которые вы сами нам отправляете.",
          "Посещение сайта: технические данные (IP-адрес, браузер, устройство) в журналах нашего хостинга.",
          "Статистика и маркетинг: только с вашего согласия на cookies, см. политику cookies.",
        ],
      },
      {
        h: "3. Цель и правовое основание",
        list: [
          "Ответ на запрос и подготовка предложения: GDPR ст. 6(1)(b).",
          "Работа и безопасность сайта: GDPR ст. 6(1)(f) (законный интерес).",
          "Статистические и маркетинговые cookies: GDPR ст. 6(1)(a) (согласие) и датские правила о cookies.",
          "Бухгалтерский учёт для клиентов: GDPR ст. 6(1)(c).",
        ],
      },
      {
        h: "4. Получатели и обработчики",
        p: ["Мы никогда не продаём ваши данные. Мы пользуемся такими поставщиками:"],
        list: [
          "Vercel Inc. (хостинг сайта), США – передача на основании EU-U.S. Data Privacy Framework.",
          "Telegram (внутреннее уведомление о новой заявке) – вне ЕС; передача необходима для обработки вашего запроса (GDPR ст. 49(1)(b)).",
          "Google Ireland Ltd. (почта Google Workspace и, с согласия, Google Tag Manager / Analytics).",
          "Spline (3D-графика на главной загружается с prod.spline.design; ваш IP-адрес передаётся их серверу).",
        ],
      },
      {
        h: "5. Срок хранения",
        list: [
          "Заявки с формы и письма: до 12 месяцев после последнего контакта, если договор не заключён.",
          "Данные клиентов и счета: 5 лет после окончания финансового года.",
          "Cookies: см. политику cookies.",
        ],
      },
      {
        h: "6. Ваши права",
        p: [
          "Вы имеете право на доступ, исправление, удаление, ограничение обработки, перенос данных и возражение. Согласие можно отозвать в любой момент через «Настройки cookies» внизу страницы. Пишите на info@webbond.dk.",
          "Вы можете подать жалобу в датский орган по защите данных (Datatilsynet), Carl Jacobsens Vej 35, 2500 Valby, www.datatilsynet.dk.",
        ],
      },
      { h: "7. Изменения", p: ["Мы обновляем эту политику при необходимости. Дата вверху показывает актуальную версию."] },
    ],
  },
};

export const cookies: Record<Locale, LegalDoc> = {
  da: {
    title: "Cookiepolitik",
    updated: "Senest opdateret: 15. december 2026",
    intro:
      "Cookies er små filer, der gemmes i din browser. Vi bruger kun nødvendige cookies, medmindre du giver samtykke til statistik eller marketing. Du kan til enhver tid ændre eller trække dit samtykke tilbage via “Cookie-indstillinger” nederst på siden.",
    sections: [
      {
        h: "Nødvendige (altid aktive)",
        list: [
          "wb-consent (localStorage, Webbond) – husker dit cookievalg, 12 måneder.",
          "NEXT_LOCALE (Webbond) – husker dit sprog, slettes når browseren lukkes.",
        ],
      },
      {
        h: "Statistik (kun med samtykke)",
        list: ["Google Analytics via Google Tag Manager: _ga, _ga_* – måler besøg anonymt samlet, op til 2 år."],
      },
      {
        h: "Marketing (kun med samtykke)",
        list: [
          "Google Ads: _gcl_au – måler effekten af annoncer, 90 dage.",
          "Meta Pixel: _fbp – måler effekten af annoncer på Facebook og Instagram, 90 dage.",
        ],
      },
      {
        h: "Sådan sletter du cookies",
        p: ["Du kan altid slette cookies i din browsers indstillinger. Spørgsmål: info@webbond.dk. Læs også vores privatlivspolitik."],
      },
    ],
  },
  en: {
    title: "Cookie policy",
    updated: "Last updated: 15 December 2026",
    intro:
      "Cookies are small files stored in your browser. We only use necessary cookies unless you consent to statistics or marketing. You can change or withdraw your consent at any time via “Cookie settings” at the bottom of the page.",
    sections: [
      {
        h: "Necessary (always on)",
        list: [
          "wb-consent (localStorage, Webbond) – remembers your cookie choice, 12 months.",
          "NEXT_LOCALE (Webbond) – remembers your language, deleted when the browser closes.",
        ],
      },
      { h: "Statistics (only with consent)", list: ["Google Analytics via Google Tag Manager: _ga, _ga_* – aggregated visit statistics, up to 2 years."] },
      {
        h: "Marketing (only with consent)",
        list: [
          "Google Ads: _gcl_au – measures ad performance, 90 days.",
          "Meta Pixel: _fbp – measures ad performance on Facebook and Instagram, 90 days.",
        ],
      },
      { h: "Deleting cookies", p: ["You can always delete cookies in your browser settings. Questions: info@webbond.dk. See also our privacy policy."] },
    ],
  },
  uk: {
    title: "Політика cookies",
    updated: "Останнє оновлення: 15 грудня 2026",
    intro:
      "Cookies — це невеликі файли, які зберігаються у вашому браузері. Ми використовуємо лише необхідні cookies, якщо ви не дали згоду на статистику чи маркетинг. Змінити або відкликати згоду можна будь-коли через «Налаштування cookies» внизу сторінки.",
    sections: [
      {
        h: "Необхідні (завжди активні)",
        list: [
          "wb-consent (localStorage, Webbond) – пам'ятає ваш вибір щодо cookies, 12 місяців.",
          "NEXT_LOCALE (Webbond) – пам'ятає мову сайту, видаляється після закриття браузера.",
        ],
      },
      { h: "Статистика (лише за згодою)", list: ["Google Analytics через Google Tag Manager: _ga, _ga_* – узагальнена статистика відвідувань, до 2 років."] },
      {
        h: "Маркетинг (лише за згодою)",
        list: [
          "Google Ads: _gcl_au – вимірює ефективність реклами, 90 днів.",
          "Meta Pixel: _fbp – вимірює ефективність реклами у Facebook та Instagram, 90 днів.",
        ],
      },
      { h: "Як видалити cookies", p: ["Cookies завжди можна видалити в налаштуваннях браузера. Питання: info@webbond.dk. Див. також політику конфіденційності."] },
    ],
  },
  ru: {
    title: "Политика cookies",
    updated: "Последнее обновление: 15 декабря 2026",
    intro:
      "Cookies — это небольшие файлы, которые хранятся в вашем браузере. Мы используем только необходимые cookies, если вы не дали согласие на статистику или маркетинг. Изменить или отозвать согласие можно в любой момент через «Настройки cookies» внизу страницы.",
    sections: [
      {
        h: "Необходимые (всегда активны)",
        list: [
          "wb-consent (localStorage, Webbond) – запоминает ваш выбор по cookies, 12 месяцев.",
          "NEXT_LOCALE (Webbond) – запоминает язык сайта, удаляется после закрытия браузера.",
        ],
      },
      { h: "Статистика (только с согласия)", list: ["Google Analytics через Google Tag Manager: _ga, _ga_* – обобщённая статистика посещений, до 2 лет."] },
      {
        h: "Маркетинг (только с согласия)",
        list: [
          "Google Ads: _gcl_au – измеряет эффективность рекламы, 90 дней.",
          "Meta Pixel: _fbp – измеряет эффективность рекламы в Facebook и Instagram, 90 дней.",
        ],
      },
      { h: "Как удалить cookies", p: ["Cookies всегда можно удалить в настройках браузера. Вопросы: info@webbond.dk. См. также политику конфиденциальности."] },
    ],
  },
};
