const APP_DATA = Object.freeze({
  redirect: {
    selector: ".s-product-card-image a", // مسار أول منتج في الصفحة الرئيسية
  },
  payments: {
    sourceSelector:
      "footer.store-footer .s-payments-list-wrap .s-payments-list", // عناصر الدفع في الفوتر
    targetSelector: ".product-single .main-content .whitespace-nowrap", // مكان نسخ عناصر الدفع فيه
  },
  removeButton: {
    extraSelectors: [
      ".s-add-product-button-main:not(.w-full) > salla-button", // زر الإضافة اللي هيتشال (الأساسي)
      ".top-navbar", // شريط الترويسة العلوي
      ".main-content >div.flex:has(> salla-social-share)", // زر المشاركة الاجتماعية
      "form.form.product-form .s-add-product-button-main salla-button.s-button-wrap", // زر الإضافة السفلي
      "salla-comments:has(salla-comment-form.hydrated:empty)", // قسم التعليقات الفارغ
    ],
  },
  faq: {
    showOn: "product-single", // اسم الكلاس اللي لو موجود نظهر الـ FAQ
    title: "الأسئلة المتكررة",
    VideoSrc: "https://www.youtube.com/embed/LT5BfD7d7oM", // قيديو القسم
    questions: [
      {
        q: "كيف الأكل يستوي في البقجة؟",
        a: "البقجة مصممة لحفظ حرارة الطعام لمدة ٨ ساعات، مما يسمح للطعام بالاستمرار في الطهي ببطء وبشكل متساوٍ.",
      },
      {
        q: "هل قماش البقجة يتحرق؟",
        a: "لا، قماش البقجة مصنوع من مواد مقاومة للحرارة العالية وآمنة تماماً للاستخدام مع الأواني الساخنة.",
      },
      {
        q: "يصير احط الصينية بالبقجة؟",
        a: "نعم، البقجة مصممة لتناسب الصواني والأواني بمختلف الأحجام، وهي آمنة تماماً للاستخدام مع الصواني الساخنة.",
      },
      {
        q: "هل في ضمان؟",
        a: "نعم، نقدم ضمان لمدة سنة كاملة على جودة المنتج وأدائه في ظروف الاستخدام العادية.",
      },
    ],
  },
  whatsapp: {
    phone: "+966503190961", // رقم الهاتف
    imgSrc: "https://i.ibb.co/ksLPqnFM/apple.png", // رابط صورة الأيقونة
    message: "تواصل معنا..", // الرسالة الظاهرة
    hideDelay: 30000, // مدة إخفاء الرسالة (بالملي ثانية)
  },
  announcement: {
    text: "📣 شحن مجاني إذا طلبك يفوق ١٩٩ ريال! ⏰ العرض لفترة محدودة!", // نص الإعلان
    repeat: 3, // عدد مرات التكرار داخل التراك
  },
  promoPopup: {
    targetURL:
      "https://boagasa.com/%D8%B9%D8%B1%D8%B6-%D9%A3-%D8%A8%D9%82%D8%AC%D8%A7%D8%AA/p2098636645",
    timeout: 30000,
    messageTitle: "حيّاك الله في متجرنا",
    messageSub: "احصل على خصم، وشحن مجاني",
    buttonText: "احصل على الخصم الآن",
    notice:
      "* بمتابعة هذا النموذج، سيتم التسجيل لتلقي رسائلنا على الواتساب. ويمكنك الإلغاء في أي وقت.",
  },
  rearrangeProductContent: {
    selector: ".product-single .main-content > *",
  },
  heroBanner: {
    selector: ".product-single header + .container",
    image: "https://files.easy-orders.net/1741963318198899662.webp",
    title: "بقجة الطعام الحرارية",
    subtitle: "حافظي على دفء أكلك دائماً",
  },
  specsSection: {
    selector: ".product-single header ~ .container", // السكشن هيتحط بعد البانر مباشرة
    FormSelector: "form.form.product-form .s-add-product-button-main", // السكشن هيتحط بعد البانر مباشرة
    heading: "مواصفات البقجة الحرارية",
    paragraph:
      "حقيبتك الحرارية المثالية التي تحافظ على حرارة الطعام لمدة ٨ ساعات مصممة لتناسب احتياجاتك اليومية بأناقة وعملية لا مثيل لها",
    buttonText: "اطلبي الحين بقجة الطعام",
    buttonLink: "#product_selection",
    items: [
      {
        icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#FF6B35" stroke-width="1.5"></path><path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#FF6B35" stroke-width="1.5"></path><path d="M12 7V9M12 15V17M7 12H9M15 12H17" stroke="#FF6B35" stroke-width="1.5"></path></svg>`,
        text: "تقليل استهلاك الغاز والكهرباء",
      },
      {
        icon: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#FF6B35" stroke-width="1.5"></circle><path d="M12 7V12L15 15" stroke="#FF6B35" stroke-width="1.5"></path></svg>`,
        text: "توفير الوقت والجهد",
      },
      {
        icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M15 7C16.1046 7 17 6.10457 17 5C17 3.89543 16.1046 3 15 3C13.8954 3 13 3.89543 13 5C13 6.10457 13.8954 7 15 7Z" fill="#FFE4D9"></path><path d="M12 21H6C4.89543 21 4 20.1046 4 19V5C4 3.89543 4.89543 3 6 3H12M15 7C16.1046 7 17 6.10457 17 5C17 3.89543 16.1046 3 15 3C13.8954 3 13 3.89543 13 5C13 6.10457 13.8954 7 15 7ZM15 7V21" stroke="#FF6B35" stroke-width="1.5"></path></svg>`,
        text: "إكمال طهي الطعام",
      },
      {
        icon: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" fill="#FFE4D9"></path><path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#FF6B35" stroke-width="1.5"></path><path d="M12 7V9M12 15V17M7 12H9M15 12H17" stroke="#FF6B35" stroke-width="1.5"></path></svg>`,
        text: "حفظ الحرارة ٨+ ساعات",
      },
    ],
  },
  sizes: [
    {
      label: "كبير",
      title: "البقجة مقاس كبير + شحن مجاني",
      oldPrice: 250,
      newPrice: 199,
      saving: 50,
    },
    {
      label: "متوسط",
      title: "البقجة مقاس متوسط + شحن مجاني",
      oldPrice: 220,
      newPrice: 179,
      saving: 40,
    },
    {
      label: "صغير",
      title: "البقجة مقاس صغير + شحن مجاني",
      oldPrice: 180,
      newPrice: 149,
      saving: 30,
    },
    {
      label: "كبير ومتوسط",
      title: "عرض مقاسين كبير ومتوسط",
      oldPrice: 470,
      newPrice: 349,
      saving: 120,
    },
    {
      label: "كبير ومتوسط وصغير",
      title: "عرض ٣ مقاسات كبير ومتوسط وصغير",
      oldPrice: 650,
      newPrice: 499,
      saving: 200,
    },
    {
      label: "٣ بقجات حجم كبير",
      title: "عرض ٣ بقجات حجم كبير",
      oldPrice: 750,
      newPrice: 499,
      saving: 150,
    },
  ],
});

