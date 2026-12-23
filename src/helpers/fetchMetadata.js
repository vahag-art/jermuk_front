// src/helpers/fetchMetadata.js

const homeMetaTitle = {
  en: "Moselle Armenia | Jermuk Hotel & SPA | Resort in Jermuk",
  ru: "Мозель Армения | Отель & СПА Джермук | Курорт в Джермуке",
  hy: "Moselle Armenia | Հյուրանոց և սպա Ջերմուկում | Առողջարան Ջերմուկում",
};

const galleryMetaTitle = {
  en: "Gallery | Moselle Armenia Hotel & SPA in Jermuk Resort",
  ru: "Галерея | Мозель Армения Отель & СПА на курорте Джермук",
  hy: "Պատկերասրահ | Moselle Armenia հյուրանոց և սպա Ջերմուկում",
};

const blogMetaTitle = {
  en: "Blog | Wellness, Travel & Culture Insights from Jermuk | Moselle Armenia",
  ru: "Блог | Здоровье, путешествия и культурные достопримечательности Джермука | Мозель Армения",
  hy: "Բլոգ | Առողջություն, ճամփորդություն և Ջերմուկի մշակութային տեսարժան վայրեր | Moselle Armenia",
};


const faqMetaTitle = {
  en: "FAQ | Moselle Armenia Hotel & SPA in Jermuk Resort",
  ru: "ЧЗВ | Мозель Армения Отель & СПА на курорте Джермук",
  hy: "ՀՏՀ | Moselle Armenia հյուրանոց և սպա Ջերմուկում",
};

const contactMetaTitle = {
  en: "Contact Us | Moselle Armenia Hotel & SPA in Jermuk Resort",
  ru: "Контакты | Мозель Армения Отель & СПА на курорте Джермук",
  hy: "Կապի միջոցներ  | Moselle Armenia հյուրանոց և սպա Ջերմուկում",
};


  const homeMetaDesc = {
    en: "Welcome to Moselle Armenia — a premier Jermuk hotel & spa offering luxury accommodations, wellness treatments, and breathtaking nature. Book your stay at the leading resort in Jermuk.", 
    ru: "Добро пожаловать в Мозель Армения - первоклассный отель и спа в Джермуке, предлагающий роскошные номера, оздоровительные процедуры и захватывающую дух природу. Забронируйте свой отдых на ведущем курорте в Джермуке.", 
    hy: "Բարի գալուստ Moselle Armenia բարձրակարգ հյուրանոց և սպա: Ջերմուկում գտնվող մեր հյուրանոցն առաջարկում է շքեղ սենյակներ, առողջարանային պրոցեդուրաներ: Ամրագրեք ձեր հանգիստը Ջերմուկի գեղատեսիլ անկյունում:"
    }

    const galleryMetaDesc = {
        en: "Explore the photo gallery of Moselle Armenia Hotel & SPA. Discover our elegant rooms, wellness facilities, mineral water treatments, and the scenic beauty of Jermuk Resort.", 
        ru: "Ознакомьтесь с фотогалереей отеля Мозель Армения Отель & СПА. Откройте для себя наши элегантные номера, оздоровительные комплексы, процедуры с минеральной водой и живописную красоту курорта Джермук.", 
        hy: "Ծանոթացե՛ք Moselle Armenia հյուրանոցին և սպա կենտրոնին մեր պատկերասրահում: Նրբաճաշակ համարների, առողջարանային համալիրների, հանքային ջրով պրեցոդուրաների և Ջերմուկի գեղատեսիլ բնության լուսանկարներ:"
    }

    const blogMetaDesc = {
        en: "Stay inspired with the Moselle Armenia Blog. Discover articles on wellness, spa treatments, travel tips, and the cultural highlights of Jermuk Resort and beyond.", 
        ru: "Будьте в курсе событий вместе с блогом Мозель Армения. Откройте для себя статьи о здоровье, спа-процедурах, советах по путешествиям и культурных особенностях курорта Джермук и не только.", 
        hy: "Հետևե՛ք իրադարձություններին Moselle Armenia հյուրանոցի բլոգում: Ընթերցե՛ք հոդվածներ առողջության, սպա պրոցեդուրաների, Ջերմուկի մշակութային առանձնահատկությունների մասին, խորհուրդներ Ջերմուկում հանգստանալու վերաբերյալ:"
    }
    const faqMetaDesc = {
        en: "Freqently asked questions Moselle Armenia Hotel & SPA. ", 
        ru: "Часто задаваемые вопросы Мозель Армения Отель & СПА.", 
        hy: "Հաճախակի տրվող հարցեր Moselle Armenia հյուրանոցի և բուժական սպա կենտրոնի հետ:"
} 

    const contactMetaDesc = {
        en: "Get in touch with Moselle Armenia Hotel & SPA. Find our location in Jermuk Resort, phone number, email, and contact form for reservations, inquiries, and spa bookings.", 
        ru: "Свяжитесь с Мозель Армения Отель & СПА. Наше местоположение на курорте Джермук, номер телефона, электронная почта и контактная форма для бронирования, запросов и спа-бронирования.", 
        hy: "Կապ հաստատեք Moselle Armenia հյուրանոցի և բուժական սպա կենտրոնի հետ: Մենք գտնվում ենք Ջերմուկ առողջարանային քաղաքում: Ամրագրման հեռախոսահամար, էլփոստ և կոնտակտային ձևանմուշ:"
}

