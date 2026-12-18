const rows = `calc|Calculator|Calculatrice|الحاسبة
tools|Math tools|Outils mathématiques|أدوات رياضية
quad|Quadratic|Équation du second degré|معادلة تربيعية
stats|Statistics|Statistiques|الإحصاء
table|Table|Tableau|جدول القيم
data|Numbers separated by spaces|Nombres séparés par des espaces|أعداد مفصولة بمسافات
mean|Mean|Moyenne|المتوسط
median|Median|Médiane|الوسيط
sum|Sum|Somme|المجموع
deviation|Population standard deviation|Écart type de la population|الانحراف المعياري للمجتمع
step|Step|Pas|الخطوة
start|Start|Début|البداية
graph|Graph|Graphique|الرسم البياني
history|History|Historique|السجل
theme|Switch theme|Changer de thème|تغيير المظهر
language|Language|Langue|اللغة
install|Install|Installer|تثبيت
guide|After the first online visit, use your browser menu to install Lulu. On iPhone, use Share → Add to Home Screen.|Après la première visite en ligne, installez Lulu depuis le menu du navigateur. Sur iPhone, choisissez Partager → Sur l’écran d’accueil.|بعد الزيارة الأولى عبر الإنترنت، ثبّت لولو من قائمة المتصفح. على آيفون اختر مشاركة ثم إضافة إلى الشاشة الرئيسية.
close|Close|Fermer|إغلاق
clear|Clear history|Effacer l’historique|مسح السجل
empty|Your calculations will appear here.|Vos calculs apparaîtront ici.|ستظهر حساباتك هنا.
formula|Expression|Expression|العبارة
domain|Outside the real domain or too large|Hors du domaine réel ou trop grand|خارج مجال الأعداد الحقيقية أو عدد كبير جدًا
syntax|Check the expression|Vérifiez la formule|تحقق من العبارة
bracket|Choose endpoints with opposite signs|Choisissez des valeurs de signes opposés|اختر طرفين بقيمتين مختلفتي الإشارة
plot|Plot|Tracer|ارسم
more|More|Plus|المزيد
back|Delete digit|Effacer un caractère|حذف رمز
add|Add function|Ajouter une fonction|إضافة دالة
remove|Remove|Supprimer|حذف
visible|Show or hide|Afficher ou masquer|إظهار أو إخفاء
in|Zoom in|Agrandir|تكبير
out|Zoom out|Réduire|تصغير
reset|Reset view|Recentrer|إعادة ضبط العرض
export|Save PNG|Enregistrer en PNG|حفظ بصيغة PNG
analysis|Analyze|Analyser|تحليل
value|Value|Valeur|القيمة
slope|Derivative|Dérivée|المشتقة
area|Integral|Intégrale|التكامل
root|Root|Racine|الجذر
compute|Calculate|Calculer|احسب
approx|Numerical approximation|Approximation numérique|تقريب عددي
limit|Six functions maximum|Six fonctions maximum|ست دوال كحد أقصى
trace|Drag to pan · Tap to trace|Glissez pour déplacer · Touchez pour lire|اسحب للتحريك واضغط لقراءة القيم
help|Quick guide|Guide rapide|دليل سريع
tips|Use ^ for powers, * for multiplication and . for decimals. Use parentheses around function arguments. % divides by 100. Plot expressions containing x. RAD and DEG affect both panels.|Utilisez ^ pour les puissances, * pour multiplier et le point pour les décimales. Mettez les arguments entre parenthèses. % divise par 100. Tracez les expressions en x. RAD et DEG agissent sur les deux panneaux.|استخدم ^ للأسس و * للضرب والنقطة للأعداد العشرية. ضع مدخلات الدالة بين قوسين. النسبة المئوية تقسم على 100. ارسم العبارات التي تحتوي على x. يؤثر وضع الزاوية على اللوحتين.
mem|MS stores the answer. MR recalls it. MC clears memory.|MS mémorise le résultat. MR le rappelle. MC vide la mémoire.|يحفظ MS النتيجة ويسترجعها MR ويمسح MC الذاكرة.
copy|Copy result|Copier le résultat|نسخ النتيجة
copied|Copied|Copié|تم النسخ
function|Function|Fonction|الدالة
expand|Expand graph|Agrandir le graphique|توسيع الرسم
angle|Angle unit|Unité d’angle|وحدة الزاوية
offline|Offline|Hors ligne|دون اتصال`;
export const words = Object.fromEntries(
  rows.split("\n").map((row) => {
    const [key, en, fr, ar] = row.split("|");
    return [key, { en, fr, ar }];
  }),
);