// ========== Page Control & Redirection ==========
document.body.classList.add("hidden");

// === Generate FAQ HTML ===
const createFAQSection = () => {
  const { title, VideoSrc, questions } = APP_DATA.faq;
  return `
    <section class="faq">
      <div class="container">
        <h2>${title}</h2>
        <div class="faq-content">
          <div class="faq-image">
              <iframe src="${VideoSrc}" 
                style="position:absolute; top:0; left:0; width:100%; height:100%;" 
                frameborder="0" allowfullscreen>
              </iframe>
          </div>
          <div class="faq-list">
            ${questions
              .map(
                (item) => `
              <div class="faq-item" data-id="${Math.floor(
                1e5 + Math.random() * 9e5
              )}">
                <button class="faq-question">
                  <svg class="arrow-icon" viewBox="0 0 24 24" fill="none">
                    <path d="M5 9L12 15L19 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                  </svg>
                  <span>${item.q}</span>
                </button>
                <div class="faq-answer" style="height:0px;">
                  <p>${item.a}</p>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>
  `;
};

// === Insert FAQ Into Page ===
const insertFAQ = () => {
  if (!document.body.classList.contains(APP_DATA.faq.showOn)) return;
  const section = createFAQSection();
  const footerWrap = document.querySelector("div:has(+footer.store-footer)");
  footerWrap?.insertAdjacentHTML("beforebegin", section);
};

// === Toggle FAQ Items ===
const handleFAQToggle = (e) => {
  const btn = e.target.closest(".faq-question");
  if (!btn) return;

  const item = btn.closest(".faq-item");
  const answer = item.querySelector(".faq-answer");
  const isOpen = item.classList.contains("active");

  document.querySelectorAll(".faq-item").forEach((el) => {
    el.classList.remove("active");
    el.querySelector(".faq-answer").style.height = "0px";
  });

  if (!isOpen) {
    item.classList.add("active");
    answer.style.height = answer.scrollHeight + "px";
  }
};

// ========== Hero Banner ==========
const AddHeroBanner = () => {
  const { selector, image, title, subtitle } = APP_DATA.heroBanner;
  const target = document.querySelector(selector);
  if (!target) return;

  const section = document.createElement("section");
  section.className = "hero";
  section.style.backgroundImage = `url("${image}")`;
  section.innerHTML = `
    <div class="overlay"></div>
    <div class="container">
      <div class="hero-content">
        <h1>${title}</h1>
        <p>${subtitle}</p>
      </div>
    </div>
  `;

  target.insertAdjacentElement("beforebegin", section);
};

// === Product Specs Section =====
const AddSpecsSection = () => {
  const {
    selector,
    FormSelector,
    heading,
    paragraph,
    buttonText,
    buttonLink,
    items,
  } = APP_DATA.specsSection;

  const target = document.querySelector(selector);
  if (!target) return;

  const section = document.createElement("section");
  section.className = "specs";
  section.innerHTML = `
    <div class="container">
      <h2 class="highlight">${heading}</h2>
      <div class="specs-content">
        <div class="specs-text">
          <p>${paragraph}</p>
          <a href="${buttonLink}">
            <button class="cta-button">${buttonText}</button>
          </a>
        </div>
        <div class="specs-grid">
          ${items
            .map(
              (item) => `
            <div class="spec-item">
              <div class="spec-icon">${item.icon}</div>
              <p>${item.text}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </div>
  `;
  document.querySelector(FormSelector).setAttribute("id", "product_selection");
  target.insertAdjacentElement("beforebegin", section);
};

// === Generate WhatsApp HTML ===
const createWhatsAppWidget = () => {
  const { phone, imgSrc, message } = APP_DATA.whatsapp;
  return `
    <div id="whatsapp-container">
      <a id="whatsapp-link" target="_blank" href="https://wa.me/${phone}">
        <img src="${imgSrc}" alt="WhatsApp" id="whatsapp-icon" />
      </a>
      <div id="whatsapp-message">${message}</div>
    </div>
  `;
};

// === Insert WhatsApp Into Page ===
const insertWhatsAppWidget = () => {
  const html = createWhatsAppWidget();
  document.body.insertAdjacentHTML("beforeend", html);
};

// === Auto-hide WhatsApp Message ===
const scheduleWhatsAppMessageHide = () => {
  setTimeout(() => {
    const msg = document.getElementById("whatsapp-message");
    if (msg) msg.style.display = "none";
  }, APP_DATA.whatsapp.hideDelay);
};

// === Generate Announcement Bar HTML ===
const createAnnouncementBar = () => {
  const { text, repeat } = APP_DATA.announcement;
  const repeatedText = Array.from(
    { length: repeat },
    () => `<div class="announcement-text">${text}</div>`
  ).join("");
  return `
    <div id="announcement-bar">
      <div id="announcement-track">
        ${repeatedText}
      </div>
    </div>
  `;
};

// === Insert Announcement Bar Into Page ===
const insertAnnouncementBar = () => {
  const html = createAnnouncementBar();
  document.body.insertAdjacentHTML("afterbegin", html);
};

// === Clone Payment Icons ===
const clonePaymentIcons = () => {
  const src = document
    .querySelector(APP_DATA.payments.sourceSelector)
    ?.cloneNode(true);
  const target = document.querySelector(APP_DATA.payments.targetSelector);
  src && target?.insertAdjacentElement("afterend", src);
};

// === Remove Extra Add Button ===
const removeUnwantedAddButton = () => {
  APP_DATA.removeButton.extraSelectors.forEach((sel) => {
    let tries = 0,
      max = 30;
    const timer = setInterval(() => {
      const el = document.querySelector(sel);
      if (el) el.remove();
      if (!document.querySelector(sel) || ++tries >= max) clearInterval(timer);
    }, 300);
  });
};

const insertSizeButtons = () => {
  const dropdown = document.querySelector('select[name="options[1505834503]"]');
  if (!dropdown || document.querySelector(".size-button-wrapper")) return;

  const createSizeBtn = (sizeData) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "size-button";
    btn.dataset.size = sizeData.label;

    const titleSpan = Object.assign(document.createElement("span"), {
      className: "size-title",
      textContent: sizeData.title,
    });

    const pricesWrapper = Object.assign(document.createElement("span"), {
      className: "size-prices",
    });
    pricesWrapper.append(
      Object.assign(document.createElement("span"), {
        className: "old-price",
        textContent: `${sizeData.oldPrice} ريال`,
      }),
      Object.assign(document.createElement("span"), {
        className: "new-price",
        textContent: `${sizeData.newPrice} ريال`,
      })
    );

    btn.append(titleSpan, pricesWrapper);

    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".size-button")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      [...dropdown.options].some((opt) => {
        if (opt.textContent.trim() === sizeData.label) {
          dropdown.value = opt.value;
          dropdown.dispatchEvent(new Event("change", { bubbles: true }));
          return true;
        }
      });
    });

    return btn;
  };

  const btnGroup = Object.assign(document.createElement("div"), {
    className: "size-button-wrapper",
  });
  APP_DATA.sizes.forEach((size) => btnGroup.appendChild(createSizeBtn(size)));

  dropdown.parentElement.insertBefore(btnGroup, dropdown);
  dropdown.style.display = "none";
};

