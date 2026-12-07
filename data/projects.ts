import type { LocalizedText } from "@/lib/i18n";
import { tr } from "@/lib/localized";

export type ProjectStatus = "idea" | "in-progress" | "prototype" | "completed";

/**
 * A block of a project's full write-up, shown on its own page. Kept as
 * typed blocks (not a markdown string) so headings, paragraphs and lists
 * each get their own styling, matching the source material's own structure
 * instead of flattening it into prose.
 */
export type ProjectContentBlock =
  | { type: "heading"; level?: 2 | 3; text: LocalizedText }
  | { type: "paragraph"; text: LocalizedText }
  | { type: "list"; items: LocalizedText[] };

export interface Project {
  /** Unique, URL-safe id. Used in the project's own page URL. */
  slug: string;
  name: string | LocalizedText;
  /** Short teaser shown on the project card. */
  description: LocalizedText;
  /** e.g. { az: "Veb sayt", en: "Website", ru: "Сайт" } */
  category: LocalizedText;
  status: ProjectStatus;
  technologies?: string[];
  /** Put the file in /public/images/ and reference it as "/images/your-file.webp". */
  image?: { src: string; width: number; height: number; alt: LocalizedText };
  /** The full write-up shown on the project's own page (/projects/[slug]). */
  content?: ProjectContentBlock[];
}

/**
 * Source text (Azerbaijani) was supplied by Kvantics; the English and
 * Russian versions are translations of that same text. Personal names and
 * established abbreviations (NPK, pH, EC, TAM/SAM/SOM, ADEX, GPR, B2B/B2C)
 * are kept as given rather than transliterated or expanded.
 */
