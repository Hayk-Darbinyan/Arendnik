import { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import logo from "../../assets/arendnik.png";
import { LEGAL_LINKS } from "../../links.js";
import { LANGS, SITE, applySeo } from "../../seo.js";
import { GranatCredit } from "./shared/GranatCredit.jsx";
import { LANGUAGE_LABELS } from "./shared/LanguageControl.jsx";

const LEGAL_COPY = {
  terms: {
    title: "ՕԳՏԱԳՈՐԾՄԱՆ ՊԱՅՄԱՆՆԵՐ",
    sections: [
      {
        title: "1. Օգտագործման պայմանների ընդունում",
        paragraphs: [
          "Global Startup Consulting-ը (այսուհետ՝ «Arendnik», «մենք») շահագործում է կայքը, դրա ենթադոմեյններն ու ծառայությունների ընդլայնումները։ Կայքից կարող են օգտվել 18 տարին լրացած անձինք, որոնք իրավասու են պայմանագիր կնքելու։ Կայք մուտք գործելով՝ դուք հաստատում եք այդ պահանջներին համապատասխանությունը և համաձայնում այս պայմաններին։ Եթե համաձայն չեք կամ չեք համապատասխանում պահանջներին, չպետք է օգտվեք կայքից։",
          "Մենք կարող ենք փոփոխել պայմանները՝ նոր խմբագրությունը կայքում հրապարակելով։ Փոփոխություններն ուժի մեջ են մտնում հրապարակման պահից։ Դրանից հետո կայքի օգտագործումը նշանակում է նոր խմբագրության ընդունում, ուստի պարբերաբար ստուգեք պայմանները։",
        ],
      },
      {
        title: "2. Կայքի մասին և Arendnik-ի դերը",
        paragraphs: [
          "Կայքը տրամադրում է անշարժ գույքի կառավարման, վարձակալության, գույքի առաջխաղացման, դիմումների, վարձակալների ստուգման և վճարումների հետ կապված բովանդակություն ու գործիքներ։ Այն կարող են օգտագործել վարձակալները, վարձատուները, գույքի կառավարիչներն ու նրանց ներկայացուցիչները։",
          "Arendnik-ը կարող է տեխնիկապես նպաստել օգտատերերի կամ օգտատերերի ու երրորդ անձանց գործարքներին, սակայն այդ գործարքների կողմը չէ և չի գործում որպես վարձատու, գույքի կառավարիչ, բրոքեր կամ գործակալ։ Ընդհանուր իրավական տեղեկությունն ու ձևանմուշները իրավաբանական խորհրդատվություն չեն. պայմանագիր կնքելուց առաջ դիմեք իրավաբանի։",
        ],
      },
      {
        title: "3. Կայք մուտք գործելը",
        paragraphs: [
          "Որոշ գործառույթների համար կարող են պահանջվել գրանցման կամ այլ տվյալներ։ Տրամադրվող տվյալները պետք է լինեն ճշգրիտ, ամբողջական և արդիական։ Հեռախոսահամար տրամադրելով՝ համաձայնում եք, որ Arendnik-ը կապվի ձեզ հետ այդ համարով. օպերատորի սակագները կարող են կիրառվել։ Ձեր տվյալների մշակումը կարգավորվում է Գաղտնիության քաղաքականությամբ։",
        ],
      },
      {
        title: "4. Կայքի օգտագործումը",
        paragraphs: ["Կայքն օգտագործեք միայն օրինական նպատակներով և այս պայմաններին համապատասխան։ Արգելվում է՝"],
        items: [
          "խախտել տեղական կամ միջազգային օրենքներն ու կանոնակարգերը կամ վնասել անչափահասներին",
          "առանց թույլտվության ուղարկել սպամ կամ գովազդային հաղորդագրություններ, ներկայանալ այլ անձի անունից կամ խոչընդոտել այլոց օգտագործմանը",
          "ծանրաբեռնել, վնասել կամ խանգարել կայքի կամ այլ օգտատերերի աշխատանքին",
          "առանց գրավոր թույլտվության ավտոմատ կամ ձեռքով պատճենել ու վերահսկել կայքի նյութերը",
          "ներմուծել վիրուսներ կամ այլ վնասակար ծրագրեր, չթույլատրված մուտք գործել համակարգեր կամ տվյալների բազաներ, իրականացնել ծառայության մերժման հարձակումներ կամ այլ կերպ խափանել կայքի աշխատանքը",
        ],
      },
      {
        title: "5. Օգտատիրոջ կոնտենտ",
        paragraphs: [
          "Օգտատերերը կարող են կայքում տեղադրել հաղորդագրություններ, տեքստ, պատկերներ, ֆայլեր և այլ նյութեր։ Ձեր նյութերի նկատմամբ իրավունքները մնում են ձեզ, սակայն դուք եք պատասխանատու դրանց օրինականության, անվտանգության և երրորդ անձանց իրավունքները չխախտելու համար։ Մենք չենք երաշխավորում օգտատիրոջ կոնտենտի գաղտնիությունը կամ պաշտպանվածությունը և կարող ենք, բայց պարտավոր չենք, այն ստուգել, մերժել, խմբագրել կամ հեռացնել։",
          "Մի տեղադրեք նյութ, որը խախտում է մտավոր սեփականության կամ այլ իրավունքներ, սպառնում, վիրավորում, զրպարտում, խախտում է գաղտնիությունը, անպարկեշտ է, անօրինական է, վնասակար վարք է խրախուսում կամ կեղծ տպավորություն է ստեղծում դրա հեղինակի կամ աջակցության մասին։",
          "Նյութ ներկայացնելով՝ դուք հաստատում եք, որ ունեք դրա համար անհրաժեշտ իրավունքները, և Arendnik-ին տրամադրում եք համաշխարհային, անհատույց, անժամկետ, ոչ բացառիկ, փոխանցելի ու ենթալիցենզավորվող թույլտվություն՝ նյութն օգտագործելու, պատճենելու, տարածելու, թարգմանելու, փոփոխելու, ցուցադրելու և հրապարակելու՝ ներառյալ բիզնես և գովազդային նպատակներով, օրենքով թույլատրելի սահմաններում։ Այլ օգտատերերին թույլատրվում է այն օգտագործել կայքի գործառույթների շրջանակում՝ անձնական, ոչ առևտրային նպատակներով։ Դուք հրաժարվում եք բարոյական իրավունքների հետ կապված պահանջներից՝ օրենքով թույլատրելի չափով։",
        ],
      },
      {
        title: "6. Կայքում տեղադրված տեղեկատվության վրա հիմնվելը",
        paragraphs: [
          "Կայքի նյութերը ընդհանուր տեղեկատվության և ծառայությունների ապահովման համար են։ Թեև ձգտում ենք դրանք պահել հուսալի և արդիական, չենք երաշխավորում ճշգրտությունը, ամբողջականությունը կամ օգտակարությունը։ Դրանց վրա հիմնվելը ձեր ռիսկն է։",
          "Նույնականացման կամ խարդախության կանխարգելման երրորդ կողմի ստուգումները չեն երաշխավորում անձի ինքնությունը կամ ստուգման արդյունավետությունը։ Գործարքի ռիսկը կրում են դրա կողմերը։ Երրորդ անձանց տրամադրած բովանդակության համար պատասխանատու է դրա մատակարարը։",
        ],
      },
      {
        title: "7. Ինտերակտիվ ծառայություններ",
        paragraphs: [
          "Կայքի գործիքները կարող են նպաստել վարձակալության դիմումների, պայմանագրերի, վճարումների և օգտատերերի միջև հաղորդակցության կազմակերպմանը։ Այդ գործառույթներից օգտվելով՝ համաձայնում եք, որ դրանց համար տրամադրված տվյալները, օրինակ՝ անունը, հասցեն և հեռախոսահամարը, կարող են փոխանցվել Arendnik-ին և համապատասխան երրորդ անձանց՝ ներառյալ հնարավոր վարձատուներին ու ծառայություններ մատուցողներին՝ Գաղտնիության քաղաքականության համաձայն։",
        ],
      },
      {
        title: "8. Վճարային գործարքներ",
        paragraphs: [
          "Arendnik-ը օգտատերերի միջև վճարումների կողմը չէ և չի պահում նրանց փոխանցվող գումարները։ Քարտով վճարելիս կարող են գանձվել վճարման գումարին ավելացվող հարմարավետության կամ մշակման վճարներ. վճարումներ ստանալու համար գանձվող վճարները կարող են տարբեր լինել։ Վճարային տվյալները պետք է պահեք ճշգրիտ ու արդիական։",
          "Կրկնվող վճարման թույլտվությունը գործում է մինչև չեղարկումը։ Գործարքի կողմը կարող է այն չեղարկել հաշվի համապատասխան բաժնից կամ admin@arendnik.com հասցեին գրելով։ Չեղարկման պահին արդեն մշակվող վճարումը կարող է ավարտվել։",
          "Վճարման տվյալները տրամադրելով՝ թույլատրում եք դրանք փոխանցել Ameriabank-ին կամ այլ վճարային մատակարարներին՝ թույլատրված գործարքները մշակելու համար։ Մերժված կամ չկայացած վճարումների դեպքում կարող են կիրառվել ուշացման կամ NSF վճարներ։ Վեճերի կամ վերադարձների դեպքում վճարային մատակարարները կարող են գանձել համապատասխան գումարը. խարդախության կամ չլուծված պարտքերի պարագայում հաշիվը կարող է սահմանափակվել կամ փակվել, իսկ պարտքը՝ փոխանցվել գանձման։",
          "Arendnik-ը հավաքագրման գործակալություն չէ, չի երաշխավորում երրորդ անձանց վճարումները և չի ստանձնում կայքի միջոցով կատարված գործարքների չվճարման ռիսկը։",
        ],
      },
      {
        title: "9. Վարձակալության հայտարարություններ",
        paragraphs: [
          "Գույք հրապարակելով՝ դուք հաստատում եք, որ դրա սեփականատերն եք կամ ունեք սեփականատիրոջ պատշաճ լիազորությունը։ Arendnik-ը կարող է հայտարարությունը տարածել այլ հարթակներում, բայց չի երաշխավորում դրանց կողմից հրապարակումը։ Հայտարարության բովանդակությունը պատրաստվում է ձեր մասնակցությամբ, իսկ հրապարակումից առաջ դուք պետք է ստուգեք ու հաստատեք դրա ճշգրտությունը։",
        ],
      },
      {
        title: "10. Իրավաբանական տեղեկություն և ձևաթղթեր",
        paragraphs: [
          "Կայքում հասանելի իրավական տեղեկությունն ու ձևաթղթերը, այդ թվում՝ վարձակալության պայմանագրերի ձևանմուշները, տրամադրվում են ընդհանուր ինքնօգնության համար՝ առանց երաշխիքի և իրավաբանական խորհրդատվություն չեն։ Դրանք կարող են չհամապատասխանել ձեր հանգամանքներին կամ իրավասության գործող օրենսդրությանը։ Օգտագործելուց առաջ ստուգեք դրանց համապատասխանությունը և խորհրդակցեք որակավորված իրավաբանի հետ։",
          "Լրացված ձևաթղթերը հնարավոր է ուղղորդել սերտիֆիկացված նոտարի մոտ նոտարական վավերացման համար. երկարաժամկետ պայմանագրերի համար խորհուրդ է տրվում օգտվել այդ ծառայությունից։ Ձևաթղթերն օգտագործում եք ձեր ռիսկով։ Դրանցից ծագող վեճերը լուծվում են համապատասխան կողմերի միջև՝ կայքից դուրս։",
        ],
      },
      {
        title: "11. Վճարներ",
        paragraphs: [
          "Կայքի որոշ գործառույթներ անվճար են, իսկ մյուսները կարող են տրամադրվել մեկանգամյա, բաժանորդագրային կամ այլ օրինական վճարով։ Վճարով ձեռք եք բերում գործառույթն օգտագործելու լիցենզիա, ոչ թե դրա սեփականությունը։ Մենք կարող ենք փոփոխել սակագները։ Գանձված վճարները ծառայության դիմաց են և չեն վերադարձվում։",
        ],
      },
      {
        title: "12. Մտավոր սեփականության իրավունքներ",
        paragraphs: [
          "Կայքը, դրա ծրագրային ապահովումը, բովանդակությունը, գործառույթներն ու դիզայնը պատկանում են Ընկերությանը, լիցենզիարներին կամ նյութերի մատակարարներին և պաշտպանված են մտավոր սեփականության օրենքներով։ Առանց հստակ թույլտվության արգելվում է նյութերը վերարտադրել, տարածել, փոփոխել, հրապարակել, վաճառել կամ օգտագործել առևտրային նպատակով։",
          "Թույլատրվում է ժամանակավոր տեխնիկական քեշավորումը և էջերի ողջամիտ քանակի մեկ պատճենը՝ անձնական հաշվառման նպատակով։ Կայքի նյութերի այլ օգտագործման թույլտվություն խնդրելու համար գրեք admin@arendnik.com։ Չտրամադրված բոլոր իրավունքները վերապահված են Ընկերությանը։",
        ],
      },
      {
        title: "13. Հղումներ և սոցիալական մեդիայի գործառույթներ",
        paragraphs: [
          "Կարող եք հղում կատարել կայքի գլխավոր էջին արդար և օրինական եղանակով՝ առանց ենթադրելու Arendnik-ի կապը, հավանությունը կամ աջակցությունը, եթե դրա համար գրավոր համաձայնություն չունեք։ Սոցիալական մեդիայի գործառույթները կարող եք կիրառել միայն տրամադրված ձևով և համապատասխան բովանդակության նկատմամբ։ Առանց թույլտվության մի՛ շրջանակավորեք կայքը, հղում մի՛ տեղադրեք ձեզ չպատկանող կայքից կամ մի՛ հղվեք այլ բաժիններին, եթե դա թույլատրված չէ։ Մենք կարող ենք անջատել այդ գործառույթներն ու հղումները։",
        ],
      },
      {
        title: "14. Արտաքին հղումներ",
        paragraphs: [
          "Երրորդ անձանց կայքերի կամ ռեսուրսների հղումները տրամադրվում են հարմարության համար։ Մենք չենք վերահսկում դրանց բովանդակությունը և պատասխանատվություն չենք կրում դրանց օգտագործումից առաջացած հետևանքների համար։ Դրանց անցնելը ձեր ռիսկն է և ենթակա է այդ կայքերի պայմաններին ու գաղտնիության քաղաքականություններին։",
        ],
      },
      {
        title: "15. Մոնիթորինգ և կարգապահական միջոցներ",
        paragraphs: [
          "Մենք կարող ենք ստուգել ինքնությունը՝ ինքնուրույն կամ երրորդ անձանց միջոցով, լրացուցիչ տվյալներ պահանջել, հաստատել էլեկտրոնային հասցեն կամ վճարային գործիքը, ինչպես նաև տվյալները համեմատել երրորդ կողմերի աղբյուրների հետ։ Իրավունքների խախտման մասին պնդման դեպքում կարող ենք հայցող կողմին տրամադրել ձեր ինքնությունը կամ այլ համապատասխան տեղեկություն։",
          "Մենք կարող ենք հեռացնել կամ մերժել կոնտենտը, ձեռնարկել իրավական միջոցներ, համագործակցել դատարանների և իրավապահ մարմինների հետ, ինչպես նաև սահմանափակել կամ կասեցնել մուտքը՝ պայմանների խախտման կամ այլ անհրաժեշտության դեպքում։ Նախնական ստուգումը պարտադիր չէ, և մենք չենք երաշխավորում անթույլատրելի նյութերի անմիջական հեռացումը։",
        ],
      },
      {
        title: "16. Երաշխիքներից հրաժարում",
        paragraphs: [
          "Կայքն ու դրա գործառույթները, ծառայությունները, ծրագրային ապահովումն ու բովանդակությունը տրամադրվում են «ինչպես կա» և «հասանելիության չափով»՝ ձեր սեփական ռիսկով։ Օրենքով թույլատրված առավելագույն չափով մենք չենք երաշխավորում դրանց համապատասխանությունը ձեր պահանջներին, հասանելիությունը, ճշգրտությունը, անվտանգությունը, օգտակարությունը, անխափան աշխատանքը, սխալների ուղղումը, սեփականության իրավունքը, չխախտումը, առևտրային որակը կամ որոշակի նպատակին պիտանիությունը։",
        ],
      },
      {
        title: "17. Պատասխանատվության սահմանափակում",
        paragraphs: [
          "Օրենքով թույլատրված չափով Ընկերությունը և դրա կապակցված անձինք, լիցենզիարները, մատակարարներն ու ծառայություն մատուցողները պատասխանատու չեն կայքի օգտագործման կամ անհասանելիության, բովանդակության, կապված կայքերի, ապրանքների կամ ծառայությունների հետևանքով առաջացած ուղղակի, անուղղակի, պատահական, հատուկ, հետևանքային կամ տուգանային վնասների համար՝ ներառյալ եկամտի, շահույթի, տվյալների, օգտագործման կամ բիզնեսի կորուստը։ Այս սահմանափակումը չի տարածվում օրենքով բացառել կամ սահմանափակել չթույլատրվող պատասխանատվության վրա։",
        ],
      },
      {
        title: "18. Վնասների փոխհատուցում",
        paragraphs: [
          "Դուք համաձայնում եք պաշտպանել և փոխհատուցել Ընկերությանը, կապակցված անձանց, լիցենզիարներին ու ծառայություն մատուցողներին այն պահանջների, վնասների, պարտավորությունների և ողջամիտ իրավաբանական ծախսերի համար, որոնք ծագում են այս պայմանների խախտումից կամ ձեր կողմից կայքի կամ ձեր ներկայացրած կոնտենտի օգտագործումից։",
        ],
      },
      {
        title: "19. Կիրառելի իրավունք և իրավասություն",
        paragraphs: [
          "Այս պայմանները կարգավորվում և մեկնաբանվում են Հայաստանի Հանրապետության օրենսդրությամբ՝ առանց դրա իրավունքի ընտրության կանոնները հաշվի առնելու։",
        ],
      },
      {
        title: "20. Վեճերի լուծում",
        paragraphs: [
          "Վեճի դեպքում կողմերը նախ փորձում են այն լուծել ուղղակի բանակցությամբ՝ գրավոր ներկայացնելով խնդիրը, համապատասխան փաստաթղթերը և առաջարկվող լուծումը։ Վեճի ծանուցումն ուղարկեք admin@arendnik.com հասցեին. մենք կպատասխանենք ձեր հաշվում նշված տվյալներով։ Եթե 30 օրվա ընթացքում համաձայնություն ձեռք չբերվի, վեճը կարող է ներկայացվել դատարան և քննվել դատավորի կողմից։",
        ],
      },
      {
        title: "21. Այլ դրույթներ",
        paragraphs: [
          "Որևէ խախտման նկատմամբ իրավունք չկիրառելը չի նշանակում հետագա խախտումներից հրաժարում։ Վերնագրերը հարմարության համար են։ Եթե որևէ դրույթ անվավեր ճանաչվի, մնացածը շարունակում է գործել։ Այս պայմանները կողմերի ամբողջական համաձայնությունն են և փոխարինում են նախկին պայմանավորվածություններին։",
          "Դուք չեք կարող առանց մեր նախնական գրավոր համաձայնության փոխանցել պայմանները կամ դրանցով նախատեսված իրավունքներն ու պարտավորությունները։ Մենք կարող ենք դրանք փոխանցել առանց ձեր համաձայնության կամ ծանուցման։",
        ],
      },
      {
        title: "22. Մեկնաբանություններ և դիմումներ",
        paragraphs: [
          "Կայքի վերաբերյալ արձագանքները, մեկնաբանությունները, տեխնիկական աջակցության հարցումները և այլ հաղորդագրություններ ուղարկեք admin@arendnik.com հասցեին։ Շնորհակալություն կայք այցելելու համար։",
        ],
      },
    ],
  },
  privacy: {
    title: "ԳԱՂՏՆԻՈՒԹՅԱՆ ՔԱՂԱՔԱԿԱՆՈՒԹՅՈՒՆ",
    sections: [
      {
        title: "Քաղաքականության մասին",
        paragraphs: [
          "Այս քաղաքականությունը նկարագրում է, թե ինչպես է Arendnik-ը հավաքում, օգտագործում և բացահայտում տեղեկությունները, ինչ ընտրություններ ունեք դրանց վերաբերյալ և ինչպես ենք պաշտպանում տվյալները։ Անձնական տվյալներ են այն տվյալները, որոնց միջոցով հնարավոր է նույնականացնել ձեզ, օրինակ՝ անունը, հասցեն, հեռախոսահամարը, էլեկտրոնային փոստը կամ IP հասցեն։ Հարցերի դեպքում գրեք admin@arendnik.com հասցեին։",
        ],
      },
      {
        title: "Կիրառելիությունը",
        paragraphs: [
          "Քաղաքականությունը վերաբերում է www.arendnik.com կայքին, դրա ինտերակտիվ ծառայություններին՝ ներառյալ ազատ գույքերի առաջխաղացումը, վարձակալության դիմումները, վարձակալների ստուգումը և վարձակալության կամ վճարումների հետ կապված գործողությունները, ինչպես նաև աջակցության կամ սոցիալական ցանցերի միջոցով այլ հաղորդակցությանը։ Եթե համաձայն չեք քաղաքականությանը, մի՛ օգտագործեք կայքն ու ծառայությունները։",
        ],
      },
      {
        title: "Փոփոխություններ",
        paragraphs: [
          "Մենք կարող ենք թարմացնել քաղաքականությունը։ Կարևոր փոփոխությունների մասին կարող ենք տեղեկացնել էլեկտրոնային փոստով, կայքի գլխավոր էջի ծանուցմամբ կամ օգտահաշվի հաղորդագրությամբ։ Ծանուցումից հետո ծանոթացեք նոր խմբագրությանը։",
        ],
      },
      {
        title: "Ինչ տեղեկություններ ենք հավաքում",
        paragraphs: [
          "Տվյալները կարող ենք ստանալ կայքն օգտագործելիս, գրանցվելիս կամ այլ կերպ տեղեկություն տրամադրելիս, ինչպես նաև գործընկերներից, կապակցված անձանցից կամ հանրային աղբյուրներից։ Հավաքվող տվյալները կարող են ներառել՝",
        ],
        items: [
          "անուն, փոստային և ընթացիկ հասցե, էլեկտրոնային փոստ, հեռախոսահամար և կազմակերպության անվանում",
          "մուտքի տվյալներ, օրինակ՝ օգտանուն և գաղտնաբառ",
          "վարձակալության պատմություն, եկամտի մասին տեղեկություն, ընտանի կենդանիների կամ ծխելու մասին տվյալներ",
          "նույնականացման փաստաթղթեր, օրինակ՝ վարորդական իրավունքի վկայական կամ եկամտի տեղեկանք",
          "վարձակալության համար առաջարկվող գույքի և վարձատուների հաշիվների տվյալներ",
          "վարկային տվյալներ և սոցիալական ապահովության համարներ՝ ձեր համաձայնությամբ",
          "վճարումների պատմություն, ծառայությունների միջոցով հաղորդակցություն և կայքի օգտագործման տվյալներ",
          "ցանկացած այլ տեղեկություն, որը դուք տրամադրում եք",
        ],
        note: "Կայքը չի աջակցում Do Not Track (DNT) ազդանշանները։",
      },
      {
        title: "Ինչպես ենք օգտագործում տեղեկությունները",
        items: [
          "ծառայությունները մատուցելու, ներառյալ գույքի առաջխաղացումը, դիմումների մշակումը, վարձակալների ստուգումը, վարձակալության և վճարումների գործառույթները",
          "կայքն ու ծառայությունները գործարկելու, սպասարկելու և բարելավելու համար",
          "ձեզ հետ հաղորդակցվելու, տեղեկություն տրամադրելու և հարցումները կատարելու համար",
        ],
      },
      {
        title: "Cookies և Google Analytics",
        paragraphs: [
          "Cookie-ները կարող են օգնել նույնականացնել դիտարկիչը, պահպանել կարգավորումները և վերլուծել օգտագործումը՝ կայքի որակը բարելավելու համար։ Կարող եք անջատել cookie-ները դիտարկիչի կարգավորումներում, սակայն այդ դեպքում որոշ գործառույթներ կարող են սահմանափակվել։",
          "Մենք օգտագործում ենք Google Analytics՝ այցելությունները վերլուծելու համար։ Տվյալները, ներառյալ IP հասցեն, կարող են փոխանցվել Google-ին։",
        ],
        links: [
          ["Google Analytics-ի գաղտնիության տեղեկատվություն", "https://support.google.com/analytics/answer/6004245?hl=ru"],
        ],
      },
      {
        title: "Ինչպես ենք կիսում տեղեկությունները",
        items: [
          "օրենքով պահանջվելու, իրավունքները պաշտպանելու կամ դատարանի որոշումը կատարելու համար",
          "ծառայություն մատուցողների և կապալառուների հետ, ինչպես նաև մարքեթինգային նպատակներով՝ ձեր համաձայնությամբ",
          "անանձնավորված տվյալները կարող են տրամադրվել գործընկերներին, ներդրողներին և գովազդատուներին",
          "կապակցված անձանց կամ իրավահաջորդներին՝ միաձուլման, վերակազմակերպման կամ ակտիվների փոխանցման դեպքում",
          "այլ կազմակերպությունների՝ ձեր համաձայնությամբ",
        ],
      },
      {
        title: "Տվյալների պահպանում և պաշտպանություն",
        paragraphs: [
          "Տվյալները կարող են պահվել Arendnik-ի սերվերներում, աշխատակիցների համակարգիչներում կամ ամպային ծառայություններում։ Պահման ժամկետը կախված է գործարար հարաբերությունների տևողությունից և իրավական պահանջներից։ Կիրառում ենք սովորական ֆիզիկական, տեխնիկական և վարչական անվտանգության միջոցներ, սակայն ինտերնետը բացարձակ անվտանգ չէ, և բացարձակ պաշտպանություն երաշխավորել չենք կարող։",
        ],
      },
      {
        title: "Տվյալների փոփոխում և մարքեթինգային նամակներից հրաժարում",
        items: [
          "գրեք admin@arendnik.com հասցեին՝ տվյալները փոխելու կամ թարմացնելու համար",
          "օգտագործեք ձեր անձնական հաշվի համապատասխան գործիքները, եթե դրանք հասանելի են",
          "մարքեթինգային նամակներից հրաժարվեք հաշվի կարգավորումներով կամ նամակի unsubscribe հղմամբ",
        ],
      },
      {
        title: "Երրորդ անձանց կատեգորիաներ",
        paragraphs: [
          "Տվյալները կարող են հասանելի լինել հոսթինգի մատակարարներին, վճարային համակարգերին, վարկային բյուրոներին և մարքեթինգային ծառայություններին՝ համապատասխան ծառայություններն ապահովելու համար։",
        ],
      },
    ],
  },
};

const EN_COPY = {
  terms: {
    title: "TERMS OF USE",
    sections: [
      { title: "1. Acceptance of the Terms of Use", paragraphs: ["Global Startup Consulting (“Arendnik,” “we,” or “us”) operates this website, its subdomains, mobile applications, and extensions (the “Website”). The Website is for people aged 18 or older who can enter into binding contracts. By using it, you confirm that you meet these requirements and agree to these Terms. Do not use the Website if you do not meet them or do not agree.", "We may revise the Terms by publishing an updated version. Changes take effect when posted and apply to later use. Continued use means acceptance; please review the Terms periodically."] },
      { title: "2. About the Website and Arendnik’s Role", paragraphs: ["The Website provides tools and services for real-estate management and renting, including vacancy marketing, rental applications, tenant screening, and payment processing. Tenants, landlords, property managers, and their agents may use it.", "Arendnik may facilitate transactions but is not a party to user-to-user or user-to-third-party transactions, and is not a landlord, property manager, broker, or agent. General information and document templates are not legal advice. Consult a lawyer before entering into agreements."] },
      { title: "3. Accessing the Website", paragraphs: ["Some features require registration details. Information you provide must be accurate, current, and complete. Providing your phone number allows Arendnik to contact you; your carrier’s standard rates may apply. Your information is handled under the Privacy Policy.", "Keep your username, password, and credentials confidential. You may authorize an admin user; that person may access most account information, messages, rent payments, and financial or banking details, but cannot change the owner’s name, email, phone number, or notification settings. You remain responsible for account activity, must report unauthorized access promptly, and should sign out after each session, especially on shared devices.", "We may disable credentials or restrict, withdraw, or change the Website or any feature, service, or material at our discretion and without notice. We are not liable for unavailability.", "Electronic communications: using the Website means you agree to conduct business electronically and receive notices, documents, disclosures, contracts, and agreements by email. This consent remains effective while you use the Website and until relevant transaction information has been sent. You can update personal, entity, and email details in your account."] },
      { title: "4. Use of the Website", paragraphs: ["Use the Website only for lawful purposes and in accordance with these Terms. You must not:"], items: ["violate applicable laws or regulations, or exploit or harm minors", "send unauthorized advertising, spam, or solicitations, impersonate another person, or interfere with others’ use of the Website", "disable, overload, damage, or disrupt the Website or other users’ activities", "use automated tools or manual processes to monitor or copy Website materials without prior written permission", "introduce malicious software, gain unauthorized access to systems or data, carry out denial-of-service attacks, or otherwise interfere with Website operations"] },
      { title: "5. User Content", paragraphs: ["You may submit messages, text, images, files, and other content (“User Content”). You retain ownership, subject to the license below. You are responsible for your submissions and must ensure they are lawful, safe, and do not infringe others’ rights. We do not guarantee confidentiality or protection and may review, reject, edit, remove, or disable access to content at our discretion.", "Do not submit content that infringes intellectual-property or other rights; is threatening, abusive, defamatory, privacy-invasive, obscene, pornographic, or otherwise unlawful; encourages criminal or harmful conduct; gives harmful instructions; or falsely suggests an endorsement or source.", "By submitting content, you confirm you have the necessary rights and grant Arendnik a worldwide, royalty-free, perpetual, irrevocable, non-exclusive, transferable, sublicensable license to use, reproduce, distribute, translate, modify, display, perform, transmit, and publish it, including for business and advertising purposes where lawful. Other users may use it for personal, non-commercial purposes through Website functionality. You waive moral-rights claims to the extent permitted by law."] },
      { title: "6. Reliance on Information Posted", paragraphs: ["Website information is general and supports the interactive services. We do not warrant its accuracy, completeness, or usefulness; relying on it is at your own risk.", "Identity checks and fraud-prevention measures, including third-party verification, do not guarantee their effectiveness or a user’s identity. Transactions with users or third parties are at your risk. Third-party material reflects its provider’s views, and we are not responsible for its content or accuracy."] },
      { title: "7. Interactive Services", paragraphs: ["Interactive features may help landlords prepare leases and receive rent, and help tenants apply for rentals and pay rent. Information used in these services—including your name, address, and phone number—may be collected by Arendnik and shared with relevant third parties, such as prospective landlords, vendors, and service providers, under the Privacy Policy."] },
      { title: "8. Payment Transactions", paragraphs: ["Arendnik is not a party to payments between users, does not take custody of their transferred funds, and is not responsible for how recipients use them. Card payments may include a processing or convenience fee charged to the payer; receiving a payment through the Website is not charged.", "Keep payer and payee bank, ACH, and card details accurate. Recurring-payment authorizations remain active until cancelled through the account or by contacting admin@arendnik.com; a transaction already processing may complete first.", "You authorize the use and disclosure of payment details to Ameriabank or other payment-gateway providers to process authorized payments. Failed or NSF payments may incur late or NSF fees, and the intended recipient may still seek payment.", "For reversals, chargebacks, or disputes, you authorize relevant funds to be debited or repaid. We may reverse a payment upon notice of a dispute, disable accounts with excessive disputes, investigate suspected fraud, and recover amounts by account debit, deductions from future transactions, card or bank charge, or other lawful means. Unpaid amounts may be referred to collections and unresolved accounts may be closed. Arendnik is not a collection agency, does not guarantee third-party payments, and does not assume non-payment risk."] },
      { title: "9. Rental Listings", paragraphs: ["By posting a property, you confirm that you own it or are authorized to represent its owner. Arendnik may submit listings to major property-listing websites but does not guarantee third-party publication. Listings are prepared with your cooperation; you must review and approve their accuracy before publication."] },
      { title: "10. Legal Information and Forms", paragraphs: ["Legal information and self-help forms, including leases, are general, provided as-is, and are not legal advice or a substitute for a qualified lawyer. They may not reflect current law or suit your circumstances or jurisdiction. Check local laws and consult your own counsel before relying on or using them.", "Arendnik can facilitate sending completed forms to a certified notary for notarization or legalization; notarization is strongly recommended, particularly for long-term leases. You use forms at your own risk. Form-related disputes are between the parties and must be resolved outside the Website."] },
      { title: "11. Fees", paragraphs: ["Features may be free, offered for a one-time fee, subscription, or other lawful pricing model. Fees purchase a license to use the feature, not ownership, and a license may not transfer between devices or operating systems. We may change fees. Fees are earned when charged and are non-refundable."] },
      { title: "12. Intellectual Property Rights", paragraphs: ["The Website, software, content, features, and design belong to the Company, its licensors, or providers and are protected by intellectual-property laws. Unless expressly permitted, you may not reproduce, distribute, modify, create derivative works, publish, store, transmit, resell, or commercially use Website materials.", "Limited exceptions include temporary technical copies, browser cache, one reasonable copy of pages for personal records, and one personal, non-commercial copy of an offered application subject to its license. Do not alter materials or remove ownership notices. Requests for other uses may be sent to admin@arendnik.com. Rights not expressly granted remain reserved."] },
      { title: "13. Linking to the Website and Social Media Features", paragraphs: ["You may link to the homepage fairly and lawfully, without implying Arendnik’s association or endorsement unless we give written consent. Use social features only as provided and with the associated content. Without permission, do not frame the Website, link from a site you do not own, or link to parts other than the homepage. We may withdraw linking permission or disable social features without notice."] },
      { title: "14. Links from the Website", paragraphs: ["Third-party links are provided for convenience. We do not control or accept responsibility for those sites or resources. Access them at your own risk and subject to their own terms and privacy policies."] },
      { title: "15. Monitoring and Enforcement", paragraphs: ["We may verify identity, request additional information, confirm email or payment-instrument ownership, or compare data with third-party sources. We may disclose information to a person claiming their rights were infringed, remove or refuse content, take legal action, cooperate with authorities or courts, and suspend or terminate access for any reason, including a breach of these Terms.", "We are not required to review material before posting or promptly remove objectionable content, and have no duty to monitor User Content."] },
      { title: "16. Disclaimer of Warranties", paragraphs: ["You use the Website, its software, features, services, and content at your own risk. They are provided “as is” and “as available,” without express or implied warranties. To the fullest extent allowed by law, we do not warrant that they will meet your needs; be available, accurate, secure, useful, timely, or uninterrupted; be free of errors; or be fit for a particular purpose, merchantable, or non-infringing."] },
      { title: "17. Limitation of Liability", paragraphs: ["To the fullest extent permitted by law, the Company and its affiliates, licensors, vendors, service providers, and their representatives are not liable for direct, indirect, special, incidental, consequential, or punitive damages arising from use or inability to use the Website, linked sites, content, or services—including personal injury, emotional distress, lost revenue, profits, business, savings, use, goodwill, or data, whether foreseeable or not. This does not exclude liability that law does not allow to be excluded or limited."] },
      { title: "18. Indemnification", paragraphs: ["You agree to defend, indemnify, and hold harmless the Company and its affiliates, licensors, vendors, and service providers from claims, liabilities, damages, losses, costs, and reasonable legal fees arising from your breach of these Terms or your Website use, including User Content and reliance on Website features or content."] },
      { title: "19. Governing Law and Jurisdiction", paragraphs: ["These Terms are governed by the laws of the Republic of Armenia, without regard to conflict-of-law rules."] },
      { title: "20. Dispute Resolution", paragraphs: ["The parties will first try to resolve disputes through direct written communication describing the issue, relevant documents, and a proposed solution. Send notices to admin@arendnik.com; we will use the contact details in your account. If unresolved after 30 days, a dispute may be submitted to a court for decision by a judge."] },
      { title: "21. Miscellaneous", paragraphs: ["A waiver of one breach is not a waiver of another. Headings are for convenience only. If any provision is unlawful or unenforceable, only that provision is removed and the rest remains in effect. These Terms are the entire agreement on their subject and replace prior agreements.", "You may not assign these Terms or delegate rights or duties without our prior written consent. We may assign them or delegate duties without your consent or notice."] },
      { title: "22. Your Comments and Concerns", paragraphs: ["Send feedback, comments, technical-support requests, and other Website-related communications to admin@arendnik.com. Thank you for visiting the Website."] },
    ],
  },
  privacy: {
    title: "PRIVACY POLICY",
    sections: [
      { title: "About this Policy", paragraphs: ["This Policy describes how Arendnik collects, uses, and discloses information, the choices available to you, and how information is protected. Personal Information means information that can identify you, such as your name, mailing address, phone number, email address, or IP address. Questions may be sent to admin@arendnik.com."] },
      { title: "Applicability", paragraphs: ["This Policy covers www.arendnik.com, interactive services for vacancy marketing, rental applications, tenant screening, and rent payments, and other interactions such as support requests or social media. If you do not agree, do not use the Website or Services."] },
      { title: "Changes to this Policy", paragraphs: ["We may update this Policy. Material changes may be communicated by email, a notice on the Website home page, or a notice in your account. Review the updated Policy when notified."] },
      { title: "Information We Collect and Receive", paragraphs: ["We may collect information when you visit or interact with the Website, register for Services, or otherwise provide information. We may also receive information from business partners, affiliates, and public sources. This may include:"], items: ["name, mailing and current address, email, phone number, and company name", "username, password, and other login details", "rental history, income, pets, and smoking status", "identity documents such as a driver’s license or pay stubs", "property-listing and landlord-account information", "credit information and Social Security number when you direct us to obtain a credit report", "public-record information, payment history, and communications through the Services", "usage information collected when accessing the Website or Services, and anything else you provide"], note: "The Website does not respond to Do Not Track (DNT) signals. Third-party applications and plugins may handle these signals differently." },
      { title: "How We Collect and Use Information", paragraphs: ["We use Personal Information to provide vacancy marketing, rental applications, tenant screening, and rent-payment Services; maintain, evaluate, and improve the Website; communicate with you; fulfill information requests; deliver Services; and provide support.", "Cookies recognize your browser and may store identifiers and preferences. We use them to improve Website and Service quality and understand trends. You can block cookies in your browser, but some features may not work correctly.", "Arendnik may collect email addresses through cookies and pixels with trusted third-party partners. Those partners may combine email data with other information, such as a mailing address, so relevant offers can be sent by direct mail. To opt out, contact admin@arendnik.com or manage notifications in your account.", "Google Analytics uses cookies to collect standard log and visitor-behavior information in anonymous form. Information about Website use, including IP address, is sent to Google to produce statistical reports."], links: [["Google Analytics privacy information", "https://support.google.com/analytics/answer/6004245?hl=en"]] },
      { title: "How We Share and Disclose Information", paragraphs: ["We may disclose Personal Information to tenants, landlords, credit bureaus, and similar companies to provide Services; to comply with legal requirements, protect rights, prevent harm, or respond to subpoenas and court orders; to marketers when you have consented or not opted out; and to contractors and service providers supporting our business.", "Aggregated or de-identified online and usage information may be shared with business partners, advertisers, investors, users, and other parties. We may share Personal Information with affiliates and with a new or prospective owner during a merger, acquisition, reorganization, or asset sale, subject to confidentiality safeguards. We may also share it with others when you consent."] },
      { title: "Data Storage and Retention", paragraphs: ["Personal Information may be stored on Arendnik’s servers, employees’ computers, or cloud-storage providers. We retain it during the business relationship, for the purposes described in this Policy, or for another period allowed or required by law; this may be indefinitely."] },
      { title: "Data Security", paragraphs: ["We use industry-standard physical, technical, and administrative safeguards. The Internet is not completely secure, so we cannot guarantee the security of information you transmit. You are responsible for protecting your account and credentials. Content stored or sent through the Website, as well as emails and other communications, is not encrypted; do not assume it is private or send confidential information through these channels."] },
      { title: "Making Changes to Your Personal Information", paragraphs: ["To ask questions or request updates, email admin@arendnik.com or make changes in your account. Opt out of marketing emails in account management or through the unsubscribe feature in the message."] },
      { title: "Categories of Third Parties We Disclose Information To", items: ["subprocessors, including cloud-hosting providers and payment processors, to operate the Website", "credit bureaus, to obtain or report credit information when directed by a tenant", "marketing services, to provide relevant advertising to prospective and existing customers"] },
    ],
  },
};

const RU_COPY = {
  terms: {
    title: "УСЛОВИЯ ПОЛЬЗОВАНИЯ",
    sections: [
      { title: "1. Принятие Условий пользования", paragraphs: ["Global Startup Consulting («Arendnik», «мы») управляет Веб-сайтом, его поддоменами, мобильными приложениями и расширениями. Пользоваться им могут лица старше 18 лет, способные заключать обязательные договоры. Используя Веб-сайт, вы подтверждаете соответствие этим требованиям и согласие с Условиями. Если вы не согласны или не соответствуете требованиям, не используйте Веб-сайт.", "Мы можем изменять Условия, публикуя новую редакцию. Изменения действуют с момента публикации, а дальнейшее использование означает согласие с ними. Периодически проверяйте Условия."] },
      { title: "2. О Веб-сайте и роли Arendnik", paragraphs: ["Веб-сайт предоставляет инструменты для управления недвижимостью и аренды, включая маркетинг свободных объектов, заявки, проверку арендаторов и обработку платежей. Им могут пользоваться арендаторы, арендодатели, управляющие недвижимостью и их представители.", "Arendnik может содействовать сделкам, но не является их стороной и не выступает арендодателем, управляющим, брокером или агентом. Общая юридическая информация и шаблоны документов не являются юридической консультацией. Перед заключением договоров обратитесь к юристу."] },
      { title: "3. Доступ к Веб-сайту", paragraphs: ["Для отдельных функций могут потребоваться регистрационные данные. Предоставляемая информация должна быть точной, полной и актуальной. Указывая номер телефона, вы соглашаетесь на связь с вами; могут применяться тарифы оператора. Обработка данных регулируется Политикой конфиденциальности.", "Храните имя пользователя, пароль и другие учётные данные в тайне. Добавленный вами уполномоченный администратор может получить почти полный доступ к аккаунту, включая сообщения, платежи, финансовые и банковские данные, но не сможет менять имя, электронную почту, телефон владельца и настройки уведомлений. Вы отвечаете за действия через аккаунт, должны немедленно сообщать о несанкционированном доступе и завершать сеанс, особенно на общедоступном устройстве.", "Мы можем отключить учётные данные или ограничить, изменить либо закрыть доступ к Веб-сайту и его функциям без предварительного уведомления; мы не отвечаем за их недоступность.", "Электронные коммуникации: используя Веб-сайт, вы соглашаетесь вести дела в электронной форме и получать связанные с ним сообщения, документы, уведомления, раскрытия, договоры и соглашения по электронной почте. Согласие действует в период использования и до отправки сведений о соответствующих операциях. Данные и настройки можно обновить в аккаунте."] },
      { title: "4. Использование Веб-сайта", paragraphs: ["Используйте Веб-сайт только законно и в соответствии с Условиями. Запрещается:"], items: ["нарушать применимое законодательство или причинять вред несовершеннолетним", "рассылать спам или рекламу без разрешения, выдавать себя за другого или мешать другим пользователям", "перегружать, повреждать или нарушать работу Веб-сайта и действий других пользователей", "автоматически или вручную копировать и отслеживать материалы без письменного разрешения", "внедрять вредоносное ПО, получать несанкционированный доступ к системам или данным, проводить DoS/DDoS-атаки или иным образом мешать работе Веб-сайта"] },
      { title: "5. Пользовательский контент", paragraphs: ["Вы можете размещать сообщения, тексты, изображения, файлы и другие материалы. Права на них остаются у вас, но вы отвечаете за законность, безопасность и соблюдение прав третьих лиц. Мы не гарантируем конфиденциальность или защиту контента и можем проверять, отклонять, редактировать, удалять его или ограничивать доступ.", "Не размещайте материалы, нарушающие интеллектуальные или иные права, содержащие угрозы, оскорбления, клевету, нарушение приватности, непристойности, незаконный или вредный контент, инструкции для причинения вреда либо ложные сведения об авторстве или одобрении.", "Размещая контент, вы подтверждаете наличие необходимых прав и предоставляете Arendnik всемирную, безвозмездную, бессрочную, безотзывную, неисключительную, передаваемую и сублицензируемую лицензию на его использование, копирование, распространение, перевод, изменение, показ, исполнение, передачу и публикацию, в том числе для бизнеса и рекламы в пределах закона. Другие пользователи могут использовать контент лично и некоммерчески через функции Веб-сайта. Вы отказываетесь от требований, связанных с моральными правами, в допустимых законом пределах."] },
      { title: "6. Использование размещённой информации", paragraphs: ["Информация на Веб-сайте предназначена для общего ознакомления и поддержки интерактивных услуг. Мы не гарантируем её точность, полноту или полезность; вы полагаетесь на неё на свой риск.", "Проверки личности и меры против мошенничества, включая проверки третьих сторон, не гарантируют личность пользователя или эффективность проверки. Сделки с пользователями и третьими лицами совершаются на ваш риск. За сторонние материалы отвечает их поставщик."] },
      { title: "7. Интерактивные услуги", paragraphs: ["Функции Веб-сайта помогают арендодателям готовить договоры и получать арендную плату, а арендаторам — подавать заявки и оплачивать аренду. Данные, необходимые для таких услуг, включая имя, адрес и телефон, могут собираться Arendnik и передаваться соответствующим третьим лицам, например потенциальным арендодателям, поставщикам и сервисным компаниям, согласно Политике конфиденциальности."] },
      { title: "8. Платёжные операции", paragraphs: ["Arendnik не является стороной платежей между пользователями, не хранит переводимые ими средства и не отвечает за их использование получателями. При оплате картой с плательщика может взиматься комиссия за обработку или удобство; за получение платежа через Веб-сайт комиссия не взимается.", "Поддерживайте актуальность банковских, ACH и карточных данных плательщика и получателя. Регулярные платежи можно отменить в аккаунте или письмом на admin@arendnik.com; уже обрабатываемая операция может быть завершена.", "Предоставляя платёжные данные, вы разрешаете передавать их Ameriabank или другим платёжным провайдерам для обработки платежей. За неуспешные платежи и недостаток средств могут взиматься штрафы и NSF-сборы; получатель сохраняет право требовать неоплаченные суммы.", "При возврате, чарджбэке или споре соответствующие средства могут быть списаны или возвращены. Мы можем отменить платёж после получения уведомления о споре, ограничить аккаунт при чрезмерных спорах, расследовать мошенничество и взыскивать суммы законными способами. Неоплаченные суммы могут быть переданы коллекторам, а аккаунт — закрыт. Arendnik не является коллекторским агентством, не гарантирует платежи третьих лиц и не принимает на себя риск неплатежа."] },
      { title: "9. Объявления об аренде", paragraphs: ["Размещая объект, вы подтверждаете, что являетесь его владельцем или надлежащим образом уполномоченным представителем. Arendnik может передавать объявления на крупные площадки, но не гарантирует их публикацию третьими лицами. Объявление готовится совместно с вами; вы должны проверить и подтвердить его точность до публикации."] },
      { title: "10. Юридическая информация и формы", paragraphs: ["Юридическая информация и формы самообслуживания, включая договоры аренды, носят общий характер, предоставляются «как есть» и не являются юридической консультацией или заменой помощи квалифицированного юриста. Они могут быть неполными, устаревшими или неприменимыми к вашей ситуации и юрисдикции. Проверьте местное законодательство и проконсультируйтесь со своим юристом.", "Arendnik может направить заполненные формы сертифицированному нотариусу для заверения и легализации; нотариальное заверение особенно рекомендуется для долгосрочной аренды. Вы используете формы на свой риск. Связанные с ними споры разрешаются их сторонами вне Веб-сайта."] },
      { title: "11. Плата (вознаграждение)", paragraphs: ["Функции могут предоставляться бесплатно, за разовую плату, по подписке или иной законной модели. Плата предоставляет лицензию на использование, а не право собственности; лицензия может не переноситься между устройствами или системами. Мы можем менять стоимость. Взимаемые платежи не возвращаются."] },
      { title: "12. Права интеллектуальной собственности", paragraphs: ["Веб-сайт, его программное обеспечение, контент, функции и дизайн принадлежат Компании, лицензиарам или поставщикам и защищены законом. Без разрешения нельзя копировать, распространять, изменять, публиковать, перепродавать или коммерчески использовать материалы.", "Разрешены временные технические копии, кэш браузера, одна разумная копия страниц для личного архива и одна личная некоммерческая копия приложения при соблюдении его лицензии. Не изменяйте материалы и не удаляйте уведомления о правах. Запросы на иное использование направляйте на admin@arendnik.com. Все явно не предоставленные права сохраняются."] },
      { title: "13. Ссылки на Веб-сайт и функции социальных сетей", paragraphs: ["Можно добросовестно и законно ссылаться на главную страницу, не создавая впечатления связи или одобрения Arendnik без письменного согласия. Функции соцсетей используйте только предоставленным способом. Без разрешения нельзя размещать ссылки с чужих сайтов, встраивать Веб-сайт во фрейм или ссылаться на другие разделы. Мы можем отозвать разрешение или отключить функции без уведомления."] },
      { title: "14. Ссылки с Веб-сайта", paragraphs: ["Ссылки на сторонние ресурсы предоставляются для удобства. Мы не контролируем их содержание и не отвечаем за них. Переходите по таким ссылкам на свой риск и с учётом условий и политики конфиденциальности соответствующего ресурса."] },
      { title: "15. Мониторинг и обеспечение соблюдения", paragraphs: ["Мы можем проверять личность, запрашивать дополнительные сведения, подтверждать электронную почту или платёжные инструменты и сверять данные с источниками третьих лиц. Мы можем раскрывать сведения лицам, заявляющим о нарушении их прав, удалять контент, принимать правовые меры, сотрудничать с судами и правоохранительными органами, а также приостанавливать или прекращать доступ, в том числе при нарушении Условий.", "Мы не обязаны проверять материалы до публикации или немедленно удалять нежелательный контент и не обязаны постоянно контролировать пользовательские материалы."] },
      { title: "16. Отказ от гарантий", paragraphs: ["Вы используете Веб-сайт, его ПО, функции, услуги и контент на свой риск. Они предоставляются «как есть» и «по мере доступности» без явных или подразумеваемых гарантий. В максимально разрешённых законом пределах мы не гарантируем соответствие вашим требованиям, доступность, точность, безопасность, полезность, своевременность, бесперебойность или исправление ошибок, а также товарное качество, отсутствие нарушений или пригодность для конкретной цели."] },
      { title: "17. Ограничение ответственности", paragraphs: ["В максимально разрешённых законом пределах Компания, её аффилированные лица, лицензиары, поставщики и сервисные провайдеры не отвечают за прямые, косвенные, специальные, случайные, последующие или штрафные убытки из-за использования или невозможности использования Веб-сайта, ссылок, материалов или услуг, включая травмы, эмоциональный вред, потерю дохода, прибыли, бизнеса, сбережений, использования, деловой репутации или данных, даже если ущерб был предсказуем. Это не ограничивает ответственность, которую нельзя исключить по закону."] },
      { title: "18. Возмещение убытков", paragraphs: ["Вы обязуетесь защищать и возмещать Компании, её аффилированным лицам, лицензиарам, поставщикам и сервисным провайдерам требования, ущерб, расходы и разумные юридические издержки, возникшие из-за нарушения вами Условий или использования Веб-сайта, включая ваш контент и доверие к функциям или материалам."] },
      { title: "19. Применимое право и юрисдикция", paragraphs: ["Условия регулируются законодательством Республики Армения без учёта коллизионных норм."] },
      { title: "20. Разрешение споров", paragraphs: ["Сначала стороны пытаются урегулировать спор напрямую: письменно описывают проблему, документы и предлагаемое решение. Направляйте уведомления на admin@arendnik.com; мы свяжемся с вами по контактам аккаунта. Если спор не решён в течение 30 дней, его можно передать в суд для рассмотрения судьёй."] },
      { title: "21. Прочие условия", paragraphs: ["Отказ от требований по одному нарушению не означает отказа от последующих. Заголовки приведены для удобства. Если положение недействительно, исключается только оно, а остальные продолжают действовать. Условия составляют полное соглашение и заменяют предыдущие договорённости.", "Вы не можете передавать Условия или делегировать права и обязанности без нашего предварительного письменного согласия. Мы можем передать их без вашего согласия и уведомления."] },
      { title: "22. Комментарии и обращения", paragraphs: ["Отзывы, комментарии, запросы технической поддержки и другие обращения по поводу Веб-сайта отправляйте на admin@arendnik.com. Спасибо за посещение Веб-сайта."] },
    ],
  },
  privacy: {
    title: "ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ",
    sections: [
      { title: "О Политике", paragraphs: ["Политика описывает, как Arendnik собирает, использует и раскрывает информацию, какие у вас есть варианты и как защищаются данные. Персональная информация — сведения, позволяющие идентифицировать вас, например имя, почтовый адрес, телефон, электронная почта или IP-адрес. Вопросы направляйте на admin@arendnik.com."] },
      { title: "Применимость", paragraphs: ["Политика распространяется на www.arendnik.com, интерактивные сервисы для маркетинга свободных объектов, заявок на аренду, проверки арендаторов и платежей, а также другие взаимодействия с Arendnik, например запросы поддержки или общение в социальных сетях. Если вы не согласны, не используйте Сайт и Сервисы."] },
      { title: "Изменения Политики", paragraphs: ["Мы можем обновлять Политику. О существенных изменениях можем сообщить по электронной почте, уведомлением на главной странице или в личном кабинете. После уведомления ознакомьтесь с новой редакцией."] },
      { title: "Информация, которую мы собираем", paragraphs: ["Данные собираются при использовании Сайта, регистрации или передаче информации; мы также можем получать их от партнёров, аффилированных лиц и из открытых источников. Возможные данные:"], items: ["имя, почтовый и текущий адрес, электронная почта, телефон и название компании", "логин, пароль и другие данные для входа", "история аренды, доходы, сведения о домашних животных и курении", "документы для идентификации, включая водительские права и справки о доходах", "данные об объекте недвижимости и аккаунте арендодателя", "кредитные данные и номер социального страхования при вашем разрешении", "платёжная история, переписка через Сервисы и данные об использовании Сайта", "любая иная информация, которую вы предоставляете"], note: "Сайт не поддерживает сигналы Do Not Track (DNT)." },
      { title: "Как мы используем информацию", paragraphs: ["Для предоставления Сервисов (маркетинг объектов, заявки, проверка арендаторов, аренда и платежи), поддержки, улучшения и администрирования Сайта, связи с вами, предоставления информации и обработки запросов.", "Файлы cookie помогают распознавать браузер, сохранять настройки и анализировать использование Сайта. Их можно отключить в настройках браузера, но некоторые функции могут работать некорректно.", "Мы используем Google Analytics для анализа посещаемости; сведения, включая IP-адрес, передаются Google."], links: [["Информация Google Analytics", "https://support.google.com/analytics/answer/6004245?hl=ru"]] },
      { title: "Как мы делимся информацией", items: ["с третьими лицами, если этого требует закон, для защиты прав или исполнения судебных решений, а также с маркетинговыми целями при вашем согласии и с поставщиками услуг", "обезличенные данные могут предоставляться партнёрам, инвесторам и рекламодателям", "аффилированным лицам и правопреемникам при слиянии, поглощении или продаже активов", "другим компаниям или организациям с вашего согласия"] },
      { title: "Хранение и защита данных", paragraphs: ["Данные могут храниться на серверах Arendnik, компьютерах сотрудников или у облачных провайдеров. Срок хранения связан с деловыми отношениями и требованиями закона. Мы применяем стандартные физические, технические и административные меры безопасности, однако Интернет не является полностью безопасным, поэтому абсолютную защиту гарантировать нельзя."] },
      { title: "Изменение персональных данных", items: ["напишите на admin@arendnik.com для обновления данных", "измените данные в личном кабинете, если такая функция доступна", "откажитесь от рекламных писем в настройках или по ссылке отписки в письме"] },
      { title: "Категории третьих лиц, которым раскрываются данные", items: ["подрядчики, включая хостинг-провайдеров и платёжные системы", "кредитные бюро", "маркетинговые сервисы"] },
    ],
  },
};

// Account deletion instructions (required by the app stores). Reachable only by its URL: nothing on the site links to it.
const ACCOUNT_DELETE_PATHS = { en: "/en/account-delete/", hy: "/hy/account-delete/", ru: "/ru/account-delete/" };
const SUPPORT_EMAIL = "admin@arendnik.com";
const ACCOUNT_DELETE_COPY = {
  en: {
    title: "Account Deletion Request",
    sections: [
      {
        blocks: [
          { p: "If you wish to have your account and associated data deleted, please follow these steps:" },
          { ol: ["Click on the Profile Icon", "Click on My Account", "Scroll down and click on Delete Account", "Confirm Account Deletion"] },
          { email: "If you have any issues with this process, please contact us directly at" },
        ],
      },
      {
        title: "What Happens When You Delete Your Account",
        blocks: [
          { p: "Upon the deletion of your account, the following data will be removed:" },
          { ul: ["Your Profile Information", "All data and records associated with your activities within the app", "Any references or settings you've saved"] },
          { p: "Please note that some information may be retained for legal reasons or legitimate business purposes to the extent permitted by law. For example:" },
          { ul: ["Transaction records for financial auditing", "Aggregate non-personally identifiable data for statistical analysis"] },
        ],
      },
    ],
  },
  hy: {
    title: "Հաշվի ջնջման հայտ",
    sections: [
      {
        blocks: [
          { p: "Եթե ցանկանում եք ջնջել ձեր հաշիվը և դրա հետ կապված տվյալները, կատարեք հետևյալ քայլերը՝" },
          { ol: ["Սեղմեք պրոֆիլի պատկերակի վրա", "Սեղմեք «Իմ հաշիվը»", "Թերթեք ներքև և սեղմեք «Ջնջել հաշիվը»", "Հաստատեք հաշվի ջնջումը"] },
          { email: "Եթե այս գործընթացում խնդիրներ առաջանան, կապվեք անմիջապես մեզ հետ՝" },
        ],
      },
      {
        title: "Ինչ է տեղի ունենում հաշիվը ջնջելիս",
        blocks: [
          { p: "Հաշիվը ջնջելուց հետո կհեռացվեն հետևյալ տվյալները՝" },
          { ul: ["Ձեր պրոֆիլի տվյալները", "Հավելվածում ձեր գործողությունների հետ կապված բոլոր տվյալներն ու գրառումները", "Ձեր պահպանած հղումներն ու կարգավորումները"] },
          { p: "Նկատի ունեցեք, որ որոշ տեղեկություններ կարող են պահպանվել իրավական պատճառներով կամ օրինական բիզնես նպատակներով՝ օրենքով թույլատրված չափով։ Օրինակ՝" },
          { ul: ["Գործարքների գրառումները՝ ֆինանսական աուդիտի համար", "Ամփոփ, անձը չնույնականացնող տվյալներ՝ վիճակագրական վերլուծության համար"] },
        ],
      },
    ],
  },
  ru: {
    title: "Запрос на удаление аккаунта",
    sections: [
      {
        blocks: [
          { p: "Если вы хотите удалить свой аккаунт и связанные с ним данные, выполните следующие шаги:" },
          { ol: ["Нажмите на значок профиля", "Нажмите «Мой аккаунт»", "Прокрутите вниз и нажмите «Удалить аккаунт»", "Подтвердите удаление аккаунта"] },
          { email: "Если у вас возникнут трудности, свяжитесь с нами напрямую:" },
        ],
      },
      {
        title: "Что происходит при удалении аккаунта",
        blocks: [
          { p: "После удаления аккаунта будут удалены следующие данные:" },
          { ul: ["Информация вашего профиля", "Все данные и записи, связанные с вашими действиями в приложении", "Сохранённые вами ссылки и настройки"] },
          { p: "Обратите внимание, что некоторая информация может сохраняться по юридическим причинам или в законных деловых целях в пределах, допустимых законом. Например:" },
          { ul: ["Записи о транзакциях для финансового аудита", "Обобщённые обезличенные данные для статистического анализа"] },
        ],
      },
    ],
  },
};

const pagePath = (type, lang) =>
  type === "accountDelete" ? ACCOUNT_DELETE_PATHS[lang] : LEGAL_LINKS[lang][type === "terms" ? 0 : 1][1];

const pageCopy = (type, lang) =>
  type === "accountDelete"
    ? ACCOUNT_DELETE_COPY[lang]
    : (lang === "en" ? EN_COPY : lang === "ru" ? RU_COPY : LEGAL_COPY)[type];

function Block({ block }) {
  if (block.p) return <p>{block.p}</p>;
  if (block.ul) return <ul>{block.ul.map((item) => <li key={item}>{item}</li>)}</ul>;
  if (block.ol) return <ol>{block.ol.map((item) => <li key={item}>{item}</li>)}</ol>;
  if (block.email) return <p>{block.email} <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>;
  return null;
}

function LegalFooter({ type, lang }) {
  const otherLink = LEGAL_LINKS[lang][type === "terms" ? 1 : 0];

  return (
    <footer className="legal-footer">
      <Link to="/" className="legal-brand"><img src={logo} alt="Arendnik" /></Link>
      <Link to={otherLink[1]}>{otherLink[0]}</Link>
      <small>© Arendnik</small>
      <GranatCredit lang={lang} />
    </footer>
  );
}

export default function LegalPage({ type, lang = "hy" }) {
  const navigate = useNavigate();
  const page = pageCopy(type, lang);
  const otherLink = LEGAL_LINKS[lang][type === "terms" ? 1 : 0];

  const changeLanguage = (nextLang) => {
    localStorage.setItem("lang", nextLang);
    navigate(pagePath(type, nextLang));
  };

  useEffect(() => {
    const alternates = Object.fromEntries(LANGS.map((l) => [l, SITE + pagePath(type, l)]));
    const firstText =
      page.sections.find((section) => section.paragraphs?.length)?.paragraphs[0] ||
      page.sections[0]?.blocks?.find((block) => block.p)?.p ||
      page.title;
    const title = page.title.charAt(0) + page.title.slice(1).toLowerCase();
    applySeo({
      lang,
      title: `${title} | Arendnik`,
      description: firstText.length > 160 ? firstText.slice(0, 157).trimEnd() + "…" : firstText,
      canonical: alternates[lang],
      alternates,
    });
  }, [lang, page, type]);

  return (
    <div className="legal-page">
      <header className="legal-header">
        <Link className="legal-brand" to="/"><img src={logo} alt="Arendnik" /></Link>
        <div className="legal-header-actions">
          <nav>
            <Link to="/">{lang === "en" ? "Home" : lang === "ru" ? "Главная" : "Գլխավոր էջ"}</Link>
            <Link to={otherLink[1]}>{otherLink[0]}</Link>
          </nav>
          <div className="experience-languages" aria-label="Change language">
            {["hy", "en", "ru"].map((language) => (
              <button
                key={language}
                type="button"
                className={language === lang ? "active" : ""}
                aria-pressed={language === lang}
                onClick={() => changeLanguage(language)}
              >
                {LANGUAGE_LABELS[language]}
              </button>
            ))}
          </div>
        </div>
      </header>
      <main className="legal-content">
        <h1>{page.title}</h1>
        {page.sections.map((section, index) => (
          <section className="legal-section" key={section.title || index}>
            {section.title && <h2>{section.title}</h2>}
            {section.blocks?.map((block, i) => <Block key={i} block={block} />)}
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.items && (
              <ul>
                {section.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {section.links?.map(([label, href]) => (
              <p key={href}><a href={href} target="_blank" rel="noreferrer">{label}</a></p>
            ))}
            {section.note && <p className="legal-note">{section.note}</p>}
          </section>
        ))}
        <LegalFooter type={type} lang={lang} />
      </main>
    </div>
  );
}