export async function fetchMetadata({ pathname, locale = "hy" }) {
  const alias = pathname.split("/").pop();
  const isSingle = pathname.includes("/blog/") || pathname.includes("/rooms") || pathname.includes("/facilities");
  const BASE_URL = process.env.BASE_URL || 'https://www.mosellearmenia.com';

  try {
    if (pathname.includes("/rooms")) {
      const res = await fetch(`${BASE_URL}/api/room/?alias=${alias}`);
      const data = await res.json();
      return {
        title: data.metaTitle?.[locale] ?? homeMetaTitle[locale],
        description: data.metaDesc?.[locale] ?? homeMetaDesc[locale],
      };
    }

    if (pathname.includes("/facilities")) {
      const res = await fetch(`${BASE_URL}/api/facility/?alias=${alias}`);
      const data = await res.json();
      return {
        title: data.metaTitle?.[locale] ?? homeMetaTitle[locale],
        description: data.metaDesc?.[locale] ?? homeMetaDesc[locale],
      };
    }

    if (pathname.includes("/about")) {
      const res = await fetch(`${BASE_URL}/api/about`);
      const data = await res.json();
      return {
        title: data.metaTitle?.[locale] ?? homeMetaTitle[locale],
        description: data.metaDesc?.[locale] ?? homeMetaDesc[locale],
      };
    }

    if (pathname.includes("/blog/")) {
      const res = await fetch(`${BASE_URL}/api/blog/?alias=${alias}`);
      const data = await res.json();
      return {
        title: data.metaTitle?.[locale] ?? blogMetaTitle[locale],
        description: data.metaDesc?.[locale] ?? blogMetaDesc[locale],
      };
    }

    if (pathname.includes("/blogMain")) {
      return {
        title: blogMetaTitle[locale],
        description: blogMetaDesc[locale],
      };
    }

    if (pathname.includes("/gallery")) {
      return {
        title: galleryMetaTitle[locale],
        description: galleryMetaDesc[locale],
      };
    }

    if (pathname.includes("/contact")) {
      return {
        title: contactMetaTitle[locale],
        description: contactMetaDesc[locale],
      };
    }
	
    if (pathname.includes("/faqMain")) {
      return {
        title: faqMetaTitle[locale],
        description: faqMetaDesc[locale],
      };
    }

    return {
      title: homeMetaTitle[locale],
      description: homeMetaDesc[locale],
    };
  } catch (e) {
    console.error("Metadata fetch failed:", e);
    return {
      title: homeMetaTitle[locale],
      description: homeMetaDesc[locale],
    };
  }
}