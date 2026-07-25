// Built-in French -> Arabic / English scientific & academic dictionary.
// Used as an offline fallback engine when no AI API key is configured,
// and to enrich/validate AI output.
export type DictEntry = {
  fr: string;
  ar: string;
  en: string;
  defAr: string;
  defFr: string;
  defEn: string;
};

export const ACADEMIC_DICTIONARY: DictEntry[] = [
  { fr: "cellule", ar: "خلية", en: "cell", defAr: "الوحدة البنائية والوظيفية الأساسية لكل الكائنات الحية", defFr: "Unité structurale et fonctionnelle de base de tout être vivant", defEn: "The basic structural and functional unit of all living organisms" },
  { fr: "noyau", ar: "نواة", en: "nucleus", defAr: "الجزء المركزي من الخلية الذي يحتوي على المادة الوراثية", defFr: "Partie centrale de la cellule contenant le matériel génétique", defEn: "The central part of the cell containing genetic material" },
  { fr: "tissu", ar: "نسيج", en: "tissue", defAr: "مجموعة خلايا متشابهة تؤدي وظيفة مشتركة", defFr: "Groupe de cellules similaires assurant une fonction commune", defEn: "A group of similar cells performing a shared function" },
  { fr: "organe", ar: "عضو", en: "organ", defAr: "بنية مكونة من عدة أنسجة تؤدي وظيفة محددة", defFr: "Structure composée de plusieurs tissus assurant une fonction précise", defEn: "A structure made of several tissues performing a specific function" },
  { fr: "système circulatoire", ar: "الجهاز الدوراني", en: "circulatory system", defAr: "الجهاز المسؤول عن نقل الدم والمغذيات في الجسم", defFr: "Système responsable du transport du sang et des nutriments dans le corps", defEn: "The system responsible for transporting blood and nutrients in the body" },
  { fr: "artère", ar: "شريان", en: "artery", defAr: "وعاء دموي ينقل الدم من القلب إلى الأعضاء", defFr: "Vaisseau sanguin transportant le sang du cœur vers les organes", defEn: "A blood vessel carrying blood from the heart to the organs" },
  { fr: "veine", ar: "وريد", en: "vein", defAr: "وعاء دموي يعيد الدم إلى القلب", defFr: "Vaisseau sanguin ramenant le sang vers le cœur", defEn: "A blood vessel returning blood to the heart" },
  { fr: "métabolisme", ar: "الأيض", en: "metabolism", defAr: "مجموع التفاعلات الكيميائية داخل الكائن الحي", defFr: "Ensemble des réactions chimiques au sein de l'organisme", defEn: "The set of chemical reactions occurring within an organism" },
  { fr: "protéine", ar: "بروتين", en: "protein", defAr: "جزيء كبير مكوّن من أحماض أمينية له وظائف بنيوية ووظيفية", defFr: "Grosse molécule composée d'acides aminés ayant des fonctions structurales et fonctionnelles", defEn: "A large molecule made of amino acids with structural and functional roles" },
  { fr: "enzyme", ar: "إنزيم", en: "enzyme", defAr: "بروتين يسرّع التفاعلات الكيميائية داخل الجسم", defFr: "Protéine qui accélère les réactions chimiques dans le corps", defEn: "A protein that speeds up chemical reactions in the body" },
  { fr: "molécule", ar: "جزيء", en: "molecule", defAr: "أصغر وحدة من مادة تحتفظ بخصائصها الكيميائية", defFr: "Plus petite unité d'une substance conservant ses propriétés chimiques", defEn: "The smallest unit of a substance retaining its chemical properties" },
  { fr: "atome", ar: "ذرة", en: "atom", defAr: "أصغر وحدة بنائية للمادة", defFr: "Plus petite unité constitutive de la matière", defEn: "The smallest building unit of matter" },
  { fr: "énergie", ar: "طاقة", en: "energy", defAr: "القدرة على إنجاز شغل أو إحداث تغيير", defFr: "Capacité à produire un travail ou un changement", defEn: "The capacity to do work or produce change" },
  { fr: "force", ar: "قوة", en: "force", defAr: "تأثير يغيّر حركة أو شكل جسم", defFr: "Action qui modifie le mouvement ou la forme d'un corps", defEn: "An influence that changes the motion or shape of a body" },
  { fr: "vitesse", ar: "سرعة", en: "velocity", defAr: "مقدار المسافة المقطوعة في وحدة الزمن", defFr: "Distance parcourue par unité de temps", defEn: "The distance covered per unit of time" },
  { fr: "accélération", ar: "تسارع", en: "acceleration", defAr: "معدل تغيّر السرعة بمرور الزمن", defFr: "Taux de variation de la vitesse dans le temps", defEn: "The rate of change of velocity over time" },
  { fr: "circuit électrique", ar: "دارة كهربائية", en: "electric circuit", defAr: "مسار مغلق يمرّ عبره التيار الكهربائي", defFr: "Chemin fermé parcouru par le courant électrique", defEn: "A closed path through which electric current flows" },
  { fr: "tension", ar: "توتر كهربائي / فرق الجهد", en: "voltage", defAr: "فرق الجهد بين نقطتين في دارة كهربائية", defFr: "Différence de potentiel entre deux points d'un circuit", defEn: "The potential difference between two points in a circuit" },
  { fr: "résistance", ar: "مقاومة", en: "resistance", defAr: "خاصية تعيق مرور التيار الكهربائي", defFr: "Propriété qui s'oppose au passage du courant électrique", defEn: "A property that opposes the flow of electric current" },
  { fr: "courant électrique", ar: "تيار كهربائي", en: "electric current", defAr: "تدفق الشحنات الكهربائية عبر موصل", defFr: "Flux de charges électriques à travers un conducteur", defEn: "The flow of electric charge through a conductor" },
  { fr: "fonction", ar: "دالة", en: "function", defAr: "علاقة رياضية تربط كل عنصر من مجموعة بعنصر واحد من مجموعة أخرى", defFr: "Relation mathématique associant à chaque élément un unique élément d'un autre ensemble", defEn: "A mathematical relation associating each input with exactly one output" },
  { fr: "dérivée", ar: "مشتقة", en: "derivative", defAr: "معدل التغير اللحظي لدالة ما", defFr: "Taux de variation instantané d'une fonction", defEn: "The instantaneous rate of change of a function" },
  { fr: "intégrale", ar: "تكامل", en: "integral", defAr: "عملية رياضية لحساب المساحة تحت منحنى دالة", defFr: "Opération mathématique permettant de calculer l'aire sous une courbe", defEn: "A mathematical operation to compute the area under a curve" },
  { fr: "équation", ar: "معادلة", en: "equation", defAr: "عبارة رياضية تتضمن تساوي طرفين", defFr: "Expression mathématique exprimant l'égalité entre deux termes", defEn: "A mathematical statement asserting the equality of two expressions" },
  { fr: "contrat", ar: "عقد", en: "contract", defAr: "اتفاق قانوني ملزم بين طرفين أو أكثر", defFr: "Accord juridique contraignant entre deux parties ou plus", defEn: "A legally binding agreement between two or more parties" },
  { fr: "responsabilité civile", ar: "المسؤولية المدنية", en: "civil liability", defAr: "الالتزام القانوني بتعويض الضرر الناتج عن فعل شخصي", defFr: "Obligation légale de réparer un dommage causé à autrui", defEn: "The legal obligation to compensate for harm caused to another" },
  { fr: "jurisprudence", ar: "الاجتهاد القضائي", en: "case law", defAr: "مجموع الأحكام القضائية المستقر عليها في مسألة معينة", defFr: "Ensemble des décisions de justice rendues sur une question donnée", defEn: "The body of judicial decisions established on a given matter" },
  { fr: "inflation", ar: "التضخم", en: "inflation", defAr: "ارتفاع عام ومستمر في مستوى الأسعار", defFr: "Hausse générale et durable des prix", defEn: "A general and sustained rise in the price level" },
  { fr: "offre et demande", ar: "العرض والطلب", en: "supply and demand", defAr: "قانون اقتصادي يحدد السعر عبر التوازن بين الكمية المعروضة والمطلوبة", defFr: "Loi économique déterminant le prix par l'équilibre entre quantité offerte et demandée", defEn: "An economic law determining price through the balance of supply and demand" },
  { fr: "algorithme", ar: "خوارزمية", en: "algorithm", defAr: "سلسلة خطوات منطقية محددة لحل مشكلة", defFr: "Suite d'étapes logiques définies pour résoudre un problème", defEn: "A defined sequence of logical steps to solve a problem" },
  { fr: "base de données", ar: "قاعدة بيانات", en: "database", defAr: "مجموعة منظمة من البيانات يمكن الوصول إليها إلكترونياً", defFr: "Ensemble organisé de données accessibles électroniquement", defEn: "An organized collection of data accessible electronically" },
  { fr: "variable", ar: "متغيّر", en: "variable", defAr: "رمز يمثل قيمة قابلة للتغيير", defFr: "Symbole représentant une valeur susceptible de changer", defEn: "A symbol representing a value that can change" },
  { fr: "bactérie", ar: "بكتيريا", en: "bacterium", defAr: "كائن حي دقيق وحيد الخلية بلا نواة محددة", defFr: "Micro-organisme unicellulaire sans noyau différencié", defEn: "A single-celled microorganism without a defined nucleus" },
  { fr: "virus", ar: "فيروس", en: "virus", defAr: "كائن دقيق يحتاج خلية مضيفة للتكاثر", defFr: "Agent microscopique nécessitant une cellule hôte pour se répliquer", defEn: "A microscopic agent that needs a host cell to replicate" },
  { fr: "diagnostic", ar: "تشخيص", en: "diagnosis", defAr: "تحديد طبيعة المرض بناءً على الأعراض والفحوصات", defFr: "Identification de la nature d'une maladie à partir des symptômes et examens", defEn: "The identification of a disease based on symptoms and tests" },
  { fr: "symptôme", ar: "عرض (مرضي)", en: "symptom", defAr: "علامة تدل على وجود مرض", defFr: "Signe révélant la présence d'une maladie", defEn: "A sign indicating the presence of a disease" },
  { fr: "thérapie", ar: "علاج", en: "therapy", defAr: "مجموع الوسائل المستخدمة لمعالجة مرض", defFr: "Ensemble des moyens utilisés pour traiter une maladie", defEn: "The set of means used to treat a disease" },
  { fr: "hypothèse", ar: "فرضية", en: "hypothesis", defAr: "افتراض مبدئي قابل للاختبار العلمي", defFr: "Supposition initiale pouvant être testée scientifiquement", defEn: "An initial assumption that can be scientifically tested" },
  { fr: "expérience", ar: "تجربة", en: "experiment", defAr: "إجراء عملي لاختبار فرضية علمية", defFr: "Procédure pratique visant à tester une hypothèse scientifique", defEn: "A practical procedure to test a scientific hypothesis" },
  { fr: "photosynthèse", ar: "التركيب الضوئي", en: "photosynthesis", defAr: "عملية تحويل النباتات للطاقة الضوئية إلى طاقة كيميائية", defFr: "Processus par lequel les plantes convertissent l'énergie lumineuse en énergie chimique", defEn: "The process by which plants convert light energy into chemical energy" },
  { fr: "génétique", ar: "علم الوراثة", en: "genetics", defAr: "العلم الذي يدرس الوراثة وانتقال الصفات", defFr: "Science étudiant l'hérédité et la transmission des caractères", defEn: "The science studying heredity and the transmission of traits" },
  { fr: "chromosome", ar: "صبغي (كروموسوم)", en: "chromosome", defAr: "بنية تحتوي على الحمض النووي داخل نواة الخلية", defFr: "Structure contenant l'ADN à l'intérieur du noyau cellulaire", defEn: "A structure containing DNA within the cell nucleus" },
  { fr: "ADN", ar: "الحمض النووي (DNA)", en: "DNA", defAr: "الجزيء الحامل للمعلومة الوراثية في الكائنات الحية", defFr: "Molécule porteuse de l'information génétique des êtres vivants", defEn: "The molecule carrying genetic information in living organisms" },
  { fr: "pression artérielle", ar: "ضغط الدم", en: "blood pressure", defAr: "القوة التي يمارسها الدم على جدران الأوعية الدموية", defFr: "Force exercée par le sang sur les parois des vaisseaux sanguins", defEn: "The force exerted by blood against the walls of blood vessels" },
  { fr: "anatomie", ar: "التشريح", en: "anatomy", defAr: "علم دراسة بنية الكائنات الحية", defFr: "Science étudiant la structure des organismes vivants", defEn: "The science studying the structure of living organisms" },
  { fr: "physiologie", ar: "علم وظائف الأعضاء", en: "physiology", defAr: "علم دراسة وظائف أعضاء الكائنات الحية", defFr: "Science étudiant le fonctionnement des organes des êtres vivants", defEn: "The science studying the functioning of organs in living organisms" },
  { fr: "molaire", ar: "مولاري / مول", en: "molar", defAr: "وحدة قياس تتعلق بعدد المولات في الكيمياء", defFr: "Unité relative au nombre de moles en chimie", defEn: "A unit related to the number of moles in chemistry" },
  { fr: "réaction chimique", ar: "تفاعل كيميائي", en: "chemical reaction", defAr: "عملية تتحول فيها مواد إلى مواد أخرى جديدة", defFr: "Processus transformant des substances en de nouvelles substances", defEn: "A process transforming substances into new substances" },
  { fr: "catalyseur", ar: "عامل حفاز", en: "catalyst", defAr: "مادة تسرّع تفاعلاً كيميائياً دون أن تُستهلك", defFr: "Substance qui accélère une réaction chimique sans être consommée", defEn: "A substance that speeds up a chemical reaction without being consumed" },
  { fr: "constitution", ar: "الدستور", en: "constitution", defAr: "القانون الأسمى الذي ينظم سلطات الدولة وحقوق الأفراد", defFr: "Loi suprême organisant les pouvoirs de l'État et les droits des citoyens", defEn: "The supreme law organizing state powers and citizens' rights" },
];

export function findDictionaryTerm(word: string): DictEntry | undefined {
  const normalized = word.trim().toLowerCase();
  return ACADEMIC_DICTIONARY.find((e) => e.fr.toLowerCase() === normalized);
}