export const projects: Project[] = [
  {
    slug: "soilmate",
    name: "SoilMate",
    category: tr("Robototexnika", "Robotics", "Робототехника"),
    status: "prototype",
    description: tr(
      "SoilMate kənd təsərrüfatında torpaq analizini daha əlçatan, operativ və texnoloji etmək məqsədilə hazırlanan innovativ robototexnika layihəsidir.",
      "SoilMate is an innovative robotics project created to make soil analysis in agriculture more accessible, faster, and more technological.",
      "SoilMate — это инновационный робототехнический проект, созданный для того, чтобы сделать анализ почвы в сельском хозяйстве более доступным, оперативным и технологичным.",
    ),
    content: [
      {
        type: "heading",
        text: tr("1. Layihənin mahiyyəti və təyinatı", "1. Project essence and purpose", "1. Суть и назначение проекта"),
      },
      {
        type: "paragraph",
        text: tr(
          "SoilMate kənd təsərrüfatında torpaq analizini daha əlçatan, operativ və texnoloji etmək məqsədilə hazırlanmış innovativ robototexnika layihəsidir. Layihənin yaradılması ideyası kənd təsərrüfatında düzgün qərarların qəbul edilməsi üçün torpaq haqqında dəqiq və vaxtında məlumat əldə etməyin vacibliyindən irəli gəlib.",
          "SoilMate is an innovative robotics project developed to make soil analysis in agriculture more accessible, faster, and more technological. The idea behind the project grew out of the need for accurate, timely soil data to support sound decision-making in farming.",
          "SoilMate — это инновационный робототехнический проект, созданный для того, чтобы сделать анализ почвы в сельском хозяйстве более доступным, оперативным и технологичным. Идея проекта возникла из важности получения точной и своевременной информации о почве для принятия правильных решений в сельском хозяйстве.",
        ),
      },
      {
        type: "paragraph",
        text: tr(
          "Ənənəvi torpaq analizləri, əsasən, laboratoriya şəraitində həyata keçirilir. Bu proses müəyyən vaxt və əlavə maliyyə tələb edir, nəticədə fermerlər torpağın real vəziyyəti haqqında məlumatı dərhal əldə edə bilmirlər. SoilMate məhz bu problemi müasir texnologiyaların imkanlarından istifadə etməklə həll etməyə yönəlib.",
          "Traditional soil analysis is mostly carried out in laboratory conditions. This process takes time and requires additional costs, meaning farmers cannot get information about the real condition of their soil right away. SoilMate is aimed at solving exactly this problem by using the capabilities of modern technology.",
          "Традиционный анализ почвы, как правило, проводится в лабораторных условиях. Этот процесс требует времени и дополнительных затрат, из-за чего фермеры не могут сразу получить информацию о реальном состоянии почвы. SoilMate призван решить именно эту проблему, используя возможности современных технологий.",
        ),
      },
      { type: "heading", text: tr("2. Texniki həll", "2. Technical solution", "2. Техническое решение") },
      {
        type: "paragraph",
        text: tr(
          "Layihə çərçivəsində torpaq səthində hərəkət edə bilən, xüsusi sensorlarla təchiz olunmuş mobil robot platforması hazırlanır:",
          "As part of the project, a mobile robot platform is being developed that can move across the soil surface, equipped with special sensors:",
          "В рамках проекта разрабатывается мобильная роботизированная платформа, способная передвигаться по поверхности почвы и оснащённая специальными датчиками:",
        ),
      },
      {
        type: "list",
        items: [
          tr(
            "Sensor ölçmələri: torpağın nəmliyi, temperaturu, pH səviyyəsi, elektrik keçiriciliyi (EC), eləcə də əsas qida elementləri olan azot, fosfor və kalium (NPK) göstəriciləri",
            "Sensor measurements: soil moisture, temperature, pH level, electrical conductivity (EC), as well as the key nutrients nitrogen, phosphorus, and potassium (NPK)",
            "Показания датчиков: влажность почвы, температура, уровень pH, электропроводность (EC), а также содержание основных питательных элементов — азота, фосфора и калия (NPK)",
          ),
          tr(
            "İdarəetmə: robotun həm avtonom, həm də manual idarə oluna bilməsi, bu da müxtəlif ərazi və istifadə şəraitlərinə uyğunlaşmağa imkan verir",
            "Control: the robot supports both autonomous and manual control, allowing it to adapt to different terrains and conditions of use",
            "Управление: робот поддерживает как автономное, так и ручное управление, что позволяет адаптироваться к различным условиям местности и эксплуатации",
          ),
        ],
      },
      {
        type: "heading",
        text: tr("3. Məlumatların emalı və istifadəsi", "3. Data processing and use", "3. Обработка и использование данных"),
      },
      {
        type: "paragraph",
        text: tr(
          "Toplanan məlumatlar rəqəmsal platformaya ötürülərək emal olunur və fermerlərə anlaşılan formada təqdim edilir. Beləliklə, istifadəçi torpağın vəziyyətini izləyə, göstəricilərdəki dəyişiklikləri müqayisə edə və əldə olunan nəticələr əsasında daha düzgün aqrotexniki qərarlar verə bilər.",
          "The collected data is transmitted to a digital platform, processed, and presented to farmers in an understandable form. This way, the user can monitor the condition of the soil, compare changes in the indicators, and make better agrotechnical decisions based on the results obtained.",
          "Собранные данные передаются на цифровую платформу, обрабатываются и представляются фермерам в понятной форме. Таким образом, пользователь может отслеживать состояние почвы, сравнивать изменения показателей и принимать более обоснованные агротехнические решения на основе полученных результатов.",
        ),
      },
      {
        type: "paragraph",
        text: tr(
          "Layihənin əsas məqsədi yalnız torpağın göstəricilərini ölçmək deyil, həm də həmin məlumatları fermerlər üçün praktik faydaya çevirməkdir. Uzunmüddətli perspektivdə layihənin süni intellekt imkanları ilə təkmilləşdirilməsi, toplanan məlumatlar əsasında torpaq vəziyyətinin daha dərindən təhlili və fərdi tövsiyələrin hazırlanması nəzərdə tutulur.",
          "The project's main goal is not just to measure soil indicators, but to turn that data into practical value for farmers. In the long term, the project is intended to be enhanced with artificial intelligence capabilities, enabling a deeper analysis of soil conditions based on the collected data and the generation of personalized recommendations.",
          "Главная цель проекта — не просто измерять показатели почвы, но и превращать эти данные в практическую пользу для фермеров. В долгосрочной перспективе предполагается развитие проекта с использованием возможностей искусственного интеллекта для более глубокого анализа состояния почвы на основе собранных данных и формирования персональных рекомендаций.",
        ),
      },
      {
        type: "heading",
        text: tr(
          "4. İctimaiyyətə təqdimat və sərgilər",
          "4. Public presentation and exhibitions",
          "4. Презентация общественности и выставки",
        ),
      },
      {
        type: "paragraph",
        text: tr(
          "SoilMate layihəsi ilkin ideyadan başlayaraq müxtəlif mərhələlərdə inkişaf etdirilib və ictimaiyyətə təqdim olunub. Layihə Caspian Agro Week sərgisində nümayiş etdirilmiş, həmçinin müxtəlif sərgilərdə, bootcamplarda və innovasiya yönümlü tədbirlərdə iştirak etmişdir. Bu tədbirlər layihənin daha geniş auditoriyaya tanıdılması, sahə üzrə mütəxəssislərlə fikir mübadiləsi aparılması və gələcək inkişaf istiqamətlərinin müəyyənləşdirilməsi baxımından mühüm təcrübə qazandırıb.",
          "Starting from its initial idea, the SoilMate project has been developed through various stages and presented to the public. The project was showcased at the Caspian Agro Week exhibition, and has also taken part in various exhibitions, bootcamps, and innovation-focused events. These events provided valuable experience in introducing the project to a wider audience, exchanging ideas with experts in the field, and identifying future directions for development.",
          "Проект SoilMate, начиная с первоначальной идеи, прошёл различные этапы развития и был представлен общественности. Проект демонстрировался на выставке Caspian Agro Week, а также участвовал в различных выставках, буткемпах и мероприятиях, ориентированных на инновации. Эти мероприятия дали ценный опыт в представлении проекта более широкой аудитории, обмене мнениями со специалистами в этой области и определении будущих направлений развития.",
        ),
      },
      {
        type: "paragraph",
        text: tr(
          "Hazırda əsas diqqət SoilMate-in texniki imkanlarının təkmilləşdirilməsinə və real kənd təsərrüfatı şəraitində tətbiq oluna biləcək sistemə çevrilməsinə yönəlib.",
          "Currently, the main focus is on improving SoilMate's technical capabilities and turning it into a system that can be applied in real agricultural conditions.",
          "В настоящее время основное внимание направлено на совершенствование технических возможностей SoilMate и превращение его в систему, которую можно применять в реальных условиях сельского хозяйства.",
        ),
      },
      { type: "heading", text: tr("Yekun", "Conclusion", "Заключение") },
      {
        type: "paragraph",
        text: tr(
          "SoilMate müasir mühəndislik, süni intellekt və kənd təsərrüfatını bir araya gətirərək aqrar sektorda mövcud problemlərə texnoloji həll təqdim etmək təşəbbüsüdür. Əsas hədəf yerli şəraitə uyğun, fermerlərin rahatlıqla istifadə edə biləcəyi və gələcəkdə daha geniş miqyasda tətbiq oluna biləcək ağıllı torpaq analiz sisteminin yaradılmasıdır.",
          "SoilMate is an initiative that brings together modern engineering, artificial intelligence, and agriculture to offer a technological solution to existing problems in the agricultural sector. The main goal is to create a smart soil analysis system suited to local conditions, easy for farmers to use, and capable of being applied on a larger scale in the future.",
          "SoilMate — это инициатива, объединяющая современную инженерию, искусственный интеллект и сельское хозяйство, чтобы предложить технологическое решение существующих проблем аграрного сектора. Главная цель — создать умную систему анализа почвы, адаптированную к местным условиям, удобную для фермеров и способную в будущем применяться в более широком масштабе.",
        ),
      },
    ],
  },
  {
    slug: "reytup",
    name: "ReytUp",
    category: tr("Startap", "Startup", "Стартап"),
    status: "completed",
    description: tr(
      "ReytUp biznes subyektləri və sahibkarlar üçün məkan seçimi (geolokasiya analitikası və obyekt yerləşdirilməsinin qiymətləndirilməsi) qərarlarının məlumatlara və analitik modellərə əsaslanaraq verilməsini hədəfləyən layihədir.",
      "ReytUp is a project aimed at helping businesses and entrepreneurs make location-selection decisions (geolocation analytics and site-placement evaluation) based on data and analytical models.",
      "ReytUp — проект, направленный на то, чтобы бизнес-субъекты и предприниматели принимали решения о выборе места (геолокационная аналитика и оценка размещения объекта) на основе данных и аналитических моделей.",
    ),
    content: [
      { type: "heading", text: tr("1. Layihənin mahiyyəti və təyinatı", "1. Project essence and purpose", "1. Суть и назначение проекта") },
      {
        type: "paragraph",
        text: tr(
          "ReytUp biznes subyektləri və sahibkarlar üçün məkan seçimi (geolokasiya analitikası və obyekt yerləşdirilməsinin qiymətləndirilməsi) qərarlarının məlumatlara və analitik modellərə əsaslanaraq verilməsini hədəfləyən layihədir. Təqdimat materiallarına əsasən layihənin əsas xüsusiyyətləri aşağıdakılardır:",
          "ReytUp is a project aimed at helping businesses and entrepreneurs make location-selection decisions (geolocation analytics and site-placement evaluation) based on data and analytical models. According to the presentation materials, the project's key features are as follows:",
          "ReytUp — проект, направленный на то, чтобы бизнес-субъекты и предприниматели принимали решения о выборе места (геолокационная аналитика и оценка размещения объекта) на основе данных и аналитических моделей. Согласно презентационным материалам, ключевые особенности проекта следующие:",
        ),
      },
      {
        type: "list",
        items: [
          tr(
            "Əsas məqsəd: Bizneslərə yeni məkanların seçilməsi və qiymətləndirilməsi prosesində ehtimallar və ənənəvi, subyektiv yanaşmalar əvəzinə analitik göstəricilərə əsaslanan qərarlar qəbul etməkdə dəstək göstərmək",
            "Main goal: To help businesses make decisions based on analytical indicators, instead of guesswork and traditional, subjective approaches, in the process of selecting and evaluating new locations",
            "Основная цель: помочь бизнесу принимать решения на основе аналитических показателей вместо предположений и традиционных субъективных подходов в процессе выбора и оценки новых мест",
          ),
          tr(
            "Texnoloji yanaşma: Rəqabət mühiti, demoqrafik göstəricilər, əlçatanlıq, infrastruktur və digər məkan faktorlarının təhlili əsasında süni intellekt (Sİ) dəstəkli məkan qiymətləndirməsi və tövsiyələrinin formalaşdırılması",
            "Technological approach: Forming AI-supported location evaluations and recommendations based on the analysis of the competitive environment, demographic indicators, accessibility, infrastructure, and other location factors",
            "Технологический подход: формирование оценок местоположения и рекомендаций при поддержке искусственного интеллекта (ИИ) на основе анализа конкурентной среды, демографических показателей, доступности, инфраструктуры и других факторов местоположения",
          ),
          tr(
            "Tətbiq sahələri: Başlıca olaraq iaşə (food and beverage) sektoru və kommersiya obyektləri üçün uyğun məkanların müəyyənləşdirilməsi",
            "Application areas: Primarily identifying suitable locations for the food and beverage sector and commercial facilities",
            "Сферы применения: в первую очередь определение подходящих мест для сектора общественного питания (food and beverage) и коммерческих объектов",
          ),
        ],
      },
      { type: "heading", text: tr("2. Proqram çərçivəsi və komanda", "2. Program framework and team", "2. Программа и команда") },
      {
        type: "paragraph",
        text: tr(
          "Layihə Enterprise Azerbaijan təşəbbüsü və dəstəyi ilə həyata keçirilən Startup School 4: Five Continents – 500 Startups proqramı çərçivəsində inkişaf etdirilmişdir. Proqram və təqdimatla bağlı əsas məqamlar bunlardır:",
          "The project was developed as part of the Startup School 4: Five Continents – 500 Startups program, carried out with the initiative and support of Enterprise Azerbaijan. The key points related to the program and the presentation are as follows:",
          "Проект был разработан в рамках программы Startup School 4: Five Continents – 500 Startups, реализуемой при поддержке и инициативе Enterprise Azerbaijan. Ключевые моменты, связанные с программой и презентацией:",
        ),
      },
      {
        type: "list",
        items: [
          tr(
            "Seçim və Demo Day: 500 müraciət/layihə arasından seçilmiş 70 finalçı sırasına daxil olmuş və SABAH.city məkanında keçirilən Demo Day tədbirində təqdim edilmişdir",
            "Selection and Demo Day: Selected among 500 applications/projects as one of the 70 finalists, and presented at the Demo Day event held at SABAH.city",
            "Отбор и Demo Day: проект вошёл в число 70 финалистов, отобранных из 500 заявок/проектов, и был представлен на мероприятии Demo Day, прошедшем в SABAH.city",
          ),
          tr(
            "Layihə heyəti: Komanda tərkibində İsmayil Baba və Aytaj Shakarzade yer alır",
            "Project team: The team includes İsmayil Baba and Aytaj Shakarzade",
            "Команда проекта: в составе команды — İsmayil Baba и Aytaj Shakarzade",
          ),
          tr(
            "Mentorluq və təlim: Layihənin hazırlanması və inkişafı prosesində proqramın mentorları və təlimçilərinin rəhbərliyindən istifadə olunmuşdur",
            "Mentorship and training: The project's preparation and development benefited from the guidance of the program's mentors and trainers",
            "Менторство и обучение: при подготовке и развитии проекта использовалось руководство менторов и тренеров программы",
          ),
        ],
      },
      {
        type: "heading",
        text: tr(
          "3. Təqdimat materiallarının rəsmi təsviri",
          "3. Official description of the presentation materials",
          "3. Официальное описание презентационных материалов",
        ),
      },
      {
        type: "paragraph",
        text: tr(
          "Demo Day çərçivəsində qeydə alınmış görüntüdə təqdimat stendi və nümayiş vasitələri yer alır:",
          "The footage recorded during Demo Day shows the presentation stand and the display materials:",
          "На кадрах, снятых в рамках Demo Day, запечатлены презентационный стенд и демонстрационные материалы:",
        ),
      },
      {
        type: "list",
        items: [
          tr(
            'Rəqəmsal təqdimat ekranı: Noutbuk ekranında layihənin adı (REYTUP), loqosu, məlumat və şəbəkə əlaqələrini əks etdirən qrafik təsvir, eləcə də Azərbaycan dilində əsas şüar ("BİZNESİNİZ ÜÇÜN AĞILLI MƏKAN SEÇİMİ") nümayiş etdirilir',
            'Digital presentation screen: The laptop screen displays the project name (REYTUP), its logo, a graphic representing data and network connections, as well as the main slogan in Azerbaijani ("SMART LOCATION SELECTION FOR YOUR BUSINESS")',
            'Цифровой презентационный экран: на экране ноутбука отображаются название проекта (REYTUP), логотип, графическое изображение данных и сетевых связей, а также основной слоган на азербайджанском языке («УМНЫЙ ВЫБОР МЕСТА ДЛЯ ВАШЕГО БИЗНЕСА»)',
          ),
          tr(
            "Stend lövhələri: Təqdimat masasında DEMO DAY qeydi olan lövhə, ReytUp loqosu, layihənin qısa ingilisdilli izahı və proqram/tərəfdaş loqoları (Startup School 4: 500 Startups və əlaqəli qurumların nişanları) təqdim olunur",
            "Stand panels: The presentation table displays a sign marked DEMO DAY, the ReytUp logo, a short English-language description of the project, and program/partner logos (Startup School 4: 500 Startups and the emblems of related organizations)",
            "Стендовые таблички: на презентационном столе представлены табличка с надписью DEMO DAY, логотип ReytUp, краткое описание проекта на английском языке и логотипы программы/партнёров (Startup School 4: 500 Startups и эмблемы связанных организаций)",
          ),
        ],
      },
      { type: "heading", text: tr("Yekun", "Conclusion", "Заключение") },
      {
        type: "paragraph",
        text: tr(
          "ReytUp Startup School 4: Five Continents – 500 Startups proqramı çərçivəsində formalaşdırılmış və SABAH.city Demo Day-də nümayiş etdirilmiş, bizneslərə məlumat və analitikaya əsaslanan ağıllı məkan seçimi imkanı yaratmağa yönəlmiş startap layihəsidir.",
          "ReytUp is a startup project shaped within the Startup School 4: Five Continents – 500 Startups program and showcased at the SABAH.city Demo Day, aimed at giving businesses the ability to make smart, data- and analytics-based location choices.",
          "ReytUp — стартап-проект, сформированный в рамках программы Startup School 4: Five Continents – 500 Startups и представленный на Demo Day в SABAH.city, направленный на то, чтобы дать бизнесу возможность делать умный выбор места на основе данных и аналитики.",
        ),
      },
    ],
  },
  {
    slug: "m-def",
    name: "M-DEF",
    category: tr("Robototexnika", "Robotics", "Робототехника"),
    status: "prototype",
    image: {
      src: "/images/m-def.webp",
      width: 1020,
      height: 803,
      alt: tr(
        "M-DEF mina aşkarlama sisteminin dron və yerüstü robotunu göstərən infoqrafika",
        "Infographic showing the M-DEF mine detection system's drone and ground robot",
        "Инфографика, показывающая дрон и наземный робот системы обнаружения мин M-DEF",
      ),
    },
    description: tr(
      "M-DEF təhlükəli ərazilərdə minaların daha təhlükəsiz, sürətli və dəqiq aşkarlanması, insan həyatına olan risklərin minimuma endirilməsi və minatəmizləmə əməliyyatlarına dəstək məqsədilə hazırlanmış inteqrasiya olunmuş robototexnika sistemidir.",
      "M-DEF is an integrated robotics system developed for safer, faster, and more precise mine detection in dangerous areas, minimizing risks to human life and supporting demining operations.",
      "M-DEF — это интегрированная робототехническая система, разработанная для более безопасного, быстрого и точного обнаружения мин на опасных территориях, минимизации рисков для жизни человека и поддержки операций по разминированию.",
    ),
    content: [
      { type: "heading", text: tr("1. Layihənin mahiyyəti və təyinatı", "1. Project essence and purpose", "1. Суть и назначение проекта") },
      {
        type: "paragraph",
        text: tr(
          "M-DEF təhlükəli ərazilərdə minaların daha təhlükəsiz, sürətli və dəqiq aşkarlanması, insan həyatına olan risklərin minimuma endirilməsi və minatəmizləmə əməliyyatlarına dəstək məqsədilə hazırlanmış inteqrasiya olunmuş robototexnika sistemidir. Layihənin əsas hədəfi insanları və ətraf mühiti mina təhlükəsindən qorumaqla yanaşı, əməliyyat xərclərini azaltmaqdır.",
          "M-DEF is an integrated robotics system developed for safer, faster, and more precise mine detection in dangerous areas, minimizing risks to human life and supporting demining operations. The project's main goal is to protect people and the environment from mine danger while also reducing operational costs.",
          "M-DEF — это интегрированная робототехническая система, разработанная для более безопасного, быстрого и точного обнаружения мин на опасных территориях, минимизации рисков для жизни человека и поддержки операций по разминированию. Основная цель проекта — защитить людей и окружающую среду от минной опасности, одновременно снижая операционные расходы.",
        ),
      },
      {
        type: "heading",
        text: tr(
          "2. Sistem komponentləri və işləmə prinsipi",
          "2. System components and operating principle",
          "2. Компоненты системы и принцип работы",
        ),
      },
      {
        type: "paragraph",
        text: tr(
          "Sistem iki əsas platformanın — Dron və Yerüstü Robotun (Ground Robot) koordinasiyalı fəaliyyətinə əsaslanır:",
          "The system is based on the coordinated operation of two main platforms — the Drone and the Ground Robot:",
          "Система основана на скоординированной работе двух основных платформ — дрона и наземного робота (Ground Robot):",
        ),
      },
      {
        type: "list",
        items: [
          tr(
            "Dron (Hava platforması): Geniş ərazilərin havadan müşahidəsi və ilkin kəşfiyyatı, potensial risk zonalarının müəyyənləşdirilməsi, real vaxt rejimində video ötürülməsi, termal/optik yoxlama və yerüstü robot üçün təhlükəsiz marşrutun planlaşdırılması funksiyalarını yerinə yetirir.",
            "Drone (Aerial platform): Performs aerial observation and initial reconnaissance of large areas, identifies potential risk zones, transmits real-time video, conducts thermal/optical inspection, and plans a safe route for the ground robot.",
            "Дрон (воздушная платформа): выполняет воздушное наблюдение и первичную разведку обширных территорий, определяет потенциальные зоны риска, передаёт видео в реальном времени, проводит тепловизионную/оптическую проверку и планирует безопасный маршрут для наземного робота.",
          ),
          tr(
            "Yerüstü Robot (Ground Robot): Yeraltı şübhəli obyektləri aşkarlamaq üçün metal detektor, vizual yoxlama kamerası, uzaqdan idarəetmə imkanı, çətin və kələ-kötür relyeflərdə hərəkət qabiliyyəti və modul tipli (genişləndirilə bilən) konstruksiya ilə təchiz olunmuşdur.",
            "Ground Robot: Equipped with a metal detector to find suspicious underground objects, a visual inspection camera, remote-control capability, the ability to move across difficult and uneven terrain, and a modular (expandable) construction.",
            "Наземный робот (Ground Robot): оснащён металлоискателем для обнаружения подозрительных подземных объектов, камерой визуального осмотра, возможностью дистанционного управления, способностью передвигаться по сложному и неровному рельефу, а также модульной (расширяемой) конструкцией.",
          ),
        ],
      },
      { type: "paragraph", text: tr("4 mərhələli işləmə ardıcıllığı:", "A 4-stage operating sequence:", "Последовательность работы из 4 этапов:") },
      {
        type: "list",
        items: [
          tr(
            "Skanlama (SCAN): Dron ərazinin havadan müşahidəsini və ilkin kəşfiyyatını aparır.",
            "Scanning (SCAN): The drone performs aerial observation and initial reconnaissance of the area.",
            "Сканирование (SCAN): дрон выполняет воздушное наблюдение и первичную разведку территории.",
          ),
          tr(
            "Planlaşdırma (PLAN): Toplanmış məlumatlar əsasında yerüstü robot üçün təhlükəsiz hərəkət marşrutu tərtib olunur.",
            "Planning (PLAN): Based on the collected data, a safe movement route is drawn up for the ground robot.",
            "Планирование (PLAN): на основе собранных данных составляется безопасный маршрут движения для наземного робота.",
          ),
          tr(
            "Aşkarlama (DETECT): Yerüstü robot metal detektor vasitəsilə şübhəli obyektləri müəyyən edir.",
            "Detection (DETECT): The ground robot identifies suspicious objects using its metal detector.",
            "Обнаружение (DETECT): наземный робот с помощью металлоискателя выявляет подозрительные объекты.",
          ),
          tr(
            "Təsdiqləmə (VERIFY): Kamera vasitəsilə obyekt vizual təsdiqlənir və ərazinin xəritəsi yaradılaraq yenilənir.",
            "Verification (VERIFY): The object is visually confirmed via the camera, and a map of the area is created and updated.",
            "Подтверждение (VERIFY): объект визуально подтверждается с помощью камеры, создаётся и обновляется карта территории.",
          ),
        ],
      },
      {
        type: "heading",
        text: tr(
          "3. Sistem arxitekturası və tətbiq sahələri",
          "3. System architecture and application areas",
          "3. Архитектура системы и области применения",
        ),
      },
      {
        type: "list",
        items: [
          tr(
            "Arxitektura: Dron (kamera, optik sensorlar) və yerüstü robot (metal detektor, kamera, sensorlar) simsiz rabitə (Wi-Fi / Radio) vasitəsilə İdarəetmə və Xəritələşdirmə Platformasına (real vaxt video və xəritə) qoşulur; toplanan məlumatlar saxlanılır, təhlil edilir və hesabatlaşdırılır.",
            "Architecture: The drone (camera, optical sensors) and the ground robot (metal detector, camera, sensors) connect via wireless communication (Wi-Fi / Radio) to a Control and Mapping Platform (real-time video and map); the collected data is stored, analyzed, and compiled into reports.",
            "Архитектура: дрон (камера, оптические датчики) и наземный робот (металлоискатель, камера, датчики) подключаются по беспроводной связи (Wi-Fi / радио) к платформе управления и картографирования (видео и карта в реальном времени); собранные данные сохраняются, анализируются и оформляются в отчёты.",
          ),
          tr(
            "Tətbiq sahələri: Münaqişədən sonrakı ərazilər (post-conflict areas), sərhədyanı bölgələr (border regions), kənd təsərrüfatı torpaqları (agricultural lands) və müharibədən zərər çəkmiş zonalar (war-affected zones).",
            "Application areas: Post-conflict areas, border regions, agricultural lands, and war-affected zones.",
            "Области применения: постконфликтные территории, приграничные регионы, сельскохозяйственные земли и зоны, пострадавшие от военных действий.",
          ),
          tr(
            "Gələcək inkişaf istiqamətləri: GPR (Ground Penetrating Radar — yeraltı radar) inteqrasiyası, süni intellekt əsaslı obyekt tanıma, tam avtonom naviqasiya, daha geniş və mürəkkəb ərazilərdə fəaliyyət və modul sensor platformasının təkmilləşdirilməsi.",
            "Future development directions: Integration of GPR (Ground Penetrating Radar), AI-based object recognition, fully autonomous navigation, operation in larger and more complex areas, and improvement of the modular sensor platform.",
            "Направления будущего развития: интеграция GPR (георадар), распознавание объектов на основе искусственного интеллекта, полностью автономная навигация, работа на более обширных и сложных территориях, а также совершенствование модульной платформы датчиков.",
          ),
        ],
      },
      {
        type: "heading",
        text: tr(
          "4. Təşkilati kontekst və sərgidə iştirak",
          "4. Organizational context and exhibition participation",
          "4. Организационный контекст и участие в выставке",
        ),
      },
      {
        type: "list",
        items: [
          tr(
            "Müəllif və rəhbərlik: Layihə Azərbaycan Texniki Universitetinin (AzTU) Xüsusi texnika və texnologiya fakültəsi çərçivəsində İsmayil Babanın rəhbərliyi və layihə komandasının iştirakı ilə hazırlanmışdır.",
            "Author and leadership: The project was developed within the Faculty of Special Equipment and Technology at Azerbaijan Technical University (AzTU), led by İsmayil Baba with the participation of the project team.",
            "Автор и руководство: проект разработан на факультете специальной техники и технологий Азербайджанского технического университета (AzTU) под руководством İsmayil Baba при участии команды проекта.",
          ),
          tr(
            "ADEX 2026 təqdimatı: Layihə 6-cı Azərbaycan Beynəlxalq Müdafiə Sərgisində (ADEX 2026) nümayiş etdirilmiş, müdafiə sənayesi mütəxəssisləri və şirkət nümayəndələri ilə müzakirələr aparılmışdır.",
            "ADEX 2026 presentation: The project was showcased at the 6th Azerbaijan International Defence Exhibition (ADEX 2026), where discussions were held with defence industry experts and company representatives.",
            "Презентация на ADEX 2026: проект был представлен на 6-й Азербайджанской международной оборонной выставке (ADEX 2026), где прошли обсуждения со специалистами оборонной промышленности и представителями компаний.",
          ),
          tr(
            "Təltif: Sərgidəki iştirakın yekununda layihə rəhbəri Azərbaycan Texniki Universiteti tərəfindən təşəkkürnamə ilə təltif olunmuşdur.",
            "Recognition: Following the exhibition, the project leader was awarded a certificate of appreciation by Azerbaijan Technical University.",
            "Награждение: по итогам участия в выставке руководитель проекта был награждён благодарственным письмом Азербайджанского технического университета.",
          ),
        ],
      },
      { type: "heading", text: tr("Yekun", "Conclusion", "Заключение") },
      {
        type: "paragraph",
        text: tr(
          "M-DEF Azərbaycan Texniki Universitetində hazırlanmış və ADEX 2026 sərgisində təqdim olunmuş, dron və yerüstü robotun birgə işi əsasında minaların təhlükəsiz və dəqiq aşkarlanmasını təmin edən müdafiə təyinatlı robototexnika layihəsidir.",
          "M-DEF is a defence-oriented robotics project, developed at Azerbaijan Technical University and presented at the ADEX 2026 exhibition, that ensures safe and precise mine detection through the combined work of a drone and a ground robot.",
          "M-DEF — робототехнический проект оборонного назначения, разработанный в Азербайджанском техническом университете и представленный на выставке ADEX 2026, обеспечивающий безопасное и точное обнаружение мин за счёт совместной работы дрона и наземного робота.",
        ),
      },
    ],
  },
  {
    slug: "medscan-ai",
    name: "MedScan AI",
    category: tr("Səhiyyə texnologiyası", "Health tech", "Технологии здравоохранения"),
    status: "prototype",
    image: {
      src: "/images/medscan-ai.webp",
      width: 1170,
      height: 922,
      alt: tr(
        "MedScan AI loqosu və analiz etdiyi tibbi sahələrin kolyajı",
        "MedScan AI logo with a collage of the medical areas it analyzes",
        "Логотип MedScan AI с коллажем медицинских направлений, которые он анализирует",
      ),
    },
    description: tr(
      "MedScan AI (komanda adı: ApexMİNDS) süni intellekt (Sİ) əsaslı tibbi analitika və sağlamlıq dəstəyi platformasıdır.",
      "MedScan AI (team name: ApexMINDS) is an AI-based medical analytics and health-support platform.",
      "MedScan AI (название команды: ApexMINDS) — платформа медицинской аналитики и поддержки здоровья на основе искусственного интеллекта (ИИ).",
    ),
    content: [
      {
        type: "heading",
        text: tr(
          "1. Layihənin mahiyyəti və həll etdiyi problemlər",
          "1. Project essence and the problems it solves",
          "1. Суть проекта и решаемые проблемы",
        ),
      },
      {
        type: "paragraph",
        text: tr(
          "MedScan AI (komanda adı: ApexMİNDS) süni intellekt (Sİ) əsaslı tibbi analitika və sağlamlıq dəstəyi platformasıdır. Layihə səhiyyə və analizlərin oxunması sahəsində aşağıdakı əsas problemləri həll etməyə yönəlib:",
          "MedScan AI (team name: ApexMINDS) is an AI-based medical analytics and health-support platform. The project is aimed at solving the following key problems in healthcare and the reading of medical tests:",
          "MedScan AI (название команды: ApexMINDS) — платформа медицинской аналитики и поддержки здоровья на основе искусственного интеллекта (ИИ). Проект направлен на решение следующих ключевых проблем в сфере здравоохранения и расшифровки анализов:",
        ),
      },
      {
        type: "list",
        items: [
          tr(
            "Gözləmə müddəti: Xəstələrin rentgen və ya MRT nəticələrini gözləmək üçün günlər, hətta həftələr sərf etməsi",
            "Waiting time: Patients spending days, or even weeks, waiting for X-ray or MRI results",
            "Время ожидания: пациенты тратят дни, а иногда и недели, в ожидании результатов рентгена или МРТ",
          ),
          tr(
            "Coğrafi məhdudiyyət: Bölgələrdə ixtisaslı həkim çatışmazlığı səbəbindən Bakıya müraciət etmək zərurəti",
            "Geographic limitation: The need to travel to Baku due to a shortage of specialist doctors in the regions",
            "Географические ограничения: необходимость обращаться в Баку из-за нехватки квалифицированных врачей в регионах",
          ),
          tr(
            "Analizlərin başa düşülməməsi: Xəstələrin əlinə keçən tibbi sənədlərin çətin anlaşılması və sadə izahın olmaması",
            "Test results being hard to understand: Patients receiving medical documents that are difficult to understand, with no simple explanation provided",
            "Непонятность анализов: медицинские документы, которые получают пациенты, трудны для понимания, а простого объяснения нет",
          ),
          tr(
            "Kağız əsaslı sistem: Analiz nəticələrinin sistemləşdirilməməsi və tibbi tarixçənin itməsi",
            "Paper-based system: Test results not being systematized, leading to loss of medical history",
            "Бумажная система: результаты анализов не систематизированы, из-за чего теряется медицинская история",
          ),
        ],
      },
      { type: "heading", text: tr("2. Əsas funksional imkanlar", "2. Key functional capabilities", "2. Основные функциональные возможности") },
      {
        type: "paragraph",
        text: tr(
          "Təqdimat və əlavə paylaşımda MedScan AI-nin aşağıdakı əsas imkanları vurğulanır:",
          "The presentation and accompanying materials highlight the following key capabilities of MedScan AI:",
          "В презентации и дополнительных материалах подчёркиваются следующие ключевые возможности MedScan AI:",
        ),
      },
      {
        type: "list",
        items: [
          tr(
            "Laboratoriya şərhi: Qan və sidik analizi nəticələrinin avtomatik oxunması və tibbi terminlərin sadə, başa düşülən dildə izahı",
            "Lab interpretation: Automatic reading of blood and urine test results, with medical terms explained in simple, understandable language",
            "Расшифровка лабораторных анализов: автоматическое считывание результатов анализов крови и мочи, объяснение медицинских терминов простым и понятным языком",
          ),
          tr(
            "Görüntü analizi: Rentgen (sinə rentgenoqrafiyası, sümük rentgenləri), beyin MRT, dəri xəstəlikləri (23 növ üzrə) və skolioz riskinin (həm foto, həm də rentgen görüntüləri əsasında) Sİ vasitəsilə qısa müddətdə analizi",
            "Imaging analysis: AI-based analysis, within a short time, of X-rays (chest radiography, bone X-rays), brain MRIs, skin conditions (across 23 types), and scoliosis risk (based on both photos and X-ray images)",
            "Анализ изображений: быстрый анализ с помощью ИИ рентгеновских снимков (рентгенография грудной клетки, рентген костей), МРТ головного мозга, кожных заболеваний (по 23 видам) и риска сколиоза (на основе как фотографий, так и рентгеновских снимков)",
          ),
          tr(
            "Tibbi tarixçə və müqayisə: Bütün analizlərin vahid məkanda saxlanması, Before/After müqayisəsi ilə müalicə dinamikasının izlənməsi, hesabatların çap və ixrac imkanları",
            "Medical history and comparison: Storing all test results in one place, tracking treatment dynamics through Before/After comparison, and the ability to print and export reports",
            "Медицинская история и сравнение: хранение всех анализов в одном месте, отслеживание динамики лечения через сравнение «до/после», возможность печати и экспорта отчётов",
          ),
          tr(
            "B2C və B2B model: Həm fərdi istifadəçilər/xəstələr (analiz yükləmə və izah alma), həm də klinikalar (xəstələrin idarə olunması) üçün nəzərdə tutulmuş yanaşma",
            "B2C and B2B model: An approach designed for both individual users/patients (uploading tests and receiving explanations) and clinics (managing patients)",
            "Модель B2C и B2B: подход, рассчитанный как на индивидуальных пользователей/пациентов (загрузка анализов и получение объяснений), так и на клиники (управление пациентами)",
          ),
          tr(
            "Əlavə dəstək funksiyaları: Sİ tibbi çatbotu, fərdiləşdirilmiş qidalanma və gündəlik rutin tövsiyələri, ödəniş sistemi inteqrasiyası",
            "Additional support features: An AI medical chatbot, personalized nutrition and daily routine recommendations, and payment system integration",
            "Дополнительные функции поддержки: медицинский чат-бот на базе ИИ, персонализированные рекомендации по питанию и распорядку дня, интеграция платёжной системы",
          ),
        ],
      },
      { type: "heading", text: tr("3. Bazar göstəriciləri və gələcək planlar", "3. Market indicators and future plans", "3. Рыночные показатели и планы на будущее") },
      {
        type: "paragraph",
        text: tr(
          "Təqdimatda bazar potensialı və inkişaf mərhələləri aşağıdakı kimi göstərilib:",
          "The presentation outlines the market potential and development stages as follows:",
          "В презентации рыночный потенциал и этапы развития представлены следующим образом:",
        ),
      },
      {
        type: "list",
        items: [
          tr(
            "Bazar həcmi (TAM / SAM / SOM): Təqdimatda döş qəfəsi xəstəlikləri, sümük qırığı, əsəb sistemi və hissiyyat orqanları, qan, dəri xəstəlikləri (23 növ), böyrək və sidik yolları xəstəlikləri və skolioz üzrə hədəf kütlə əsasında TAM: 279.972.000 AZN, SAM: 147.161.385 AZN və SOM: 14.705.075 AZN göstəriciləri qeyd olunur",
            "Market size (TAM / SAM / SOM): Based on the target population for chest diseases, bone fractures, the nervous system and sensory organs, blood and skin conditions (23 types), kidney and urinary tract diseases, and scoliosis, the presentation states TAM: 279,972,000 AZN, SAM: 147,161,385 AZN, and SOM: 14,705,075 AZN",
            "Объём рынка (TAM / SAM / SOM): на основе целевой аудитории по заболеваниям грудной клетки, переломам костей, нервной системе и органам чувств, крови, кожным заболеваниям (23 вида), заболеваниям почек и мочевыводящих путей, а также сколиозу в презентации указаны показатели TAM: 279 972 000 AZN, SAM: 147 161 385 AZN и SOM: 14 705 075 AZN",
          ),
          tr(
            "Gələcək planlar: iOS və Android mobil tətbiqlərinin hazırlanması, klinika və laboratoriyalarla inteqrasiya, şəxsi hesab (Login/Sign up) və məlumat təhlükəsizliyi, ilkin dərman tövsiyələri (həkim məsləhətini tamamlayan Sİ dəstəyi), müntəzəm analiz xatırlatmaları ilə profilaktik izləmə və beynəlxalq bazara (çoxdilli dəstəklə) çıxış",
            "Future plans: Developing iOS and Android mobile apps, integration with clinics and laboratories, personal accounts (login/sign-up) and data security, preliminary medication suggestions (AI support that complements, not replaces, a doctor's advice), preventive monitoring through regular test reminders, and expansion into the international market (with multilingual support)",
            "Планы на будущее: разработка мобильных приложений для iOS и Android, интеграция с клиниками и лабораториями, личный кабинет (вход/регистрация) и защита данных, предварительные рекомендации по лекарствам (поддержка ИИ, дополняющая, а не заменяющая консультацию врача), профилактическое наблюдение с регулярными напоминаниями об анализах и выход на международный рынок (с поддержкой нескольких языков)",
          ),
        ],
      },
      { type: "heading", text: tr("4. Komanda və əlaqə məlumatları", "4. Team and contact information", "4. Команда и контактная информация") },
      {
        type: "paragraph",
        text: tr(
          "Təqdimatda komanda üzvləri və əlaqə vasitələri aşağıdakı kimi təqdim olunur:",
          "The presentation lists the team members and contact details as follows:",
          "В презентации члены команды и контактные данные указаны следующим образом:",
        ),
      },
      {
        type: "list",
        items: [
          tr(
            "Nadir Qədirzadə — Team Leader, Data Scientist, Pitch Desk",
            "Nadir Qədirzadə — Team Leader, Data Scientist, Pitch Desk",
            "Nadir Qədirzadə — руководитель команды, Data Scientist, презентационные материалы",
          ),
          tr("Abbas Əliyev — Backend Developer", "Abbas Əliyev — Backend Developer", "Abbas Əliyev — Backend-разработчик"),
          tr(
            "Baba Nabatəliyev — Pitch Desk",
            "Baba Nabatəliyev — Pitch Desk",
            "Baba Nabatəliyev — презентационные материалы",
          ),
          tr(
            "Telman Vəliyev — Frontend Developer",
            "Telman Vəliyev — Frontend Developer",
            "Telman Vəliyev — Frontend-разработчик",
          ),
          tr("Əli Soltanlı — Researcher", "Əli Soltanlı — Researcher", "Əli Soltanlı — исследователь"),
        ],
      },
    ],
  },
  {
    slug: "abituriyentx",
    name: "AbituriyentX",
    category: tr("Təhsil texnologiyası", "Education tech", "Образовательные технологии"),
    status: "in-progress",
    image: {
      src: "/images/abituriyentx.webp",
      width: 1200,
      height: 716,
      alt: tr("AbituriyentX loqosu", "AbituriyentX logo", "Логотип AbituriyentX"),
    },
    description: tr(
      "AbituriyentX Azərbaycanda ali təhsil almağı hədəfləyən abituriyentlər üçün nəzərdə tutulmuş süni intellekt əsaslı təhsil və karyera yönləndirmə platformasıdır.",
      "AbituriyentX is an AI-based education and career guidance platform designed for university applicants in Azerbaijan pursuing higher education.",
      "AbituriyentX — платформа профориентации и образования на основе искусственного интеллекта, предназначенная для абитуриентов в Азербайджане, стремящихся к получению высшего образования.",
    ),
    content: [
      {
        type: "heading",
        text: tr(
          "AbituriyentX — AI əsaslı Təhsil və Karyera Yönləndirmə Platforması",
          "AbituriyentX — an AI-Based Education and Career Guidance Platform",
          "AbituriyentX — платформа образования и профориентации на основе ИИ",
        ),
      },
      {
        type: "paragraph",
        text: tr(
          "AbituriyentX Azərbaycanda ali təhsil almağı hədəfləyən abituriyentlər üçün nəzərdə tutulmuş süni intellekt əsaslı təhsil və karyera yönləndirmə platformasıdır.",
          "AbituriyentX is an AI-based education and career guidance platform designed for university applicants in Azerbaijan pursuing higher education.",
          "AbituriyentX — платформа профориентации и образования на основе искусственного интеллекта, предназначенная для абитуриентов в Азербайджане, стремящихся к получению высшего образования.",
        ),
      },
      {
        type: "paragraph",
        text: tr(
          "Platformanın əsas məqsədi abituriyentlərin akademik göstəricilərini, maraqlarını və potensialını təhlil edərək onların universitet, ixtisas və gələcək karyera seçimlərini daha məlumatlı və düzgün şəkildə həyata keçirmələrinə kömək etməkdir.",
          "The platform's main goal is to analyze applicants' academic performance, interests, and potential, helping them make more informed and accurate choices about their university, major, and future career.",
          "Основная цель платформы — анализировать академические показатели, интересы и потенциал абитуриентов, помогая им делать более осознанный и правильный выбор университета, специальности и будущей карьеры.",
        ),
      },
      { type: "heading", text: tr("Platformanın əsas funksiyaları", "Key features of the platform", "Основные функции платформы") },
      {
        type: "heading",
        level: 3,
        text: tr(
          "1. AI əsaslı ixtisas və universitet tövsiyəsi",
          "1. AI-based major and university recommendation",
          "1. Рекомендация специальности и университета на основе ИИ",
        ),
      },
      {
        type: "paragraph",
        text: tr(
          "Abituriyentin DİM imtahan nəticələrini və topladığı balı təhlil edərək qəbul göstəricilərinə uyğun universitet və ixtisasları müəyyənləşdirir. İstifadəçiyə ən uyğun 15 universitet və ixtisas seçimini təqdim edir.",
          "Analyzes the applicant's state exam (DIM) results and score to identify universities and majors matching their admission indicators. Presents the user with the 15 best-matching university and major choices.",
          "Анализирует результаты государственного экзамена (DİM) и набранный балл абитуриента, определяя университеты и специальности, соответствующие показателям для поступления. Предлагает пользователю 15 наиболее подходящих вариантов университетов и специальностей.",
        ),
      },
      { type: "heading", level: 3, text: tr("2. Fərdi AI Mentor", "2. Personal AI mentor", "2. Персональный AI-ментор") },
      {
        type: "paragraph",
        text: tr(
          "Abituriyentlərin universitet seçimi, ixtisaslar, qəbul prosesi və təhsil imkanları ilə bağlı suallarını cavablandıran süni intellekt köməkçisi.",
          "An AI assistant that answers applicants' questions about choosing a university, majors, the admission process, and educational opportunities.",
          "ИИ-ассистент, отвечающий на вопросы абитуриентов о выборе университета, специальностях, процессе поступления и образовательных возможностях.",
        ),
      },
      { type: "heading", level: 3, text: tr("3. Karyera yönləndirməsi", "3. Career guidance", "3. Профориентация") },
      {
        type: "paragraph",
        text: tr(
          "İstifadəçinin maraq və bacarıqlarını nəzərə alaraq uyğun peşə istiqamətlərini, gələcək karyera imkanlarını və əmək bazarındakı perspektivləri təqdim edir.",
          "Taking into account the user's interests and skills, it presents suitable career directions, future career opportunities, and prospects in the labor market.",
          "С учётом интересов и навыков пользователя предлагает подходящие профессиональные направления, будущие карьерные возможности и перспективы на рынке труда.",
        ),
      },
      {
        type: "heading",
        level: 3,
        text: tr("4. Akademik nəticələrin təhlili", "4. Analysis of academic results", "4. Анализ академических результатов"),
      },
      {
        type: "paragraph",
        text: tr(
          "İmtahan nəticələrinin qiymətləndirilməsi, bilik səviyyəsinin müəyyənləşdirilməsi və inkişaf etdirilməli sahələrin aşkarlanması.",
          "Evaluating exam results, determining the level of knowledge, and identifying areas that need improvement.",
          "Оценка результатов экзаменов, определение уровня знаний и выявление областей, требующих развития.",
        ),
      },
      { type: "heading", text: tr("Hədəf auditoriyası", "Target audience", "Целевая аудитория") },
      {
        type: "list",
        items: [
          tr(
            "Ali təhsil müəssisələrinə qəbul olmaq istəyən abituriyentlər",
            "Applicants seeking admission to higher education institutions",
            "Абитуриенты, желающие поступить в высшие учебные заведения",
          ),
          tr(
            "Gələcək ixtisasını müəyyənləşdirməkdə çətinlik çəkən məktəblilər",
            "Schoolchildren having difficulty determining their future major",
            "Школьники, испытывающие трудности в определении будущей специальности",
          ),
          tr(
            "Universitet və ixtisas seçimi qarşısında olan şagirdlər",
            "Students facing the choice of a university and major",
            "Учащиеся, стоящие перед выбором университета и специальности",
          ),
          tr(
            "Təhsil və karyera planlaması ilə maraqlanan gənclər",
            "Young people interested in education and career planning",
            "Молодые люди, заинтересованные в планировании образования и карьеры",
          ),
        ],
      },
      { type: "heading", text: tr("Layihənin əsas məqsədi", "The project's main goal", "Основная цель проекта") },
      {
        type: "paragraph",
        text: tr(
          "AbituriyentX-in əsas məqsədi Azərbaycanda təhsil və karyera planlaması prosesini daha əlçatan, fərdiləşdirilmiş və məlumat əsaslı etməkdir. Platforma süni intellekt və məlumat analitikası texnologiyalarından istifadə etməklə abituriyentlərə seçim prosesində dəstək göstərməyi hədəfləyir.",
          "AbituriyentX's main goal is to make the education and career planning process in Azerbaijan more accessible, personalized, and data-driven. Using artificial intelligence and data analytics technologies, the platform aims to support applicants throughout the decision-making process.",
          "Основная цель AbituriyentX — сделать процесс планирования образования и карьеры в Азербайджане более доступным, персонализированным и основанным на данных. Используя технологии искусственного интеллекта и анализа данных, платформа нацелена на поддержку абитуриентов в процессе выбора.",
        ),
      },
      {
        type: "heading",
        text: tr("Uzunmüddətli inkişaf perspektivi", "Long-term development outlook", "Долгосрочная перспектива развития"),
      },
      {
        type: "paragraph",
        text: tr(
          "Layihənin gələcək mərhələlərində mobil tətbiqin hazırlanması, beynəlxalq universitetlər üzrə tövsiyə sisteminin yaradılması, genişləndirilmiş AI mentor xidmətləri və təhsil müəssisələri ilə əməkdaşlıqların qurulması nəzərdə tutulur.",
          "Future stages of the project include developing a mobile app, creating a recommendation system for international universities, expanding AI mentor services, and establishing partnerships with educational institutions.",
          "На будущих этапах проекта предусмотрены разработка мобильного приложения, создание системы рекомендаций по зарубежным университетам, расширение услуг AI-ментора и налаживание сотрудничества с учебными заведениями.",
        ),
      },
      {
        type: "paragraph",
        text: tr(
          "AbituriyentX — düzgün təhsil seçimi, daha aydın karyera istiqaməti və daha məlumatlı gələcək üçün AI texnologiyalarının tətbiqi.",
          "AbituriyentX — applying AI technology for the right educational choice, a clearer career direction, and a more informed future.",
          "AbituriyentX — применение технологий ИИ для правильного выбора образования, более ясного карьерного направления и более осознанного будущего.",
        ),
      },
    ],
  },
];
