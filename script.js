const recipesData = {
  sweets: {
    title: "Вкуснее, чем в кондитерской",
    isImageCard: true,
    items: [
      { title: "Печенье с M&M's", image: "images/mm-cookies.jpg" },
      { title: "Печенье-шарики с шоколадом", image: "images/choco-balls.jpg" },
      { title: "Новые орешки «Фисташки»", image: "images/pistachio.jpg" },
      { title: "Пирожное «Персики»", image: "images/peaches.jpg" },
      { title: "Печенье «Твикс»", image: "images/twix.jpg" }
    ]
  },
  childhood: {
    title: "Вкус детства",
    isImageCard: true,
    items: [
      { title: "Творожная запеканка", image: "images/casserole.jpg" },
      { title: "Мягкий творожный хворост", image: "images/khvorost.jpg" },
      { title: "Молочные коржики", image: "images/korzhiki.jpg" },
      { title: "Сочники с творогом", image: "images/sochniki.jpg" },
      { title: "Рогалики с повидлом", image: "images/rogaliki.jpg" }
    ]
  },
  fillings: {
    title: "Положи и съешь",
    isImageCard: true,
    items: [
      { title: "Начинки для пирогов", image: "images/pie-fillings.jpg" },
      { title: "Начинки для пиццы", image: "images/pizza-fillings.jpg" },
      { title: "Начинки для блинов", image: "images/pancake-fillings.jpg" },
      { title: "Начинки для заливного пирога", image: "images/quiche-fillings.jpg" },
      { title: "Начинки для слоёного теста", image: "images/puff-fillings.jpg" }
    ]
  },

  november: {
    title: "Не хлебом единым",
    isImageCard: true,
    items: [
      { title: "Салат «Снежные сугробы»", image: "images/sugroby.jpg" },
      { title: "Салат с копчёной курицей, хурмой и гранатом", image: "images/persimmon-salad.jpg" },
      { title: "Рулетики из красной рыбы", image: "images/salmon-rolls.jpg" },
      { title: "Творожные сырки с лимонной начинкой", image: "images/lemon-bars.jpg" },
      { title: "Сливочный суп с фрикадельками и грибами", image: "images/meatball-soup.jpg" },
      { title: "Сырные шарики с чесноком и зеленью", image: "images/cheese-balls.jpg" },
      { title: "Мясные гнёзда с яйцом", image: "images/meat-nests.jpg" },
      { title: "Деревенский суп с охотничьими колбасками", image: "images/hunter-soup.jpg" },
      { title: "Рикотта с хурмой и какао", image: "images/ricotta-persimmon.jpg" },
      { title: "Печень по-восточному в медово-соевом соусе", image: "images/honey-liver.jpg" }
    ]
  }
};

const galleryOverlay = document.getElementById("galleryOverlay");
const galleryTitle = document.getElementById("galleryTitle");
const recipesGrid = document.getElementById("recipesGrid");
const lightboxOverlay = document.getElementById("lightboxOverlay");

document.querySelectorAll(".category-card").forEach(btn => {
  btn.addEventListener("click", () => {
    const catKey = btn.dataset.category;
    const category = recipesData[catKey];
    if (!category) return;

    galleryTitle.textContent = category.title;
    recipesGrid.innerHTML = "";

    category.items.forEach(recipe => {
      const card = document.createElement("div");

      if (category.isImageCard) {
        card.className = "recipe-image-only";
        card.innerHTML = `<img src="${recipe.image}" alt="${recipe.title}" />`;

        card.addEventListener("click", () => {
          const lightboxImg = document.getElementById("lightboxImg");
          lightboxImg.src = recipe.image;
          lightboxImg.alt = recipe.title;
          lightboxImg.classList.add("full-recipe-img");
          document.querySelector(".lightbox-text").style.display = "none";
          lightboxOverlay.classList.remove("hidden");
        });
      } else {
        card.className = "recipe-photo-card";
        card.innerHTML = `
          <img src="${recipe.image}" alt="${recipe.title}" />
          <div class="recipe-photo-overlay">
            <span>${recipe.time}</span>
            <h4>${recipe.title}</h4>
            <p>${recipe.text}</p>
          </div>
        `;

        card.addEventListener("click", () => {
          const lightboxImg = document.getElementById("lightboxImg");
          lightboxImg.src = recipe.image;
          lightboxImg.alt = recipe.title;
          lightboxImg.classList.remove("full-recipe-img");
          document.querySelector(".lightbox-text").style.display = "block";
          document.getElementById("lightboxTime").textContent = recipe.time;
          document.getElementById("lightboxTitle").textContent = recipe.title;
          document.getElementById("lightboxDesc").textContent = recipe.text;
          lightboxOverlay.classList.remove("hidden");
        });
      }

      recipesGrid.appendChild(card);
    });

    galleryOverlay.classList.remove("hidden");
  });
});

