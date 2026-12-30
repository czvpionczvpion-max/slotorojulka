(() => {
  const I18N = {
    pl: {
      "meta.title": "Slotoro — 10 000 zł + 250 FS ♡",
      "meta.desc": "Slotoro: bonus powitalny 10 000 zł + 250 free spinów z depozytem.",
      "nav.pack": "Oferta",
      "nav.how": "Jak odebrać",
      "nav.faq": "FAQ",
      "cta.register": "Odbierz bonus ♡",
      "cta.claim": "Odbierz 10 000 zł + 250 FS ♡",
      "cta.claim150": "Odbierz 10 000 zł + 250 FS ♡",
      "hero.eyebrow": "Bonus powitalny ♡",
      "hero.title": "10 000 zł + 250 FS",
      "hero.lead": "Free spiny z depozytem. Pakiet powitalny w Slotoro.",
      "verify.title": "Free spiny po weryfikacji ♡",
      "verify.text": "Potwierdź numer telefonu i e-mail, żeby dostać free spiny.",
      "pack.eyebrow": "Oferta ♡",
      "pack.title": "Twój bonus w Slotoro",
      "pack.lead": "10 000 zł + 250 FS z depozytem. Albo 70 FS bez depozytu na Coin Win Express.",
      "dep1.tag": "Bonus",
      "dep1.title": "Pakiet powitalny",
      "dep1.chip": "z depozytem",
      "dep2.title": "Free spiny",
      "dep2.chip": "z depozytem",
      "dep3.title": "Bez depozytu",
      "dep3.chip": "Hold The Spin",
      "dep4.title": "Gra",
      "dep4.value": "Hold The Spin",
      "steps.eyebrow": "Kroki ♡",
      "steps.title": "Jak odebrać",
      "steps.1t": "Wejdź przez przycisk",
      "steps.1p": "Otwierasz Slotoro z tą ofertą partnerską.",
      "steps.2t": "Załóż konto",
      "steps.2p": "Potwierdź e-mail i numer telefonu — bez tego free spiny nie wpadną.",
      "steps.3t": "Wybierz bonus",
      "steps.3p": "Pakiet 10 000 zł + 250 FS albo 70 FS bez depozytu.",
      "steps.4t": "Graj bonusem",
      "steps.4p": "FS z depozytem przy pakiecie. Przy 70 FS: obrót x5, max cashout x3.",
      "faq.title": "Krótko",
      "faq.q1": "Co dostaję na start?",
      "faq.a1": "Bonus powitalny 10 000 zł + 250 FS z depozytem. Albo 70 FS bez depozytu na Coin Win Express: Hold The Spin.",
      "faq.q2": "Czy muszę potwierdzić telefon i e-mail?",
      "faq.a2": "Tak. Żeby dostać free spiny, potwierdź numer telefonu i e-mail. Przy 70 FS: obrót x5, tylko z prawdziwego salda, max cashout x3.",
      "faq.q3": "Gdzie zakładam konto?",
      "faq.a3": "W Slotoro, po żółtym przycisku. Ta strona tylko pokazuje ofertę.",
      "footer.legal": "Graj z umiarem i dbaj o siebie ♡ Hazard może uzależniać. 18+. Warunki i obroty u operatora. Strona partnerska Slotoro.",
    },
    en: {
      "meta.title": "Slotoro — PLN 10,000 + 250 FS ♡",
      "meta.desc": "Slotoro: welcome bonus PLN 10,000 + 250 free spins with deposit.",
      "nav.pack": "Offer",
      "nav.how": "How to claim",
      "nav.faq": "FAQ",
      "cta.register": "Claim bonus ♡",
      "cta.claim": "Claim PLN 10,000 + 250 FS ♡",
      "cta.claim150": "Claim PLN 10,000 + 250 FS ♡",
      "hero.eyebrow": "Welcome bonus ♡",
      "hero.title": "PLN 10,000 + 250 FS",
      "hero.lead": "Free spins with deposit. Slotoro welcome pack.",
      "verify.title": "Free spins after verification ♡",
      "verify.text": "Confirm your phone number and email to get free spins.",
      "pack.eyebrow": "Offer ♡",
      "pack.title": "Your bonus at Slotoro",
      "pack.lead": "PLN 10,000 + 250 FS with deposit. Or 70 no-deposit FS on Coin Win Express.",
      "dep1.tag": "Bonus",
      "dep1.title": "Welcome pack",
      "dep1.chip": "with deposit",
      "dep2.title": "Free spins",
      "dep2.chip": "with deposit",
      "dep3.title": "No deposit",
      "dep3.chip": "Hold The Spin",
      "dep4.title": "Game",
      "dep4.value": "Hold The Spin",
      "steps.eyebrow": "Steps ♡",
      "steps.title": "How to claim",
      "steps.1t": "Use the button",
      "steps.1p": "You open Slotoro with this partner offer.",
      "steps.2t": "Create an account",
      "steps.2p": "Confirm email and phone number — free spins will not land without that.",
      "steps.3t": "Pick a bonus",
      "steps.3p": "The PLN 10,000 + 250 FS pack, or 70 no-deposit FS.",
      "steps.4t": "Play the bonus",
      "steps.4p": "Pack FS come with deposit. On 70 FS: x5 wager, max cashout x3.",
      "faq.title": "In short",
      "faq.q1": "What do I get at the start?",
      "faq.a1": "Welcome bonus PLN 10,000 + 250 FS with deposit. Or 70 no-deposit FS on Coin Win Express: Hold The Spin.",
      "faq.q2": "Do I need to confirm phone and email?",
      "faq.a2": "Yes. To get free spins, confirm your phone number and email. On 70 FS: x5 wager, only with your real balance, max cashout x3.",
      "faq.q3": "Where do I create the account?",
      "faq.a3": "At Slotoro, after the yellow button. This page only shows the offer.",
      "footer.legal": "Play in moderation and take care of yourself ♡ Gambling can be addictive. 18+. Terms and wagering set by the operator. Slotoro partner page.",
    },
  };

  const buttons = document.querySelectorAll("[data-lang]");
  const metaDesc = document.querySelector('meta[name="description"]');
  let lang = "pl";

  function apply() {
    const t = I18N[lang] || I18N.pl;
    document.documentElement.lang = lang;
    document.title = t["meta.title"];
    if (metaDesc) metaDesc.setAttribute("content", t["meta.desc"]);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });
    buttons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });
  }

  function setLang(next) {
    lang = next === "en" ? "en" : "pl";
    localStorage.setItem("lang", lang);
    const url = new URL(window.location.href);
    if (lang === "pl") url.searchParams.delete("lang");
    else url.searchParams.set("lang", "en");
    window.history.replaceState({}, "", url);
    apply();
  }

  const params = new URLSearchParams(window.location.search);
  const saved = localStorage.getItem("lang");
  lang = params.get("lang") === "en" || saved === "en" ? "en" : "pl";

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang")));
  });

  apply();
})();
