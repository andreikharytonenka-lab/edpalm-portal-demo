(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const u of s.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&n(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();const ye={parent:{id:"parent-demo",fullName:"Анна Смирнова",shortName:"Анна",roleLabel:"Родитель",passportNo:"EDP-07-4829",residentSince:"Сентябрь 2024",activationDate:"01.09.2026",validUntil:"31.05.2027",city:"Казань",email:"anna.demo@example.invalid",referralCode:"ANNA-EDP-400",referralUrl:"https://demo.example.invalid/ref/ANNA-EDP-400",mrzLine1:"P<EDP<SMIRNOVA<<ANNA<<<<<<<<<<<<<<",mrzLine2:"EDPALM<<20260901<<20270531<<EDP<<<"},student:{id:"student-demo",fullName:"Алиса Смирнова",shortName:"Алиса",roleLabel:"Ученик · 7 класс",passportNo:"EDP-ST-1904",residentSince:"Сентябрь 2024",activationDate:"01.09.2026",validUntil:"31.05.2027",city:"Казань",email:"alice.demo@example.invalid",referralCode:"ALISA-EDP-200",referralUrl:"https://demo.example.invalid/ref/ALISA-EDP-200",mrzLine1:"P<EDP<SMIRNOVA<<ALISA<<<<<<<<<<<<<",mrzLine2:"EDPALM<<20260901<<20270531<<STU<<<"},guest:{id:"guest-demo",fullName:"Гость Страны",shortName:"Гость",roleLabel:"Гость (просмотр)",passportNo:"EDP-GUEST-00",residentSince:"Демо-визит",activationDate:"Демо-режим",validUntil:"14 дней",city:"Открытый мир",email:"guest.demo@example.invalid",referralCode:"DEMO-TRY-14",referralUrl:"https://demo.example.invalid/try/DEMO-TRY-14",mrzLine1:"V<EDP<GUEST<<EXPLORER<<<<<<<<<<<<<",mrzLine2:"EDPALM<<DEMO14<<20270531<<<<GST<<<"}},pe=[{id:"alice",name:"Алиса",fullName:"Алиса Смирнова",gradeLabel:"7 класс",gradeNum:7,initials:"АС",color:"#0192DA",programTitle:"Тариф «Классный»",attestationStatus:"Аттестация: 2 из 3 триместров зачтены",streakDays:14,progressBars:[{id:"robotics",title:"Робототехника и логика",subtitle:"9 из 15 модулей пройдено",percent:60,tone:"cobalt"},{id:"klassny",title:"Тариф «Классный» · 7 класс",subtitle:"12 из 30 недель учебного плана",percent:40,tone:"aqua"}],superpowers:[{id:"intellect",label:"Интеллект",score:"88%",desc:"Решает задачи повышенной сложности",color:"#0192DA",bg:"#E8F9FF"},{id:"creativity",label:"Креативность",score:"79%",desc:"Проекты с 3D-макетами и эссе",color:"#E36042",bg:"#FFF4F2"},{id:"communication",label:"Коммуникация",score:"84%",desc:"Активный участник клубов",color:"#1D98AC",bg:"#E5FFFF"},{id:"strategy",label:"Стратегия",score:"72%",desc:"Планирует неделю без напоминаний",color:"#60ACBC",bg:"#F1F6FA"}]},{id:"mikhail",name:"Михаил",fullName:"Михаил Смирнов",gradeLabel:"3 класс",gradeNum:3,initials:"МС",color:"#1D98AC",programTitle:"Тариф «Старт» · Начальная школа",attestationStatus:"Ожидается загрузка заявления для прикрепления",streakDays:6,progressBars:[{id:"robotics-jr",title:"Конструирование и алгоритмы",subtitle:"6 из 10 заданий выполнено",percent:60,tone:"aqua"},{id:"math-jr",title:"Тариф «Старт» · 3 класс",subtitle:"8 из 20 базовых тем открыто",percent:40,tone:"amber"}],superpowers:[{id:"intellect",label:"Интеллект",score:"76%",desc:"Любит устный счёт и ребусы",color:"#0192DA",bg:"#E8F9FF"},{id:"creativity",label:"Креативность",score:"91%",desc:"Создаёт комиксы и истории",color:"#E36042",bg:"#FFF4F2"},{id:"communication",label:"Коммуникация",score:"70%",desc:"Уверенно выступает на созвонах",color:"#1D98AC",bg:"#E5FFFF"},{id:"strategy",label:"Стратегия",score:"64%",desc:"Тренирует фокус на 20 минут",color:"#60ACBC",bg:"#F1F6FA"}]}],le=[{id:"aqua",label:"Аква-путешественник",primary:"#56F0F0",secondary:"#1D98AC",badge:"Бирюза"},{id:"cobalt",label:"Кобальт-исследователь",primary:"#74C3F7",secondary:"#0192DA",badge:"Кобальт"},{id:"amber",label:"Солнечный навигатор",primary:"#F8F431",secondary:"#E5BE29",badge:"Янтарь"},{id:"coral",label:"Коралловый мейкер",primary:"#F07B5F",secondary:"#E36042",badge:"Коралл"}],ve=[{id:"doc-mikhail-3",priority:"urgent",badge:"Нужно действие",kidAvatarId:"mikhail",kidLabel:"Михаил Смирнов · 3 класс",title:"Загрузите заявление для прикрепления Михаила (3 класс)",desc:"Чтобы открыть доступ к промежуточной аттестации без спешки, прикрепите скан подписанного заявления о выборе формы СО.",actionLabel:"Загрузить документ",doneLabel:"Документ отправлен на проверку",deadline:"До 15 января"},{id:"club-parents-week",priority:"info",badge:"Событие недели",title:"Открытая встреча в Маяке спокойствия: «Как не выгореть к середине триместра»",desc:"Прямой эфир с наставником по бережному планированию в четверг в 18:30 МСК. Запись будет доступна в архиве.",actionLabel:"Перейти в Маяк",href:"#/mayak",deadline:"Четверг · 18:30"},{id:"olymp-alisa",priority:"amber",badge:"Новое для Алисы",title:"Открыта регистрация на зимний тур по критическому мышлению",desc:"Для учеников 6–8 классов. Участие бесплатное, за прохождение начисляются эврики.",actionLabel:"Открыть в Школе",href:"#/school",deadline:"До 22 января"}],ct=[{id:"b1",date:"18 дек 2026",title:"Приглашение семьи по реферальной ссылке",amount:2e3,type:"plus"},{id:"b2",date:"04 дек 2026",title:"Кэшбэк 10% за продление курса «Робототехника»",amount:1200,type:"plus"},{id:"b3",date:"19 ноя 2026",title:"Списание на интенсив «Подготовка к аттестации»",amount:-700,type:"minus"},{id:"b4",date:"02 ноя 2026",title:"Бонус за отзыв о старте учебного года",amount:1500,type:"plus"}],dt=[{id:"ord-2409",date:"12 дек 2026",title:"Тариф «Классный» · 7 класс (2-й триместр)",kidName:"Алиса",priceRub:18900,status:"Активен",statusTone:"cobalt"},{id:"ord-2381",date:"04 дек 2026",title:"Кружок «Робототехника и логика»",kidName:"Алиса",priceRub:12e3,status:"Идёт обучение",statusTone:"aqua"},{id:"ord-2310",date:"18 ноя 2026",title:"Стартовый пакет «СО без стресса»",kidName:"Михаил",priceRub:5400,status:"Выполнен",statusTone:"ocean"},{id:"ord-2277",date:"01 окт 2026",title:"Диагностика сильных сторон и навыков",kidName:"Михаил",priceRub:2900,status:"Доступен отчёт",statusTone:"amber"}],pt=[{id:"center",title:"Общий центр",subtitle:"Сердце Страны EdPalm: профиль семьи, бонусы, тарифы и программы",tone:"sky",icon:"compass",buildings:[{id:"meria",name:"Мэрия",route:"#/meria",badge:"Профиль и семья",desc:"ID-паспорт жителя, серебряный билет бонусов, прогресс детей, объявления и покупки.",meta:"Баланс: 4 000 ₽",accent:"cobalt"},{id:"shop",name:"Магазин",route:"#/shop",badge:"Каталог и тест-драйв",desc:"Тарифы, курсы, интенсивы, прикрепление и 14-дневный тест-драйв для всей семьи.",meta:"Скидка бонусами до 35%",accent:"aqua"}]},{id:"parents",title:"Квартал родителей",subtitle:"Поддержка, спокойный ритм учёбы и правовые маршруты перехода на СО",tone:"aqua",icon:"beacon",buildings:[{id:"mayak",name:"Маяк спокойствия",route:"#/mayak",badge:"Клуб и события",desc:"Эфиры с наставниками, тест «Стиль родителя», разборы сложных ситуаций и спокойные практики.",meta:"Ближайший эфир: Чт, 18:30",accent:"aqua"},{id:"legal",name:"Юрбюро",route:"#/legal",badge:"Калькулятор СО",desc:"Пошаговый гайд и таймлайн перехода на семейное образование под ваш класс и регион.",meta:"Чек-лист + выгрузка",accent:"steel"}]},{id:"students",title:"Квартал учеников",subtitle:"Живые уроки, тренажёры, эврики и ИИ-помощник для самостоятельной учёбы",tone:"mist",icon:"school",buildings:[{id:"school",name:"Школа",route:"#/school",badge:"Уроки и «Эврика»",desc:"Расписание недели, статус аттестаций, мини-приложения и ИИ-помощник «Эврика».",meta:"Сегодня: 3 урока",accent:"cobalt"},{id:"gym",name:"Тренажёрный зал",route:"#/school",badge:"Мини-приложения",desc:"Профориентация, критическое мышление и короткие игровые разминки на 10 минут.",meta:"Открыто 2 тренажёра",accent:"amber"},{id:"webinars",name:"Вебинарный зал",route:"#/mayak",badge:"Эфиры и записи",desc:"Анонсы встреч с наставниками, открытых разборов и семейных субботних лекторов.",meta:"Запись на встречи",accent:"coral"}]},{id:"partners",title:"Квартал партнёров",subtitle:"Реферальные программы, кураторские центры и школьные сообщества",tone:"amber",icon:"handshake",buildings:[{id:"partners-hub",name:"Клуб амбассадоров",route:null,modalKey:"partners",badge:"Скоро открытие",desc:"Делитесь ссылкой со знакомыми семьями, копите бонусы и проводите локальные встречи в своём городе.",meta:"Доступна демо-справка",accent:"amber"},{id:"support-desk",name:"Служба заботы",route:"#/support",badge:"FAQ и тикеты",desc:"Быстрые ответы по платформе, оплате, аттестации и форма обратной связи с куратором.",meta:"Ответ в демо-режиме",accent:"coral"}]}],fe=[{id:"l1",time:"09:30",subject:"Математика (Алгебра)",topic:"Линейные функции и графики в жизни",teacher:"Ирина В. (наставник)",format:"Живой урок",status:"Идёт сейчас",tone:"cobalt"},{id:"l2",time:"11:00",subject:"Английский клуб",topic:"Speaking: City of the Future",teacher:"Дэвид К. (модератор)",format:"Разговорный клуб",status:"Через 45 мин",tone:"aqua"},{id:"l3",time:"13:15",subject:"Робототехника",topic:"Датчики расстояния и ветвление",teacher:"Олег П. (тьютор)",format:"Практикум",status:"Запланирован",tone:"steel"},{id:"l4",time:"16:00",subject:"Мастерская проектов",topic:"Презентация эссе и обратная связь",teacher:"Мария Л. (куратор)",format:"Консультация",status:"По желанию",tone:"amber"}],Re=[{id:"career",title:"Профориентация",subtitle:"Интерактивный компас профессий для 5–11 классов",duration:"12 минут",reward:"+40 эвр.",tone:"sky",steps:["Ответьте на 6 карточек-сценариев: как вы любите решать задачи.","Сравните 3 сильные стороны: аналитика, креативность, работа с людьми.","Получите список проектов, которые можно попробовать уже в этом триместре."],sampleResult:"Топ-направления демо-профиля: продуктовый дизайн, робототехника, научная журналистика."},{id:"critical",title:"Критическое мышление",subtitle:"Разбор новостей, аргументов и логических ловушек",duration:"10 минут",reward:"+35 эвр.",tone:"coral",steps:["Прочитайте короткий факт или тезис и отделите мнение от проверяемых данных.","Найдите скрытое допущение в споре двух персонажей.","Соберите сильный контраргумент из двух предложений."],sampleResult:"Демо-кейс пройден: 3 из 3 логических ловушек распознаны верно!"}],ut=[{match:["аттест","экзам","триместр","подготов"],answer:"До итогового зачёта спокойно успеваем! Разбей список тем на 3 цвета: синий — знаю уверенно, бирюзовый — нужно повторить 1 раз, коралловый — разберём с наставником. Например, по математике начни с двух самых коротких тем и реши по 3 задачки без спешки."},{match:["дроб","математ","график","уравн","функц","алгебр"],answer:"Отличный вопрос! Представь линейную функцию y = kx + b как маршрут по городу: число k показывает, насколько круто ты идёшь в гору (наклон), а b — с какой остановки ты стартуешь на оси Y. Хочешь, разберём на примере скорости самоката?"},{match:["план","успе","тайм","устал","недел"],answer:"Давай применим правило «2 + 1»: выбери два главных предмета на сегодня по 35 минут и один лёгкий проект на 20 минут. Между блоками обязательно сделай перерыв на воду и движение. Составим план для Алисы или для Михаила?"},{match:["эсс","текст","истори","литер"],answer:"Для яркого эссе используй схему «Крючок → 2 факта → Вывод». Начни с неожиданного вопроса, подкрепи двумя примерами из текста и в конце скажи, почему это важно сегодня. Напиши тему — помогу придумать 3 варианта первого предложения!"}],He={rf:{label:"Регион в РФ (например, Москва / Казань / СПб)",noticeDays:"За 15 календарных дней до начала учебного года или в любой момент при переводе",authority:"Управление / Департамент образования по месту жительства",schoolLink:"Прикрепление к аккредитованной школе-партнёру онлайн",steps:[{id:"s1",title:"Уведомить орган управления образованием",timing:"День 1–3",desc:"Подать письменное уведомление о переходе на семейное образование (ст. 17 и 63 закона об образовании)."},{id:"s2",title:"Подать заявление об отчислении в текущую школу",timing:"День 3–5",desc:"Забрать личное дело и медицинскую карту; перечислить в заявлении выбранную форму СО."},{id:"s3",title:"Выбрать платформу и школу для аттестации",timing:"День 5–10",desc:"Оформить договор на сопровождение и прикрепление для сдачи промежуточной аттестации онлайн."},{id:"s4",title:"Согласовать индивидуальный ритм учёбы",timing:"Неделя 2",desc:"Настроить расписание на 3–4 часа в день и выбрать дату первой пробной аттестации."},{id:"s5",title:"Сохранить подтверждения в Мэрии",timing:"Неделя 2–3",desc:"Загрузить скан уведомления и заявления в раздел «Мои объявления» в Мэрии EdPalm."}]},intl:{label:"Проживание за рубежом (онлайн-аттестация)",noticeDays:"Переход возможен в любое время года дистанционно",authority:"Внутреннее уведомление при необходимости сохранения регистрации в РФ",schoolLink:"Дистанционное прикрепление с оплатой в удобной валюте ($)",steps:[{id:"i1",title:"Определить учебный трек и язык аттестации",timing:"День 1–2",desc:"Соотнести класс российской программы с местной школой (при параллельном обучении)."},{id:"i2",title:"Подготовить электронный пакет документов",timing:"День 3–7",desc:"Сканы свидетельства о рождении, личного дела (если есть) и заявления родителя."},{id:"i3",title:"Оформить прикрепление и гибкий график",timing:"Неделя 2",desc:"Выбрать часовой пояс и сдачу зачётов в удобные окна без очных поездок."},{id:"i4",title:"Получить электронные справки и оценки",timing:"По итогам триместра",desc:"Официальные ведомости и справка об обучении приходят в личный кабинет."},{id:"i5",title:"Хранить копии в Мэрии EdPalm",timing:"Постоянно",desc:"Все документы семьи доступны в одном окне независимо от страны."}]}},ne=[{id:"f1",category:"Оплата и бонусы",question:"Какую часть заказа можно оплатить бонусами?",answer:"В прототипе действует правило: до 35% стоимости корзины можно закрыть бонусами с Серебряного билета. Для семей за рубежом баланс автоматически отображается в баллах («б.»), а цены пересчитываются в доллары США ($)."},{id:"f2",category:"Документы и СО",question:"Как быстро загрузить заявление на прикрепление ребёнка?",answer:"Откройте раздел «Мэрия» → блок «Мои объявления» и нажмите «Загрузить документ». В демо-режиме можно сразу выбрать файл или подтвердить отправку тестового заявления — статус карточки обновится мгновенно."},{id:"f3",category:"Обучение",question:"Можно ли переключаться между аккаунтами детей в одном кабинете?",answer:"Да! В разделе «Мэрия» в блоке «Мои ученики» кнопки выбора детей («Алиса · 7 класс» и «Михаил · 3 класс») находятся прямо под заголовком. При переключении обновляются прогресс-бары, суперсилы и статус аттестации."},{id:"f4",category:"Магазин",question:"Что такое тест-драйв на 14 дней?",answer:"Это знакомство с форматом уроков, кураторами и платформой до оплаты основного тарифа. Попробовать можно в разделе «Магазин»."},{id:"f5",category:"Технические вопросы",question:"Работает ли прототип с телефона?",answer:"Да, интерфейс спроектирован по принципу mobile-first и адаптируется от ширины 390px до 1440px без горизонтальной прокрутки."},{id:"f6",category:"Безопасность",question:"Используются ли в этом прототипе реальные данные?",answer:"Нет. Все имена, документы, суммы, расписание и обращения — 100% демонстрационные синтетические данные. Формы работают локально в браузере и ничего не отправляют во внешние системы."}],j={route:"#/city",role:"parent",region:"rf",selectedKidId:"alice",bonusBalance:4e3,eurekas:240,cart:[{productId:"demo-starter-pack",title:"Интенсив «Логика и внимание»",priceRub:3900,kidId:"mikhail",category:"Интенсив",qty:1}],useBonuses:!1,purchasedIds:["ord-2409","ord-2381"],rsvpEventIds:[],quizCompleted:!1,quizScore:null,quizRewarded:!1,mayakEventFilter:"all",shopCategory:"all",shopTaskTag:"all",shopGradeFilter:"all",shopSubjectFilter:"all",shopPromoSlide:0,avatarOutfitId:"aqua",avatarAccessory:"glasses",uploadedDocIds:[],bonusHistoryOpen:!1,legalRegion:"rf",legalGrade:3,checkedLegalSteps:["s1"],eurekaMessages:[{role:"bot",text:"Привет! Я ИИ-помощник «Эврика». Помогу разобраться с темой урока, составить спокойный план на неделю или подготовиться к аттестации."}],faqQuery:"",tickets:[{id:"EDP-4102",date:"20 дек 2026",topic:"Вопрос по расписанию клуба",status:"Решён",message:"Подскажите, сохраняется ли запись английского клуба на неделю?"}],purchasesExtra:[]};function ht(e){switch(e){case"compass":return'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/></svg>';case"beacon":return'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4"/><path d="M5 12h2"/><path d="M17 12h2"/><path d="M7.5 7.5l1.5 1.5"/><path d="M16.5 7.5L15 9"/><path d="M8 22l2-10h4l2 10Z"/><path d="M6 22h12"/></svg>';case"school":return'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/></svg>';default:return'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.1 6.3L22 9.3l-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>'}}function mt(e=62){return`<svg width="${e}" height="${e}" viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="cityHexGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#56F0F0"/>
        <stop offset="100%" stop-color="#0192DA"/>
      </linearGradient>
    </defs>
    <path d="M32 3L57 17.5v29L32 61 7 46.5v-29z" fill="url(#cityHexGrad)"/>
    <path d="M32 16l13 11-4.8 2.4 5.8 13L32 36.2 18 42.4l5.8-13L19 27z" fill="#FFFFFF"/>
  </svg>`}function bt(e,a){return e==="student"?{kicker:"Следующий шаг ученика",title:"Открой сегодняшние уроки и спроси «Эврику»",desc:"В Школе тебя ждут живое занятие по алгебре, разговорный клуб и два мини-приложения за эврики.",cta:"Перейти в Школу",href:"#/school",badge:"УЧ"}:e==="guest"?{kicker:"Добро пожаловать в Страну EdPalm",title:"Попробуйте 14-дневный тест-драйв без обязательств",desc:"Познакомьтесь с платформой, живыми уроками и форматом поддержки в Магазине программ.",cta:"Открыть Магазин",href:"#/shop",badge:"14д"}:{kicker:"Следующий шаг родителя",title:"Завершите оформление Михаила (3 класс) в Мэрии",desc:"Прикрепите демо-заявление в блоке «Мои объявления», чтобы открыть доступ к расписанию аттестации.",cta:"Перейти в Мэрию",href:"#/meria",badge:"!"}}function gt(e){return e==="meria"?"./images/meria-hero.webp":e==="shop"?"./images/shop-hero.webp":e==="mayak"?"./images/mayak-ocean.webp":e==="legal"?"./images/legal-hero.webp":e==="school"?"./images/school-hero.webp":e==="support"?"./images/support-hero.webp":e==="partner"?"./images/mayak-treasure.webp":null}function yt(e,a){const{esc:t,formatBonus:n,formatEur:o}=a,s=bt(e.role),u=pt.map(r=>{const c=r.buildings.map(p=>{const g=p.id==="meria"?`Баланс: ${n(e.bonusBalance,e.region)}`:p.meta,y=gt(p.id),v=`
          <div class="building-tile-top">
            <div class="building-tile-head-with-thumb">
              ${y?`<img class="building-tile-thumb" src="${t(y)}" alt="" loading="lazy" />`:""}
              <span class="building-tile-name">${t(p.name)}</span>
            </div>
            <span class="pill-badge pill-${t(p.accent)}">${t(p.badge)}</span>
          </div>
          <p class="building-tile-desc">${t(p.desc)}</p>
          <div class="building-tile-footer">
            <span>${t(g)}</span>
            <span class="building-arrow">${p.route?"Войти →":"Подробнее →"}</span>
          </div>
        `;return p.route?`<a class="building-tile" href="${t(p.route)}">${v}</a>`:`<button type="button" class="building-tile" data-open-partner-modal="true">${v}</button>`}).join("");return`
      <section class="quarter-card panel-${t(r.tone)}" aria-labelledby="quarter-${t(r.id)}">
        <div class="quarter-head">
          <div>
            <h2 id="quarter-${t(r.id)}">${t(r.title)}</h2>
            <p class="muted mt-1">${t(r.subtitle)}</p>
          </div>
          <div class="quarter-icon">${ht(r.icon)}</div>
        </div>
        <div class="buildings-list">
          ${c}
        </div>
      </section>
    `}).join(""),i=[{id:"meria",label:"Мэрия",href:"#/meria",left:"52.5%",top:"48%",tone:"cobalt"},{id:"school",label:"Школа",href:"#/school",left:"49%",top:"34%",tone:"sky"},{id:"support",label:"Секретариат",href:"#/support",left:"65%",top:"32%",tone:"aqua"},{id:"shop",label:"Магазин",href:"#/shop",left:"76%",top:"42%",tone:"amber"},{id:"mayak",label:"Маяк",href:"#/mayak",left:"79%",top:"12%",tone:"coral"},{id:"legal",label:"Юрбюро",href:"#/legal",left:"90%",top:"35%",tone:"ocean"}].map(r=>`
        <a
          class="city-map-pin city-map-pin--${t(r.tone)}"
          href="${t(r.href)}"
          style="left:${t(r.left)};top:${t(r.top)};"
          aria-label="Перейти в раздел ${t(r.label)}"
        >
          <span class="city-map-pin-dot" aria-hidden="true"></span>
          <span class="city-map-pin-label">${t(r.label)}</span>
        </a>
      `).join("");return`
    <section class="city-top-strip" aria-labelledby="city-heading">
      <div class="city-top-brand">
        <div style="flex-shrink:0;">${mt(46)}</div>
        <div>
          <span class="city-top-kicker">Интерактивная 3D-карта</span>
          <h1 id="city-heading">СТРАНА EDPALM</h1>
        </div>
      </div>
      <div class="city-top-stats">
        <div class="city-stat-chip">
          <span class="city-stat-chip-label">Бонусы</span>
          <strong class="city-stat-chip-val">${t(n(e.bonusBalance,e.region))}</strong>
        </div>
        <div class="city-stat-chip city-stat-chip--aqua">
          <span class="city-stat-chip-label">Эврики</span>
          <strong class="city-stat-chip-val">${t(o(e.eurekas))}</strong>
        </div>
      </div>
    </section>

    <section class="city-map-card" aria-label="Карта зданий Страны EdPalm">
      <div class="city-map-stage">
        <img class="city-map-img" src="./images/city-map-3d.webp" alt="Трёхмерный остров Страны EdPalm: Мэрия, Школа, Секретариат, Магазин, Маяк спокойствия и Юридическое бюро" loading="eager" fetchpriority="high" />
        <div class="city-map-pins-layer">
          ${i}
        </div>
      </div>
      <p class="city-map-hint">
        Нажмите на любое здание на карте или выберите раздел в кварталах ниже — все сервисы семьи доступны в один клик.
      </p>
    </section>

    <aside class="cjm-banner" aria-label="Рекомендуемый следующий шаг">
      <div class="cjm-banner-info">
        <div class="cjm-icon-wrap display-num" aria-hidden="true">${t(s.badge)}</div>
        <div>
          <span class="section-kicker" style="color:var(--amber-ink);">${t(s.kicker)}</span>
          <h2 class="mt-1" style="font-size:1.2rem;">${t(s.title)}</h2>
          <p class="muted mt-1" style="font-size:0.94rem;">${t(s.desc)}</p>
        </div>
      </div>
      <a class="btn btn-ocean" href="${t(s.href)}">${t(s.cta)} →</a>
    </aside>

    <div class="quarters-grid">
      ${u}
    </div>
  `}function vt(e,{actions:a}){e.querySelectorAll("[data-open-partner-modal]").forEach(t=>{t.addEventListener("click",()=>{a.openModal({title:"Квартал партнёров · Клуб амбассадоров",html:`
          <div class="panel panel-amber">
            <p><strong>Партнёрский квартал готовится к открытию.</strong></p>
            <p class="mt-2 muted">Уже сейчас каждая семья может приглашать друзей по персональной ссылке из «Серебряного билета бонусов» в Мэрии и получать бонусы на оплату курсов.</p>
          </div>
          <ul style="margin:0;padding-inline-start:1.2rem;display:grid;gap:0.45rem;">
            <li><strong>Реферальные бонусы:</strong> автоматическое начисление после старта обучения приглашённой семьи.</li>
            <li><strong>Локальные встречи:</strong> поддержка семейных сообществ и мини-групп в вашем городе.</li>
            <li><strong>Демо-условия:</strong> все показатели в этом прототипе носят иллюстративный характер.</li>
          </ul>
        `,footerHtml:`
          <button type="button" class="btn btn-outline" data-close-modal>Закрыть</button>
          <a class="btn btn-primary" href="#/meria" data-close-modal>Открыть билет в Мэрии</a>
        `})})})}function ft(e=64,a="meria"){return`<svg class="building-hero-hex" width="${e}" height="${e}" viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="hexGrad-${a}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#56F0F0"/>
        <stop offset="100%" stop-color="#1D98AC"/>
      </linearGradient>
    </defs>
    <path d="M32 3L57 17.5v29L32 61 7 46.5v-29z" fill="url(#hexGrad-${a})"/>
    <path d="M32 15l12.5 11.5-4.5 2 5.5 13.5L32 36l-13.5 6 5.5-13.5-4.5-2z" fill="#FFFFFF"/>
  </svg>`}function kt(e,a="glasses"){const t=a==="glasses"?'<rect x="21" y="25" width="9" height="6" rx="2.5" fill="none" stroke="#0E3B52" stroke-width="2"/><rect x="34" y="25" width="9" height="6" rx="2.5" fill="none" stroke="#0E3B52" stroke-width="2"/><path d="M30 28h4" stroke="#0E3B52" stroke-width="2"/>':a==="crown"?'<path d="M21 17l4-6 7 4 7-4 4 6z" fill="#F3C019" stroke="#0E3B52" stroke-width="1.4"/>':'<circle cx="48" cy="18" r="5" fill="#F8F431" stroke="#0E3B52" stroke-width="1.4"/>';return`<svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill="#E8F9FF"/>
    <path d="M12 58c3-13 11-18 20-18s17 5 20 18z" fill="${e.secondary}"/>
    <path d="M24 40l8 9 8-9z" fill="${e.primary}"/>
    <circle cx="32" cy="27" r="12" fill="#FFD9BE" stroke="#0E3B52" stroke-width="1.4"/>
    <path d="M20 25c2-9 22-10 24 0-3-4-8-5-12-5s-9 1-12 5z" fill="#0B4F70"/>
    <circle cx="27" cy="28" r="1.8" fill="#0E3B52"/>
    <circle cx="37" cy="28" r="1.8" fill="#0E3B52"/>
    <path d="M27.5 33.5c2.2 2.2 6.8 2.2 9 0" fill="none" stroke="#0E3B52" stroke-width="2" stroke-linecap="round"/>
    ${t}
  </svg>`}function $t(){return`<svg viewBox="0 0 80 80" width="80" height="80" role="img" aria-label="QR-код реферальной ссылки">
    <rect width="80" height="80" fill="#FFFFFF"/>
    <rect x="4" y="4" width="22" height="22" rx="3" fill="none" stroke="#0E3B52" stroke-width="4"/>
    <rect x="11" y="11" width="8" height="8" fill="#0192DA"/>
    <rect x="54" y="4" width="22" height="22" rx="3" fill="none" stroke="#0E3B52" stroke-width="4"/>
    <rect x="61" y="11" width="8" height="8" fill="#1D98AC"/>
    <rect x="4" y="54" width="22" height="22" rx="3" fill="none" stroke="#0E3B52" stroke-width="4"/>
    <rect x="11" y="61" width="8" height="8" fill="#0E3B52"/>
    <path d="M34 6h6v6h-6zM42 12h6v6h-6zM34 20h10v6H34zM6 34h10v6H6zM20 34h6v12h-6zM32 32h14v14H32zM52 34h8v6h-8zM64 32h10v10H64zM34 54h6v8h-6zM46 52h10v6H46zM62 50h12v6H62zM44 64h14v10H44zM64 62h10v12H64z" fill="#0E3B52"/>
    <rect x="36" y="36" width="6" height="6" fill="#56F0F0"/>
  </svg>`}function Q(e){return e==="student"||e==="alice"||e==="alisa"?"./images/avatar-alisa.webp":e==="mikhail"||e==="misha"?"./images/avatar-misha.webp":"./images/avatar-anna.webp"}function wt(){return`<svg class="passport-pattern" viewBox="0 0 510 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <pattern id="edpPassHex" width="44" height="25.4" patternUnits="userSpaceOnUse">
        <path d="M7.3 0h14.7l7.3 12.7-7.3 12.7H7.3L0 12.7zM29.3 12.7H44" fill="none" stroke="#BFE4F4" stroke-width="0.9"/>
      </pattern>
    </defs>
    <rect width="510" height="320" fill="url(#edpPassHex)" opacity="0.52"/>
  </svg>`}function xt(){return`<svg class="passport-seal" viewBox="0 0 180 180" aria-hidden="true">
    <circle cx="90" cy="90" r="80" fill="none" stroke="#9DD6F2" stroke-width="1.1" stroke-dasharray="3 4"/>
    ${Array.from({length:12},(a,t)=>{const n=t*30;return`<ellipse cx="90" cy="90" rx="74" ry="26" fill="none" stroke="${t%2===0?"#74C3F7":"#E5BE29"}" stroke-width="1.35" opacity="0.58" transform="rotate(${n} 90 90)"/>`}).join("")}
    <circle cx="90" cy="90" r="46" fill="#FFFFFF" fill-opacity="0.78" stroke="#74C3F7" stroke-width="1.5"/>
    <path d="M90 56l29 17v34l-29 17-29-17V73z" fill="#E8F9FF" stroke="#0B4F70" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M90 68l18 11v22L90 112 72 101V79z" fill="none" stroke="#1D98AC" stroke-width="2"/>
    <path d="M90 79l10 8.5-4 1.6 4.5 9.9-10.5-4.7-10.5 4.7 4.5-9.9-4-1.6z" fill="#0B4F70"/>
  </svg>`}function _t(){return`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#103247" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="3" y="8" width="18" height="4" rx="1"/>
    <path d="M12 8v13"/>
    <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/>
    <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>
  </svg>`}function ke(){return'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'}function Ft(){return`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4 20l4-1L19 8l-3-3L5 16l-1 4z"/>
    <path d="M14 7l3 3"/>
  </svg>`}function Et(e,a){const{esc:t,formatBonus:n,formatPrice:o,kidById:s,allKids:u}=a,l=ye[e.role]||ye.parent,i=le.find(h=>h.id===e.avatarOutfitId)||le[0],r=s(e.selectedKidId),c=u.find(h=>h.id===r.id)||u[0],p=[...e.purchasesExtra||[],...dt],g=ve.map(h=>{const F=(e.uploadedDocIds||[]).includes(h.id),L=F?"is-done":h.priority==="urgent"?"is-urgent":"",E=F?"pill-aqua":h.priority==="urgent"?"pill-coral":h.priority==="amber"?"pill-amber":"pill-cobalt",D=F?"Отправлено":h.badge;let d="";h.href?d=`<a class="btn btn-outline btn-sm" href="${t(h.href)}">${t(h.actionLabel)} →</a>`:F?d=`<span class="pill-badge pill-aqua">${t(h.doneLabel)}</span>`:d=`<button type="button" class="btn btn-coral btn-sm" data-upload-doc="${t(h.id)}" data-doc-title="${t(h.title)}">${t(h.actionLabel)}</button>`;const b=h.kidAvatarId?`<div class="announcement-kid-row">
          <img class="announcement-kid-photo" src="${t(Q(h.kidAvatarId))}" alt="${t(h.kidLabel||"")}" loading="lazy" />
          <span>${t(h.kidLabel||"")}</span>
        </div>`:"";return`
      <article class="announcement-item ${L}">
        <div class="announcement-meta">
          <span class="pill-badge ${E}">${t(D)}</span>
          <span class="subtle" style="font-size:0.82rem;font-weight:600;">${t(h.deadline)}</span>
        </div>
        ${b}
        <h3 style="font-size:1.02rem;">${t(h.title)}</h3>
        <p class="muted" style="font-size:0.92rem;">${t(h.desc)}</p>
        <div class="announcement-actions">${d}</div>
      </article>
    `}).join(""),y=ct.map(h=>{const F=h.amount>0?"+":"−",L=h.amount>0?"history-amount-plus":"history-amount-minus";return`
      <li class="history-row">
        <div>
          <strong style="display:block;color:var(--ocean-abyss);">${t(h.title)}</strong>
          <span class="subtle" style="font-size:0.8rem;">${t(h.date)}</span>
        </div>
        <span class="${L}">${F}${t(n(Math.abs(h.amount),e.region))}</span>
      </li>
    `}).join(""),v=u.map(h=>`
      <button type="button" class="kid-tab-btn" data-select-kid="${t(h.id)}" aria-pressed="${h.id===c.id?"true":"false"}">
        <img class="kid-tab-photo" src="${t(Q(h.id))}" alt="${t(h.name)}" loading="lazy" />
        <span>${t(h.name)} · ${t(h.gradeLabel)}</span>
      </button>
    `).join(""),$=c.progressBars.map(h=>`
      <article class="thick-progress-card">
        <div class="thick-progress-head">
          <div>
            <div class="thick-progress-title">${t(h.title)}</div>
            <p class="subtle mt-1" style="font-size:0.86rem;">${t(h.subtitle)}</p>
          </div>
          <span class="thick-progress-pct">${t(h.percent)}%</span>
        </div>
        <div class="thick-progress-track" role="progressbar" aria-label="${t(h.title)}" aria-valuenow="${t(h.percent)}" aria-valuemin="0" aria-valuemax="100">
          <div class="thick-progress-fill fill-${t(h.tone)}" style="inline-size:${t(h.percent)}%;"></div>
        </div>
      </article>
    `).join(""),w=c.superpowers.map(h=>`
      <article class="superpower-card" style="background:${t(h.bg)};">
        <div class="superpower-top">
          <span style="display:inline-flex;align-items:center;gap:0.45rem;font-family:var(--font-display);font-weight:700;color:var(--ocean-abyss);">
            <span class="superpower-dot" style="background:${t(h.color)};"></span>
            ${t(h.label)}
          </span>
          <span class="superpower-score" style="color:${t(h.color)};">${t(h.score)}</span>
        </div>
        <p class="muted" style="font-size:0.86rem;">${t(h.desc)}</p>
      </article>
    `).join(""),k=le.map(h=>`
      <button type="button" class="outfit-btn" data-outfit="${t(h.id)}" aria-pressed="${h.id===i.id?"true":"false"}">
        <span class="outfit-swatch" style="background:linear-gradient(135deg, ${t(h.primary)}, ${t(h.secondary)});"></span>
        <span>${t(h.badge)}</span>
      </button>
    `).join(""),_=p.map(h=>`
      <tr>
        <th>${t(h.title)}</th>
        <td data-label="Дата">${t(h.date)}</td>
        <td data-label="Ученик">${t(h.kidName)}</td>
        <td data-label="Сумма" class="display-num"><strong>${t(o(h.priceRub,e.region))}</strong></td>
        <td data-label="Статус"><span class="pill-badge pill-${t(h.statusTone||"cobalt")}">${t(h.status)}</span></td>
      </tr>
    `).join("");return`
    <section class="building-hero building-hero--with-img" aria-labelledby="meria-heading">
      <div class="building-hero-bg-media" aria-hidden="true">
        <img src="./images/meria-hero.webp" alt="" loading="eager" fetchpriority="high" />
        <div class="building-hero-scrim"></div>
      </div>
      <div class="building-hero-inner">
        <div class="building-hero-left">
          ${ft(68,"meria")}
          <div>
            <span class="building-hero-kicker">Общий центр · Профиль семьи</span>
            <h1 id="meria-heading">МЭРИЯ</h1>
            <p class="building-hero-subtitle">
              ID-паспорт жителя, важные объявления, Серебряный билет бонусов, прогресс учеников и история покупок.
            </p>
          </div>
        </div>
        <div class="building-hero-aside">
          <div class="hero-stat-pill">
            <span class="hero-stat-label">Житель</span>
            <span class="hero-stat-val" style="font-size:1.08rem;">${t(l.fullName)}</span>
          </div>
          <div class="hero-stat-pill">
            <span class="hero-stat-label">Бонусы</span>
            <span class="hero-stat-val">${t(n(e.bonusBalance,e.region))}</span>
          </div>
        </div>
      </div>
    </section>

    <div class="meria-grid">
      <!-- Top Row: Separate tinted "Мой паспорт" panel + "Мои объявления" on distinct #E8F9FF panel -->
      <div class="meria-top-row">
        <section class="panel panel-ice passport-panel" aria-labelledby="passport-section-heading">
          <div class="section-header" style="margin-block-end:0;">
            <div>
              <span class="section-kicker">Личный документ</span>
              <h2 id="passport-section-heading">Мой паспорт</h2>
            </div>
            <span class="pill-badge pill-aqua">ID · ${t(l.passportNo)}</span>
          </div>
          <div class="passport-stage" aria-label="3D ID-паспорт жителя">
          <div class="passport-card-3d" id="passport-card">
            <!-- Front -->
            <div class="passport-face passport-front">
              ${wt()}
              ${xt()}
              <div class="passport-top">
                <div class="passport-brand">
                  <svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3L57 17.5v29L32 61 7 46.5v-29z" fill="url(#hexGrad-meria)"/><path d="M32 16l11 10-4 2 5 12-12-5-12 5 5-12-4-2z" fill="#FFFFFF"/></svg>
                  Паспорт жителя EdPalm
                </div>
                <span class="passport-status-pill ${e.role==="guest"?"is-guest":""}">
                  <i aria-hidden="true"></i>${e.role==="guest"?"Демо":"Активен"}
                </span>
              </div>
              <div class="passport-stripe" aria-hidden="true"></div>

              <div class="passport-body">
                <div class="passport-portrait-wrap">
                  <div class="passport-avatar-frame" style="border-color:${t(i.primary)};box-shadow:0 6px 16px rgba(14,59,82,0.14),0 0 0 3px ${t(i.primary)}30;">
                    <img class="passport-avatar-photo" src="${t(Q(e.role))}" alt="3D-портрет: ${t(l.fullName)}" loading="eager" />
                  </div>
                  <button type="button" class="passport-edit-fab" data-flip-passport aria-label="Изменить аватар" title="Изменить аватар">
                    ${Ft()}
                  </button>
                </div>

                <div class="passport-details">
                  <div class="passport-name">${t(l.fullName)}</div>
                  <div class="passport-role-line">
                    <span class="passport-role">${t(l.roleLabel)}</span>
                    <span class="passport-outfit-tag">${t(i.label)}</span>
                  </div>
                  <div class="passport-meta-row">
                    <div class="passport-meta-item">
                      <span>Дата активации</span>
                      <strong>${t(l.activationDate||"01.09.2026")}</strong>
                    </div>
                    <div class="passport-meta-item">
                      <span>Действует до</span>
                      <strong>${t(l.validUntil||"31.05.2027")}</strong>
                    </div>
                    <div class="passport-meta-item passport-meta-span">
                      <span>ID жителя</span>
                      <strong>${t(l.passportNo)}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div class="passport-mrz" aria-label="Машиночитаемая зона паспорта">
                <div>${t(l.mrzLine1)}</div>
                <div>${t(l.mrzLine2)}</div>
              </div>
            </div>

            <!-- Back: Avatar Customizer -->
            <div class="passport-face passport-back">
              <div class="passport-top">
                <strong style="font-family:var(--font-display);font-size:0.95rem;color:var(--ocean-abyss);">Кастомайзер аватара</strong>
                <button type="button" class="btn btn-outline btn-sm" data-flip-passport>На лицевую ↺</button>
              </div>
              <div class="customizer-row">
                <div class="customizer-preview">
                  ${kt(i,e.avatarAccessory)}
                </div>
                <div>
                  <strong style="font-family:var(--font-display);color:var(--ocean-abyss);display:block;">${t(i.label)}</strong>
                  <span class="muted" style="font-size:0.84rem;">Выберите образ жителя в фирменной палитре EdPalm</span>
                </div>
              </div>
              <div class="outfit-grid" role="group" aria-label="Цвет костюма аватара">
                ${k}
              </div>
              <div class="accessory-pills" role="group" aria-label="Аксессуар аватара">
                <button type="button" class="prompt-chip" data-accessory="glasses" aria-pressed="${e.avatarAccessory==="glasses"}">Очки</button>
                <button type="button" class="prompt-chip" data-accessory="crown" aria-pressed="${e.avatarAccessory==="crown"}">Корона</button>
                <button type="button" class="prompt-chip" data-accessory="star" aria-pressed="${e.avatarAccessory==="star"}">Звезда</button>
              </div>
            </div>
          </div>

          <div class="account-buildings-card">
            <div class="account-login-row">
              <div>
                <div class="account-login-title">Мой аккаунт</div>
                <div class="account-login-sub">Данные для входа в EdPalm</div>
              </div>
              <button type="button" class="account-login-chip" data-copy-login="${t(e.role==="student"?"alisa.smirnova":e.role==="guest"?"guest.demo":"anna.smirnova")}" title="Скопировать логин">
                <span class="account-login-chip-lbl">Мой логин</span>
                <strong>${t(e.role==="student"?"alisa.smirnova":e.role==="guest"?"guest.demo":"anna.smirnova")}</strong>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              </button>
            </div>
            <div class="buildings-mini-head">
              <strong>Доступные здания</strong>
              <span>7 из 10</span>
            </div>
            <div class="buildings-mini-grid" role="list" aria-label="Доступные здания портала">
              <a class="bmini-tile is-open" href="#/meria" role="listitem"><span class="bmini-ico tone-cobalt">🏛</span><span>Мэрия</span></a>
              <a class="bmini-tile is-open" href="#/support" role="listitem"><span class="bmini-ico tone-sky">🗂</span><span>Секретариат</span></a>
              <a class="bmini-tile is-open" href="#/shop" role="listitem"><span class="bmini-ico tone-amber">🛍</span><span>Магазин</span></a>
              <a class="bmini-tile is-open" href="#/mayak" role="listitem"><span class="bmini-ico tone-coral">🚨</span><span>Маяк</span></a>
              <a class="bmini-tile is-open" href="#/legal" role="listitem"><span class="bmini-ico tone-aqua">⚖️</span><span>Юрбюро</span></a>
              <a class="bmini-tile is-open" href="#/city" role="listitem"><span class="bmini-ico tone-ocean">🏢</span><span>Штаб</span></a>
              <a class="bmini-tile is-open" href="#/school" role="listitem"><span class="bmini-ico tone-cobalt">🎓</span><span>Школа</span></a>
              <span class="bmini-tile is-locked" role="listitem"><span class="bmini-ico">🔬<i class="bmini-lock">🔒</i></span><span>Лаборатория</span></span>
              <span class="bmini-tile is-locked" role="listitem"><span class="bmini-ico">⛺<i class="bmini-lock">🔒</i></span><span>Кампус</span></span>
              <span class="bmini-tile is-locked" role="listitem"><span class="bmini-ico">🏅<i class="bmini-lock">🔒</i></span><span>Аллея</span></span>
            </div>
          </div>

          <div class="passport-controls">
            <span class="subtle" style="font-size:0.84rem;">Наведите курсор для 3D-наклона</span>
            <button type="button" class="btn btn-aqua btn-sm" data-flip-passport>Настроить аватар ↻</button>
          </div>
          </div>
        </section>

        <section class="panel panel-sky" aria-labelledby="announcements-heading">
          <div class="section-header">
            <div>
              <span class="section-kicker">Важно для семьи</span>
              <h2 id="announcements-heading">Мои объявления</h2>
            </div>
            <span class="pill-badge pill-cobalt">${ve.length} записи</span>
          </div>
          <div class="announcements-list">
            ${g}
          </div>
        </section>
      </div>

      <!-- Two-tone Pearl-Cream & Deep-Ocean Bonus Ticket (approved team mockup) -->
      <section class="silver-ticket silver-ticket--v2" id="bonuses-section" aria-labelledby="bonus-ticket-heading">
        <div class="silver-ticket-inner">
          <div class="ticket-left">
            <div class="ticket-badge-row">
              <span class="ticket-eyebrow-link">Бонусная программа · демо</span>
              <button type="button" class="ticket-rules-link" data-open-bonus-rules>Правила программы ↗</button>
            </div>

            <div class="ticket-main-grid">
              <div class="ticket-copy-col">
                <h2 id="bonus-ticket-heading">Приводи друзей и получай бонусы</h2>
                <p class="ticket-lead-copy">
                  Поделись ссылкой. Друг получит скидку <strong>5%</strong> на первую покупку, а ты — <strong>5%</strong> от её суммы бонусами.
                </p>

                <div class="ticket-fields-pair">
                  <button type="button" class="ticket-copy-field" data-copy-ref="${t(l.referralUrl)}" title="Скопировать ссылку">
                    <span class="ticket-copy-meta">
                      <span class="ticket-copy-lbl">Ссылка для друга</span>
                      <strong class="ticket-copy-val">${t(l.referralUrl.replace(/^https?:\/\//,""))}</strong>
                    </span>
                    <span class="ticket-copy-ico">${ke()}</span>
                  </button>
                  <button type="button" class="ticket-copy-field" data-copy-promo="${t(l.referralCode)}" title="Скопировать промокод">
                    <span class="ticket-copy-meta">
                      <span class="ticket-copy-lbl">Промокод</span>
                      <strong class="ticket-copy-val">${t(l.referralCode)}</strong>
                    </span>
                    <span class="ticket-copy-ico">${ke()}</span>
                  </button>
                </div>
              </div>

              <div class="ticket-qr-col">
                <div class="ticket-qr-box">
                  ${$t()}
                </div>
                <button type="button" class="btn ticket-share-btn" data-copy-ref="${t(l.referralUrl)}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                  Поделиться
                </button>
              </div>
            </div>
          </div>

          <div class="ticket-right">
            <span class="ticket-balance-label">Мои бонусы</span>
            <div class="ticket-balance-row">
              <span class="ticket-gift-badge" aria-hidden="true">${_t()}</span>
              <div class="ticket-balance-value">${t(n(e.bonusBalance,e.region))}</div>
            </div>
            <a class="btn ticket-spend-btn btn-block" href="#/shop">Потратить</a>
            <button type="button" class="ticket-history-toggle" data-toggle-history aria-expanded="${e.bonusHistoryOpen?"true":"false"}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>
              ${e.bonusHistoryOpen?"Скрыть историю ▲":"История начислений ▾"}
            </button>
          </div>
        </div>

        ${e.bonusHistoryOpen?`<div class="ticket-history-box">
                <h3 style="font-size:0.98rem;padding-block-start:0.9rem;">Последние операции по билету</h3>
                <ul class="history-list">${y}</ul>
              </div>`:""}
      </section>

      <!-- My Students ("Мои ученики") — kid switchers BELOW heading per Guzel -->
      <section class="panel panel-ice" aria-labelledby="kids-heading">
        <div class="section-header-stacked">
          <div>
            <span class="section-kicker">Успехи и навыки</span>
            <h2 id="kids-heading">Мои ученики</h2>
          </div>
          <div class="kid-switcher" role="group" aria-label="Выбор ученика">
            ${v}
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;margin-block-end:1rem;">
          <div class="kid-active-summary">
            <img class="kid-active-avatar" src="${t(Q(c.id))}" alt="${t(c.fullName)}" loading="lazy" />
            <p style="font-weight:600;color:var(--ocean-abyss);">
              ${t(c.fullName)} · ${t(c.programTitle)}
            </p>
          </div>
          <span class="pill-badge pill-amber">Серия: ${t(c.streakDays)} дней</span>
        </div>

        <div class="kid-progress-grid">
          ${$}
        </div>

        <div class="mb-3" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
          <h3 style="font-size:1.05rem;">Суперсилы ученика</h3>
          <span class="subtle" style="font-size:0.86rem;">${t(c.attestationStatus)}</span>
        </div>
        <div class="superpowers-grid">
          ${w}
        </div>
      </section>

      <!-- Purchases Table + Password Change -->
      <div class="meria-bottom-row">
        <section class="panel panel-mist" aria-labelledby="purchases-heading">
          <div class="section-header">
            <div>
              <span class="section-kicker">Оплаты и доступы</span>
              <h2 id="purchases-heading">Мои покупки</h2>
            </div>
            <a class="btn btn-outline btn-sm" href="#/shop">В Магазин →</a>
          </div>
          <div tabindex="0" role="region" aria-labelledby="purchases-heading" class="table-wrapper">
            <table class="data-table">
              <caption class="sr-only">Список покупок семьи</caption>
              <thead>
                <tr>
                  <th>Программа</th>
                  <th>Дата</th>
                  <th>Ученик</th>
                  <th>Сумма</th>
                  <th>Статус</th>
                </tr>
              </thead>
              <tbody>
                ${_}
              </tbody>
            </table>
          </div>
        </section>

        <section class="panel panel-amber" aria-labelledby="password-heading">
          <div class="section-header">
            <div>
              <span class="section-kicker">Безопасность аккаунта</span>
              <h2 id="password-heading">Смена пароля</h2>
            </div>
          </div>
          <form id="password-form" class="form-grid" novalidate>
            <div class="field">
              <label for="pw-current">Текущий пароль</label>
              <input id="pw-current" name="current" class="input" type="password" autocomplete="current-password" placeholder="Введите текущий пароль" />
            </div>
            <div class="field">
              <label for="pw-new">Новый пароль</label>
              <input id="pw-new" name="next" class="input" type="password" autocomplete="new-password" placeholder="Минимум 8 символов" />
            </div>
            <div class="field">
              <label for="pw-confirm">Повторите новый пароль</label>
              <input id="pw-confirm" name="confirm" class="input" type="password" autocomplete="new-password" placeholder="Повторите новый пароль" />
            </div>
            <div id="pw-feedback" aria-live="polite"></div>
            <button type="submit" class="btn btn-ocean btn-block">Сохранить новый пароль</button>
            <p class="subtle" style="font-size:0.8rem;">Демо-режим: данные проверяются локально и никуда не отправляются.</p>
          </form>
        </section>
      </div>
    </div>
  `}function Lt(e,{state:a,actions:t}){const n=e.querySelector("#passport-card");n&&(n.addEventListener("pointermove",i=>{if(n.classList.contains("is-flipped")||i.pointerType==="touch")return;const r=n.getBoundingClientRect(),c=(i.clientX-r.left)/r.width-.5,p=(i.clientY-r.top)/r.height-.5;n.style.setProperty("--ry",`${(c*12).toFixed(2)}deg`),n.style.setProperty("--rx",`${(-p*10).toFixed(2)}deg`)}),n.addEventListener("pointerleave",()=>{n.style.setProperty("--ry","0deg"),n.style.setProperty("--rx","0deg")})),e.querySelectorAll("[data-flip-passport]").forEach(i=>{i.addEventListener("click",()=>{n&&(n.style.setProperty("--ry","0deg"),n.style.setProperty("--rx","0deg"),n.classList.toggle("is-flipped"))})}),e.querySelectorAll("[data-outfit]").forEach(i=>{i.addEventListener("click",()=>{const r=i.getAttribute("data-outfit");t.setState({avatarOutfitId:r}),requestAnimationFrame(()=>{const c=document.querySelector("#passport-card");c&&c.classList.add("is-flipped")}),t.showToast("Образ жителя обновлён")})}),e.querySelectorAll("[data-accessory]").forEach(i=>{i.addEventListener("click",()=>{const r=i.getAttribute("data-accessory");t.setState({avatarAccessory:r}),requestAnimationFrame(()=>{const c=document.querySelector("#passport-card");c&&c.classList.add("is-flipped")})})}),e.querySelectorAll("[data-upload-doc]").forEach(i=>{i.addEventListener("click",()=>{const r=i.getAttribute("data-upload-doc"),c=i.getAttribute("data-doc-title");t.openModal({title:"Загрузка документа (демо)",html:`
          <p class="muted">${c}</p>
          <div class="field">
            <label for="demo-doc-file">Выберите скан или PDF (необязательно для демо)</label>
            <input id="demo-doc-file" type="file" class="input" accept=".pdf,.jpg,.jpeg,.png" />
          </div>
          <div class="panel panel-sky" style="font-size:0.9rem;">
            В демонстрационном режиме файл не загружается на сервер. После нажатия кнопки статус объявления сменится на «Отправлено».
          </div>
        `,footerHtml:`
          <button type="button" class="btn btn-outline" data-close-modal>Отмена</button>
          <button type="button" class="btn btn-primary" id="confirm-doc-upload">Отправить на проверку</button>
        `});const p=document.querySelector("#confirm-doc-upload");p&&p.addEventListener("click",()=>{const g=new Set(a.uploadedDocIds||[]);g.add(r),t.closeModal(),t.setState({uploadedDocIds:Array.from(g)}),t.showToast("Документ отмечен как отправленный на проверку")})})});const o=e.querySelector("[data-copy-login]");o&&o.addEventListener("click",async()=>{const i=o.getAttribute("data-copy-login");try{await navigator.clipboard.writeText(i),t.showToast(`Логин ${i} скопирован`)}catch{t.showToast(`Логин: ${i}`)}}),e.querySelectorAll("[data-copy-ref]").forEach(i=>{i.addEventListener("click",async()=>{const r=i.getAttribute("data-copy-ref");try{await navigator.clipboard.writeText(r),t.showToast("Реферальная ссылка скопирована!")}catch{t.showToast(`Ссылка: ${r}`)}})}),e.querySelectorAll("[data-copy-promo]").forEach(i=>{i.addEventListener("click",async()=>{const r=i.getAttribute("data-copy-promo");try{await navigator.clipboard.writeText(r),t.showToast(`Промокод ${r} скопирован!`)}catch{t.showToast(`Промокод: ${r}`)}})});const s=e.querySelector("[data-toggle-history]");s&&s.addEventListener("click",()=>{t.setState({bonusHistoryOpen:!a.bonusHistoryOpen})});const u=e.querySelector("[data-open-bonus-rules]");u&&u.addEventListener("click",()=>{t.openModal({title:"Правила бонусной программы",subtitle:"Прозрачные условия для семей «Страны EdPalm» (демо)",bodyHtml:`
          <ul style="margin:0;padding-inline-start:1.2rem;display:grid;gap:0.55rem;font-size:0.95rem;">
            <li><strong>5% другу:</strong> приглашённая семья получает скидку 5% на первую покупку тарифа или курса по вашей ссылке или QR-коду.</li>
            <li><strong>5% вам бонусами:</strong> после старта обучения приглашённой семьи на ваш Серебряный билет начисляется 5% от суммы заказа.</li>
            <li><strong>Оплата до 35%:</strong> бонусы действуют по курсу 1 бонус = 1 ₽ и списываются прямо в корзине Магазина.</li>
            <li><strong>Для зарубежных семей:</strong> баланс отображается в баллах («б.») с тем же процентом выгоды.</li>
          </ul>
        `,footerHtml:'<button type="button" class="btn btn-primary" data-close-modal>Понятно</button>'})}),e.querySelectorAll("[data-select-kid]").forEach(i=>{i.addEventListener("click",()=>{t.setState({selectedKidId:i.getAttribute("data-select-kid")})})});const l=e.querySelector("#password-form");l&&l.addEventListener("submit",i=>{i.preventDefault();const r=l.current.value.trim(),c=l.next.value.trim(),p=l.confirm.value.trim(),g=e.querySelector("#pw-feedback");if(!r||!c||!p){g.innerHTML='<div class="form-msg form-msg-err">Заполните все три поля формы.</div>';return}if(c.length<8){g.innerHTML='<div class="form-msg form-msg-err">Новый пароль должен содержать минимум 8 символов.</div>';return}if(c!==p){g.innerHTML='<div class="form-msg form-msg-err">Пароли в полях «Новый» и «Повторите» не совпадают.</div>';return}l.reset(),g.innerHTML='<div class="form-msg form-msg-ok">Готово! В демо-режиме пароль успешно проверен и обновлён.</div>',t.showToast("Пароль обновлён (демо)")})}function Bt(e=64){return`<svg class="building-hero-hex" width="${e}" height="${e}" viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="hexGrad-school" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#74C3F7"/>
        <stop offset="100%" stop-color="#0192DA"/>
      </linearGradient>
    </defs>
    <path d="M32 3L57 17.5v29L32 61 7 46.5v-29z" fill="url(#hexGrad-school)"/>
    <path d="M32 19l16 8-16 8-16-8z" fill="#FFFFFF"/>
    <path d="M22 31v9c0 3 4.5 5 10 5s10-2 10-5v-9l-10 5z" fill="#E8F9FF"/>
  </svg>`}function St(e){const a=e.toLowerCase();for(const t of ut)if(t.match.some(n=>a.includes(n)))return t.answer;return"Хороший вопрос! В демо-режиме я отвечаю на темы по алгебре и графикам, плану недели, подготовке к аттестации и написанию эссе. Попробуй один из подсказочных чипов ниже или задай вопрос чуть подробнее."}function Mt(e,a){const{esc:t,kidById:n,formatEur:o}=a,s=n(e.selectedKidId),u=fe.map(r=>`
    <article class="schedule-row">
      <div class="schedule-time">${t(r.time)}</div>
      <div style="display:grid;gap:0.25rem;min-inline-size:0;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.45rem;">
          <strong style="font-family:var(--font-display);font-size:1.02rem;color:var(--ocean-abyss);">${t(r.subject)}</strong>
          <span class="pill-badge pill-${t(r.tone)}">${t(r.status)}</span>
        </div>
        <span style="font-size:0.93rem;color:var(--ink);">${t(r.topic)}</span>
        <span class="subtle" style="font-size:0.84rem;">${t(r.format)} · ${t(r.teacher)}</span>
      </div>
    </article>
  `).join(""),l=Re.map(r=>`
    <article class="mini-app-card panel-${t(r.tone)}">
      <div style="display:grid;gap:0.45rem;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
          <span class="pill-badge pill-ocean">${t(r.duration)}</span>
          <span class="pill-badge pill-amber">${t(r.reward)}</span>
        </div>
        <h3>${t(r.title)}</h3>
        <p class="muted" style="font-size:0.92rem;">${t(r.subtitle)}</p>
      </div>
      <button type="button" class="btn btn-primary btn-sm" data-open-miniapp="${t(r.id)}">Запустить демо →</button>
    </article>
  `).join(""),i=(e.eurekaMessages||[]).map(r=>`
      <div class="chat-bubble ${r.role==="user"?"chat-bubble-user":"chat-bubble-bot"}">
        ${t(r.text)}
      </div>
    `).join("");return`
    <section class="building-hero building-hero--with-img" aria-labelledby="school-heading">
      <div class="building-hero-bg-media" aria-hidden="true">
        <img src="./images/school-hero.webp" alt="" loading="eager" fetchpriority="high" />
        <div class="building-hero-scrim"></div>
      </div>
      <div class="building-hero-inner">
        <div class="building-hero-left">
          ${Bt(68)}
          <div>
            <span class="building-hero-kicker">Квартал учеников · Учебное пространство</span>
            <h1 id="school-heading">ШКОЛА</h1>
            <p class="building-hero-subtitle">
              Расписание живых уроков, статус аттестации, тренажёры-мини-приложения и ИИ-помощник «Эврика».
            </p>
          </div>
        </div>
        <div class="building-hero-aside">
          <div class="hero-stat-pill" style="display:flex;align-items:center;gap:0.65rem;">
            <img class="school-kid-pill-photo" src="${t(s.id==="mikhail"||s.id==="misha"?"./images/avatar-misha.webp":"./images/avatar-alisa.webp")}" alt="${t(s.name)}" loading="lazy" />
            <div>
              <span class="hero-stat-label" style="display:block;">Ученик</span>
              <span class="hero-stat-val" style="font-size:1.08rem;">${t(s.name)} · ${t(s.gradeLabel)}</span>
            </div>
          </div>
          <div class="hero-stat-pill">
            <span class="hero-stat-label">Баланс эврик</span>
            <span class="hero-stat-val" style="color:var(--cobalt-dark);">${t(o(e.eurekas))}</span>
          </div>
        </div>
      </div>
    </section>

    <div class="school-layout">
      <div style="display:grid;gap:1.25rem;">
        <section class="panel panel-ice" aria-labelledby="schedule-heading">
          <div class="section-header">
            <div>
              <span class="section-kicker">Сегодня · Понедельник</span>
              <h2 id="schedule-heading">Расписание уроков</h2>
            </div>
            <span class="pill-badge pill-cobalt">${fe.length} события</span>
          </div>
          <div class="schedule-list">
            ${u}
          </div>
        </section>

        <section class="panel panel-mist" aria-labelledby="attestation-heading">
          <div class="section-header">
            <div>
              <span class="section-kicker">Промежуточный контроль</span>
              <h2 id="attestation-heading">Статус аттестации</h2>
            </div>
            <span class="pill-badge pill-aqua">2 из 3 триместров</span>
          </div>
          <div class="thick-progress-card">
            <div class="thick-progress-head">
              <div>
                <div class="thick-progress-title">Годовой прогресс аттестаций (${t(s.name)})</div>
                <p class="subtle mt-1" style="font-size:0.86rem;">Следующее окно сдачи: 10–25 февраля 2027 (онлайн без спешки)</p>
              </div>
              <span class="thick-progress-pct">67%</span>
            </div>
            <div class="thick-progress-track" role="progressbar" aria-label="Годовой прогресс аттестаций" aria-valuenow="67" aria-valuemin="0" aria-valuemax="100">
              <div class="thick-progress-fill fill-cobalt" style="inline-size:67%;"></div>
            </div>
          </div>
        </section>

        <section class="panel panel-sky faculty-card" aria-labelledby="faculty-heading">
          <div class="section-header" style="margin-block-end:0;">
            <div>
              <span class="section-kicker">Сообщество учеников</span>
              <h2 id="faculty-heading">Мой факультет · Инноватикум</h2>
            </div>
            <span class="pill-badge pill-cobalt">1 место · 4 820 эвр.</span>
          </div>
          <p class="muted" style="font-size:0.92rem;">
            Каждый пройденный урок, мини-приложение и квиз добавляют эврики в копилку вашего факультета.
          </p>
          <div class="faculty-ranks" role="list" aria-label="Рейтинг факультетов">
            <div class="faculty-rank-row is-active" role="listitem">
              <div class="faculty-rank-left">
                <span class="faculty-rank-num">1</span>
                <strong>Инноватикум · ваш факультет</strong>
              </div>
              <span class="faculty-pts">4 820 эвр.</span>
            </div>
            <div class="faculty-rank-row" role="listitem">
              <div class="faculty-rank-left">
                <span class="faculty-rank-num">2</span>
                <span>Креативиум</span>
              </div>
              <span class="faculty-pts">4 540 эвр.</span>
            </div>
            <div class="faculty-rank-row" role="listitem">
              <div class="faculty-rank-left">
                <span class="faculty-rank-num">3</span>
                <span>Исследователи</span>
              </div>
              <span class="faculty-pts">4 310 эвр.</span>
            </div>
            <div class="faculty-rank-row" role="listitem">
              <div class="faculty-rank-left">
                <span class="faculty-rank-num">4</span>
                <span>Навигаторы</span>
              </div>
              <span class="faculty-pts">3 980 эвр.</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="miniapps-heading">
          <div class="section-header">
            <div>
              <span class="section-kicker">Тренажёрный зал</span>
              <h2 id="miniapps-heading">Мини-приложения</h2>
            </div>
          </div>
          <div class="mini-apps-grid">
            ${l}
          </div>
        </section>
      </div>

      <!-- Eureka AI Assistant -->
      <aside class="panel eureka-panel" aria-labelledby="eureka-heading">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <img class="eureka-mascot-avatar" src="./images/school-eureka.webp" alt="ИИ-помощник Эврика" loading="lazy" />
            <div>
              <h2 id="eureka-heading" style="font-size:1.25rem;">ИИ-помощник «Эврика»</h2>
              <span class="subtle" style="font-size:0.82rem;">Демо-чат с мгновенными подсказками</span>
            </div>
          </div>
          <span class="pill-badge pill-aqua">Онлайн</span>
        </div>

        <div class="eureka-messages" id="eureka-chat-log" aria-live="polite">
          ${i}
        </div>

        <div class="chip-row" aria-label="Быстрые вопросы для Эврики">
          <button type="button" class="prompt-chip" data-eureka-chip="Объясни линейную функцию y = kx + b">Линейная функция</button>
          <button type="button" class="prompt-chip" data-eureka-chip="Помоги составить план учёбы на неделю">План на неделю</button>
          <button type="button" class="prompt-chip" data-eureka-chip="Как спокойно подготовиться к аттестации?">Подготовка к зачёту</button>
          <button type="button" class="prompt-chip" data-eureka-chip="Помоги с началом эссе">Структура эссе</button>
        </div>

        <form id="eureka-form" class="chat-form">
          <label for="eureka-input" class="sr-only">Сообщение для Эврики</label>
          <input id="eureka-input" name="message" type="text" class="input" placeholder="Спроси о теме урока или плане…" autocomplete="off" />
          <button type="submit" class="btn btn-primary">Спросить</button>
        </form>
      </aside>
    </div>
  `}function At(e,{state:a,actions:t}){const n=s=>{const u=s.trim();if(!u)return;const l=[...a.eurekaMessages||[],{role:"user",text:u},{role:"bot",text:St(u)}];t.setState({eurekaMessages:l}),requestAnimationFrame(()=>{const i=document.querySelector("#eureka-chat-log");i&&(i.scrollTop=i.scrollHeight)})},o=e.querySelector("#eureka-form");o&&o.addEventListener("submit",s=>{s.preventDefault(),n(o.message.value),o.reset()}),e.querySelectorAll("[data-eureka-chip]").forEach(s=>{s.addEventListener("click",()=>{n(s.getAttribute("data-eureka-chip"))})}),e.querySelectorAll("[data-open-miniapp]").forEach(s=>{s.addEventListener("click",()=>{const u=s.getAttribute("data-open-miniapp"),l=Re.find(r=>r.id===u);if(!l)return;t.openModal({title:`Мини-приложение: ${l.title}`,html:`
          <p class="muted">${l.subtitle}</p>
          <ol style="margin:0;padding-inline-start:1.2rem;display:grid;gap:0.5rem;">
            ${l.steps.map(r=>`<li>${r}</li>`).join("")}
          </ol>
          <div class="panel panel-sky">
            <strong style="display:block;margin-block-end:0.25rem;color:var(--ocean-abyss);">Пример результата демо-прохождения:</strong>
            <span>${l.sampleResult}</span>
          </div>
        `,footerHtml:`
          <button type="button" class="btn btn-outline" data-close-modal>Закрыть</button>
          <button type="button" class="btn btn-amber" id="claim-miniapp-eur">Пройти демо (${l.reward})</button>
        `});const i=document.querySelector("#claim-miniapp-eur");i&&i.addEventListener("click",()=>{const r=l.id==="career"?40:35;t.closeModal(),t.setState({eurekas:a.eurekas+r}),t.showToast(`Демо пройдено! Начислено +${r} эвр.`)})})})}function Ct(e=64){return`<svg class="building-hero-hex" width="${e}" height="${e}" viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="hexGrad-legal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#7EEEE5"/>
        <stop offset="100%" stop-color="#60ACBC"/>
      </linearGradient>
    </defs>
    <path d="M32 3L57 17.5v29L32 61 7 46.5v-29z" fill="url(#hexGrad-legal)"/>
    <path d="M32 16v30M18 22h28M22 22l-5 12h10zM42 22l-5 12h10zM23 46h18" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`}function zt(e,a,t){const n=[`Маршрут перехода на семейное образование (${a} класс)`,`Регион: ${e.label}`,`Сроки: ${e.noticeDays}`,`Куда обращаться: ${e.authority}`,"","Пошаговый чек-лист:"];return e.steps.forEach((o,s)=>{const u=t.has(o.id)?"[x]":"[ ]";n.push(`${u} ${s+1}. ${o.title} (${o.timing}) — ${o.desc}`)}),n.push("","Подготовлено в демонстрационном прототипе «Страна EdPalm»."),n.join(`
`)}function qt(e,a){const{esc:t}=a,n=e.legalRegion==="intl"?"intl":"rf",o=Number(e.legalGrade)||3,s=He[n],u=new Set(e.checkedLegalSteps||[]),l=s.steps.filter(g=>u.has(g.id)).length,i=Math.round(l/s.steps.length*100),r=o<=4?"Начальная школа (1–4 класс): особый фокус на мягкой адаптации и коротких блоках по 25 минут.":o<=9?"Основная школа (5–9 класс): рекомендуем заранее выбрать окно промежуточной аттестации и при необходимости подготовку к ОГЭ.":"Старшая школа (10–11 класс): планируем аттестацию по профильным предметам и траекторию поступления.",c=Array.from({length:11},(g,y)=>{const v=y+1;return`<option value="${v}" ${v===o?"selected":""}>${v} класс</option>`}).join(""),p=s.steps.map((g,y)=>{const v=u.has(g.id);return`
      <label class="check-item ${v?"is-checked":""}">
        <input type="checkbox" data-legal-step="${t(g.id)}" ${v?"checked":""} />
        <div style="display:grid;gap:0.2rem;min-inline-size:0;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;">
            <strong style="font-family:var(--font-display);color:var(--ocean-abyss);">${y+1}. ${t(g.title)}</strong>
            <span class="pill-badge ${v?"pill-aqua":"pill-steel"}" style="font-size:0.7rem;">${t(g.timing)}</span>
          </div>
          <span class="muted" style="font-size:0.92rem;">${t(g.desc)}</span>
        </div>
      </label>
    `}).join("");return`
    <section class="building-hero building-hero--with-img" aria-labelledby="legal-heading">
      <div class="building-hero-bg-media" aria-hidden="true">
        <img src="./images/legal-hero.webp" alt="" loading="eager" fetchpriority="high" />
        <div class="building-hero-scrim"></div>
      </div>
      <div class="building-hero-inner">
        <div class="building-hero-left">
          ${Ct(68)}
          <div>
            <span class="building-hero-kicker">Квартал родителей · Правовая поддержка</span>
            <h1 id="legal-heading">ЮРБЮРО</h1>
            <p class="building-hero-subtitle">
              Интерактивный калькулятор и пошаговый гайд перехода на семейное образование под ваш класс и регион.
            </p>
          </div>
        </div>
        <div class="building-hero-aside">
          <div class="hero-stat-pill">
            <span class="hero-stat-label">Готовность чек-листа</span>
            <span class="hero-stat-val">${l} из ${s.steps.length} (${i}%)</span>
          </div>
        </div>
      </div>
    </section>

    <div class="legal-grid">
      <section class="panel panel-sky" aria-labelledby="calc-params-heading">
        <div class="section-header">
          <div>
            <span class="section-kicker">Параметры семьи</span>
            <h2 id="calc-params-heading">Калькулятор перехода</h2>
          </div>
        </div>

        <div class="form-grid">
          <div class="field">
            <label for="legal-grade-select">Класс ученика</label>
            <select id="legal-grade-select" class="select">
              ${c}
            </select>
          </div>

          <div class="field">
            <label for="legal-region-select">Где проживает семья</label>
            <select id="legal-region-select" class="select">
              <option value="rf" ${n==="rf"?"selected":""}>В России (очное/онлайн-прикрепление)</option>
              <option value="intl" ${n==="intl"?"selected":""}>За рубежом (дистанционный формат)</option>
            </select>
          </div>

          <div class="panel" style="background:var(--surface);border-color:#BCE3FA;">
            <span class="pill-badge pill-cobalt">Сводка маршрута</span>
            <p class="mt-2" style="font-size:0.93rem;"><strong>Сроки:</strong> ${t(s.noticeDays)}</p>
            <p class="mt-2" style="font-size:0.93rem;"><strong>Инстанция:</strong> ${t(s.authority)}</p>
            <p class="mt-2" style="font-size:0.93rem;"><strong>Аттестация:</strong> ${t(s.schoolLink)}</p>
          </div>

          <div class="panel panel-amber" style="font-size:0.92rem;">
            <strong>Подсказка для ${o} класса:</strong>
            <p class="mt-1 muted">${t(r)}</p>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
            <button type="button" class="btn btn-primary" id="copy-legal-summary">Скопировать план</button>
            <button type="button" class="btn btn-outline" id="download-legal-summary">Скачать .txt</button>
          </div>
        </div>
      </section>

      <section class="panel panel-ice" aria-labelledby="checklist-heading">
        <div class="section-header">
          <div>
            <span class="section-kicker">Таймлайн и шаги</span>
            <h2 id="checklist-heading">Ваш чек-лист (${o} класс)</h2>
          </div>
          <span class="pill-badge pill-aqua">${i}% готово</span>
        </div>

        <div class="thick-progress-track mb-4" role="progressbar" aria-label="Прогресс чек-листа перехода на СО" aria-valuenow="${i}" aria-valuemin="0" aria-valuemax="100">
          <div class="thick-progress-fill fill-aqua" style="inline-size:${i}%;"></div>
        </div>

        <div class="checklist">
          ${p}
        </div>
      </section>
    </div>
  `}function It(e,{state:a,actions:t}){const n=e.querySelector("#legal-grade-select");n&&n.addEventListener("change",()=>{t.setState({legalGrade:Number(n.value)})});const o=e.querySelector("#legal-region-select");o&&o.addEventListener("change",()=>{t.setState({legalRegion:o.value})}),e.querySelectorAll("[data-legal-step]").forEach(i=>{i.addEventListener("change",()=>{const r=i.getAttribute("data-legal-step"),c=new Set(a.checkedLegalSteps||[]);i.checked?c.add(r):c.delete(r),t.setState({checkedLegalSteps:Array.from(c)})})});const s=()=>{const i=a.legalRegion==="intl"?"intl":"rf",r=He[i];return zt(r,Number(a.legalGrade)||3,new Set(a.checkedLegalSteps||[]))},u=e.querySelector("#copy-legal-summary");u&&u.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(s()),t.showToast("Чек-лист скопирован в буфер обмена")}catch{t.showToast("Не удалось скопировать автоматически — используйте кнопку «Скачать .txt»")}});const l=e.querySelector("#download-legal-summary");l&&l.addEventListener("click",()=>{const i=new Blob([s()],{type:"text/plain;charset=utf-8"}),r=URL.createObjectURL(i),c=document.createElement("a");c.href=r,c.download=`edpalm-so-plan-${a.legalGrade||3}-klass.txt`,document.body.appendChild(c),c.click(),c.remove(),URL.revokeObjectURL(r),t.showToast("Файл плана сохранён")})}function Tt(e=64){return`<svg class="building-hero-hex" width="${e}" height="${e}" viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="hexGrad-support" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#56F0F0"/>
        <stop offset="100%" stop-color="#0192DA"/>
      </linearGradient>
    </defs>
    <path d="M32 3L57 17.5v29L32 61 7 46.5v-29z" fill="url(#hexGrad-support)"/>
    <path d="M21 25h22a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H29l-7 5v-5h-1a3 3 0 0 1-3-3V28a3 3 0 0 1 3-3z" fill="#FFFFFF"/>
    <circle cx="27" cy="34" r="2" fill="#0192DA"/>
    <circle cx="32" cy="34" r="2" fill="#1D98AC"/>
    <circle cx="37" cy="34" r="2" fill="#0192DA"/>
  </svg>`}function Dt(e,a){const{esc:t}=a,n=(e.faqQuery||"").trim().toLowerCase(),o=n?ne.filter(l=>l.question.toLowerCase().includes(n)||l.answer.toLowerCase().includes(n)||l.category.toLowerCase().includes(n)):ne,s=o.length?o.map(l=>`
      <details>
        <summary>${t(l.question)}</summary>
        <div class="accordion-content">
          <span class="pill-badge pill-steel mb-3" style="font-size:0.7rem;">${t(l.category)}</span>
          <p>${t(l.answer)}</p>
        </div>
      </details>
    `).join(""):`<div class="panel panel-amber"><p>По запросу «${t(e.faqQuery)}» ничего не найдено. Попробуйте очистить поиск или отправьте обращение справа.</p></div>`,u=(e.tickets||[]).map(l=>`
    <article class="announcement-item">
      <div class="announcement-meta">
        <strong style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--ocean-abyss);">#${t(l.id)}</strong>
        <span class="pill-badge ${l.status==="Принят"?"pill-cobalt":"pill-aqua"}">${t(l.status)}</span>
      </div>
      <h3 style="font-size:0.98rem;">${t(l.topic)}</h3>
      <p class="muted" style="font-size:0.88rem;">${t(l.message)}</p>
      <span class="subtle" style="font-size:0.8rem;">${t(l.date)}</span>
    </article>
  `).join("");return`
    <section class="building-hero building-hero--with-img" aria-labelledby="support-heading">
      <div class="building-hero-bg-media" aria-hidden="true">
        <img src="./images/support-hero.webp" alt="" loading="eager" fetchpriority="high" />
        <div class="building-hero-scrim"></div>
      </div>
      <div class="building-hero-inner">
        <div class="building-hero-left">
          ${Tt(68)}
          <div>
            <span class="building-hero-kicker">Служба заботы · Помощь семье</span>
            <h1 id="support-heading">ПОДДЕРЖКА</h1>
            <p class="building-hero-subtitle">
              Быстрый поиск ответов по порталу, оплате и аттестации, а также форма демо-обращения к куратору.
            </p>
          </div>
        </div>
        <div class="building-hero-aside">
          <div class="hero-stat-pill">
            <span class="hero-stat-label">Открыто ответов</span>
            <span class="hero-stat-val">${ne.length} тем</span>
          </div>
        </div>
      </div>
    </section>

    <div class="support-grid">
      <section class="panel panel-sky" aria-labelledby="faq-heading">
        <div class="section-header">
          <div>
            <span class="section-kicker">Частые вопросы</span>
            <h2 id="faq-heading">База знаний (FAQ)</h2>
          </div>
        </div>
        <div class="field mb-4">
          <label for="faq-search">Поиск по вопросам</label>
          <input id="faq-search" type="search" class="input" value="${t(e.faqQuery||"")}" placeholder="Например: бонусы, документ, тест-драйв…" />
        </div>
        <div class="accordion">
          ${s}
        </div>
      </section>

      <div style="display:grid;gap:1.25rem;">
        <section class="panel panel-ice" aria-labelledby="ticket-form-heading">
          <div class="section-header">
            <div>
              <span class="section-kicker">Обратная связь</span>
              <h2 id="ticket-form-heading">Создать обращение</h2>
            </div>
          </div>
          <form id="support-ticket-form" class="form-grid" novalidate>
            <div class="field">
              <label for="ticket-topic">Тема обращения</label>
              <select id="ticket-topic" name="topic" class="select">
                <option value="Оплата и бонусы">Оплата и бонусы</option>
                <option value="Документы и прикрепление">Документы и прикрепление</option>
                <option value="Расписание и уроки">Расписание и уроки</option>
                <option value="Технический вопрос">Технический вопрос</option>
              </select>
            </div>
            <div class="field">
              <label for="ticket-message">Опишите ваш вопрос</label>
              <textarea id="ticket-message" name="message" class="textarea" placeholder="Например: как добавить второго ребёнка на пробную неделю?"></textarea>
            </div>
            <div id="ticket-feedback" aria-live="polite"></div>
            <button type="submit" class="btn btn-primary btn-block">Отправить обращение (демо)</button>
          </form>
        </section>

        <section class="panel panel-mist" aria-labelledby="tickets-list-heading">
          <h2 id="tickets-list-heading" class="mb-3" style="font-size:1.15rem;">Мои обращения</h2>
          <div class="announcements-list">
            ${u}
          </div>
        </section>
      </div>
    </div>
  `}function jt(e,{state:a,actions:t}){const n=e.querySelector("#faq-search");n&&n.addEventListener("input",()=>{const s=n.selectionStart;t.setState({faqQuery:n.value}),requestAnimationFrame(()=>{const u=document.querySelector("#faq-search");u&&(u.focus(),s!==null&&u.setSelectionRange(s,s))})});const o=e.querySelector("#support-ticket-form");o&&o.addEventListener("submit",s=>{s.preventDefault();const u=o.topic.value,l=o.message.value.trim(),i=e.querySelector("#ticket-feedback");if(l.length<8){i.innerHTML='<div class="form-msg form-msg-err">Опишите вопрос чуть подробнее (минимум 8 символов).</div>';return}const r=`EDP-${4200+Math.floor(Math.random()*700)}`,c=[{id:r,date:"Сегодня · демо",topic:u,status:"Принят",message:l},...a.tickets||[]];t.setState({tickets:c}),t.showToast(`Обращение #${r} создано (демо)`)})}const H=[{id:"early-bird",badge:"Только для своих · до 1 марта",title:"Ранняя запись со скидкой −20%",subtitle:"Зафиксируйте место на следующий учебный год для Алисы и Михаила по специальной цене. Скидка суммируется с бонусами и налоговым вычетом.",ctaLabel:"Посмотреть условия",ctaAction:"modal",secondaryLabel:"К тарифам школы",secondaryCategory:"school",theme:"ocean",highlight:"−20%",highlightSub:"до 1 марта",details:{duration:"До 1 марта включительно",summary:"Специальное предложение для действующих семей «Страны EdPalm». Вы фиксируете стоимость тарифа «Классный», «Классный Лайт» или «Персональный» на весь следующий год.",bullets:["Скидка 20% действует при оплате четверти, семестра или учебного года","Можно частично оплатить бонусами из «Мэрии»","Место в любимом классе и за своим наставником сохраняется автоматически","Бесплатная заморозка при переезде или смене учебного расписания"],productId:"tariff-klassny"}},{id:"trial-14",badge:"Бесплатный тест-драйв",title:"14 дней на тарифе «Классный»",subtitle:"Попробуйте живые уроки, записи в библиотеке, домашние задания с проверкой и встречу с куратором — без привязки карты и лишних обязательств.",ctaLabel:"Запустить бесплатно",ctaAction:"modal",secondaryLabel:"Все тест-драйвы",secondaryTask:"trial",theme:"aqua",highlight:"0 ₽",highlightSub:"14 дней",details:{duration:"14 календарных дней",summary:"Полноценное знакомство со школой для ребёнка и родителя. В конце второй недели куратор подготовит спокойную обратную связь и учебный маршрут.",bullets:["Доступ к живому расписанию выбранного класса (1–11 кл)","Индивидуальная встреча-знакомство с тьютором (30 минут)","Проверка первых домашних работ и доступ в родительский кабинет","Никаких автосписаний по окончании тестового периода"],productId:"trial-14-days"}},{id:"family-discount",badge:"Для семей с 2+ детьми",title:"Семейная скидка −15% на второго ребёнка",subtitle:"Когда в «Стране EdPalm» учатся брат и сестра, расписание и оплата объединяются в одном окне — а на обучение второго ребёнка действует постоянная скидка.",ctaLabel:"Узнать подробнее",ctaAction:"modal",secondaryLabel:"Выбрать для Михаила",secondaryKidId:"misha",theme:"cobalt",highlight:"−15%",highlightSub:"на каждого следующего",details:{duration:"Действует весь учебный год",summary:"Постоянная семейная программа для родителей, которые обучают у нас двух и более детей. Скидка рассчитывается автоматически при добавлении в корзину.",bullets:["−15% на основной школьный тариф для второго и каждого следующего ребёнка","Единый календарь уроков и общий баланс семейных бонусов","Личный менеджер заботы, который помогает состыковать расписание","Дополнительный кэшбэк эвриками за совместные семейные квизы"],productId:"tariff-klassny-lite"}}],Pt=[{id:"all",label:"Все",icon:"grid"},{id:"school",label:"Школа",icon:"school"},{id:"courses",label:"Доп. курсы",icon:"rocket"},{id:"services",label:"Услуги для семей",icon:"compass"},{id:"merch",label:"Мерч",icon:"hoodie"}],Ne=[{id:"all",label:"Все задачи"},{id:"exams",label:"Подготовка к ОГЭ/ЕГЭ"},{id:"mentor",label:"С наставником"},{id:"attestation-rf",label:"Аттестация РФ"},{id:"dual-diploma",label:"Двойной аттестат"},{id:"coding",label:"Программирование"},{id:"trial",label:"Тест-драйв / Бесплатно"}],Ge=[{id:"all",label:"Все"},{id:"math",label:"Математика"},{id:"russian",label:"Русский язык"},{id:"english",label:"Английский"},{id:"coding",label:"Программирование"},{id:"physics",label:"Физика"},{id:"creativity",label:"Творчество"}],Rt=[1,2,3,4,5,6,7,8,9,10,11],Ke=[{id:"tariff-basic",title:"Тариф «Базовый»",category:"school",categoryLabel:"Школа",icon:"book",tone:"sky",priceRub:5900,pricePeriod:"мес",grades:[1,2,3,4,5,6,7,8,9,10,11],subjects:["math","russian","english","physics"],tasks:["attestation-rf"],badge:"Самостоятельный темп",shortDesc:"Видеоуроки в записи, удобная платформа и официальное прикрепление для аттестации РФ.",duration:"Учебный год · доступ 24/7",outcome:"Закрытая программа класса без перегрузки и привязки к часовому поясу.",composition:["Полная библиотека видеоуроков по всем предметам 1–11 класса","Тренажёры и автопроверяемые домашние задания","Прикрепление к школе-партнёру и годовая аттестация РФ","Отчёты о прогрессе в личном кабинете родителя"]},{id:"tariff-klassny",title:"Тариф «Классный»",category:"school",categoryLabel:"Школа",icon:"star",tone:"aqua",priceRub:14900,pricePeriod:"мес",grades:[1,2,3,4,5,6,7,8,9,10,11],subjects:["math","russian","english","physics"],tasks:["mentor","attestation-rf","exams"],badge:"Выбор семей",shortDesc:"Живые онлайн-классы, записи, проверка работ учителем и заботливый наставник.",duration:"Учебный год · 5–7 живых уроков в день",outcome:"Стабильный режим, крепкие знания и спокойные вечера без роли «домашнего репетитора».",composition:["Интерактивные живые уроки с записью каждого занятия","Личный наставник (тьютор) с еженедельным разбором прогресса","Ручная проверка ключевых работ и подготовка к аттестации РФ","Разговорные клубы и поддержка по расписанию в одном окне"]},{id:"tariff-klassny-lite",title:"Тариф «Классный Лайт»",category:"school",categoryLabel:"Школа",icon:"layers",tone:"cobalt",priceRub:9900,pricePeriod:"мес",grades:[1,2,3,4,5,6,7,8,9,10,11],subjects:["math","russian","english"],tasks:["attestation-rf"],badge:"Гибкий формат",shortDesc:"Живые уроки только по главным предметам, остальные — в спокойном темпе по записям.",duration:"Учебный год · 3 ключевых блока вживую",outcome:"Баланс между живым общением, спортивными секциями и путешествиями семьи.",composition:["Онлайн-уроки по математике, русскому и английскому языку","Остальные предметы в удобном формате видеозаписей","Промежуточная и годовая аттестация РФ без поездок","Ежемесячная сверка темпа с куратором направления"]},{id:"tariff-personal",title:"Тариф «Персональный»",category:"school",categoryLabel:"Школа",icon:"crown",tone:"gold",priceRub:28900,pricePeriod:"мес",grades:[1,2,3,4,5,6,7,8,9,10,11],subjects:["math","russian","english","physics","coding"],tasks:["mentor","attestation-rf","exams"],badge:"1-на-1 маршрут",shortDesc:"Индивидуальный учебный план, мини-группы до 5 человек и усиленная работа с наставником.",duration:"Учебный год · гибкое расписание",outcome:"Точечная подготовка к олимпиадам, ОГЭ/ЕГЭ и поступлению в профильный вуз.",composition:["Персональная траектория и подбор преподавателей под психотип ребёнка","Еженедельные индивидуальные встречи с наставником и разбор ошибок","Пробные экзамены и подробная аналитика готовности каждые 4 недели","Приоритетная связь с академическим директором для родителей"]},{id:"dual-diploma",title:"Программа «Двойной аттестат»",category:"school",categoryLabel:"Школа",icon:"globe",tone:"cobalt",priceRub:24500,pricePeriod:"мес",grades:[5,6,7,8,9,10,11],subjects:["english","math","russian"],tasks:["dual-diploma","attestation-rf","mentor"],badge:"РФ + международный",shortDesc:"Одновременное обучение по российской и международной программам без двойной нагрузки.",duration:"1–4 года · перезачёт общих предметов",outcome:"Два документа об образовании и уверенный академический английский B2–C1.",composition:["Перезачёт математики, физики и естественных наук между программами","Живые занятия на английском с сертифицированными педагогами","Куратор международных треков и помощь с академическим портфолио","Официальное сопровождение аттестации РФ параллельно с дипломом"]},{id:"trial-14-days",title:"Тест-драйв «14 дней в EdPalm»",category:"school",categoryLabel:"Школа",icon:"spark",tone:"aqua",priceRub:0,pricePeriod:"14 дней",grades:[1,2,3,4,5,6,7,8,9,10,11],subjects:["math","russian","english"],tasks:["trial","mentor"],badge:"Бесплатно",shortDesc:"Две недели живых уроков, знакомство с классом и встреча с наставником без обязательств.",duration:"14 календарных дней",outcome:"Понятный ответ, комфортно ли ребёнку учиться онлайн и какой тариф подойдёт лучше.",composition:["Доступ к живому расписанию и записям выбранной параллели","Онлайн-знакомство с тьютором и краткая карта сильных сторон","Проверка первых домашних заданий и чат поддержки родителей","Без автоматического списания после завершения периода"]},{id:"course-robotics",title:"Курс «Робототехника и 3D-логика»",category:"courses",categoryLabel:"Доп. курсы",icon:"robot",tone:"sky",priceRub:6400,pricePeriod:"мес",grades:[5,6,7,8,9],subjects:["coding","physics","creativity"],tasks:["coding","mentor"],badge:"Практика + проекты",shortDesc:"Сборка виртуальных механизмов, датчики, основы физики и защита собственных проектов.",duration:"3 модуля · 2 занятия в неделю",outcome:"Собственное инженерное портфолио из 6 рабочих симуляций и уверенность в физике.",composition:["Работа в облачном 3D-симуляторе без покупки дорогого набора","Разбор реальных задач механики, логики и алгоритмов управления","Обратная связь от инженера-наставника после каждого спринта","Онлайн-выставка проектов для родителей в финале курса"]},{id:"course-python-start",title:"Курс «Python: первые шаги»",category:"courses",categoryLabel:"Доп. курсы",icon:"code",tone:"cobalt",priceRub:5800,pricePeriod:"мес",grades:[5,6,7,8,9,10,11],subjects:["coding","math"],tasks:["coding","mentor"],badge:"С нуля до бота",shortDesc:"Понятный старт в программировании через мини-игры, чат-боты и визуальные задачки.",duration:"12 недель · мини-группа до 8 человек",outcome:"Умение читать и писать код на Python и свой первый работающий Telegram-бот.",composition:["Интерактивная платформа с подсказками и разбором кода шаг за шагом","Создание 3 мини-игр и полезного чат-бота для учёбы","Код-ревью от практикующего разработчика-преподавателя","Именной сертификат и рекомендации, куда расти дальше"]},{id:"course-oge-math",title:"Подготовка к ОГЭ по математике",category:"courses",categoryLabel:"Доп. курсы",icon:"compassMath",tone:"gold",priceRub:7200,pricePeriod:"мес",grades:[7,8,9],subjects:["math"],tasks:["exams","mentor"],badge:"Без паники",shortDesc:"Системный разбор всех заданий первой и второй части, шпаргалки и регулярные пробники.",duration:"Учебный год · 2 раза в неделю по 60 мин",outcome:"Ровный рост баллов, знание ловушек экзамена и спокойствие в день ОГЭ.",composition:["Диагностика пробелов на входе и понятный график тем по неделям","Разбор геометрии и текстовых задач простым человеческим языком","Пробный экзамен каждый месяц с подробным разбором критериев","Личный чат с преподавателем для срочных вопросов по задачам"]},{id:"course-english-start",title:"Клуб «Английский старт»",category:"courses",categoryLabel:"Доп. курсы",icon:"chat",tone:"aqua",priceRub:4900,pricePeriod:"мес",grades:[1,2,3,4,5],subjects:["english","creativity"],tasks:["mentor"],badge:"Игровой формат",shortDesc:"Мягкое погружение в речь через комиксы, квесты, песни и мини-диалоги без зубрёжки.",duration:"2 встречи в неделю по 40 мин",outcome:"Ребёнок перестаёт стесняться говорить, осваивает 350+ живых фраз и базовое чтение.",composition:["Мини-группы по уровню и возрасту (до 6 детей)","Яркие интерактивные карточки и короткие аудио-истории домой","Бережный педагог, который хвалит за смелость, а не только за идеальность","Видео-дайджест успехов для родителей раз в месяц"]},{id:"course-logic-focus",title:"Курс «Логика и внимание»",category:"courses",categoryLabel:"Доп. курсы",icon:"puzzle",tone:"sky",priceRub:4600,pricePeriod:"мес",grades:[1,2,3,4,5],subjects:["math","creativity"],tasks:["mentor"],badge:"Для 1–5 классов",shortDesc:"Нестандартные задачи, нейроупражнения и игры на концентрацию, память и смекалку.",duration:"8 недель · 2 занятия в неделю",outcome:"Ребёнок дольше держит фокус на уроках, быстрее читает условия и не боится трудных задач.",composition:["Задачки-головоломки на развитие пространственного и логического мышления","Короткие разминки для переключения внимания и памяти","Мягкая тренировка уверенного чтения математических условий","Подборка семейных настольных игр и упражнений на выходные"]},{id:"service-career",title:"Консультация профориентолога",category:"services",categoryLabel:"Услуги для семей",icon:"compass",tone:"blush",priceRub:4500,pricePeriod:"встреча",grades:[6,7,8,9,10,11],subjects:["creativity","math","english","coding"],tasks:["mentor","exams"],badge:"Разовая услуга",shortDesc:"Глубокая сессия с экспертом: сильные стороны подростка, выбор профиля и план экзаменов.",duration:"90 минут + письменная карта маршрута",outcome:"Ясность, какие предметы усиливать в 7–11 классе и на какие направления обратить внимание.",composition:["Предварительная онлайн-диагностика интересов и склонностей","Совместный разбор с подростком и 20-минутный итог для родителя","Список из 5 подходящих направлений и кружков на ближайший год","Готовая рекомендация по выбору предметов ОГЭ/ЕГЭ"]},{id:"service-adaptation",title:"Диагностика знаний и план старта",category:"services",categoryLabel:"Услуги для семей",icon:"chart",tone:"aqua",priceRub:0,pricePeriod:"встреча",grades:[1,2,3,4,5,6,7,8,9,10,11],subjects:["russian","math","english"],tasks:["trial","attestation-rf"],badge:"Бесплатно",shortDesc:"Спокойная проверка уровня без оценок и стресса с методистом школы «Страна EdPalm».",duration:"45 минут онлайн",outcome:"Понятная карта сильных тем и мягких пробелов с точным подбором класса и тарифа.",composition:["Дружелюбная беседа-знакомство и короткие интерактивные задания","Анализ базы по математике, русскому и английскому языку","Пошаговый план адаптации на первый месяц учёбы","Ответы на все вопросы по аттестации и расписанию"]},{id:"merch-hoodie",title:"Худи «Страна EdPalm · Волна»",category:"merch",categoryLabel:"Мерч",icon:"hoodie",tone:"sky",priceRub:3900,pricePeriod:"шт",grades:[1,2,3,4,5,6,7,8,9,10,11],subjects:["creativity"],tasks:[],badge:"Лимитированная серия",shortDesc:"Мягкий хлопковый оверсайз с вышитой волной и логотипом школы в фирменном океанском цвете.",duration:"Доставка по РФ и за рубеж · 3–10 дней",outcome:"Любимая уютная вещь для уроков дома, встреч клуба и путешествий.",composition:["Плотный хлопок 320 г/м² с деликатным внутренним начёсом","Глубокий цвет «Океанская волна» — не выцветает после стирок","Минималистичная вышивка маяка на груди и патч на рукаве","Размеры XS–XL (детские и взрослые для всей семьи)"]},{id:"merch-planner",title:"Планер «Карта учебных побед»",category:"merch",categoryLabel:"Мерч",icon:"notebook",tone:"gold",priceRub:1490,pricePeriod:"шт",grades:[1,2,3,4,5,6,7,8,9,10,11],subjects:["creativity"],tasks:[],badge:"Подарок ребёнку",shortDesc:"Бумажный трекер недели с наклейками-эвриками, местом для целей и страниц рефлексии.",duration:"Хватает на полный учебный год",outcome:"Привычка планировать свои дела с удовольствием и замечать маленькие победы.",composition:["160 страниц плотной непросвечивающей бумаги 120 г/м²","3 листа фирменных стикеров с островом, маяком и супергероями","Развороты «Мои цели четверти» и трекер привычек без давления","Твёрдая тактильная обложка со скруглёнными уголками"]}],$e={alisa:[{productId:"tariff-klassny",customTitle:"Тариф «Классный» · 7 класс",curatorNote:"Продление с ранней скидкой −20% до 1 марта",progressPercent:null,tag:"Рекомендация куратора"},{productId:"course-robotics",customTitle:"Робототехника — продолжение",curatorNote:"Пройдено 60% текущего модуля · открыт 3-й уровень",progressPercent:60,tag:"Продолжение курса"},{productId:"course-oge-math",customTitle:"Подготовка к ОГЭ по математике",curatorNote:"Мягкий старт за 1,5 года до экзамена без перегрузки",progressPercent:null,tag:"Усиление базы"}],misha:[{productId:"tariff-klassny",customTitle:"Тариф «Классный» · 3 класс",curatorNote:"Семейная скидка −15% применяется автоматически",progressPercent:null,tag:"Выбор для семьи"},{productId:"course-english-start",customTitle:"Английский старт в игре",curatorNote:"Игровые диалоги 2 раза в неделю · группа по возрасту",progressPercent:null,tag:"Рекомендация куратора"},{productId:"course-logic-focus",customTitle:"Курс «Логика и внимание»",curatorNote:"Пройдено 35% вводного трека · отличная динамика",progressPercent:35,tag:"Продолжение курса"}]};function O(e){return Ke.find(a=>a.id===e)||null}function Ht(e){const a=String(e||"").toLowerCase();return($e[a==="mikhail"||a==="misha"?"misha":"alisa"]||$e.alisa).map(o=>{const s=O(o.productId);return s?{...o,product:s}:null}).filter(Boolean)}const we=new WeakMap,xe=new WeakSet;let Ue=null,Oe=null,_e=!1;function Ve(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function ae(e={}){return{esc:typeof e.esc=="function"?e.esc:Ve,formatPrice:typeof e.formatPrice=="function"?e.formatPrice:(a,t)=>t==="intl"?`$${Math.round(Number(a||0)/92)}`:`${Number(a||0).toLocaleString("ru-RU")} ₽`,formatBonus:typeof e.formatBonus=="function"?e.formatBonus:a=>`${Number(a||0).toLocaleString("ru-RU")} ₽`,kidById:typeof e.kidById=="function"?e.kidById:()=>null,allKids:typeof e.allKids=="function"?e.allKids:Array.isArray(e.allKids)?()=>e.allKids:()=>[]}}function re(e){if(!e)return null;if(typeof e.gradeNum=="number")return e.gradeNum;if(typeof e.grade=="number")return e.grade;const a=String(e.gradeLabel||e.grade||"").match(/\d+/);return a?Number(a[0]):null}function G(e){return e&&(e.name||e.shortName||String(e.fullName||"").split(" ")[0])||"ребёнка"}function V(e){const a=G(e);return a==="Алиса"?"Алисы":a==="Михаил"?"Михаила":a}function Nt(e){const a=e%10,t=e%100;return a===1&&t!==11?"позиция":a>=2&&a<=4&&(t<12||t>14)?"позиции":"позиций"}function Ze(e){if(!Array.isArray(e)||!e.length)return"Все классы";const a=[...e].sort((o,s)=>o-s);if(a.length===11)return"1–11 классы";const t=a[0],n=a[a.length-1];return t===n?`${t} класс`:`${t}–${n} классы`}function J(e){const a={grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',school:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 4l9 6.5"/><path d="M5 9.5V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M10 20v-5h4v5"/></svg>',rocket:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4.5c2.5 0 5 1 5 5 0 3.5-4 7-7 10l-4-4c3-3 6.5-7 10-7Z"/><path d="m8.5 15.5-3.5 3.5"/><circle cx="14.5" cy="9.5" r="1.4"/></svg>',compass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="15.8 8.2 13.4 13.4 8.2 15.8 10.6 10.6 15.8 8.2"/></svg>',hoodie:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 4.5C9.5 6 14.5 6 15.5 4.5L19 7l2 5-3.2 1.2-1.3-3V20h-9v-9.8l-1.3 3L3 12l2-5 3.5-2.5Z"/></svg>',book:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="9" y="8" width="30" height="32" rx="6" fill="#0192DA" fill-opacity="0.14" stroke="#0B4F70" stroke-width="2.2"/><path d="M16 16h16M16 23h16M16 30h10" stroke="#0192DA" stroke-width="2.4" stroke-linecap="round"/><circle cx="33" cy="30" r="4" fill="#F3C019"/></svg>',star:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="17" fill="#56F0F0" fill-opacity="0.28" stroke="#1D98AC" stroke-width="2"/><path d="m24 12 3.4 7 7.6 1.1-5.5 5.4 1.3 7.5-6.8-3.6-6.8 3.6 1.3-7.5-5.5-5.4 7.6-1.1L24 12Z" fill="#0B4F70"/></svg>',layers:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><polygon points="24 9 40 17 24 25 8 17 24 9" fill="#74C3F7" fill-opacity="0.55" stroke="#0B4F70" stroke-width="2" stroke-linejoin="round"/><path d="m10 24 14 7 14-7" stroke="#0192DA" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="m10 31 14 7 14-7" stroke="#1D98AC" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',crown:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M9 32 12 15l8 7 4-9 4 9 8-7 3 17H9Z" fill="#F3C019" fill-opacity="0.45" stroke="#6B4D00" stroke-width="2.1" stroke-linejoin="round"/><rect x="11" y="34" width="26" height="5" rx="2.5" fill="#0B4F70"/></svg>',globe:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="15" fill="#74C3F7" fill-opacity="0.28" stroke="#0B4F70" stroke-width="2.1"/><ellipse cx="24" cy="24" rx="7" ry="15" stroke="#0192DA" stroke-width="2"/><path d="M10 24h28M12.5 16h23M12.5 32h23" stroke="#1D98AC" stroke-width="1.8"/></svg>',spark:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="16" fill="#56F0F0" fill-opacity="0.26"/><path d="M24 9c1.5 9 6 13.5 15 15-9 1.5-13.5 6-15 15-1.5-9-6-13.5-15-15 9-1.5 13.5-6 15-15Z" fill="#0192DA"/><circle cx="35" cy="13" r="3.2" fill="#F3C019"/></svg>',robot:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><line x1="24" y1="8" x2="24" y2="14" stroke="#0B4F70" stroke-width="2.2" stroke-linecap="round"/><circle cx="24" cy="8" r="2.6" fill="#F3C019"/><rect x="11" y="14" width="26" height="22" rx="7" fill="#E8F9FF" stroke="#0B4F70" stroke-width="2.2"/><circle cx="19" cy="24" r="3.2" fill="#0192DA"/><circle cx="29" cy="24" r="3.2" fill="#1D98AC"/><path d="M18 31h12" stroke="#0B4F70" stroke-width="2.2" stroke-linecap="round"/><rect x="7" y="21" width="4" height="8" rx="2" fill="#0192DA"/><rect x="37" y="21" width="4" height="8" rx="2" fill="#1D98AC"/></svg>',code:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="7" y="10" width="34" height="28" rx="6" fill="#0E3B52"/><path d="m18 19-6 5 6 5" stroke="#56F0F0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="m30 19 6 5-6 5" stroke="#74C3F7" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><line x1="26" y1="16" x2="22" y2="32" stroke="#F3C019" stroke-width="2.4" stroke-linecap="round"/></svg>',compassMath:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="13" r="4" fill="#F3C019" stroke="#6B4D00" stroke-width="1.8"/><path d="M22 17 13 38M26 17l9 21" stroke="#0B4F70" stroke-width="2.6" stroke-linecap="round"/><path d="M13 28a14 14 0 0 0 22 0" stroke="#0192DA" stroke-width="2.2" stroke-linecap="round"/><line x1="24" y1="7" x2="24" y2="9" stroke="#0B4F70" stroke-width="2.2" stroke-linecap="round"/></svg>',chat:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M9 13a6 6 0 0 1 6-6h18a6 6 0 0 1 6 6v13a6 6 0 0 1-6 6H20l-8 7v-7H15a6 6 0 0 1-6-6V13Z" fill="#56F0F0" fill-opacity="0.3" stroke="#0B4F70" stroke-width="2.2" stroke-linejoin="round"/><path d="M17 18h14M17 24h9" stroke="#0192DA" stroke-width="2.4" stroke-linecap="round"/></svg>',puzzle:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M13 13h8c0-2.5 1.8-4 4-4s4 1.5 4 4h6v8c2.5 0 4 1.8 4 4s-1.5 4-4 4v8H13v-9c2.4 0 3.8-1.6 3.8-3.5S15.4 21 13 21v-8Z" fill="#74C3F7" fill-opacity="0.35" stroke="#0B4F70" stroke-width="2.2" stroke-linejoin="round"/><circle cx="24" cy="25" r="3" fill="#F3C019"/></svg>',chart:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="9" y="25" width="7" height="13" rx="2.5" fill="#74C3F7"/><rect x="20.5" y="18" width="7" height="20" rx="2.5" fill="#0192DA"/><rect x="32" y="11" width="7" height="27" rx="2.5" fill="#1D98AC"/><path d="M11 20 23 13l11-5" stroke="#F3C019" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',hoodieArt:`<svg viewBox="0 0 72 64" fill="none" aria-hidden="true">
      <path d="M24 10c2.5 4 21.5 4 24 0l10 6 6 17-10 3.5-4.5-11V56h-27V25.5L18 36.5 8 33l6-17 10-6Z" fill="url(#edpHoodieGrad)" stroke="#0E3B52" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M27 10c0-5 4.2-7 9-7s9 2 9 7c0 4.5-4.2 7-9 7s-9-2.5-9-7Z" fill="#0B4F70" stroke="#0E3B52" stroke-width="2"/>
      <line x1="33" y1="16" x2="31.5" y2="27" stroke="#56F0F0" stroke-width="2" stroke-linecap="round"/>
      <line x1="39" y1="16" x2="40.5" y2="27" stroke="#56F0F0" stroke-width="2" stroke-linecap="round"/>
      <path d="M26 42h20l-2 9H28l-2-9Z" fill="#0E3B52" fill-opacity="0.28"/>
      <path d="M29 34c2.2-2.2 4.4-2.2 6.6 0s4.4 2.2 6.6 0" stroke="#56F0F0" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="43.5" cy="24" r="2.2" fill="#F3C019"/>
      <defs>
        <linearGradient id="edpHoodieGrad" x1="14" y1="8" x2="58" y2="56" gradientUnits="userSpaceOnUse">
          <stop stop-color="#1D98AC"/>
          <stop offset="0.55" stop-color="#0B4F70"/>
          <stop offset="1" stop-color="#0E3B52"/>
        </linearGradient>
      </defs>
    </svg>`,notebook:'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="11" y="7" width="27" height="34" rx="5" fill="#FFFFEB" stroke="#0B4F70" stroke-width="2.2"/><rect x="11" y="7" width="7" height="34" rx="3" fill="#0192DA"/><path d="M23 16h10M23 23h10M23 30h6" stroke="#0B4F70" stroke-width="2" stroke-linecap="round"/><circle cx="32" cy="31" r="3" fill="#F3C019"/></svg>'};return e==="hoodie-art"?a.hoodieArt:e==="compass-art"?'<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="16" fill="#FFF4F2" stroke="#E36042" stroke-width="2.2"/><polygon points="31 17 26.5 26.5 17 31 21.5 21.5 31 17" fill="#0B4F70"/><circle cx="24" cy="24" r="2.2" fill="#F3C019"/></svg>':a[e]||a.star}function Gt(){return`<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <rect width="40" height="40" rx="12" fill="url(#edpShopLogoGrad)"/>
    <path d="M12 27c2.4-2.2 4.8-2.2 7.2 0s4.8 2.2 7.2 0 4.2-2.2 5.6-1" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M20 10c1.4 5.4 4.1 8.1 9.5 9.5-5.4 1.4-8.1 4.1-9.5 9.5-1.4-5.4-4.1-8.1-9.5-9.5 5.4-1.4 8.1-4.1 9.5-9.5Z" fill="#F8F431"/>
    <defs>
      <linearGradient id="edpShopLogoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
        <stop stop-color="#56F0F0"/>
        <stop offset="0.55" stop-color="#0192DA"/>
        <stop offset="1" stop-color="#0B4F70"/>
      </linearGradient>
    </defs>
  </svg>`}function ue(e,a,t){return Number(e)===0?"Бесплатно":t(e,a)}function Fe(e,a){return Array.isArray(e)?e.some(t=>t&&(t.id===a||t.productId===a)):!1}function Ee(e,a){return Array.isArray(e)?e.includes(a):!1}function Kt(e){const a=e.shopCategory||"all",t=e.shopTaskTag||"all",n=e.shopGradeFilter??"all",o=e.shopSubjectFilter||"all";return Ke.filter(s=>{if(a!=="all"&&s.category!==a||t!=="all"&&!(s.tasks||[]).includes(t))return!1;if(n!=="all"&&n!==""&&n!==null){const u=Number(n);if(Number.isFinite(u)&&!(s.grades||[]).includes(u))return!1}return!(o!=="all"&&!(s.subjects||[]).includes(o))})}function Qe(e,a){const t=G(a);return{id:e.id,productId:e.id,title:e.title,priceRub:e.priceRub,pricePeriod:e.pricePeriod,category:e.category,categoryLabel:e.categoryLabel,badge:e.badge,kidId:a?a.id:null,kidName:a?t:""}}function z(e,a,t){typeof a.setState=="function"?a.setState(t):(Object.assign(e,t),typeof a.rerender=="function"&&a.rerender())}function Ut(e,a,t,n,o=null){var E,D;const{esc:s,formatPrice:u,kidById:l,allKids:i}=ae(t),r=i(),c=l(a.selectedKidId)||r[0]||null,p=G(c),g=o||e.title,y=ue(e.priceRub,a.region,u),v=e.id==="merch-hoodie"?"hoodie-art":e.category==="services"&&e.icon==="compass"?"compass-art":e.icon,$=Ye(e),w=e.id==="merch-hoodie"||e.id==="merch-planner",k=!!($&&$.endsWith("school-eureka.webp")),_=$?`<div class="shop-modal__art shop-modal__art--photo ${w||k?"is-contain":""}"><img src="${s($)}" alt="${s(g)}" /></div>`:`<div class="shop-modal__art">${J(v)}</div>`,h=Object.fromEntries(Ge.map(d=>[d.id,d.label])),F=Object.fromEntries(Ne.map(d=>[d.id,d.label])),L=`
    <div class="shop-modal">
      <div class="shop-modal__hero shop-tone--${s(e.tone||"sky")}">
        ${_}
        <div class="shop-modal__meta">
          <div class="shop-modal__chips">
            <span class="shop-pill shop-pill--soft">${s(e.categoryLabel)}</span>
            ${e.badge?`<span class="shop-pill shop-pill--accent">${s(e.badge)}</span>`:""}
            <span class="shop-pill shop-pill--soft">${s(Ze(e.grades))}</span>
          </div>
          <p class="shop-modal__desc">${s(e.shortDesc)}</p>
          <div class="shop-modal__price-row">
            <strong class="shop-modal__price">${s(y)}</strong>
            ${e.priceRub>0&&e.pricePeriod?`<span class="shop-modal__period">/ ${s(e.pricePeriod)}</span>`:`<span class="shop-modal__period">· ${s(e.pricePeriod||"доступ")}</span>`}
          </div>
        </div>
      </div>

      <div class="shop-modal__grid">
        <div class="shop-modal__box">
          <h4>Длительность и формат</h4>
          <p>${s(e.duration)}</p>
        </div>
        <div class="shop-modal__box shop-modal__box--aqua">
          <h4>Результат для семьи</h4>
          <p>${s(e.outcome)}</p>
        </div>
      </div>

      <div class="shop-modal__section">
        <h4>Что входит</h4>
        <ul class="shop-modal__list">
          ${(e.composition||[]).map(d=>`<li>${s(d)}</li>`).join("")}
        </ul>
      </div>

      ${(E=e.subjects)!=null&&E.length||(D=e.tasks)!=null&&D.length?`<div class="shop-modal__tags">
              ${(e.subjects||[]).map(d=>`<span class="shop-tag">${s(h[d]||d)}</span>`).join("")}
              ${(e.tasks||[]).map(d=>`<span class="shop-tag shop-tag--cobalt">${s(F[d]||d)}</span>`).join("")}
            </div>`:""}

      <div class="shop-modal__footer">
        <button
          type="button"
          class="shop-btn shop-btn--primary"
          data-shop-modal-add="${s(e.id)}"
        >
          ${e.priceRub===0?`Добавить бесплатно для ${s(V(c))}`:`Добавить в корзину для ${s(V(c))}`}
        </button>
        <button type="button" class="shop-btn shop-btn--ghost" data-shop-modal-close>
          Закрыть
        </button>
      </div>
    </div>
  `;typeof n.openModal=="function"&&n.openModal({title:g,subtitle:c?`Подбор для: ${p} · ${c.gradeLabel||""}`:"Магазин суперспособностей",bodyHtml:L,size:"lg"})}function Ot(e,a,t,n){var p,g,y,v;const{esc:o,kidById:s,allKids:u}=ae(t),l=u(),i=s(a.selectedKidId)||l[0]||null,r=(p=e.details)!=null&&p.productId?O(e.details.productId):null,c=`
    <div class="shop-modal">
      <div class="shop-modal__promo-banner shop-promo--${o(e.theme)}">
        <span class="shop-promo__badge">${o(e.badge)}</span>
        <div class="shop-modal__promo-stat">
          <strong>${o(e.highlight)}</strong>
          <span>${o(e.highlightSub)}</span>
        </div>
        <p>${o(((g=e.details)==null?void 0:g.summary)||e.subtitle)}</p>
      </div>

      <div class="shop-modal__section">
        <h4>Срок действия: ${o(((y=e.details)==null?void 0:y.duration)||"Ограниченное предложение")}</h4>
        <ul class="shop-modal__list">
          ${(((v=e.details)==null?void 0:v.bullets)||[]).map($=>`<li>${o($)}</li>`).join("")}
        </ul>
      </div>

      <div class="shop-modal__footer">
        ${r?`<button type="button" class="shop-btn shop-btn--primary" data-shop-modal-add="${o(r.id)}">
                Добавить «${o(r.title)}» для ${o(V(i))}
              </button>`:""}
        <button type="button" class="shop-btn shop-btn--ghost" data-shop-modal-close>
          Понятно
        </button>
      </div>
    </div>
  `;typeof n.openModal=="function"&&n.openModal({title:e.title,subtitle:"Специальное предложение «Страны EdPalm»",bodyHtml:c,size:"md"})}function Le(e){const a=String((e==null?void 0:e.id)||"").toLowerCase();return a==="mikhail"||a==="misha"?"./images/avatar-misha.webp":"./images/avatar-alisa.webp"}function Ye(e){return e?e.id==="merch-hoodie"?"./images/shop-hoodie.webp":e.id==="merch-planner"?"./images/shop-planner.webp":e.id==="tariff-personal"||e.id==="dual-diploma"?"./images/shop-diploma.webp":e.category==="school"?"./images/city-hero.webp":e.id==="course-robotics"||e.id==="course-python-start"?"./images/shop-robotics.webp":e.id==="course-oge-math"||e.id==="course-logic-focus"?"./images/shop-math.webp":e.id==="service-career"||e.id==="service-adaptation"?"./images/mayak-treasure.webp":e.id==="course-english-start"?"./images/shop-hero.webp":null:null}function Be(e){const a=Ye(e);if(a){const n=e.id==="merch-hoodie"||e.id==="merch-planner",o=a.endsWith("school-eureka.webp");return`
      <div class="shop-card__visual shop-card__visual--photo shop-tone--${e.tone||"sky"} ${n?"is-contain":""} ${o?"is-portrait":""}">
        <img src="${a}" alt="${Ve(e.title)}" loading="lazy" />
      </div>
    `}const t=e.id==="merch-hoodie"?"hoodie-art":e.category==="services"&&e.icon==="compass"?"compass-art":e.icon;return`
    <div class="shop-card__visual shop-tone--${e.tone||"sky"}">
      <div class="shop-card__icon">${J(t)}</div>
    </div>
  `}function Vt(e={},a={}){Oe=a;const{esc:t,formatPrice:n,formatBonus:o,kidById:s,allKids:u}=ae(a),l=u(),i=s(e.selectedKidId)||l[0]||null,r=i?i.id:"alice",c=G(i),p=e.region==="intl"?"intl":"ru",g=o(e.bonusBalance??4e3),y=Math.max(0,Math.min(H.length-1,Number(e.shopPromoSlide||0))),v=Ht(r),$=Array.isArray(e.cart)?e.cart:[],w=Array.isArray(e.purchasedIds)?e.purchasedIds:[],k=e.shopCategory||"all",_=e.shopTaskTag||"all",h=e.shopGradeFilter??"all",F=e.shopSubjectFilter||"all",L=Kt(e),E=k!=="all"||_!=="all"||h!=="all"||F!=="all",D=$.reduce((d,b)=>d+Number((b==null?void 0:b.priceRub)||0),0);return`
    <section class="shop-page" aria-label="Магазин суперспособностей">
      <!-- Большой чистый заголовок раздела -->
      <header class="shop-hero shop-hero--with-img">
        <div class="shop-hero__bg-media" aria-hidden="true">
          <img src="./images/shop-hero.webp" alt="" loading="eager" fetchpriority="high" />
          <div class="shop-hero__scrim"></div>
        </div>
        <div class="shop-hero__brand">
          <div class="shop-hero__logo" aria-hidden="true">${Gt()}</div>
          <div class="shop-hero__titles">
            <h1 class="shop-hero__title">МАГАЗИН СУПЕРСПОСОБНОСТЕЙ</h1>
            <p class="shop-hero__subtitle">
              Тарифы, курсы, услуги и мерч — с автоподбором под каждого ребёнка
            </p>
          </div>
        </div>

        <div class="shop-hero__chips">
          <button
            type="button"
            class="shop-bonus-chip"
            data-shop-go-meria
            title="Перейти в Мэрию и посмотреть бонусы"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="#F3C019" fill-opacity="0.28" stroke="#6B4D00" stroke-width="1.8"/>
              <path d="M12 7v10M9 10.5c0-1.2 1.3-2 3-2s3 .8 3 2-1.3 1.8-3 2-3 .8-3 2 1.3 2 3 2 3-.8 3-2" stroke="#6B4D00" stroke-width="1.7" stroke-linecap="round"/>
            </svg>
            <span>Бонусы: <strong>${t(g)}</strong></span>
          </button>

          <div class="shop-region-chip" aria-label="Текущий регион и валюта">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9"/>
              <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
            </svg>
            <span>${p==="intl"?"За рубежом · $":"В России · ₽"}</span>
          </div>
        </div>
      </header>

      <!-- Зона 1: Движущаяся промо-карусель -->
      <section class="shop-zone shop-carousel-wrap" aria-label="Специальные предложения">
        <div class="shop-carousel">
          <div
            class="shop-carousel__track"
            style="transform: translateX(-${y*100}%);"
          >
            ${H.map((d,b)=>`
                <article
                  class="shop-promo shop-promo--${t(d.theme)}"
                  aria-hidden="${b!==y?"true":"false"}"
                >
                  <div class="shop-promo__content">
                    <span class="shop-promo__badge">${t(d.badge)}</span>
                    <h2 class="shop-promo__title">${t(d.title)}</h2>
                    <p class="shop-promo__text">${t(d.subtitle)}</p>
                    <div class="shop-promo__actions">
                      <button
                        type="button"
                        class="shop-btn shop-btn--amber"
                        data-promo-open="${t(d.id)}"
                        ${b!==y?'tabindex="-1"':""}
                      >
                        ${t(d.ctaLabel)}
                      </button>
                      <button
                        type="button"
                        class="shop-btn shop-btn--on-dark"
                        data-promo-secondary="${t(d.id)}"
                        ${b!==y?'tabindex="-1"':""}
                      >
                        ${t(d.secondaryLabel)}
                      </button>
                    </div>
                  </div>
                  <div class="shop-promo__visual" aria-hidden="true">
                    <div class="shop-promo__stat-card">
                      <span class="shop-promo__stat-num">${t(d.highlight)}</span>
                      <span class="shop-promo__stat-sub">${t(d.highlightSub)}</span>
                    </div>
                    <div class="shop-promo__orbit shop-promo__orbit--1"></div>
                    <div class="shop-promo__orbit shop-promo__orbit--2"></div>
                  </div>
                </article>
              `).join("")}
          </div>

          <button
            type="button"
            class="shop-carousel__arrow shop-carousel__arrow--prev"
            data-promo-step="-1"
            aria-label="Предыдущая акция"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button
            type="button"
            class="shop-carousel__arrow shop-carousel__arrow--next"
            data-promo-step="1"
            aria-label="Следующая акция"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>

        <div class="shop-carousel__dots" role="tablist" aria-label="Слайды акций">
          ${H.map((d,b)=>`
              <button
                type="button"
                role="tab"
                aria-selected="${b===y?"true":"false"}"
                aria-label="Слайд ${b+1}: ${t(d.title)}"
                class="shop-carousel__dot ${b===y?"is-active":""}"
                data-promo-dot="${b}"
              ></button>
            `).join("")}
        </div>
      </section>

      <!-- Зона 2: Для ваших детей -->
      <section class="shop-zone shop-kids-zone" aria-labelledby="shop-kids-title">
        <div class="shop-kids-zone__head">
          <div>
            <span class="shop-eyebrow">Персональная витрина</span>
            <h2 id="shop-kids-title" class="shop-section-title">Для ваших детей</h2>
            <p class="shop-section-sub">
              Выберите ребёнка — при нажатии «Купить» программа автоматически закрепится за ним, без ручного ввода ФИО.
            </p>
          </div>

          <div class="shop-kid-switch" role="group" aria-label="Выбор ребёнка">
            ${l.map(d=>{const b=i&&d.id===i.id,B=G(d),A=d.gradeLabel||(re(d)?`${re(d)} класс`:"");return`
                  <button
                    type="button"
                    class="shop-kid-pill ${b?"is-active":""}"
                    data-shop-kid="${t(d.id)}"
                    aria-pressed="${b?"true":"false"}"
                  >
                    <img class="shop-kid-pill__photo" src="${t(Le(d))}" alt="${t(B)}" loading="lazy" />
                    <span class="shop-kid-pill__text">
                      <strong>${t(B)}</strong>
                      <small>${t(A)}</small>
                    </span>
                  </button>
                `}).join("")}
          </div>
        </div>

        <div class="shop-recs-grid">
          ${v.map(({product:d,customTitle:b,curatorNote:B,progressPercent:A,tag:oe})=>{const lt=Fe($,d.id),nt=Ee(w,d.id),rt=ue(d.priceRub,p,n);return`
                <article class="shop-card shop-card--rec">
                  ${Be(d)}
                  <div class="shop-card__body">
                    <div class="shop-card__top-tags">
                      <span class="shop-pill shop-pill--accent shop-pill--with-kid">
                        <img class="shop-rec-kid-dot" src="${t(Le(i))}" alt="" loading="lazy" />
                        ${t(oe)}
                      </span>
                      ${nt?'<span class="shop-pill shop-pill--owned">Подключено</span>':""}
                    </div>
                    <h3 class="shop-card__title">${t(b)}</h3>
                    <p class="shop-card__desc">${t(B)}</p>
                    ${typeof A=="number"?`<div class="shop-progress" aria-label="Прогресс курса ${A}%">
                            <div class="shop-progress__meta">
                              <span>Прогресс</span>
                              <strong>${A}%</strong>
                            </div>
                            <div class="shop-progress__track">
                              <div class="shop-progress__fill" style="width:${A}%"></div>
                            </div>
                          </div>`:""}
                    <div class="shop-card__footer">
                      <div class="shop-card__price-wrap">
                        <strong class="shop-card__price">${t(rt)}</strong>
                        ${d.priceRub>0?`<span class="shop-card__period">/ ${t(d.pricePeriod)}</span>`:""}
                      </div>
                      <div class="shop-card__actions">
                        <button
                          type="button"
                          class="shop-btn shop-btn--primary"
                          data-shop-buy="${t(d.id)}"
                        >
                          ${lt?"В корзине ✓":"Купить"}
                        </button>
                        <button
                          type="button"
                          class="shop-btn shop-btn--ghost"
                          data-shop-details="${t(d.id)}"
                          data-shop-details-title="${t(b)}"
                        >
                          Подробнее
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              `}).join("")}
        </div>
      </section>

      <!-- Зона 3: Полный каталог (структура по макету Инги) -->
      <section class="shop-zone shop-catalog-zone" id="shop-catalog" aria-labelledby="shop-catalog-title">
        <div class="shop-catalog-zone__head">
          <div>
            <span class="shop-eyebrow">Все направления</span>
            <h2 id="shop-catalog-title" class="shop-section-title">Каталог программ и мерча</h2>
          </div>
          <div class="shop-catalog-count" aria-live="polite">
            Найдено: <strong>${L.length}</strong>
            ${E?'<button type="button" class="shop-reset-link" data-shop-reset>Сбросить фильтры</button>':""}
          </div>
        </div>

        <!-- Верхний ряд тегов: Категории / Здания -->
        <div class="shop-tag-row shop-tag-row--cats" role="group" aria-label="Категории магазина">
          ${Pt.map(d=>`
              <button
                type="button"
                class="shop-cat-pill ${k===d.id?"is-active":""}"
                data-shop-cat="${t(d.id)}"
                aria-pressed="${k===d.id?"true":"false"}"
              >
                <span class="shop-cat-pill__ico">${J(d.icon)}</span>
                <span>${t(d.label)}</span>
              </button>
            `).join("")}
        </div>

        <!-- Нижний ряд тегов: По задаче родителя -->
        <div class="shop-tag-row shop-tag-row--tasks" role="group" aria-label="Фильтр по задаче родителя">
          ${Ne.map(d=>`
              <button
                type="button"
                class="shop-task-pill ${_===d.id?"is-active":""}"
                data-shop-task="${t(d.id)}"
                aria-pressed="${_===d.id?"true":"false"}"
              >
                ${t(d.label)}
              </button>
            `).join("")}
        </div>

        <!-- Основная сетка каталога: компактная панель фильтров + карточки -->
        <div class="shop-catalog-layout">
          <aside class="shop-filters" aria-label="Фильтры по классу и предмету">
            <div class="shop-filter-group">
              <div class="shop-filter-group__label">Класс ребёнка</div>
              <div class="shop-grade-shortcuts">
                ${l.map(d=>{const b=re(d);return b?`
                      <button
                        type="button"
                        class="shop-shortcut-btn ${String(h)===String(b)?"is-active":""}"
                        data-shop-grade-kid="${t(d.id)}"
                        data-shop-grade-val="${b}"
                      >
                        ${t(G(d))} → ${b} кл
                      </button>
                    `:""}).join("")}
              </div>

              <div class="shop-grade-grid" role="group" aria-label="Выбор класса">
                <button
                  type="button"
                  class="shop-grade-btn shop-grade-btn--all ${h==="all"?"is-active":""}"
                  data-shop-grade="all"
                >
                  Все классы
                </button>
                ${Rt.map(d=>`
                    <button
                      type="button"
                      class="shop-grade-btn ${String(h)===String(d)?"is-active":""}"
                      data-shop-grade="${d}"
                      aria-pressed="${String(h)===String(d)?"true":"false"}"
                    >
                      ${d}
                    </button>
                  `).join("")}
              </div>
            </div>

            <div class="shop-filter-group">
              <div class="shop-filter-group__label">Предмет</div>
              <div class="shop-subject-chips" role="group" aria-label="Фильтр по предмету">
                ${Ge.map(d=>`
                    <button
                      type="button"
                      class="shop-subj-chip ${F===d.id?"is-active":""}"
                      data-shop-subject="${t(d.id)}"
                      aria-pressed="${F===d.id?"true":"false"}"
                    >
                      ${t(d.label)}
                    </button>
                  `).join("")}
              </div>
            </div>

            <div class="shop-filter-note">
              Покупки добавляются для: <strong>${t(c)}</strong>
            </div>
          </aside>

          <div class="shop-grid-wrap">
            ${L.length===0?`
                  <div class="shop-empty">
                    <div class="shop-empty__icon">${J("compass")}</div>
                    <h3>По выбранным фильтрам пока ничего не нашлось</h3>
                    <p>Попробуйте снять часть ограничений — например, выбрать «Все классы» или «Все задачи».</p>
                    <button type="button" class="shop-btn shop-btn--primary" data-shop-reset>
                      Сбросить фильтры
                    </button>
                  </div>
                `:`
                  <div class="shop-products-grid">
                    ${L.map(d=>{const b=Fe($,d.id),B=Ee(w,d.id),A=ue(d.priceRub,p,n);return`
                          <article class="shop-card">
                            ${Be(d)}
                            <div class="shop-card__body">
                              <div class="shop-card__top-tags">
                                <span class="shop-pill shop-pill--soft">${t(d.categoryLabel)}</span>
                                ${d.badge?`<span class="shop-pill shop-pill--accent">${t(d.badge)}</span>`:""}
                                ${B?'<span class="shop-pill shop-pill--owned">Куплено</span>':""}
                              </div>
                              <h3 class="shop-card__title">${t(d.title)}</h3>
                              <p class="shop-card__desc">${t(d.shortDesc)}</p>
                              <div class="shop-card__meta-line">
                                ${t(Ze(d.grades))}
                              </div>
                              <div class="shop-card__footer">
                                <div class="shop-card__price-wrap">
                                  <strong class="shop-card__price">${t(A)}</strong>
                                  ${d.priceRub>0?`<span class="shop-card__period">/ ${t(d.pricePeriod)}</span>`:""}
                                </div>
                                <div class="shop-card__actions">
                                  <button
                                    type="button"
                                    class="shop-btn shop-btn--primary"
                                    data-shop-buy="${t(d.id)}"
                                  >
                                    ${b?"В корзине ✓":"Купить"}
                                  </button>
                                  <button
                                    type="button"
                                    class="shop-btn shop-btn--ghost"
                                    data-shop-details="${t(d.id)}"
                                  >
                                    Подробнее
                                  </button>
                                </div>
                              </div>
                            </div>
                          </article>
                        `}).join("")}
                  </div>
                `}
          </div>
        </div>
      </section>

      ${$.length>0?`
            <div class="shop-cart-bar" role="status" aria-live="polite">
              <div class="shop-cart-bar__info">
                <span class="shop-cart-bar__dot" aria-hidden="true"></span>
                <span>В корзине <strong>${$.length} ${Nt($.length)}</strong> · ${t(n(D,p))}</span>
              </div>
              <button type="button" class="shop-btn shop-btn--amber" data-shop-open-cart>
                Открыть корзину
              </button>
            </div>
          `:""}
    </section>
  `}function Zt(e){var o,s,u,l;const a=Ue;if(!a)return;const t=e.target.closest("[data-shop-modal-close]");if(t){typeof a.actions.closeModal=="function"?a.actions.closeModal():(s=(o=t.closest("dialog"))==null?void 0:o.close)==null||s.call(o);return}const n=e.target.closest("[data-shop-modal-add]");if(n){const i=O(n.dataset.shopModalAdd);if(!i)return;const r=a.helpers.allKids(),c=a.helpers.kidById(a.state.selectedKidId)||r[0]||null,p=Qe(i,c);typeof a.actions.addToCart=="function"&&a.actions.addToCart(p,(c==null?void 0:c.id)||null),typeof a.actions.closeModal=="function"?a.actions.closeModal():(l=(u=n.closest("dialog"))==null?void 0:u.close)==null||l.call(u),typeof a.actions.showToast=="function"&&a.actions.showToast(`«${i.title}» добавлено в корзину для ${V(c)}`)}}function Qt(e,a={},t={}){if(!e)return;const n=ae(t.helpers||Oe||{esc:t.esc,formatPrice:t.formatPrice,formatBonus:t.formatBonus,kidById:t.kidById,allKids:t.allKids}),o={state:a,actions:t,helpers:{...n,allKids:()=>{const s=n.allKids();return s.length?s:[{id:"alice",name:"Алиса",gradeLabel:"7 класс",gradeNum:7,initials:"АС",color:"#0192DA"},{id:"mikhail",name:"Михаил",gradeLabel:"3 класс",gradeNum:3,initials:"МС",color:"#1D98AC"}]},kidById:s=>{const u=n.kidById(s);if(u)return u;const l=String(s||"").toLowerCase(),i=o.helpers.allKids();return i.find(r=>{const c=String(r.id||"").toLowerCase();return c===l||(l==="alisa"||l==="alice")&&(c==="alisa"||c==="alice")||(l==="misha"||l==="mikhail")&&(c==="misha"||c==="mikhail")})||i[0]||null}}};we.set(e,o),Ue=o,_e||(document.addEventListener("click",Zt),_e=!0),!xe.has(e)&&(xe.add(e),e.addEventListener("click",s=>{var E,D,d;const u=we.get(e);if(!u)return;const{state:l,actions:i,helpers:r}=u;if(s.target.closest("[data-shop-go-meria]")){typeof i.navigate=="function"?i.navigate("/meria"):window.location.hash="#/meria";return}if(s.target.closest("[data-shop-open-cart]")){typeof i.openCart=="function"&&i.openCart();return}const c=s.target.closest("[data-promo-step]");if(c){const b=Number(c.dataset.promoStep||1),A=(Number(l.shopPromoSlide||0)+b+H.length)%H.length;z(l,i,{shopPromoSlide:A});return}const p=s.target.closest("[data-promo-dot]");if(p){const b=Number(p.dataset.promoDot||0);z(l,i,{shopPromoSlide:b});return}const g=s.target.closest("[data-promo-open]");if(g){const b=H.find(B=>B.id===g.dataset.promoOpen);b&&Ot(b,l,r,i);return}const y=s.target.closest("[data-promo-secondary]");if(y){const b=H.find(B=>B.id===y.dataset.promoSecondary);if(!b)return;if(b.secondaryCategory)z(l,i,{shopCategory:b.secondaryCategory,shopTaskTag:"all"}),(E=e.querySelector("#shop-catalog"))==null||E.scrollIntoView({behavior:"smooth",block:"start"});else if(b.secondaryTask)z(l,i,{shopTaskTag:b.secondaryTask,shopCategory:"all"}),(D=e.querySelector("#shop-catalog"))==null||D.scrollIntoView({behavior:"smooth",block:"start"});else if(b.secondaryKidId){const B=r.kidById(b.secondaryKidId);z(l,i,{selectedKidId:B?B.id:b.secondaryKidId}),(d=e.querySelector(".shop-kids-zone"))==null||d.scrollIntoView({behavior:"smooth",block:"start"})}return}const v=s.target.closest("[data-shop-kid]");if(v){z(l,i,{selectedKidId:v.dataset.shopKid});return}const $=s.target.closest("[data-shop-cat]");if($){z(l,i,{shopCategory:$.dataset.shopCat});return}const w=s.target.closest("[data-shop-task]");if(w){z(l,i,{shopTaskTag:w.dataset.shopTask});return}const k=s.target.closest("[data-shop-grade-kid]");if(k){const b=Number(k.dataset.shopGradeVal);z(l,i,{selectedKidId:k.dataset.shopGradeKid,shopGradeFilter:Number.isFinite(b)?b:"all"});return}const _=s.target.closest("[data-shop-grade]");if(_){const b=_.dataset.shopGrade;z(l,i,{shopGradeFilter:b==="all"?"all":Number(b)});return}const h=s.target.closest("[data-shop-subject]");if(h){z(l,i,{shopSubjectFilter:h.dataset.shopSubject});return}if(s.target.closest("[data-shop-reset]")){z(l,i,{shopCategory:"all",shopTaskTag:"all",shopGradeFilter:"all",shopSubjectFilter:"all"});return}const F=s.target.closest("[data-shop-buy]");if(F){const b=O(F.dataset.shopBuy);if(!b)return;const B=r.allKids(),A=r.kidById(l.selectedKidId)||B[0]||null,oe=Qe(b,A);typeof i.addToCart=="function"?i.addToCart(oe,(A==null?void 0:A.id)||null):typeof i.showToast=="function"&&i.showToast(`«${b.title}» добавлено для ${V(A)}`);return}const L=s.target.closest("[data-shop-details]");if(L){const b=O(L.dataset.shopDetails);if(!b)return;Ut(b,l,r,i,L.dataset.shopDetailsTitle||null)}}))}const Yt=[{id:"all",label:"Все"},{id:"online",label:"Онлайн"},{id:"offline",label:"Офлайн"},{id:"club",label:"Родительский клуб"}],he=[{id:"evt-calm-exams",day:"16",month:"янв",weekday:"Чт",time:"19:00 МСК",format:"online",formatLabel:"Онлайн · Zoom",types:["online","club"],title:"Подросток и подготовка к экзаменам: как быть опорой, а не контролёром",host:"Дарья Соколова · семейный психолог (демо)",duration:"60 минут + вопросы",spotsLeft:14,summary:"Разберём, почему даже способные семиклассники и девятиклассники начинают откладывать учёбу, и составим мягкий план поддержки дома без давления.",takeaways:["Как отличить усталость от прокрастинации за 2 минуты разговора","Три фразы, которые снижают тревогу перед контрольными и пробниками","Как договориться о режиме дня и не возвращаться к спору каждый вечер"]},{id:"evt-morning-tea",day:"19",month:"янв",weekday:"Вс",time:"11:00 МСК",format:"offline",formatLabel:"Офлайн · Семейная встреча",types:["offline","club"],title:"Воскресный бранч родителей: знакомство семей и обмен опытом",host:"Команда заботы EdPalm (демо)",duration:"2 часа",spotsLeft:8,summary:"Тёплая встреча за чаем в уютном пространстве: поговорим о путешествиях, секциях и том, как семьи совмещают онлайн-школу с живой жизнью.",takeaways:["Живое знакомство с родителями вашей параллели","Творческий уголок для детей на время встречи","Неформальный разбор лайфхаков организации учебного стола дома"]},{id:"evt-focus-kids",day:"23",month:"янв",weekday:"Чт",time:"18:30 МСК",format:"online",formatLabel:"Онлайн · Вебинар",types:["online"],title:"Внимание в начальной школе: игры и привычки для 1–4 классов",host:"Илья Морозов · методист начальной школы (демо)",duration:"50 минут",spotsLeft:22,summary:"Практический эфир для родителей учеников младших классов: как помочь ребёнку спокойно высидеть урок, переключаться на отдых и радоваться задачам.",takeaways:["5 коротких разминок для глаз и концентрации между уроками","Как устроить рабочее место без визуального шума","Рабочий приём «Таймер на 15 минут» для самостоятельной практики"]},{id:"evt-club-balance",day:"28",month:"янв",weekday:"Вт",time:"20:00 МСК",format:"online",formatLabel:"Родительский клуб",types:["online","club"],title:"Вечерняя гостиная: «Я не успеваю всё — и это нормально»",host:"Марина Волкова · ведущая клуба (демо)",duration:"75 минут · камерный круг",spotsLeft:9,summary:"Спокойный поддерживающий круг с чаем и выключенным критиком. Поговорим о выгорании родителей, личных паузах и праве на неидеальную неделю.",takeaways:["Практика бережного планирования с учётом собственной энергии","Разделение зон ответственности: где задача школы, а где — семьи","Поддерживающий чат участников на две недели после встречи"]}],q={title:"Квиз месяца: «Спокойный родитель»",subtitle:"Три коротких вопроса о внимании, мотивации и семейном ритме. За прохождение начислим +50 эврик в вашу копилку.",rewardEurekas:50,questions:[{id:"q1",prompt:"Ребёнок устал после четвёртого онлайн-урока и не хочет садиться за практику. Что помогает лучше всего?",options:[{id:"a",label:"Сделать 15–20 минут живого перерыва: вода, движение, смена картинки",correct:!0,note:"Точно! Короткая физическая разгрузка восстанавливает внимание быстрее любых уговоров."},{id:"b",label:"Настоять, чтобы всё доделал сразу, пока «не вылетело из головы»",correct:!1,note:"На фоне усталости ошибки множатся, а интерес к предмету падает. Небольшая пауза работает гораздо лучше."},{id:"c",label:"Сделать задание вместо него, чтобы скорее освободить вечер",correct:!1,note:"Это снимает стресс сегодня, но мешает ребёнку почувствовать уверенность в своих силах завтра."}]},{id:"q2",prompt:"Как мягко спросить про прошедший учебный день, чтобы получить ответ длиннее «нормально»?",options:[{id:"a",label:"«Какие оценки сегодня получил и почему опять не ответил у доски?»",correct:!1,note:"Оценочные вопросы часто вызывают защиту. Лучше сначала зацепиться за эмоцию или интересный момент."},{id:"b",label:"«Какой момент на уроках сегодня удивил или показался самым лёгким?»",correct:!0,note:"Именно так! Конкретный вопрос про впечатления запускает живой и безопасный диалог."},{id:"c",label:"«Всё понял? Ничего не забыл? Покажи дневник»",correct:!1,note:"Серия проверочных вопросов звучит как мини-допрос — ребёнок старается быстрее закрыть разговор."}]},{id:"q3",prompt:"Что самое важное в домашней поддержке, если ребёнок перешёл на онлайн-обучение?",options:[{id:"a",label:"Сидеть рядом на каждом уроке и конспектировать за учителем",correct:!1,note:"Постоянное присутствие мешает самостоятельности и быстро выматывает самого родителя."},{id:"b",label:"Проверять домашку каждую ночь, даже если нет сил",correct:!1,note:"Уставший родитель не даёт ощущения безопасности — лучше доверить предметную проверку куратору и школе."},{id:"c",label:"Помочь выстроить спокойный ритм недели и оставаться тёплой опорой",correct:!0,note:"Блестяще! Предсказуемый ритм и поддержка дома — главный фундамент спокойной учёбы."}]}]},U=[{id:"tr-article-featured",layout:"wide",tone:"sky",typeLabel:"Статья номера",meta:"6 мин чтения · Психология",title:"Как пережить учебную четверть без контроля домашки и вечерних споров",excerpt:"Пять спокойных договорённостей, которые возвращают ответственность ребёнку, а родителям — тёплые вечера вместо проверки тетрадей.",readTime:"6 минут чтения",author:"Редакция «Маяка спокойствия» (демо)",sections:[{heading:"1. Разделите роли с первого дня четверти",text:"Преподаватель и куратор отвечают за объяснение тем и проверку работ. Задача родителя — помочь наладить режим сна, спокойное рабочее место и ощущение, что ребёнок не один."},{heading:"2. Замените контроль на короткую вечернюю сверку",text:"Вместо вопроса «Ты всё сделал?» попробуйте формат 5-минутной планёрки: «Какая одна задача сегодня главная? Нужна ли моя помощь с организацией?». Такой разговор снижает напряжение в обе стороны."},{heading:"3. Оставляйте место для неидеального дня",text:"Иногда у ребёнка садится батарейка ещё до обеда. Право перенести второстепенное задание на утро или обсудить темп с куратором сохраняет интерес к учёбе гораздо лучше, чем жёсткое давление."}]},{id:"tr-video-motivation",layout:"video",tone:"gold",typeLabel:"Запись встречи",meta:"24 мин · Видеоразбор",title:"Мотивация подростка без уговоров и сделок",excerpt:"Короткий конспект и ключевые фрагменты эфира с семейным психологом о том, как вернуть живой интерес к знаниям в 6–9 классе.",readTime:"24 минуты (доступен текстовый конспект)",author:"Дарья Соколова · семейный психолог (демо)",sections:[{heading:"Почему «надо для будущего» не работает в 13 лет",text:"Подросток мыслит горизонтом ближайших недель. Поэтому вместо далёких аргументов про экзамены работают маленькие осязаемые цели: собрать проект, разобраться в одной сложной задаче, получить обратную связь от наставника."},{heading:"Как замечать прогресс, а не только промахи",text:"Если в разговоре преобладают замечания, мозг автоматически избегает учёбы. Правило «сначала два конкретных наблюдения успеха, потом один вопрос на рост» заметно меняет атмосферу дома."},{heading:"Главный вывод эфира",text:"Интерес рождается там, где есть выбор и чувство безопасности. Позвольте ребёнку самому решить, с какого предмета начать день или в каком формате сдавать мини-проект."}]},{id:"tr-checklist-morning",layout:"checklist",tone:"aqua",typeLabel:"Практический чек-лист",meta:"6 простых шагов · Можно сохранить",title:"Спокойное утро перед онлайн-уроками",excerpt:"Короткий ритуал переключения из домашнего режима в учебный — без спешки и громких напоминаний.",readTime:"3 минуты на внедрение",author:"Методисты EdPalm (демо)",checklist:["Стакан тёплой воды и 5 минут без экрана сразу после пробуждения","Короткое проветривание комнаты и чистый стол перед ноутбуком","Старт расписания в одном окне — всё нужное открыто заранее","Бутылка воды и перекус под рукой, чтобы не терять фокус","Небольшой ритуал «входа в день»: любимый плейлист или 2 минуты потягушек","Договорённость о перерыве на воздух сразу после последнего живого урока"]},{id:"tr-audio-pause",layout:"audio",tone:"blush",typeLabel:"Тихая практика",meta:"5 мин · Заметка для родителей",title:"Упражнение «Якорь дыхания» перед сложным разговором",excerpt:"Когда эмоции зашкаливают, пара спокойных циклов дыхания помогает вернуть мягкий тон и услышать ребёнка по-настоящему.",readTime:"5 минут тишины",author:"Клуб «Маяк спокойствия» (демо)",sections:[{heading:"Шаг 1 · Поставьте стопы на пол",text:"Сделайте паузу на 10 секунд, прежде чем ответить. Почувствуйте опору под ногами и опустите плечи — это уже подаёт нервной системе сигнал безопасности."},{heading:"Шаг 2 · Медленный выдох 4–6",text:"Вдохните спокойно через нос на 4 счёта и выдохните чуть длиннее — на 6 счётов. Повторите четыре раза, глядя на спокойный горизонт или окно на море выше."},{heading:"Шаг 3 · Одна тёплая фраза",text:"Начните разговор с принятия: «Я вижу, что ты сейчас устал. Давай спокойно разберёмся вместе, что можно сделать первым шагом»."}]}],Se=new WeakMap,Me=new WeakSet;let We=null,Xe=null,Ae=!1;const x={step:0,selectedOptionId:null,score:0,finished:!1,replaying:!1},f={ctx:null,masterGain:null,lfo1:null,lfo2:null,source:null,playing:!1};function Wt(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function se(e={}){return{esc:typeof e.esc=="function"?e.esc:Wt}}function Ce(e,a,t){typeof a.setState=="function"?a.setState(t):(Object.assign(e,t),typeof a.rerender=="function"&&a.rerender())}function Je(){if(f.ctx&&f.masterGain)try{const o=f.ctx.currentTime;f.masterGain.gain.cancelScheduledValues(o),f.masterGain.gain.setTargetAtTime(1e-4,o,.18)}catch{}const e=f.source,a=f.lfo1,t=f.lfo2,n=f.ctx;f.source=null,f.lfo1=null,f.lfo2=null,f.masterGain=null,f.ctx=null,f.playing=!1,setTimeout(()=>{var o,s,u,l;try{(o=e==null?void 0:e.stop)==null||o.call(e),(s=a==null?void 0:a.stop)==null||s.call(a),(u=t==null?void 0:t.stop)==null||u.call(t),(l=n==null?void 0:n.close)==null||l.call(n)}catch{}},450)}function Xt(){var F;const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;Je();const a=new e,t=a.sampleRate*4,n=a.createBuffer(1,t,a.sampleRate),o=n.getChannelData(0);let s=0,u=0,l=0,i=0,r=0,c=0,p=0;for(let L=0;L<t;L+=1){const E=Math.random()*2-1;s=.99886*s+E*.0555179,u=.99332*u+E*.0750759,l=.969*l+E*.153852,i=.8665*i+E*.3104856,r=.55*r+E*.5329522,c=-.7616*c-E*.016898,o[L]=(s+u+l+i+r+c+p+E*.5362)*.045,p=E*.115926}const g=a.createBufferSource();g.buffer=n,g.loop=!0;const y=a.createBiquadFilter();y.type="lowpass",y.frequency.value=520,y.Q.value=.8;const v=a.createGain();v.gain.value=.35;const $=a.createOscillator();$.type="sine",$.frequency.value=.12;const w=a.createGain();w.gain.value=.22,$.connect(w),w.connect(v.gain);const k=a.createOscillator();k.type="sine",k.frequency.value=.09;const _=a.createGain();_.gain.value=260,k.connect(_),_.connect(y.frequency);const h=a.createGain();return h.gain.setValueAtTime(.001,a.currentTime),h.gain.setTargetAtTime(.85,a.currentTime,.45),g.connect(y),y.connect(v),v.connect(h),h.connect(a.destination),g.start(),$.start(),k.start(),a.state==="suspended"&&((F=a.resume)==null||F.call(a).catch(()=>{})),f.ctx=a,f.masterGain=h,f.lfo1=$,f.lfo2=k,f.source=g,f.playing=!0,!0}function ee(e){return e?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>'}function me(){document.querySelectorAll("[data-mayak-sound-toggle]").forEach(a=>{a.classList.toggle("is-playing",f.playing),a.setAttribute("aria-pressed",f.playing?"true":"false");const t=a.querySelector("[data-sound-label]");t&&(t.textContent=f.playing?"Выключить звук моря":"Слушать море и чаек");const n=a.querySelector("[data-sound-icon]");n&&(n.innerHTML=ee(f.playing))})}function Jt(){return`<svg viewBox="0 0 44 44" fill="none" aria-hidden="true">
    <rect width="44" height="44" rx="14" fill="url(#mayakLogoBg)"/>
    <path d="M18 32 20 17h4l2 15H18Z" fill="#FFFFFF"/>
    <path d="M19.3 22h5.4l.4 3h-6.2l.4-3Z" fill="#E36042"/>
    <rect x="19" y="13.5" width="6" height="4" rx="1.2" fill="#0B4F70"/>
    <circle cx="22" cy="15.5" r="2.2" fill="#F8F431"/>
    <path d="M22 10 35 7v17l-13-4V10Z" fill="#F8F431" fill-opacity="0.32"/>
    <path d="M11 33c2.4-1.8 4.8-1.8 7.2 0s4.8 1.8 7.2 0 4.8-1.8 7.6 0" stroke="#56F0F0" stroke-width="2.2" stroke-linecap="round"/>
    <defs>
      <linearGradient id="mayakLogoBg" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop stop-color="#0192DA"/>
        <stop offset="1" stop-color="#0E3B52"/>
      </linearGradient>
    </defs>
  </svg>`}function ze(e,a=5){const t=Math.max(0,Math.min(a,e)),n=t>=1?"#0E3B52":"#D9E8F0",o=t>=2?"#1D98AC":"#E2EEF4",s=t>=3?"#FFFFFF":"#EDF4F8",u=t>=4?"#74C3F7":"#EDF4F8",l=t>=5?"#E36042":"#D9E8F0";return`
    <div class="mayak-bottle-widget" aria-label="Сборка яхты в бутылке: ${t} из ${a} деталей">
      <div class="mayak-bottle-meta">
        <span class="mayak-bottle-kicker">Ваша яхта в бутылке</span>
        <strong class="mayak-bottle-count">${t} из ${a} деталей собрано</strong>
      </div>
      <svg class="mayak-bottle-svg" viewBox="0 0 220 64" fill="none" aria-hidden="true">
        <path d="M18 18C18 12.5 22.5 8 28 8H136C148 8 156 16 164 20H194V44H164C156 48 148 56 136 56H28C22.5 56 18 51.5 18 46V18Z" fill="#F2FAFC" stroke="#BFD8E5" stroke-width="2"/>
        <rect x="194" y="21" width="14" height="22" rx="3" fill="#D5A66F" stroke="#9B7040" stroke-width="1.5"/>
        <path d="M22 42C36 39 50 45 64 42C78 39 92 45 106 42C120 39 134 45 148 42V50C148 52 145 53 142 53H28C24 53 22 51 22 48V42Z" fill="#9EDDF5" fill-opacity="0.65"/>
        <path d="M50 38H118L108 46H58L50 38Z" fill="${n}" stroke="#0E3B52" stroke-width="1" stroke-opacity="${t>=1?"0.6":"0.2"}"/>
        <rect x="82" y="15" width="3.5" height="23" rx="1.5" fill="${o}"/>
        <path d="M87 16L114 35H87V16Z" fill="${s}" stroke="#0B4F70" stroke-width="1" stroke-opacity="${t>=3?"0.55":"0.2"}"/>
        <path d="M80 20L57 35H80V20Z" fill="${u}" stroke="#0B4F70" stroke-width="1" stroke-opacity="${t>=4?"0.45":"0.2"}"/>
        <path d="M85.5 14L97 17L85.5 20V14Z" fill="${l}"/>
        <path d="M30 14H126" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-opacity="0.85"/>
      </svg>
    </div>
  `}function ea(e,a){const t=!!e.quizCompleted&&!x.replaying,n=Number(e.quizScore??x.score??0),o=q.questions.length;if(t||x.finished){const p=x.finished?x.score:n;return`
      <div class="mayak-quiz mayak-quiz--done">
        <div class="mayak-quiz__badge-row">
          <span class="mayak-pill mayak-pill--aqua">Квиз месяца пройден ✓</span>
          <span class="mayak-pill mayak-pill--amber">+${q.rewardEurekas} эврик</span>
        </div>
        <h3 class="mayak-quiz__title">${a(q.title)}</h3>
        ${ze(5,5)}
        <div class="mayak-quiz__result-box">
          <div class="mayak-quiz__score-circle" aria-label="Результат ${p} из ${o}">
            <strong>${p}/${o}</strong>
          </div>
          <div>
            <p class="mayak-quiz__result-lead">
              ${p===o?"Замечательный результат! Вы бережно держите баланс между учёбой и теплом дома.":"Отличное прохождение! Главное — вы дарите ребёнку поддержку и спокойный ритм."}
            </p>
            <p class="mayak-quiz__result-sub">
              Награда начислена в вашу копилку эврик. Возвращайтесь за новыми вопросами в следующем месяце!
            </p>
          </div>
        </div>
        <div class="mayak-quiz__footer">
          <button type="button" class="mayak-btn mayak-btn--ghost" data-quiz-replay>
            Пройти ещё раз для удовольствия
          </button>
        </div>
      </div>
    `}const s=Math.max(0,Math.min(o-1,x.step)),u=q.questions[s],l=x.selectedOptionId,i=u.options.find(p=>p.id===l)||null,r=Math.round((s+(i?1:0))/o*100),c=Math.min(5,Math.round((s+(i?1:0))/o*5));return`
    <div class="mayak-quiz">
      <div class="mayak-quiz__badge-row">
        <span class="mayak-pill mayak-pill--soft">Квиз месяца · вопрос ${s+1} из ${o}</span>
        <span class="mayak-pill mayak-pill--amber">Награда: +${q.rewardEurekas} эврик</span>
      </div>
      <h3 class="mayak-quiz__title">${a(q.title)}</h3>
      <p class="mayak-quiz__sub">${a(q.subtitle)}</p>

      ${ze(c,5)}

      <div class="mayak-quiz__progress" aria-hidden="true">
        <div class="mayak-quiz__progress-fill" style="width:${r}%"></div>
      </div>

      <p class="mayak-quiz__prompt">${a(u.prompt)}</p>

      <div class="mayak-quiz__options" role="group" aria-label="Варианты ответа">
        ${u.options.map(p=>{const g=l===p.id;let y="";return i&&(p.correct?y="is-correct":g&&!p.correct?y="is-wrong":y="is-dim"),`
              <button
                type="button"
                class="mayak-quiz__opt ${y}"
                data-quiz-answer="${a(p.id)}"
                ${i?"disabled":""}
              >
                <span class="mayak-quiz__opt-letter">${a(p.id.toUpperCase())}</span>
                <span class="mayak-quiz__opt-text">${a(p.label)}</span>
              </button>
            `}).join("")}
      </div>

      ${i?`
            <div class="mayak-quiz__feedback ${i.correct?"is-good":"is-soft"}" role="status">
              <strong>${i.correct?"В точку!":"Есть идея получше:"}</strong>
              ${a(i.note)}
            </div>
            <div class="mayak-quiz__footer">
              <button type="button" class="mayak-btn mayak-btn--primary" data-quiz-next>
                ${s<o-1?"Следующий вопрос →":`Завершить и забрать +${q.rewardEurekas} эврик`}
              </button>
            </div>
          `:""}
    </div>
  `}function ta(e){const a=`
    <div class="mayak-fullscreen-modal">
      <div class="mayak-window-photo-frame mayak-window-photo-frame--full">
        <img class="mayak-window-photo mayak-window-photo--full" src="./images/mayak-ocean.webp" alt="Деревянное арочное окно с видом на спокойное море и облака" />
        <div class="mayak-win-overlay">
          <span class="mayak-win-pill mayak-win-pill--status"><i></i>Вид на море</span>
          <div class="mayak-win-overlay-right">
            <button type="button" class="mayak-win-pill mayak-win-pill--btn" data-mayak-modal-close>Свернуть ↙</button>
            <button type="button" class="mayak-win-pill mayak-win-pill--icon ${f.playing?"is-playing":""}" data-mayak-sound-toggle aria-label="Включить или выключить звук моря" aria-pressed="${f.playing?"true":"false"}">
              <span data-sound-icon style="display:inline-flex;">${ee(f.playing)}</span>
            </button>
          </div>
        </div>
      </div>

      <p class="mayak-fullscreen-tip">
        Сделайте 3 спокойных вдоха на 4 счёта и медленных выдоха на 6 счётов. Никто никуда не торопится.
      </p>

      <div class="mayak-fullscreen-actions">
        <button
          type="button"
          class="mayak-btn mayak-btn--primary ${f.playing?"is-playing":""}"
          data-mayak-sound-toggle
          aria-pressed="${f.playing?"true":"false"}"
        >
          <span class="mayak-btn__ico" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>
          </span>
          <span data-sound-label>${f.playing?"Выключить звук моря":"Звук моря"}</span>
        </button>
        <button type="button" class="mayak-btn mayak-btn--ghost" data-mayak-modal-close>
          Свернуть окно
        </button>
      </div>
    </div>
  `;typeof e.openModal=="function"&&e.openModal({title:"Окно на море · Пауза тишины",subtitle:"Дышите спокойно и слушайте мягкий шум прибоя",bodyHtml:a,size:"xl"})}function aa(e,a,t,n){const{esc:o}=se(t),u=(Array.isArray(a.rsvpEventIds)?a.rsvpEventIds:[]).includes(e.id),l=`
    <div class="mayak-modal-article">
      <div class="mayak-modal-meta-row">
        <span class="mayak-pill mayak-pill--cobalt">${o(e.day)} ${o(e.month)} · ${o(e.weekday)}, ${o(e.time)}</span>
        <span class="mayak-pill mayak-pill--soft">${o(e.formatLabel)}</span>
        <span class="mayak-pill mayak-pill--amber">${o(e.duration)}</span>
      </div>
      <p class="mayak-modal-lead">${o(e.summary)}</p>
      <div class="mayak-modal-block">
        <h4>Ведущий встречи</h4>
        <p>${o(e.host)}</p>
      </div>
      <div class="mayak-modal-block mayak-modal-block--sky">
        <h4>Что обсудим на встрече</h4>
        <ul class="mayak-modal-list">
          ${(e.takeaways||[]).map(i=>`<li>${o(i)}</li>`).join("")}
        </ul>
      </div>
      <div class="mayak-modal-footer">
        <button
          type="button"
          class="mayak-btn ${u?"mayak-btn--aqua":"mayak-btn--primary"}"
          data-mayak-modal-rsvp="${o(e.id)}"
        >
          ${u?"Вы записаны ✓":"Записаться на встречу"}
        </button>
        <button type="button" class="mayak-btn mayak-btn--ghost" data-mayak-modal-close>
          Закрыть
        </button>
      </div>
    </div>
  `;typeof n.openModal=="function"&&n.openModal({title:e.title,subtitle:"Афиша встреч «Маяка спокойствия»",bodyHtml:l,size:"md"})}function sa(e,a,t){const{esc:n}=se(a),o=`
    <div class="mayak-modal-article">
      <div class="mayak-modal-meta-row">
        <span class="mayak-pill mayak-pill--soft">${n(e.typeLabel)}</span>
        <span class="mayak-pill mayak-pill--aqua">${n(e.readTime)}</span>
      </div>
      <p class="mayak-modal-author">${n(e.author)}</p>
      <p class="mayak-modal-lead">${n(e.excerpt)}</p>
      ${Array.isArray(e.checklist)?`
            <div class="mayak-modal-block mayak-modal-block--sky">
              <h4>Чек-лист на каждое утро</h4>
              <ul class="mayak-checklist-full">
                ${e.checklist.map(s=>`
                      <li>
                        <span class="mayak-check-dot" aria-hidden="true">✓</span>
                        <span>${n(s)}</span>
                      </li>
                    `).join("")}
              </ul>
            </div>
          `:(e.sections||[]).map(s=>`
                  <div class="mayak-modal-section">
                    <h4>${n(s.heading)}</h4>
                    <p>${n(s.text)}</p>
                  </div>
                `).join("")}
      <div class="mayak-modal-footer">
        <button type="button" class="mayak-btn mayak-btn--primary" data-mayak-modal-close>
          Спасибо, сохранить в заметках
        </button>
      </div>
    </div>
  `;typeof t.openModal=="function"&&t.openModal({title:e.title,subtitle:"Сокровища маяка",bodyHtml:o,size:"lg"})}function X(e={},a={}){Xe=a;const{esc:t}=se(a),n=e.mayakEventFilter||"all",o=Array.isArray(e.rsvpEventIds)?e.rsvpEventIds:[],s=Number(e.eurekas??0),u=n==="all"?he:he.filter(p=>(p.types||[]).includes(n)),l=U.find(p=>p.layout==="wide"),i=U.find(p=>p.layout==="video"),r=U.find(p=>p.layout==="checklist"),c=U.find(p=>p.layout==="audio");return`
    <section class="mayak-page" aria-label="Маяк спокойствия">
      <!-- Большой чистый заголовок раздела -->
      <header class="mayak-hero">
        <div class="mayak-hero__brand">
          <div class="mayak-hero__logo" aria-hidden="true">${Jt()}</div>
          <div class="mayak-hero__titles">
            <h1 class="mayak-hero__title">МАЯК <span class="mayak-hero__accent">СПОКОЙСТВИЯ</span></h1>
            <p class="mayak-hero__subtitle">
              Вы внутри маяка · комната с видом на море: афиша встреч, тихая пауза у окна, квиз месяца и статьи клуба
            </p>
          </div>
        </div>

        <div class="mayak-hero__stats">
          <div class="mayak-eureka-chip" aria-label="Баланс эврик">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2.5 14.8 9l7 .6-5.3 4.6 1.6 6.8L12 17.4 5.9 21l1.6-6.8L2.2 9.6l7-.6L12 2.5Z" fill="#F3C019" stroke="#6B4D00" stroke-width="1.5" stroke-linejoin="round"/>
            </svg>
            <span>Эврики: <strong>${s}</strong></span>
          </div>
        </div>
      </header>

      <!-- Точный сплит 50% / 50% на десктопе -->
      <div class="mayak-split">
        <!-- Левые 50%: Афиша встреч -->
        <section class="mayak-panel mayak-afisha" aria-labelledby="mayak-afisha-title">
          <div class="mayak-panel__head">
            <div>
              <span class="mayak-eyebrow">Живые встречи и клуб</span>
              <h2 id="mayak-afisha-title" class="mayak-section-title">Афиша встреч</h2>
            </div>
            <span class="mayak-afisha__count">${u.length} события</span>
          </div>

          <div class="mayak-filter-pills" role="group" aria-label="Фильтр формата встреч">
            ${Yt.map(p=>`
                <button
                  type="button"
                  class="mayak-filter-pill ${n===p.id?"is-active":""}"
                  data-mayak-filter="${t(p.id)}"
                  aria-pressed="${n===p.id?"true":"false"}"
                >
                  ${t(p.label)}
                </button>
              `).join("")}
          </div>

          <div class="mayak-events-list">
            ${u.map(p=>{const g=o.includes(p.id);return`
                  <article class="mayak-event-card">
                    <div class="mayak-event-date ${p.format==="offline"?"is-amber":""}">
                      <span class="mayak-event-date__day">${t(p.day)}</span>
                      <span class="mayak-event-date__month">${t(p.month)}</span>
                      <span class="mayak-event-date__wk">${t(p.weekday)}</span>
                    </div>

                    <div class="mayak-event-body">
                      <div class="mayak-event-meta">
                        <span class="mayak-pill ${p.format==="offline"?"mayak-pill--amber":"mayak-pill--soft"}">${t(p.formatLabel)}</span>
                        <span class="mayak-event-time">${t(p.time)}</span>
                      </div>

                      <h3 class="mayak-event-title">${t(p.title)}</h3>
                      <p class="mayak-event-host">${t(p.host)}</p>

                      <div class="mayak-event-actions">
                        <button
                          type="button"
                          class="mayak-btn ${g?"mayak-btn--aqua":"mayak-btn--primary"}"
                          data-mayak-rsvp="${t(p.id)}"
                          aria-pressed="${g?"true":"false"}"
                        >
                          ${g?"Вы записаны ✓":"Записаться"}
                        </button>
                        <button
                          type="button"
                          class="mayak-btn mayak-btn--ghost"
                          data-mayak-event-open="${t(p.id)}"
                        >
                          О встрече
                        </button>
                      </div>
                    </div>
                  </article>
                `}).join("")}
          </div>
        </section>

        <!-- Правые 50%: Целое необрезанное Окно на море + Квиз месяца строго под ним -->
        <div class="mayak-right-stack">
          <section class="mayak-panel mayak-window-card" aria-labelledby="mayak-window-title">
            <div class="mayak-panel__head mayak-panel__head--compact">
              <div>
                <span class="mayak-eyebrow">ОКНО МАЯКА</span>
                <h2 id="mayak-window-title" class="mayak-section-title">Сделайте паузу</h2>
              </div>
            </div>
            <p class="mayak-window-lead">
              Откройте вид на море во весь экран и послушайте прибой с голосами чаек. Просто отдохните у окна.
            </p>

            <button
              type="button"
              class="mayak-sound-wide-btn ${f.playing?"is-playing":""}"
              data-mayak-sound-toggle
              aria-pressed="${f.playing?"true":"false"}"
            >
              <span data-sound-icon style="display:inline-flex;">${ee(f.playing)}</span>
              <span data-sound-label>${f.playing?"Выключить звук моря":"Слушать море и чаек"}</span>
            </button>
            <p class="mayak-sound-note">Звук включается по нажатию и выключается при закрытии окна.</p>

            <!-- Оригинальное арочное деревянное окно на море (макет команды) + живые интерактивные пилюли -->
            <div class="mayak-window-stage mayak-window-stage--photo">
              <div class="mayak-window-photo-frame">
                <img class="mayak-window-photo" src="./images/mayak-ocean.webp" alt="Деревянное арочное окно с видом на спокойное море, солнечную дорожку и облака" loading="eager" fetchpriority="high" />
                <div class="mayak-win-overlay">
                  <span class="mayak-win-pill mayak-win-pill--status"><i></i>Вид на море</span>
                  <div class="mayak-win-overlay-right">
                    <button type="button" class="mayak-win-pill mayak-win-pill--btn" data-mayak-fullscreen>
                      Распахнуть окно ↗
                    </button>
                    <button
                      type="button"
                      class="mayak-win-pill mayak-win-pill--icon ${f.playing?"is-playing":""}"
                      data-mayak-sound-toggle
                      aria-label="${f.playing?"Выключить звук моря":"Включить звук моря"}"
                      aria-pressed="${f.playing?"true":"false"}"
                    >
                      <span data-sound-icon style="display:inline-flex;">${ee(f.playing)}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Квиз месяца строго под окном -->
          <section class="mayak-panel mayak-quiz-card" aria-label="Квиз месяца">
            ${ea(e,t)}
          </section>
        </div>
      </div>

      <!-- Сокровища маяка: разные редакционные форматы карточек -->
      <section class="mayak-treasures" aria-labelledby="mayak-treasures-title">
        <div class="mayak-treasures__head">
          <div>
            <span class="mayak-eyebrow">Редакция клуба</span>
            <h2 id="mayak-treasures-title" class="mayak-section-title">Сокровища маяка</h2>
            <p class="mayak-section-sub">
              Статьи, короткие разборы, практические чек-листы и тихие практики для всей семьи.
            </p>
          </div>
        </div>

        <div class="mayak-treasures-grid">
          ${l?`
                <article class="mayak-treasure mayak-treasure--wide">
                  <div class="mayak-treasure__content">
                    <div class="mayak-treasure__meta">
                      <span class="mayak-pill mayak-pill--cobalt">${t(l.typeLabel)}</span>
                      <span>${t(l.meta)}</span>
                    </div>
                    <h3 class="mayak-treasure__title">${t(l.title)}</h3>
                    <p class="mayak-treasure__excerpt">${t(l.excerpt)}</p>
                    <button type="button" class="mayak-btn mayak-btn--primary" data-mayak-treasure="${t(l.id)}">
                      Читать статью
                    </button>
                  </div>
                  <div class="mayak-treasure__art mayak-treasure__art--photo">
                    <img src="./images/mayak-treasure.webp" alt="Мама и ребёнок спокойно занимаются у светлого окна с видом на море" loading="lazy" />
                  </div>
                </article>
              `:""}

          ${i?`
                <article class="mayak-treasure mayak-treasure--video">
                  <div class="mayak-video-preview" aria-hidden="true">
                    <img class="mayak-video-preview__bg" src="./images/school-hero.webp" alt="" loading="lazy" />
                    <span class="mayak-play-btn">
                      <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 19 12 8 19 8 5"/></svg>
                    </span>
                    <span class="mayak-video-duration">24:00</span>
                  </div>
                  <div class="mayak-treasure__meta">
                    <span class="mayak-pill mayak-pill--amber">${t(i.typeLabel)}</span>
                    <span>${t(i.meta)}</span>
                  </div>
                  <h3 class="mayak-treasure__title">${t(i.title)}</h3>
                  <p class="mayak-treasure__excerpt">${t(i.excerpt)}</p>
                  <button type="button" class="mayak-btn mayak-btn--ghost" data-mayak-treasure="${t(i.id)}">
                    Открыть конспект эфира
                  </button>
                </article>
              `:""}

          ${r?`
                <article class="mayak-treasure mayak-treasure--checklist">
                  <div class="mayak-treasure__meta">
                    <span class="mayak-pill mayak-pill--aqua">${t(r.typeLabel)}</span>
                    <span>${t(r.meta)}</span>
                  </div>
                  <h3 class="mayak-treasure__title">${t(r.title)}</h3>
                  <ul class="mayak-checklist-preview">
                    ${(r.checklist||[]).slice(0,3).map(p=>`
                          <li>
                            <span class="mayak-check-dot" aria-hidden="true">✓</span>
                            <span>${t(p)}</span>
                          </li>
                        `).join("")}
                  </ul>
                  <button type="button" class="mayak-btn mayak-btn--primary" data-mayak-treasure="${t(r.id)}">
                    Весь чек-лист (6 шагов)
                  </button>
                </article>
              `:""}

          ${c?`
                <article class="mayak-treasure mayak-treasure--audio">
                  <div class="mayak-treasure__meta">
                    <span class="mayak-pill mayak-pill--coral">${t(c.typeLabel)}</span>
                    <span>${t(c.meta)}</span>
                  </div>
                  <h3 class="mayak-treasure__title">${t(c.title)}</h3>
                  <div class="mayak-soundbars" aria-hidden="true">
                    <span style="height:38%"></span>
                    <span style="height:72%"></span>
                    <span style="height:52%"></span>
                    <span style="height:90%"></span>
                    <span style="height:64%"></span>
                    <span style="height:44%"></span>
                    <span style="height:78%"></span>
                    <span style="height:56%"></span>
                    <span style="height:34%"></span>
                    <span style="height:68%"></span>
                    <span style="height:82%"></span>
                    <span style="height:48%"></span>
                  </div>
                  <p class="mayak-treasure__excerpt">${t(c.excerpt)}</p>
                  <button type="button" class="mayak-btn mayak-btn--ghost" data-mayak-treasure="${t(c.id)}">
                    Открыть практику
                  </button>
                </article>
              `:""}
        </div>
      </section>
    </section>
  `}function ia(e){var s,u,l,i;const a=We;if(!a)return;const t=e.target.closest("[data-mayak-modal-close]");if(t){typeof a.actions.closeModal=="function"?a.actions.closeModal():(u=(s=t.closest("dialog"))==null?void 0:s.close)==null||u.call(s);return}const n=e.target.closest("[data-mayak-sound-toggle]");if(n&&n.closest("dialog")){et(a.actions);return}const o=e.target.closest("[data-mayak-modal-rsvp]");if(o){const r=o.dataset.mayakModalRsvp;typeof a.actions.rsvpEvent=="function"&&a.actions.rsvpEvent(r),typeof a.actions.closeModal=="function"?a.actions.closeModal():(i=(l=o.closest("dialog"))==null?void 0:l.close)==null||i.call(l)}}function et(e){if(f.playing)Je(),me(),typeof(e==null?void 0:e.showToast)=="function"&&e.showToast("Звук моря выключен");else{const a=Xt();me(),typeof(e==null?void 0:e.showToast)=="function"&&e.showToast(a?"Включён мягкий шум прибоя":"Ваш браузер не поддерживает звук WebAudio")}}function oa(e,a={},t={}){if(!e)return;const n=se(t.helpers||Xe||{esc:t.esc}),o={root:e,state:a,actions:t,helpers:n};Se.set(e,o),We=o,Ae||(document.addEventListener("click",ia),Ae=!0),me(),!Me.has(e)&&(Me.add(e),e.addEventListener("click",s=>{var $;const u=Se.get(e);if(!u)return;const{state:l,actions:i,helpers:r}=u,c=s.target.closest("[data-mayak-filter]");if(c){Ce(l,i,{mayakEventFilter:c.dataset.mayakFilter});return}const p=s.target.closest("[data-mayak-rsvp]");if(p){const w=p.dataset.mayakRsvp;if(typeof i.rsvpEvent=="function")i.rsvpEvent(w);else{const k=Array.isArray(l.rsvpEventIds)?[...l.rsvpEventIds]:[],_=k.includes(w)?k.filter(h=>h!==w):[...k,w];Ce(l,i,{rsvpEventIds:_})}return}const g=s.target.closest("[data-mayak-event-open]");if(g){const w=he.find(k=>k.id===g.dataset.mayakEventOpen);w&&aa(w,l,r,i);return}if(s.target.closest("[data-mayak-fullscreen]")){ta(i);return}if(s.target.closest("[data-mayak-sound-toggle]")){et(i);return}const y=s.target.closest("[data-quiz-answer]");if(y&&!x.selectedOptionId){const w=y.dataset.quizAnswer,k=q.questions[x.step],_=($=k==null?void 0:k.options)==null?void 0:$.find(h=>h.id===w);if(!_)return;x.selectedOptionId=w,_.correct&&(x.score+=1),typeof i.rerender=="function"?i.rerender():e.innerHTML=X(l,r);return}if(s.target.closest("[data-quiz-next]")){if(!(x.step>=q.questions.length-1))x.step+=1,x.selectedOptionId=null,typeof i.rerender=="function"?i.rerender():e.innerHTML=X(l,r);else{const k=x.score,_=!!l.quizCompleted;x.finished=!0,x.replaying=!1,x.selectedOptionId=null,!_&&typeof i.completeQuiz=="function"?i.completeQuiz(k,q.rewardEurekas):typeof i.rerender=="function"&&i.rerender()}return}if(s.target.closest("[data-quiz-replay]")){x.step=0,x.selectedOptionId=null,x.score=0,x.finished=!1,x.replaying=!0,typeof i.rerender=="function"?i.rerender():e.innerHTML=X(l,r);return}const v=s.target.closest("[data-mayak-treasure]");if(v){const w=U.find(k=>k.id===v.dataset.mayakTreasure);w&&sa(w,r,i)}}))}const qe=[{route:"#/city",label:"Город"},{route:"#/meria",label:"Мэрия"},{route:"#/shop",label:"Магазин"},{route:"#/mayak",label:"Маяк"},{route:"#/school",label:"Школа"},{route:"#/legal",label:"Юрбюро"},{route:"#/support",label:"Поддержка"}],tt={"#/city":{render:yt,bind:vt,title:"Карта города"},"#/meria":{render:Et,bind:Lt,title:"Мэрия"},"#/shop":{render:Vt,bind:(e,a)=>Qt(e,a.state,a.actions),title:"Магазин"},"#/mayak":{render:X,bind:(e,a)=>oa(e,a.state,a.actions),title:"Маяк спокойствия"},"#/school":{render:Mt,bind:At,title:"Школа"},"#/legal":{render:qt,bind:It,title:"Юрбюро"},"#/support":{render:Dt,bind:jt,title:"Поддержка"}},m={...j,cart:j.cart.map(e=>({...e})),purchasedIds:[...j.purchasedIds],rsvpEventIds:[...j.rsvpEventIds],uploadedDocIds:[...j.uploadedDocIds],checkedLegalSteps:[...j.checkedLegalSteps],eurekaMessages:j.eurekaMessages.map(e=>({...e})),tickets:j.tickets.map(e=>({...e})),purchasesExtra:[]};function S(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function R(e,a=m.region){const t=Number(e)||0;return a==="intl"?"$"+Math.round(t/96).toLocaleString("ru-RU"):t.toLocaleString("ru-RU")+" ₽"}function N(e,a=m.region){return(Number(e)||0).toLocaleString("ru-RU")+(a==="intl"?" б.":" ₽")}function be(e){const a=pe.find(t=>t.id===e)||pe[0];return{id:a.id,name:a.name,fullName:a.fullName,gradeLabel:a.gradeLabel,gradeNum:a.gradeNum,initials:a.initials,color:a.color}}function la(e=m.region){return e==="intl"?"$":"₽"}function ge(e){return`${(Number(e)||0).toLocaleString("ru-RU")} эвр.`}const Ie={esc:S,formatPrice:R,formatBonus:N,kidById:be,allKids:pe,getCurrencySymbol:la,formatEur:ge},P=document.getElementById("app"),C=document.getElementById("portal-modal"),na=document.getElementById("modal-title"),ra=document.getElementById("modal-body"),Y=document.getElementById("modal-footer"),M=document.getElementById("cart-drawer"),Te=document.getElementById("cart-subtitle"),K=document.getElementById("cart-body"),W=document.getElementById("cart-footer"),ce=document.getElementById("toast-region");function at(e){e&&("closedBy"in HTMLDialogElement.prototype||e.addEventListener("click",a=>{if(a.target!==e)return;const t=e.getBoundingClientRect();t.top<=a.clientY&&a.clientY<=t.top+t.height&&t.left<=a.clientX&&a.clientX<=t.left+t.width||e.close()}))}at(C);at(M);document.addEventListener("click",e=>{e.target.closest("[data-close-modal]")&&(C!=null&&C.open)&&C.close(),e.target.closest("[data-close-cart]")&&(M!=null&&M.open)&&M.close()});let de=null;function T(e,a,t){if(!ce)return;let n=null,o=null;typeof a=="string"?(n=a,o=t):a&&typeof a=="object"&&(n=a.actionLabel||null,o=a.onAction||null),ce.innerHTML="";const s=document.createElement("div");s.className="toast",s.setAttribute("role","status");const u=document.createElement("span");if(u.textContent=String(e??""),s.appendChild(u),n&&typeof o=="function"){const l=document.createElement("button");l.type="button",l.className="toast-action",l.textContent=n,l.addEventListener("click",()=>{s.remove(),o()}),s.appendChild(l)}ce.appendChild(s),de&&clearTimeout(de),de=setTimeout(()=>{s.remove()},4200)}function st(e,a=""){if(!C)return;let t="",n="",o="",s=!1;e&&typeof e=="object"?(t=e.title||"Страна EdPalm",n=(e.subtitle?`<p class="muted" style="margin:0 0 1rem;font-size:0.9375rem;">${S(e.subtitle)}</p>`:"")+(e.html||e.bodyHtml||""),o=e.footerHtml||"",s=!!(e.wide||e.size==="lg"||e.size==="xl")):(t=String(e??"Страна EdPalm"),n=String(a??"")),C.classList.toggle("is-wide",s),na.textContent=t,ra.innerHTML=n,o?(Y.innerHTML=o,Y.hidden=!1):(Y.innerHTML="",Y.hidden=!0),C.open||C.showModal()}function ca(){C!=null&&C.open&&C.close()}function De(){const e=m.cart.reduce((o,s)=>o+(Number(s.priceRub)||0)*(s.qty||1),0),a=Math.min(m.bonusBalance,Math.floor(e*.35)),t=m.useBonuses?a:0,n=Math.max(0,e-t);return{subtotalRub:e,maxBonusDiscountRub:a,appliedBonusRub:t,totalRub:n}}const da={school:"Школа",courses:"Доп. курсы",services:"Услуги для семей",merch:"Мерч"};function it(e){const a=String(e||"").trim().toLowerCase();return da[a]||e||"Программа"}function Z(){if(!K||!W||!Te)return;const e=m.cart.length;if(Te.textContent=e?`${e} ${e===1?"позиция":e<5?"позиции":"позиций"} в корзине семьи`:"Добавьте программы из Магазина",!e){K.innerHTML=`
      <div class="panel panel-ice" style="text-align:center;padding:2rem 1.25rem;">
        <p style="font-family:var(--font-display);font-weight:700;font-size:1.1rem;color:var(--ocean-abyss);">Корзина пока пуста</p>
        <p class="muted mt-2" style="font-size:0.92rem;">Выберите тариф, курс или 14-дневный тест-драйв в Магазине Страны EdPalm.</p>
        <a href="#/shop" class="btn btn-primary mt-4" data-close-cart>Перейти в Магазин →</a>
      </div>
    `,W.innerHTML=`
      <button type="button" class="btn btn-outline btn-block" data-close-cart>Продолжить просмотр</button>
    `;return}const{subtotalRub:a,maxBonusDiscountRub:t,appliedBonusRub:n,totalRub:o}=De(),s=m.cart.map((c,p)=>{const y=c.kidId&&c.kidId!=="family"?be(c.kidId):null,v=y?`<span class="pill-badge pill-cobalt" style="font-size:0.72rem;">Для: ${S(y.name)} · ${S(y.gradeLabel)}</span>`:'<span class="pill-badge pill-steel" style="font-size:0.72rem;">Для всей семьи</span>';return`
        <article class="cart-item">
          <div class="cart-item-top">
            <div>
              <div class="cart-item-title">${S(c.title)}</div>
              <span class="subtle" style="font-size:0.8rem;">${S(it(c.category))}</span>
            </div>
            <strong class="display-num" style="color:var(--ocean-abyss);white-space:nowrap;">${S(R(c.priceRub,m.region))}</strong>
          </div>
          <div class="cart-item-meta">
            ${v}
            <button type="button" class="cart-remove-btn" data-remove-cart-idx="${p}">Удалить</button>
          </div>
        </article>
      `}).join(""),u=`
    <label class="cart-bonus-box">
      <input type="checkbox" id="cart-use-bonuses" ${m.useBonuses?"checked":""} ${t<=0?"disabled":""} />
      <div style="display:grid;gap:0.15rem;">
        <strong style="font-size:0.92rem;color:var(--ocean-abyss);">Списать бонусы (до 35%)</strong>
        <span class="muted" style="font-size:0.84rem;">
          Доступно к списанию: ${S(N(t,m.region))} из ${S(N(m.bonusBalance,m.region))}
        </span>
      </div>
    </label>
  `;K.innerHTML=s+u;const l=n>0?`−${m.region==="intl"?R(n,"intl"):N(n,"rf")}`:R(0,m.region);W.innerHTML=`
    <div class="cart-summary-line">
      <span>Подытог</span>
      <span class="display-num">${S(R(a,m.region))}</span>
    </div>
    <div class="cart-summary-line">
      <span>Скидка бонусами</span>
      <span class="display-num" style="color:${n>0?"var(--cobalt-dark)":"var(--ink-muted)"};font-weight:700;">${S(l)}</span>
    </div>
    <div class="cart-summary-total">
      <span>Итого</span>
      <span>${S(R(o,m.region))}</span>
    </div>
    <button type="button" class="btn btn-primary btn-block" id="cart-checkout-btn">Оформить заказ (демо)</button>
    <p class="subtle" style="font-size:0.78rem;text-align:center;">Демо-оплата: покупки добавятся в раздел «Мэрия».</p>
  `,K.querySelectorAll("[data-remove-cart-idx]").forEach(c=>{c.addEventListener("click",()=>{const p=Number(c.getAttribute("data-remove-cart-idx"));m.cart.splice(p,1),m.cart.length===0&&(m.useBonuses=!1),Z(),ya()})});const i=K.querySelector("#cart-use-bonuses");i&&i.addEventListener("change",()=>{m.useBonuses=i.checked,Z()});const r=W.querySelector("#cart-checkout-btn");r&&r.addEventListener("click",()=>{const{appliedBonusRub:c,totalRub:p}=De(),g=m.cart.map((v,$)=>({id:`demo-${Date.now()}-${$}`,date:"Сегодня · демо",title:v.title,kidName:v.kidId&&v.kidId!=="family"?be(v.kidId).name:"Семья",priceRub:v.priceRub,status:"Оформлен",statusTone:"aqua"})),y=m.cart.map(v=>v.productId);m.purchasedIds=Array.from(new Set([...m.purchasedIds,...y])),m.purchasesExtra=[...g,...m.purchasesExtra],m.bonusBalance=Math.max(0,m.bonusBalance-c),m.cart=[],m.useBonuses=!1,M==null||M.close(),I(),T(`Заказ оформлен (${R(p,m.region)})!`,"Открыть Мэрию",()=>ot("#/meria"))})}function te(){M&&(Z(),M.open||M.showModal())}function ie(e){if(!e)return"#/city";let a=String(e).trim();return a.startsWith("/")?a="#"+a:a.startsWith("#/")||(a="#/"+a.replace(/^#/,"")),tt[a]?a:"#/city"}function ot(e){const a=ie(e),t=document.getElementById("mobile-menu");t&&t.matches(":popover-open")&&t.hidePopover(),window.location.hash!==a?window.location.hash=a:(m.route=a,I()),window.scrollTo({top:0,behavior:"smooth"})}function pa({productId:e,title:a,priceRub:t,kidId:n="alice",category:o="Программа"}){const s=`${e}__${n||"family"}`;if(m.cart.some(l=>`${l.productId}__${l.kidId||"family"}`===s)){T(`«${a}» уже в корзине`,"Открыть корзину",()=>te());return}m.cart.push({productId:e,title:a,priceRub:Number(t)||0,kidId:n||"family",category:it(o),qty:1}),I(),M!=null&&M.open&&Z(),T(`Добавлено: ${a}`,"Открыть корзину",()=>te())}function ua(e){const a=m.rsvpEventIds.indexOf(e);a>=0?(m.rsvpEventIds.splice(a,1),T("Запись на встречу отменена")):(m.rsvpEventIds.push(e),T("Вы записаны на встречу в Маяке!")),I()}function ha(e,a=50){const t=m.quizRewarded;m.quizCompleted=!0,m.quizScore=e,!t&&a>0?(m.eurekas+=Number(a)||0,m.quizRewarded=!0,T(`Тест завершён! Начислено +${a} эвр.`)):T("Результат теста обновлён"),I()}function ma(e){e&&typeof e=="object"&&Object.assign(m,e),I()}const ba={navigate:ot,rerender:I,addToCart:pa,openCart:te,openModal:st,closeModal:ca,showToast:T,rsvpEvent:ua,completeQuiz:ha,setState:ma};function ga(){return`<svg class="brand-logo-hex" width="38" height="38" viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="navHexGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#56F0F0"/>
        <stop offset="100%" stop-color="#0192DA"/>
      </linearGradient>
    </defs>
    <path d="M32 3L57 17.5v29L32 61 7 46.5v-29z" fill="url(#navHexGrad)"/>
    <path d="M32 16l12.5 11-4.5 2 5.5 13L32 36.2 18.5 42l5.5-13-4.5-2z" fill="#FFFFFF"/>
  </svg>`}function ya(){const e=document.getElementById("header-bonus-val");e&&(e.textContent=N(m.bonusBalance,m.region));const a=document.getElementById("header-cart-count");a&&(a.textContent=String(m.cart.length))}function je(e){return`
    <div class="segmented" role="group" aria-label="Роль пользователя">
      ${[{id:"parent",label:"Родитель"},{id:"student",label:"Ученик"},{id:"guest",label:"Гость"}].map(t=>`<button type="button" class="seg-btn" id="${e}-role-${t.id}" data-set-role="${t.id}" aria-pressed="${m.role===t.id?"true":"false"}">${t.label}</button>`).join("")}
    </div>
  `}function Pe(e){return`
    <div class="segmented" role="group" aria-label="Регион и валюта">
      <button type="button" class="seg-btn" id="${e}-reg-rf" data-set-region="rf" aria-pressed="${m.region==="rf"?"true":"false"}">В России · ₽</button>
      <button type="button" class="seg-btn" id="${e}-reg-intl" data-set-region="intl" aria-pressed="${m.region==="intl"?"true":"false"}">За рубежом · $</button>
    </div>
  `}function I(){const e=ie(m.route);m.route=e;const a=tt[e],t=qe.map(i=>`<a class="nav-link" href="${i.route}" ${i.route===e?'aria-current="page"':""}>${i.label}</a>`).join(""),n=qe.map(i=>`<li><a href="${i.route}" ${i.route===e?'aria-current="page"':""}><span>${i.label}</span><span aria-hidden="true">→</span></a></li>`).join(""),o=a.render(m,Ie);P.innerHTML=`
    <div class="app-shell">
      <header class="site-header">
        <div class="container header-main-row">
          <a class="brand-link" href="#/city">
            ${ga()}
            <span class="brand-text">
              <span class="brand-name">EdPalm</span>
              <span class="brand-tag">Страна знаний</span>
            </span>
          </a>

          <nav class="desktop-nav" aria-label="Основная навигация">
            ${t}
          </nav>

          <div class="header-actions">
            <a class="bonus-pill" href="#/meria" aria-label="Баланс бонусов: ${S(N(m.bonusBalance,m.region))}">
              <span class="bonus-pill-dot" aria-hidden="true">Б</span>
              <span class="bonus-pill-label">Бонусы</span>
              <span id="header-bonus-val">${S(N(m.bonusBalance,m.region))}</span>
            </a>

            <button type="button" class="cart-btn" id="open-cart-btn" aria-label="Открыть корзину (${m.cart.length})">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="9" cy="20" r="1.4"/>
                <circle cx="18" cy="20" r="1.4"/>
                <path d="M2 3h3l2.4 11.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 1.9-1.4L22 7H6"/>
              </svg>
              <span class="cart-btn-label">Корзина</span>
              <span class="cart-badge" id="header-cart-count">${m.cart.length}</span>
            </button>

            <button type="button" class="menu-toggle-btn" popovertarget="mobile-menu" aria-controls="mobile-menu" aria-label="Открыть меню навигации">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="header-context-bar">
          <div class="container context-bar-inner">
            <div class="context-group">
              <span class="context-label">Роль:</span>
              ${je("desk")}
            </div>
            <div class="context-group">
              <span class="eureka-chip">Эврики: ${S(ge(m.eurekas))}</span>
              ${Pe("desk")}
              ${window.self===window.top?'<button type="button" class="mobile-preview-btn" id="open-mobile-preview-btn">📱 Как на телефоне</button>':""}
            </div>
          </div>
        </div>

        <nav id="mobile-menu" class="mobile-menu-popover" popover="auto" aria-label="Мобильное меню">
          <ul class="mobile-nav-list">
            ${n}
          </ul>
          <div class="mobile-switch-box">
            <div class="mobile-switch-row">
              <span class="context-label">Роль</span>
              ${je("mob")}
            </div>
            <div class="mobile-switch-row">
              <span class="context-label">Регион и валюта</span>
              ${Pe("mob")}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.25rem;">
              <span class="context-label">Валюта достижений</span>
              <span class="eureka-chip">${S(ge(m.eurekas))}</span>
            </div>
          </div>
        </nav>
      </header>

      <main id="main-content" class="main-content" tabindex="-1">
        <div class="container">
          ${o}
        </div>
      </main>

      <footer class="site-footer">
        <div class="container footer-inner">
          <div>
            <strong>Страна EdPalm</strong> · Кликабельный прототип (100% синтетические демо-данные)
          </div>
          <div class="footer-links">
            <a href="#/city">Город</a>
            <a href="#/meria">Мэрия</a>
            <a href="#/shop">Магазин</a>
            <a href="#/mayak">Маяк</a>
            <a href="#/support">Поддержка</a>
          </div>
        </div>
      </footer>
    </div>
  `,document.title=`${a.title} — Страна EdPalm`;const s=P.querySelector("#open-cart-btn");s&&s.addEventListener("click",te);const u=P.querySelector("#open-mobile-preview-btn");u&&u.addEventListener("click",()=>{st({title:"Мобильный вид (390 px)",subtitle:"Интерактивный экран: можно листать, открывать меню и кликать прямо здесь",wide:!1,bodyHtml:`<div class="phone-preview-wrap"><div class="phone-preview-shell"><div class="phone-preview-notch" aria-hidden="true"></div><iframe class="phone-preview-frame" title="Мобильная версия портала" src="${S(window.location.href)}"></iframe></div></div>`,footerHtml:'<button type="button" class="btn btn-primary" data-close-modal>Вернуться к десктопу</button>'})}),P.querySelectorAll("[data-set-role]").forEach(i=>{i.addEventListener("click",()=>{const r=i.getAttribute("data-set-role");m.role!==r&&(m.role=r,r==="student"&&(m.selectedKidId="alice"),T(`Режим просмотра: ${r==="parent"?"Родитель":r==="student"?"Ученик":"Гость"}`),I())})}),P.querySelectorAll("[data-set-region]").forEach(i=>{i.addEventListener("click",()=>{const r=i.getAttribute("data-set-region");m.region!==r&&(m.region=r,T(r==="intl"?"Регион: За рубежом · цены в $, бонусы в б.":"Регион: Россия · цены и бонусы в ₽"),I(),M!=null&&M.open&&Z())})}),P.querySelectorAll("#mobile-menu a").forEach(i=>{i.addEventListener("click",()=>{const r=document.getElementById("mobile-menu");r&&r.matches(":popover-open")&&r.hidePopover()})});const l=P.querySelector("#main-content");typeof a.bind=="function"&&l&&a.bind(l,{state:m,actions:ba,helpers:Ie})}window.addEventListener("hashchange",()=>{m.route=ie(window.location.hash),I(),window.scrollTo({top:0,behavior:"instant"})});window.location.hash||(window.location.hash="#/city");m.route=ie(window.location.hash);I();