document.getElementById("closeGallery").onclick = () => galleryOverlay.classList.add("hidden");
document.getElementById("closeLightbox").onclick = () => lightboxOverlay.classList.add("hidden");

galleryOverlay.onclick = (e) => {
  if (e.target === galleryOverlay) galleryOverlay.classList.add("hidden");
};

lightboxOverlay.onclick = (e) => {
  if (e.target === lightboxOverlay) lightboxOverlay.classList.add("hidden");
};

const articlesData = {
  ferritin: {
    tag: "Здоровье и питание · 5 минут чтения",
    title: "Как вернуть энергию и поднять ферритин с помощью еды",
    image: "images/ferritin.jpg",
    content: `
      <p>Бывает, что даже после длинных выходных нет сил встать с кровати, а привычный утренний кофе совсем не бодрит. Часто дело не в усталости от работы, а в том, что опустел наш внутренний «склад» железа — <strong>ферритин</strong>. Этот белковый комплекс связывает железо и удерживает его в безопасной форме, чтобы тело могло использовать этот резерв по мере надобности.</p>
      <p>Железо постоянно расходуется организмом: оно необходимо для образования эритроцитов, работы мышц и многих ферментов. Часть микроэлемента не используется сразу, а откладывается про запас в печени, костном мозге и селезёнке. Когда железа из пищи временно поступает меньше, организм достаёт накопленный резерв из этого «склада». А когда запасы тают, первыми сдаются наша выносливость, настроение и густота волос — появляется одышка и постоянная усталость. В кровь попадает лишь небольшая доля этого белка, но именно по ней можно судить о реальных резервах железа.</p>
      <p>Правда, здесь есть одна хитрость: уровень ферритина меняется и при воспалении. После инфекции, при хроническом заболевании или нагрузке на печень показатель может временно увеличиться, хотя тканям по-прежнему не хватает доступного железа. Поэтому отдельный результат анализа без оценки врача не используют для окончательного вывода.</p>
      <h4>На какие цифры ориентироваться</h4>
      <p>У каждого свой запас прочности, и лабораторные ориентиры зависят от пола и возраста. У женщин нормой считают <strong>15–150 мкг/л</strong>: нижняя граница ниже мужской из-за ежемесячных кровопотерь, но для лёгкости и сияющего вида лучше держать цифры ближе к <strong>40–60</strong>. У мужчин «склад» тратится медленнее и держит больший резерв — <strong>30–300 мкг/л</strong>. У детей и подростков ориентир составляет <strong>15–140 мкг/л</strong>, и во время скачков роста запасы у них расходуются особенно быстро. А у беременных женщин цифры плавно снижаются от <strong>55–90 мкг/л</strong> в начале срока до <strong>10–15 мкг/л</strong> к третьему триместру, ведь ресурсы теперь идут на двоих.</p>
      <p><em>Важно: если уровень ферритина заметно снижен, коррекция только питанием занимает много времени — для подбора дозировки препаратов и оценки анализов обязательно проконсультируйтесь с врачом.</em></p>
      <h4>Что поставить на стол, чтобы пополнить запасы</h4>
      <p>Если дефицит сильный, без назначенных специалистом добавок не обойтись, но правильное меню работает как лучшая ежедневная поддержка. Главные фавориты здесь — продукты с гемовым железом, которое усваивается легче всего: нежная говяжья печень, сочная говядина, индейка, рыба и морепродукты. Отличную компанию им составит растительная классика: рассыпчатая гречка, чечевица, нут, фасоль, свежий шпинат и горсть тыквенных семечек.</p>
      <h4>Два простых кулинарных правила</h4>
      <p>Чтобы ужин приносил максимум пользы, достаточно запомнить два сочетания. Во-первых, дружите железо с кислинкой: витамин C работает как природный проводник. Посыпьте тёплый салат с печенью или гречку рубиновыми зёрнами граната, добавьте дольку сладкого перца, брокколи или выжмите немного лимонного сока. Во-вторых, не запивайте обед кофе и чаем — кофеин, танины и молоко мешают железу всасываться, поэтому лучше выдержать паузу хотя бы час после еды, прежде чем налить любимый латте.</p>
    `
  },
  cinnamon: {
    tag: "Психология и вкус · 5 минут чтения",
    title: "Учёные доказали, что сладкоежки — самые добрые люди",
    image: "images/bakehouse.jpg",
    content:
      "<p>Бывает, что после долгого дня рука сама тянется к кусочку домашнего пирога или шоколадной конфете — и на душе сразу становится теплее и спокойнее. Таких людей мы с улыбкой называем <strong>сладкоежками</strong>: тех, для кого чашка чая без десерта кажется незаконченной историей. Но за этой милой привычкой стоит не просто любовь к сахару, а целая симфония из нашей биологии, генов и самых ранних воспоминаний.</p>" +
      "<p>С точки зрения природы тяга к сладкому заложена в нас с рождения: сладкий вкус всегда сигнализировал мозгу о быстрой энергии и безопасности. Кроме того, у каждого из нас свой «настройщик» рецепторов: за то, насколько ярко мы чувствуем сладость и как быстро получаем от неё радость, отвечают определённые гены (например, <em>GLUT2</em>, <em>DRD2</em> и <em>FTO</em>). А ещё десерт работает как мгновенный антистресс — по данным аналитиков ВЦИОМ, большинство людей регулярно балуют себя конфетами и выпечкой именно для того, чтобы поддержать себя в напряжённые дни.</p>" +
      "<h4>Почему любовь к десертам делает нас мягче</h4>" +
      "<p>Психологи из Геттисбергского колледжа провели любопытный эксперимент с участием жителей четырёх разных стран — Китая, Германии, Мексики и США. Результат удивил даже скептиков: во всех культурах люди, которые искренне любят сладкое, оказались более открытыми, отзывчивыми и готовыми прийти на помощь. Учёные связывают это с тем, что с самого детства сладость ассоциируется у нас с материнской заботой, праздником и безопасностью, и это внутреннее тепло мы во взрослом возрасте охотно возвращаем окружающим.</p>" +
      "<p>Ещё одно интересное открытие сделали нейробиологи из Высшей школы экономики. Выяснилось, что сладкоежки чаще выбирают небольшую, но гарантированную радость прямо сейчас вместо туманного выигрыша в будущем. И дело здесь вовсе не в нетерпеливости: просто опиоидная система мозга у любителей десертов тонко реагирует на тревогу и помогает бережно избегать лишнего стресса и неопределённости.</p>" +
      "<h4>Когда десерт в радость, а когда пора притормозить</h4>" +
      "<p>Любовь к домашней выпечке — прекрасная черта, если она остаётся источником удовольствия, а не единственным способом заглушить усталость. Психологи советуют прислушаться к себе: если пирожное заменяет полноценный обед, а после каждой конфеты вместо радости приходит чувство вины — возможно, организму сейчас не хватает не сахара, а простого отдыха, тёплого разговора или объятий.</p>" +
      "<h4>Как баловать себя сладостями с пользой</h4>" +
      "<p>Чтобы десерты приносили только лёгкость и хорошее настроение, достаточно соблюдать два простых правила. Во-первых, не ешьте сладкое на голодный желудок — пусть кусочек шарлотки или любимое печенье станут красивым финалом после сытного белкового обеда, тогда уровень сахара в крови останется ровным. Во-вторых, выбирайте честные домашние сладости с натуральными акцентами: печёные яблоки с корицей, творожную запеканку с ягодами, горький шоколад или орехи в мёде — они дарят ту самую глубокую радость, после которой хочется улыбаться миру.</p>"
  },

   oven: {
    tag: "Лёгкость и форма · 5 минут чтения",
    title: "Что съесть, чтобы похорошеть за неделю без голодовок",
    image: "images/beet-salad.jpg",
    content:
      "<p>Бытует мнение, что свежее лицо и лёгкость в походке рождаются не в косметичке, а на собственной кухне. Когда до важной встречи, праздника или долгожданного отпуска остаётся всего неделя, рука так и тянется урезать порции до минимума и сесть на жёсткую диету. Но от резкого голода организм только пугается, замедляет обмен веществ и начинает запасать воду, а кожа становится тусклой. Гораздо лучше работает мягкая перезагрузка меню: убрать лишнюю соль и сахар, добавить чистой воды, белка и хрустящей клетчатки.</p>" +
      "<p>Всего за семь дней такого режима уходит лишняя жидкость, налаживается пищеварение и появляется приятное чувство лёгкости после каждого приёма пищи. Секрет прост: тарелка должна быть объёмной и красивой, чтобы глаза и желудок наедались, а калорий при этом было немного.</p>" +
      "<h4>Три продукта для свежести и сияния</h4>" +
      "<p><strong>Клетчатка и овощи</strong> работают как мягкая щётка для организма: запечённая или отварная свёкла, свежие огурцы, хрустящий салат и ароматная зелень запускают пищеварение и быстро возвращают коже ровный тон. <strong>Лёгкий белок</strong> — творог, тунец в собственном соку, индейка или яйца — помогает мышцам оставаться в тонусе и надолго выключает тягу к перекусам. А <strong>полезные жиры</strong> из грецких орехов или капли оливкового масла питают кожу изнутри, чтобы она не сохла.</p>" +
      "<h4>Салат «Свекольный детокс» для лёгкости</h4>" +
      "<p>Чтобы не срываться по вечерам на булочки и сладкое, держите под рукой два проверенных рецепта, которые готовятся за пять минут. Первый — <strong>«Свекольный детокс»</strong>: сладковатая варёная свёкла в паре с нежным 5%-ным творогом, натуральным йогуртом, зубчиком чеснока и хрустящими грецкими орехами. Он даёт потрясающее долгое насыщение, мягко очищает организм и улучшает пищеварение без единой лишней калории.</p>" +
      "<div class=\"article-inline-media\"><img src=\"images/antizhor-salad.jpg\" alt=\"Салат Антижор\" /></div>" +
      "<h4>Салат «Антижор» для сытного ужина</h4>" +
      "<p>Второй фаворит этой недели — объёмный салат <strong>«Антижор»</strong> с тунцом в собственном соку, сочными томатами черри, хрустящим огурцом, красным луком, зеленью и каплей лимонного сока. В нём сочетаются максимум белка и большой объём свежих овощей, поэтому даже солидная миска такого ужина надолго утолит голод и пойдёт только на пользу фигуре.</p>" +
      "<h4>Маленькие привычки на эту неделю</h4>" +
      "<p>Постарайтесь ужинать за 3–4 часа до сна, заменив тяжёлые гарниры на такие белково-овощные миксы, а днём выпивайте стакан тёплой воды с долькой лимона перед едой. Уже через несколько дней просыпаться станет легче, а отражение в зеркале точно порадует.</p>"
  }
};