const ensureButtonsAdded = () => {
  const interval = setInterval(() => {
    const dropdown = document.querySelector(
      'select[name="options[1505834503]"]'
    );
    if (dropdown && !document.querySelector(".size-button-wrapper")) {
      insertSizeButtons();
    }
    if (document.querySelector(".size-button-wrapper")) {
      clearInterval(interval);
    }
  }, 300);
};

// === Rearrange Product Content ===
const RearrangeContent = () => {
  document
    .querySelectorAll(APP_DATA.rearrangeProductContent.selector)
    .forEach((e, i) => {
      e.setAttribute("data-id", i);
    });
};

// === Show Page ===
const showBody = () => document.body.classList.remove("hidden");

// === Redirect From Homepage ===
const redirectToFirstProduct = () => {
  let tries = 0,
    max = 20;
  const timer = setInterval(() => {
    const link = document.querySelector(APP_DATA.redirect.selector)?.href;
    if (link) {
      clearInterval(timer);
      location.replace(link);
    } else if (++tries >= max) {
      clearInterval(timer);
      showBody();
    }
  }, 500);
};

// === Handle Non-Home Pages ===
const handleOtherPages = () => {
  insertAnnouncementBar(); // ✅ أول حاجة تظهر (شريط التنبيه)
  showBody(); // ✅ إظهار الصفحة
  clonePaymentIcons(); // ✅ نسخ وسائل الدفع
  removeUnwantedAddButton(); // ✅ إزالة الزر وعناصر إضافية
  insertFAQ(); // ✅ الأسئلة المتكررة
  AddHeroBanner();
  AddSpecsSection();
  insertWhatsAppWidget(); // ✅ أيقونة واتساب
  scheduleWhatsAppMessageHide(); // ✅ إخفاء الرسالة بعد مدة
  RearrangeContent();
  ensureButtonsAdded();
  insertSizeButtons();
  bindGlobalEvents(); // ✅ التفعيل عبر الدالة الجديدة
};

// === Window Load Handler ===
window.onload = () => {
  location.pathname === "/" ? redirectToFirstProduct() : handleOtherPages();
};

// === Bind Global Events ===
const bindGlobalEvents = () => {
  document.addEventListener("click", handleFAQToggle);
};
