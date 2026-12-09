// Templates of Polish official letters. pl() = letter text, tr.ru/tr.uk = translation.
const D = s => s ? s.split("-").reverse().join(".") : "[data]";
const V = (v, k, ph) => (v[k] && String(v[k]).trim()) || `[${ph || k}]`;
const TODAY = () => new Date().toLocaleDateString("pl-PL");

function head(v, extra, to) {
  return `${V(v,"city","miejscowość")}, ${TODAY()}\n\n${V(v,"name","imię i nazwisko")}\n${V(v,"address","adres")}` +
    (extra ? `\n${extra}` : "") + `\n\n${to}\n\n`;
}
const SIGN = "\n\nZ poważaniem\n\n.............................\n(podpis)";

// common fields: name, address, city (added by app)
const TEMPLATES = [
{
  id: "najem", free: true, icon: "🏠",
  title: { ru: "Расторжение договора аренды", uk: "Розірвання договору оренди" },
  desc: { ru: "Уведомить арендодателя, что съезжаете", uk: "Повідомити орендодавця, що виїжджаєте" },
  fields: [
    { k: "landlord", ru: "Имя арендодателя", uk: "Ім'я орендодавця" },
    { k: "landlordAddr", ru: "Адрес арендодателя", uk: "Адреса орендодавця" },
    { k: "flat", ru: "Адрес квартиры", uk: "Адреса квартири" },
    { k: "contractDate", ru: "Дата договора", uk: "Дата договору", type: "date" },
    { k: "period", ru: "Срок уведомления", uk: "Термін повідомлення", type: "select",
      opts: ["1 miesiąc", "2 tygodnie", "3 miesiące"] },
  ],
  pl: v => head(v, "", `${V(v,"landlord","wynajmujący")}\n${V(v,"landlordAddr","adres wynajmującego")}`) +
    `WYPOWIEDZENIE UMOWY NAJMU\n\nNiniejszym wypowiadam umowę najmu lokalu mieszkalnego położonego pod adresem ${V(v,"flat","adres lokalu")}, zawartą w dniu ${D(v.contractDate)}, z zachowaniem ${V(v,"period","okres")} okresu wypowiedzenia, zgodnie z postanowieniami umowy.\n\nProszę o ustalenie terminu protokolarnego zdania lokalu oraz o zwrot kaucji zabezpieczającej po opróżnieniu lokalu, zgodnie z art. 6 ustawy o ochronie praw lokatorów.` + SIGN,
  tr: {
    ru: v => `РАСТОРЖЕНИЕ ДОГОВОРА АРЕНДЫ\n\nНастоящим расторгаю договор аренды квартиры по адресу ${V(v,"flat","адрес")}, заключённый ${D(v.contractDate)}, с соблюдением срока уведомления (${V(v,"period","срок")}), согласно договору.\n\nПрошу назначить дату передачи квартиры по акту и вернуть залог после освобождения квартиры, согласно ст. 6 закона о защите прав жильцов.\n\nС уважением, (подпись)`,
    uk: v => `РОЗІРВАННЯ ДОГОВОРУ ОРЕНДИ\n\nЦим розриваю договір оренди квартири за адресою ${V(v,"flat","адреса")}, укладений ${D(v.contractDate)}, з дотриманням терміну повідомлення (${V(v,"period","термін")}), згідно з договором.\n\nПрошу призначити дату передачі квартири за актом і повернути заставу після звільнення квартири, згідно зі ст. 6 закону про захист прав мешканців.\n\nЗ повагою, (підпис)`,
  },
  tips: {
    ru: ["Проверьте срок уведомления в своём договоре — он важнее закона.", "Отправьте заказным письмом (list polecony za potwierdzeniem odbioru) или вручите лично под подпись.", "Если договор najem okazjonalny на срок — досрочно расторгнуть можно только если это прописано в договоре."],
    uk: ["Перевірте термін повідомлення у своєму договорі — він важливіший за закон.", "Надішліть рекомендованим листом (list polecony za potwierdzeniem odbioru) або вручіть особисто під підпис.", "Якщо договір najem okazjonalny на строк — достроково розірвати можна лише якщо це прописано в договорі."],
  },
},
{
  id: "praca", free: true, icon: "💼",
  title: { ru: "Увольнение по собственному желанию", uk: "Звільнення за власним бажанням" },
  desc: { ru: "Расторжение umowa o pracę работником", uk: "Розірвання umowa o pracę працівником" },
  fields: [
    { k: "employer", ru: "Название работодателя", uk: "Назва роботодавця" },
    { k: "employerAddr", ru: "Адрес работодателя", uk: "Адреса роботодавця" },
    { k: "contractDate", ru: "Дата договора", uk: "Дата договору", type: "date" },
    { k: "period", ru: "Срок уведомления (стаж у этого работодателя)", uk: "Термін повідомлення (стаж у цього роботодавця)", type: "select",
      opts: ["2 tygodnie", "1 miesiąc", "3 miesiące"], hint: { ru: "до 6 мес — 2 недели; 6 мес–3 года — 1 месяц; от 3 лет — 3 месяца", uk: "до 6 міс — 2 тижні; 6 міс–3 роки — 1 місяць; від 3 років — 3 місяці" } },
    { k: "agree", ru: "Предложить уйти раньше по соглашению сторон", uk: "Запропонувати піти раніше за згодою сторін", type: "select", opts: ["nie", "tak"] },
  ],
  pl: v => head(v, "", `${V(v,"employer","pracodawca")}\n${V(v,"employerAddr","adres pracodawcy")}`) +
    `WYPOWIEDZENIE UMOWY O PRACĘ\n\nNiniejszym wypowiadam umowę o pracę zawartą w dniu ${D(v.contractDate)} pomiędzy mną a ${V(v,"employer","pracodawca")}, z zachowaniem ${V(v,"period","okres")} okresu wypowiedzenia, zgodnie z art. 36 Kodeksu pracy.` +
    (v.agree === "tak" ? `\n\nJednocześnie proponuję rozwiązanie umowy o pracę za porozumieniem stron z dniem ....................` : "") +
    `\n\nProszę o wydanie świadectwa pracy w dniu rozwiązania stosunku pracy.` + SIGN,
  tr: {
    ru: v => `РАСТОРЖЕНИЕ ТРУДОВОГО ДОГОВОРА\n\nНастоящим расторгаю трудовой договор от ${D(v.contractDate)} с ${V(v,"employer","работодатель")} с соблюдением срока уведомления (${V(v,"period","срок")}), согласно ст. 36 Трудового кодекса.` + (v.agree === "tak" ? `\n\nОдновременно предлагаю расторгнуть договор по соглашению сторон с даты ..........` : "") + `\n\nПрошу выдать świadectwo pracy (справку о работе) в день окончания трудовых отношений.\n\nС уважением, (подпись)`,
    uk: v => `РОЗІРВАННЯ ТРУДОВОГО ДОГОВОРУ\n\nЦим розриваю трудовий договір від ${D(v.contractDate)} з ${V(v,"employer","роботодавець")} з дотриманням терміну повідомлення (${V(v,"period","термін")}), згідно зі ст. 36 Трудового кодексу.` + (v.agree === "tak" ? `\n\nОдночасно пропоную розірвати договір за згодою сторін з дати ..........` : "") + `\n\nПрошу видати świadectwo pracy (довідку про роботу) в день закінчення трудових відносин.\n\nЗ повагою, (підпис)`,
  },
  tips: {
    ru: ["Срок, указанный в неделях, заканчивается в субботу, в месяцах — в последний день месяца.", "Сделайте 2 экземпляра: на вашем работодатель ставит дату получения и подпись.", "Для umowa zlecenie этот шаблон не подходит — там срок смотрите в договоре."],
    uk: ["Термін у тижнях закінчується в суботу, у місяцях — в останній день місяця.", "Зробіть 2 примірники: на вашому роботодавець ставить дату отримання та підпис.", "Для umowa zlecenie цей шаблон не підходить — там термін дивіться в договорі."],
  },
},
{
  id: "reklamacja", free: true, icon: "🛒",
  title: { ru: "Жалоба на товар (reklamacja)", uk: "Скарга на товар (reklamacja)" },
  desc: { ru: "Сломался или не соответствует договору", uk: "Зламався або не відповідає договору" },
  fields: [
    { k: "shop", ru: "Название магазина", uk: "Назва магазину" },
    { k: "shopAddr", ru: "Адрес магазина", uk: "Адреса магазину" },
    { k: "item", ru: "Товар (модель)", uk: "Товар (модель)" },
    { k: "buyDate", ru: "Дата покупки", uk: "Дата покупки", type: "date" },
    { k: "price", ru: "Цена, zł", uk: "Ціна, zł" },
    { k: "defect", ru: "Описание дефекта (по-польски, если можете)", uk: "Опис дефекту (польською, якщо можете)", type: "textarea" },
    { k: "demand", ru: "Требование", uk: "Вимога", type: "select", opts: ["wymiana na nowy", "naprawa", "obniżenie ceny", "odstąpienie od umowy i zwrot pieniędzy"] },
  ],
  pl: v => head(v, "", `${V(v,"shop","sprzedawca")}\n${V(v,"shopAddr","adres sprzedawcy")}`) +
    `REKLAMACJA – BRAK ZGODNOŚCI TOWARU Z UMOWĄ\n\nW dniu ${D(v.buyDate)} zakupiłem/am w Państwa sklepie towar: ${V(v,"item","nazwa towaru")} za cenę ${V(v,"price","kwota")} zł.\n\nTowar jest niezgodny z umową. Opis wady: ${V(v,"defect","opis wady")}\n\nNa podstawie art. 43d ustawy z dnia 30 maja 2014 r. o prawach konsumenta żądam: ${V(v,"demand","żądanie")}.\n\nProszę o ustosunkowanie się do reklamacji w terminie 14 dni. W załączeniu kopia dowodu zakupu.` + SIGN,
  tr: {
    ru: v => `ЖАЛОБА — НЕСООТВЕТСТВИЕ ТОВАРА ДОГОВОРУ\n\n${D(v.buyDate)} я купил(а) в вашем магазине товар: ${V(v,"item","товар")} за ${V(v,"price","сумма")} zł.\n\nТовар не соответствует договору. Описание дефекта: ${V(v,"defect","описание")}\n\nНа основании ст. 43d закона о правах потребителя требую: ${V(v,"demand","требование")}.\n\nПрошу ответить на жалобу в течение 14 дней. Прилагаю копию чека.\n\nС уважением, (подпись)`,
    uk: v => `СКАРГА — НЕВІДПОВІДНІСТЬ ТОВАРУ ДОГОВОРУ\n\n${D(v.buyDate)} я купив(ла) у вашому магазині товар: ${V(v,"item","товар")} за ${V(v,"price","сума")} zł.\n\nТовар не відповідає договору. Опис дефекту: ${V(v,"defect","опис")}\n\nНа підставі ст. 43d закону про права споживача вимагаю: ${V(v,"demand","вимога")}.\n\nПрошу відповісти на скаргу протягом 14 днів. Додаю копію чека.\n\nЗ повагою, (підпис)`,
  },
  tips: {
    ru: ["Права действуют 2 года с момента получения товара.", "Если магазин не ответит за 14 дней — жалоба считается принятой.", "Сначала обычно требуют ремонт или замену; возврат денег — если магазин отказал или дефект существенный.", "Чек не обязателен: подойдёт выписка из банка."],
    uk: ["Права діють 2 роки з моменту отримання товару.", "Якщо магазин не відповість за 14 днів — скарга вважається прийнятою.", "Спочатку зазвичай вимагають ремонт або заміну; повернення грошей — якщо магазин відмовив або дефект суттєвий.", "Чек не обов'язковий: підійде виписка з банку."],
  },
},
{
  id: "ponaglenie", free: false, icon: "⏳",
  title: { ru: "Ускорить дело в ужонде (ponaglenie)", uk: "Прискорити справу в ужонді (ponaglenie)" },
  desc: { ru: "Карта побыту или другое дело слишком долго лежит", uk: "Карта побиту чи інша справа занадто довго лежить" },
  fields: [
    { k: "office", ru: "Орган, где лежит дело (напр. Mazowiecki Urząd Wojewódzki)", uk: "Орган, де лежить справа (напр. Mazowiecki Urząd Wojewódzki)" },
    { k: "higher", ru: "Вышестоящий орган", uk: "Вищий орган", type: "select", opts: ["Szef Urzędu do Spraw Cudzoziemców", "Samorządowe Kolegium Odwoławcze", "Dyrektor Izby Administracji Skarbowej"] },
    { k: "caseNo", ru: "Номер дела (sygnatura)", uk: "Номер справи (sygnatura)" },
    { k: "subject", ru: "Чего касается (напр. zezwolenie na pobyt czasowy i pracę)", uk: "Чого стосується (напр. zezwolenie na pobyt czasowy i pracę)" },
    { k: "filed", ru: "Дата подачи заявления", uk: "Дата подання заяви", type: "date" },
  ],
  pl: v => head(v, `Sygnatura sprawy: ${V(v,"caseNo","sygnatura")}`, `${V(v,"higher","organ wyższego stopnia")}\nza pośrednictwem:\n${V(v,"office","organ prowadzący sprawę")}`) +
    `PONAGLENIE\n\nNa podstawie art. 37 § 1 Kodeksu postępowania administracyjnego wnoszę ponaglenie w związku z niezałatwieniem w terminie sprawy dotyczącej: ${V(v,"subject","przedmiot sprawy")}, wszczętej na mój wniosek złożony w dniu ${D(v.filed)}.\n\nUZASADNIENIE\n\nZgodnie z art. 35 k.p.a. sprawa powinna zostać załatwiona bez zbędnej zwłoki. Mimo upływu terminu organ nie wydał decyzji ani nie wskazał nowego terminu załatwienia sprawy w sposób przewidziany w art. 36 k.p.a.\n\nWnoszę o stwierdzenie, że organ dopuścił się bezczynności, oraz o zobowiązanie organu do załatwienia sprawy w wyznaczonym terminie.` + SIGN,
  tr: {
    ru: v => `PONAGLENIE (ТРЕБОВАНИЕ УСКОРИТЬ)\n\nНа основании ст. 37 § 1 Административно-процессуального кодекса подаю ponaglenie в связи с нерассмотрением в срок дела: ${V(v,"subject","предмет")}, начатого по моему заявлению от ${D(v.filed)}.\n\nОБОСНОВАНИЕ\n\nСогласно ст. 35 k.p.a. дело должно быть решено без лишнего промедления. Несмотря на истечение срока, орган не вынес решения и не назначил новый срок в порядке ст. 36 k.p.a.\n\nПрошу признать бездействие органа и обязать его решить дело в установленный срок.\n\nС уважением, (подпись)`,
    uk: v => `PONAGLENIE (ВИМОГА ПРИСКОРИТИ)\n\nНа підставі ст. 37 § 1 Адміністративно-процесуального кодексу подаю ponaglenie у зв'язку з нерозглядом у строк справи: ${V(v,"subject","предмет")}, розпочатої за моєю заявою від ${D(v.filed)}.\n\nОБҐРУНТУВАННЯ\n\nЗгідно зі ст. 35 k.p.a. справа має бути вирішена без зайвого зволікання. Незважаючи на сплив строку, орган не виніс рішення і не призначив новий строк у порядку ст. 36 k.p.a.\n\nПрошу визнати бездіяльність органу та зобов'язати його вирішити справу у встановлений строк.\n\nЗ повагою, (підпис)`,
  },
  tips: {
    ru: ["Подаётся ЧЕРЕЗ орган, где лежит дело (адрес — воеводство), а адресуется вышестоящему органу.", "Для карты побыту вышестоящий орган — Szef Urzędu do Spraw Cudzoziemców.", "Бесплатно. Сохраните копию с печатью о получении.", "Если ponaglenie не помогло — можно подать жалобу в административный суд (WSA)."],
    uk: ["Подається ЧЕРЕЗ орган, де лежить справа (адреса — воєводство), а адресується вищому органу.", "Для карти побиту вищий орган — Szef Urzędu do Spraw Cudzoziemców.", "Безкоштовно. Збережіть копію з печаткою про отримання.", "Якщо ponaglenie не допомогло — можна подати скаргу до адміністративного суду (WSA)."],
  },
},
{
  id: "odwolanie", free: false, icon: "⚖️",
  title: { ru: "Обжалование решения (odwołanie)", uk: "Оскарження рішення (odwołanie)" },
  desc: { ru: "Отказ в карте побыту, пособии и т.п.", uk: "Відмова в карті побиту, допомозі тощо" },
  fields: [
    { k: "office", ru: "Орган, который вынес решение", uk: "Орган, який виніс рішення" },
    { k: "higher", ru: "Вышестоящий орган", uk: "Вищий орган", type: "select", opts: ["Szef Urzędu do Spraw Cudzoziemców", "Samorządowe Kolegium Odwoławcze", "Dyrektor Izby Administracji Skarbowej", "wojewoda"] },
    { k: "decNo", ru: "Номер решения", uk: "Номер рішення" },
    { k: "decDate", ru: "Дата решения", uk: "Дата рішення", type: "date" },
    { k: "reasons", ru: "Почему не согласны (факты, документы)", uk: "Чому не згодні (факти, документи)", type: "textarea" },
  ],
  pl: v => head(v, "", `${V(v,"higher","organ odwoławczy")}\nza pośrednictwem:\n${V(v,"office","organ, który wydał decyzję")}`) +
    `ODWOŁANIE\nod decyzji nr ${V(v,"decNo","numer decyzji")} z dnia ${D(v.decDate)}\n\nNa podstawie art. 127 § 1 i art. 129 Kodeksu postępowania administracyjnego wnoszę odwołanie od powyższej decyzji w całości.\n\nZaskarżonej decyzji zarzucam naruszenie art. 7, 77 § 1 i 80 k.p.a. poprzez niewyjaśnienie wszystkich okoliczności sprawy oraz błędną ocenę zebranego materiału.\n\nWnoszę o uchylenie zaskarżonej decyzji w całości i orzeczenie co do istoty sprawy zgodnie z moim wnioskiem, ewentualnie o przekazanie sprawy do ponownego rozpatrzenia.\n\nUZASADNIENIE\n\n${V(v,"reasons","uzasadnienie")}` + SIGN,
  tr: {
    ru: v => `ОБЖАЛОВАНИЕ\nрешения № ${V(v,"decNo","номер")} от ${D(v.decDate)}\n\nНа основании ст. 127 § 1 и ст. 129 Административно-процессуального кодекса обжалую указанное решение полностью.\n\nОбвиняю решение в нарушении ст. 7, 77 § 1 и 80 k.p.a.: не выяснены все обстоятельства дела, собранные материалы оценены неверно.\n\nПрошу отменить решение полностью и решить дело по существу согласно моему заявлению, либо передать дело на повторное рассмотрение.\n\nОБОСНОВАНИЕ\n\n${V(v,"reasons","обоснование")}\n\nС уважением, (подпись)`,
    uk: v => `ОСКАРЖЕННЯ\nрішення № ${V(v,"decNo","номер")} від ${D(v.decDate)}\n\nНа підставі ст. 127 § 1 і ст. 129 Адміністративно-процесуального кодексу оскаржую зазначене рішення повністю.\n\nЗакидаю рішенню порушення ст. 7, 77 § 1 і 80 k.p.a.: не з'ясовано всіх обставин справи, зібрані матеріали оцінено неправильно.\n\nПрошу скасувати рішення повністю і вирішити справу по суті згідно з моєю заявою, або передати справу на повторний розгляд.\n\nОБҐРУНТУВАННЯ\n\n${V(v,"reasons","обґрунтування")}\n\nЗ повагою, (підпис)`,
  },
  tips: {
    ru: ["СРОК: 14 дней со дня получения решения (для некоторых дел — 7 дней, смотрите pouczenie в конце решения).", "Подаётся через орган, который вынес решение.", "Обоснование пишите по-польски; приложите документы, которых не хватало.", "При высоких ставках (депортация, отказ в карте) лучше показать юристу — во многих городах есть бесплатная помощь."],
    uk: ["СТРОК: 14 днів від дня отримання рішення (для деяких справ — 7 днів, дивіться pouczenie в кінці рішення).", "Подається через орган, який виніс рішення.", "Обґрунтування пишіть польською; додайте документи, яких бракувало.", "При високих ставках (депортація, відмова в карті) краще показати юристу — у багатьох містах є безкоштовна допомога."],
  },
},
{
  id: "kaucja", free: false, icon: "💰",
  title: { ru: "Требование вернуть залог (kaucja)", uk: "Вимога повернути заставу (kaucja)" },
  desc: { ru: "Арендодатель не возвращает депозит", uk: "Орендодавець не повертає депозит" },
  fields: [
    { k: "landlord", ru: "Имя арендодателя", uk: "Ім'я орендодавця" },
    { k: "landlordAddr", ru: "Адрес арендодателя", uk: "Адреса орендодавця" },
    { k: "flat", ru: "Адрес квартиры", uk: "Адреса квартири" },
    { k: "amount", ru: "Сумма залога, zł", uk: "Сума застави, zł" },
    { k: "leftDate", ru: "Дата сдачи квартиры", uk: "Дата здачі квартири", type: "date" },
    { k: "account", ru: "Номер счёта для возврата", uk: "Номер рахунку для повернення" },
  ],
  pl: v => head(v, "", `${V(v,"landlord","wynajmujący")}\n${V(v,"landlordAddr","adres wynajmującego")}`) +
    `PRZEDSĄDOWE WEZWANIE DO ZAPŁATY\n\nWzywam do zwrotu kaucji zabezpieczającej w kwocie ${V(v,"amount","kwota")} zł, wpłaconej w związku z najmem lokalu położonego pod adresem ${V(v,"flat","adres lokalu")}.\n\nLokal został opróżniony i wydany w dniu ${D(v.leftDate)}. Zgodnie z art. 6 ust. 4 ustawy o ochronie praw lokatorów kaucja podlega zwrotowi w ciągu miesiąca od dnia opróżnienia lokalu, po potrąceniu ewentualnych należności z tytułu najmu.\n\nProszę o przelew kwoty ${V(v,"amount","kwota")} zł na rachunek nr ${V(v,"account","numer rachunku")} w terminie 7 dni od otrzymania niniejszego wezwania. W przypadku braku zapłaty sprawa zostanie skierowana na drogę postępowania sądowego, co narazi Pana/Panią na dodatkowe koszty.` + SIGN,
  tr: {
    ru: v => `ДОСУДЕБНОЕ ТРЕБОВАНИЕ ОБ ОПЛАТЕ\n\nТребую вернуть залог в размере ${V(v,"amount","сумма")} zł, внесённый за аренду квартиры по адресу ${V(v,"flat","адрес")}.\n\nКвартира освобождена и передана ${D(v.leftDate)}. Согласно ст. 6 п. 4 закона о защите прав жильцов залог возвращается в течение месяца со дня освобождения квартиры, за вычетом возможных долгов по аренде.\n\nПрошу перевести ${V(v,"amount","сумма")} zł на счёт № ${V(v,"account","счёт")} в течение 7 дней с получения этого требования. Иначе дело будет передано в суд, что повлечёт для вас дополнительные расходы.\n\nС уважением, (подпись)`,
    uk: v => `ДОСУДОВА ВИМОГА ПРО ОПЛАТУ\n\nВимагаю повернути заставу в розмірі ${V(v,"amount","сума")} zł, внесену за оренду квартири за адресою ${V(v,"flat","адреса")}.\n\nКвартиру звільнено і передано ${D(v.leftDate)}. Згідно зі ст. 6 п. 4 закону про захист прав мешканців застава повертається протягом місяця з дня звільнення квартири, за вирахуванням можливих боргів з оренди.\n\nПрошу перерахувати ${V(v,"amount","сума")} zł на рахунок № ${V(v,"account","рахунок")} протягом 7 днів з отримання цієї вимоги. Інакше справу буде передано до суду, що спричинить для вас додаткові витрати.\n\nЗ повагою, (підпис)`,
  },
  tips: {
    ru: ["Отправляйте после истечения месяца со дня сдачи квартиры.", "Пошлите заказным письмом и сохраните квитанцию — она понадобится в суде.", "Арендодатель может удержать только реальные долги (неоплаченные счета, ущерб сверх нормального износа).", "Суд по маленьким суммам — упрощённое производство, пошлина от 30 zł."],
    uk: ["Надсилайте після спливу місяця з дня здачі квартири.", "Надішліть рекомендованим листом і збережіть квитанцію — вона знадобиться в суді.", "Орендодавець може утримати лише реальні борги (неоплачені рахунки, шкоду понад звичайне зношення).", "Суд у малих сумах — спрощене провадження, мито від 30 zł."],
  },
},
{
  id: "raty", free: false, icon: "📆",
  title: { ru: "Рассрочка долга ZUS / налоговой", uk: "Розстрочка боргу ZUS / податкової" },
  desc: { ru: "Не можете заплатить сразу", uk: "Не можете заплатити одразу" },
  fields: [
    { k: "institution", ru: "Куда", uk: "Куди", type: "select", opts: ["ZUS", "Urząd Skarbowy"] },
    { k: "officeName", ru: "Отделение (напр. ZUS Oddział w Krakowie / Urząd Skarbowy Kraków-Krowodrza)", uk: "Відділення (напр. ZUS Oddział w Krakowie / Urząd Skarbowy Kraków-Krowodrza)" },
    { k: "idNo", ru: "PESEL / NIP", uk: "PESEL / NIP" },
    { k: "debt", ru: "За что долг (напр. składki za 01–03.2026 / PIT za 2025)", uk: "За що борг (напр. składki za 01–03.2026 / PIT za 2025)" },
    { k: "amount", ru: "Сумма, zł", uk: "Сума, zł" },
    { k: "count", ru: "Количество платежей", uk: "Кількість платежів" },
    { k: "why", ru: "Причина (потеря работы, болезнь…)", uk: "Причина (втрата роботи, хвороба…)", type: "textarea" },
  ],
  pl: v => {
    const zus = v.institution !== "Urząd Skarbowy";
    return head(v, `PESEL/NIP: ${V(v,"idNo","PESEL/NIP")}`, V(v,"officeName", zus ? "Zakład Ubezpieczeń Społecznych, Oddział w ..." : "Naczelnik Urzędu Skarbowego w ...")) +
    `WNIOSEK O ROZŁOŻENIE ZALEGŁOŚCI NA RATY\n\nNa podstawie ${zus ? "art. 29 ustawy z dnia 13 października 1998 r. o systemie ubezpieczeń społecznych" : "art. 67a § 1 pkt 2 ustawy – Ordynacja podatkowa"} wnoszę o ${zus ? "zawarcie umowy o rozłożenie na raty należności" : "rozłożenie na raty zaległości podatkowej"} z tytułu: ${V(v,"debt","tytuł zaległości")} w łącznej kwocie ${V(v,"amount","kwota")} zł, na ${V(v,"count","liczba")} miesięcznych rat.\n\nUZASADNIENIE\n\n${V(v,"why","uzasadnienie")}\n\nObecna sytuacja finansowa nie pozwala mi na jednorazową spłatę całej kwoty, jednak deklaruję regularną spłatę w ratach. Jednorazowe ściągnięcie należności spowodowałoby dla mnie poważne trudności w zaspokojeniu podstawowych potrzeb życiowych.` + SIGN;
  },
  tr: {
    ru: v => `ЗАЯВЛЕНИЕ О РАССРОЧКЕ ДОЛГА\n\nНа основании ${v.institution === "Urząd Skarbowy" ? "ст. 67a § 1 п. 2 Налогового кодекса прошу разложить на платежи налоговую задолженность" : "ст. 29 закона о системе социального страхования прошу заключить договор о рассрочке задолженности"} по: ${V(v,"debt","долг")} на общую сумму ${V(v,"amount","сумма")} zł, на ${V(v,"count","кол-во")} ежемесячных платежей.\n\nОБОСНОВАНИЕ\n\n${V(v,"why","причина")}\n\nТекущее финансовое положение не позволяет оплатить всю сумму сразу, но обязуюсь регулярно платить частями. Единовременное взыскание создало бы мне серьёзные трудности с удовлетворением базовых жизненных потребностей.\n\nС уважением, (подпись)`,
    uk: v => `ЗАЯВА ПРО РОЗСТРОЧКУ БОРГУ\n\nНа підставі ${v.institution === "Urząd Skarbowy" ? "ст. 67a § 1 п. 2 Податкового кодексу прошу розкласти на платежі податкову заборгованість" : "ст. 29 закону про систему соціального страхування прошу укласти договір про розстрочку заборгованості"} за: ${V(v,"debt","борг")} на загальну суму ${V(v,"amount","сума")} zł, на ${V(v,"count","к-сть")} щомісячних платежів.\n\nОБҐРУНТУВАННЯ\n\n${V(v,"why","причина")}\n\nПоточне фінансове становище не дозволяє сплатити всю суму одразу, але зобов'язуюсь регулярно платити частинами. Одноразове стягнення створило б мені серйозні труднощі із задоволенням базових життєвих потреб.\n\nЗ повагою, (підпис)`,
  },
  tips: {
    ru: ["Подавайте ДО того, как началось принудительное взыскание (egzekucja) — шансы выше.", "ZUS может попросить форму о доходах и расходах — подготовьте выписки.", "В ZUS можно подать онлайн через PUE/eZUS (заявление RSU).", "Решение — на усмотрение органа, это не гарантия."],
    uk: ["Подавайте ДО того, як почалося примусове стягнення (egzekucja) — шанси вищі.", "ZUS може попросити форму про доходи і витрати — підготуйте виписки.", "У ZUS можна подати онлайн через PUE/eZUS (заява RSU).", "Рішення — на розсуд органу, це не гарантія."],
  },
},
{
  id: "zaswiadczenie", free: false, icon: "📄",
  title: { ru: "Справка об отсутствии долгов", uk: "Довідка про відсутність боргів" },
  desc: { ru: "Для карты побыту, банка, тендера", uk: "Для карти побиту, банку, тендеру" },
  fields: [
    { k: "institution", ru: "Куда", uk: "Куди", type: "select", opts: ["Urząd Skarbowy", "ZUS"] },
    { k: "officeName", ru: "Отделение", uk: "Відділення" },
    { k: "idNo", ru: "PESEL / NIP", uk: "PESEL / NIP" },
    { k: "purpose", ru: "Для чего (напр. postępowanie o udzielenie zezwolenia na pobyt)", uk: "Для чого (напр. postępowanie o udzielenie zezwolenia na pobyt)" },
  ],
  pl: v => {
    const us = v.institution !== "ZUS";
    return head(v, `PESEL/NIP: ${V(v,"idNo","PESEL/NIP")}`, V(v,"officeName", us ? "Naczelnik Urzędu Skarbowego w ..." : "Zakład Ubezpieczeń Społecznych, Oddział w ...")) +
    `WNIOSEK O WYDANIE ZAŚWIADCZENIA\n\n${us ? "Na podstawie art. 306a i 306e ustawy – Ordynacja podatkowa wnoszę o wydanie zaświadczenia o niezaleganiu w podatkach." : "Wnoszę o wydanie zaświadczenia o niezaleganiu w opłacaniu składek na ubezpieczenia społeczne."}\n\nZaświadczenie jest mi potrzebne w celu: ${V(v,"purpose","cel")}.\n\nProszę o odbiór osobisty / przesłanie na adres korespondencyjny wskazany powyżej.` + (us ? `\n\nW załączeniu dowód uiszczenia opłaty skarbowej w wysokości 21 zł.` : "") + SIGN;
  },
  tr: {
    ru: v => `ЗАЯВЛЕНИЕ О ВЫДАЧЕ СПРАВКИ\n\n${v.institution !== "ZUS" ? "На основании ст. 306a и 306e Налогового кодекса прошу выдать справку об отсутствии налоговой задолженности." : "Прошу выдать справку об отсутствии задолженности по взносам на социальное страхование."}\n\nСправка нужна для: ${V(v,"purpose","цель")}.\n\nПрошу выдать лично / прислать по адресу, указанному выше.${v.institution !== "ZUS" ? "\n\nПрилагаю подтверждение оплаты гербового сбора 21 zł." : ""}\n\nС уважением, (подпись)`,
    uk: v => `ЗАЯВА ПРО ВИДАЧУ ДОВІДКИ\n\n${v.institution !== "ZUS" ? "На підставі ст. 306a і 306e Податкового кодексу прошу видати довідку про відсутність податкової заборгованості." : "Прошу видати довідку про відсутність заборгованості зі сплати внесків на соціальне страхування."}\n\nДовідка потрібна для: ${V(v,"purpose","мета")}.\n\nПрошу видати особисто / надіслати на адресу, зазначену вище.${v.institution !== "ZUS" ? "\n\nДодаю підтвердження сплати гербового збору 21 zł." : ""}\n\nЗ повагою, (підпис)`,
  },
  tips: {
    ru: ["Справка из налоговой платная: 21 zł на счёт городского управления (urząd miasta) вашего района.", "Из ZUS — бесплатно, быстрее всего через PUE/eZUS.", "Выдают до 7 дней."],
    uk: ["Довідка з податкової платна: 21 zł на рахунок міського управління (urząd miasta) вашого району.", "З ZUS — безкоштовно, найшвидше через PUE/eZUS.", "Видають до 7 днів."],
  },
},
{
  id: "odstapienie", free: false, icon: "📦",
  title: { ru: "Возврат онлайн-покупки (14 дней)", uk: "Повернення онлайн-покупки (14 днів)" },
  desc: { ru: "Отказ от договора, заключённого через интернет", uk: "Відмова від договору, укладеного через інтернет" },
  fields: [
    { k: "shop", ru: "Магазин", uk: "Магазин" },
    { k: "shopAddr", ru: "Адрес / e-mail магазина", uk: "Адреса / e-mail магазину" },
    { k: "order", ru: "Номер заказа", uk: "Номер замовлення" },
    { k: "item", ru: "Товар", uk: "Товар" },
    { k: "gotDate", ru: "Дата получения", uk: "Дата отримання", type: "date" },
    { k: "account", ru: "Номер счёта для возврата", uk: "Номер рахунку для повернення" },
  ],
  pl: v => head(v, "", `${V(v,"shop","sprzedawca")}\n${V(v,"shopAddr","adres sprzedawcy")}`) +
    `OŚWIADCZENIE O ODSTĄPIENIU OD UMOWY ZAWARTEJ NA ODLEGŁOŚĆ\n\nNa podstawie art. 27 ustawy z dnia 30 maja 2014 r. o prawach konsumenta niniejszym odstępuję od umowy sprzedaży towaru: ${V(v,"item","towar")}, zamówienie nr ${V(v,"order","numer zamówienia")}, otrzymanego w dniu ${D(v.gotDate)}.\n\nProszę o zwrot wszystkich dokonanych płatności, w tym kosztów dostawy, w terminie 14 dni na rachunek nr ${V(v,"account","numer rachunku")}.` + SIGN,
  tr: {
    ru: v => `ЗАЯВЛЕНИЕ ОБ ОТКАЗЕ ОТ ДИСТАНЦИОННОГО ДОГОВОРА\n\nНа основании ст. 27 закона о правах потребителя отказываюсь от договора купли товара: ${V(v,"item","товар")}, заказ № ${V(v,"order","номер")}, полученного ${D(v.gotDate)}.\n\nПрошу вернуть все платежи, включая стоимость доставки, в течение 14 дней на счёт № ${V(v,"account","счёт")}.\n\nС уважением, (подпись)`,
    uk: v => `ЗАЯВА ПРО ВІДМОВУ ВІД ДИСТАНЦІЙНОГО ДОГОВОРУ\n\nНа підставі ст. 27 закону про права споживача відмовляюся від договору купівлі товару: ${V(v,"item","товар")}, замовлення № ${V(v,"order","номер")}, отриманого ${D(v.gotDate)}.\n\nПрошу повернути всі платежі, включно з вартістю доставки, протягом 14 днів на рахунок № ${V(v,"account","рахунок")}.\n\nЗ повагою, (підпис)`,
  },
  tips: {
    ru: ["14 дней с получения товара, причину указывать не нужно.", "Достаточно отправить заявление в последний день — можно e-mail.", "Обратную доставку обычно оплачиваете вы, если магазин не взял её на себя.", "Не работает для товаров по индивидуальному заказу, распечатанной гигиены и т.п."],
    uk: ["14 днів з отримання товару, причину вказувати не потрібно.", "Достатньо надіслати заяву в останній день — можна e-mail.", "Зворотну доставку зазвичай оплачуєте ви, якщо магазин не взяв її на себе.", "Не діє для товарів на індивідуальне замовлення, розпакованої гігієни тощо."],
  },
},
{
  id: "pelnomocnictwo", free: false, icon: "✍️",
  title: { ru: "Доверенность (pełnomocnictwo)", uk: "Довіреність (pełnomocnictwo)" },
  desc: { ru: "Чтобы кто-то сходил в ужонд за вас", uk: "Щоб хтось сходив до ужонду за вас" },
  fields: [
    { k: "idDoc", ru: "Ваш паспорт / PESEL", uk: "Ваш паспорт / PESEL" },
    { k: "agent", ru: "Имя доверенного лица", uk: "Ім'я довіреної особи" },
    { k: "agentId", ru: "Его паспорт / PESEL", uk: "Його паспорт / PESEL" },
    { k: "agentAddr", ru: "Его адрес", uk: "Його адреса" },
    { k: "scope", ru: "Что именно может делать (напр. odbiór karty pobytu w Mazowieckim Urzędzie Wojewódzkim)", uk: "Що саме може робити (напр. odbiór karty pobytu w Mazowieckim Urzędzie Wojewódzkim)", type: "textarea" },
  ],
  pl: v => `${V(v,"city","miejscowość")}, ${TODAY()}\n\nPEŁNOMOCNICTWO\n\nJa, niżej podpisany/a ${V(v,"name","imię i nazwisko")}, zamieszkały/a: ${V(v,"address","adres")}, legitymujący/a się dokumentem: ${V(v,"idDoc","nr dokumentu / PESEL")},\n\nudzielam pełnomocnictwa\n\nPanu/Pani ${V(v,"agent","imię i nazwisko pełnomocnika")}, zamieszkałemu/ej: ${V(v,"agentAddr","adres pełnomocnika")}, legitymującemu/ej się dokumentem: ${V(v,"agentId","nr dokumentu / PESEL")},\n\ndo: ${V(v,"scope","zakres umocowania")}\n\noraz do składania i odbioru wszelkich dokumentów i oświadczeń w tym zakresie.\n\n\n.............................\n(podpis mocodawcy)`,
  tr: {
    ru: v => `ДОВЕРЕННОСТЬ\n\nЯ, ${V(v,"name","имя")}, проживающий(ая): ${V(v,"address","адрес")}, документ: ${V(v,"idDoc","документ")},\n\nдоверяю\n\n${V(v,"agent","доверенное лицо")}, проживающему(ей): ${V(v,"agentAddr","адрес")}, документ: ${V(v,"agentId","документ")},\n\n${V(v,"scope","полномочия")}\n\nа также подавать и получать все документы и заявления в этом объёме.\n\n(подпись доверителя)`,
    uk: v => `ДОВІРЕНІСТЬ\n\nЯ, ${V(v,"name","ім'я")}, що проживає: ${V(v,"address","адреса")}, документ: ${V(v,"idDoc","документ")},\n\nдовіряю\n\n${V(v,"agent","довірена особа")}, що проживає: ${V(v,"agentAddr","адреса")}, документ: ${V(v,"agentId","документ")},\n\n${V(v,"scope","повноваження")}\n\nа також подавати й отримувати всі документи та заяви в цьому обсязі.\n\n(підпис довірителя)`,
  },
  tips: {
    ru: ["Для административных дел — гербовый сбор 17 zł (не нужен для супруга, родителей, детей, братьев/сестёр).", "Некоторые действия (например, сдача отпечатков пальцев для карты) по доверенности сделать нельзя.", "Для банка, нотариуса, продажи авто нужна нотариальная доверенность."],
    uk: ["Для адміністративних справ — гербовий збір 17 zł (не потрібен для чоловіка/дружини, батьків, дітей, братів/сестер).", "Деякі дії (наприклад, здачу відбитків пальців для карти) за довіреністю зробити не можна.", "Для банку, нотаріуса, продажу авто потрібна нотаріальна довіреність."],
  },
},
];