const articleOverlay = document.getElementById("articleOverlay");
document.querySelectorAll(".article-card").forEach(card => {
card.addEventListener("click", () => {
const key = card.dataset.article;
const article = articlesData[key];
if (!article) return;
articleOverlay.dataset.current = key;
document.getElementById("articleModalTag").textContent = article.tag;
document.getElementById("articleModalTitle").textContent = article.title;
document.getElementById("articleModalImg").src = article.image;
document.getElementById("articleModalImg").alt = article.title;
document.getElementById("articleModalText").innerHTML = article.content;
articleOverlay.classList.remove("hidden");
});
});
document.getElementById("closeArticle").onclick = () => articleOverlay.classList.add("hidden");
articleOverlay.onclick = (e) => {
if (e.target === articleOverlay) articleOverlay.classList.add("hidden");
};
document.addEventListener("keydown", (e) => {
if (e.key === "Escape") {
galleryOverlay.classList.add("hidden");
lightboxOverlay.classList.add("hidden");
articleOverlay.classList.add("hidden");
}
});

  document.getElementById("articleModalImg").onclick = function() {
  const lightboxImg = document.getElementById("lightboxImg");
  lightboxImg.src = this.src;
  lightboxImg.alt = this.alt;
  lightboxImg.classList.add("full-recipe-img");
  document.querySelector(".lightbox-text").style.display = "none";
  lightboxOverlay.style.zIndex = "200";
  lightboxOverlay.classList.remove("hidden");
};

