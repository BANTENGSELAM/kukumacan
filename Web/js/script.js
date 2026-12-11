/**
 * Kukumacan (@kukumacan.id) — Interaksi Katalog, Navigasi & Bahasa (ID/EN)
 */

(function () {
  "use strict";

  /* -------------------- 1. Mobile Navigation Drawer -------------------- */
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function setDrawerState(isOpen) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
    );
    mobileDrawer.hidden = !isOpen;
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      setDrawerState(!isExpanded);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        navToggle.getAttribute("aria-expanded") === "true"
      ) {
        setDrawerState(false);
        navToggle.focus();
      }
    });
  }

  /* -------------------- 2. Active Section Highlight -------------------- */
  const navLinks = document.querySelectorAll(".nav-list a");
  const trackedSections = Array.from(navLinks)
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && trackedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === activeId
            );
          });
        });
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    );

    trackedSections.forEach((section) => navObserver.observe(section));
  }

  /* -------------------- 3. Product Thumbnail Gallery -------------------- */
  document.querySelectorAll("[data-gallery]").forEach((gallery) => {
    const mainImg = gallery.querySelector(".gallery-main-img");
    const buttons = gallery.querySelectorAll(".thumb-btn");
    if (!mainImg || buttons.length === 0) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextSrc = btn.getAttribute("data-src");
        const nextAlt = btn.getAttribute("data-alt");
        if (!nextSrc) return;

        mainImg.src = nextSrc;
        if (nextAlt) mainImg.alt = nextAlt;
        mainImg.classList.toggle("is-contain", btn.getAttribute("data-fit") === "contain");

        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });
  });

  /* -------------------- 4. Bilingual Switcher (ID / EN) -------------------- */
  const i18n = {
    en: {
      nav_catalog: "Works",
      nav_story: "Story",
      nav_process: "Process",
      nav_stores: "Stores & Reviews",
      nav_contact: "Contact",
      cta_wa: "Order via WhatsApp",
      cta_shopee: "Shop on Shopee",
      hero_meta: "YOGYAKARTA • HANDMADE MERCH & PRINTS",
      hero_title: "Archiving the Wild, Caring for Our Forests.",
      hero_sub:
        "Hand-sewn notebooks, manual art prints, and illustrated tees inspired by Indonesian tigers and endemic wildcats—crafted as a reminder to keep our rainforests alive.",
      hero_explore: "Explore Works & Catalog",
      hero_caption:
        "Out in the field: Roar notebook & Kukumacan tiger graphics in the open air.",
      story_kicker: "Why Kukumacan Exists",
      story_title:
        "Born from missing the forest, and watching its wildlife grow quieter.",
      story_p1:
        "<strong>Kukumacan</strong> started from our habit of keeping field notes, sketching rainforest landscapes, and printing them by hand. Deep inside Indonesia’s rainforests, tigers and endemic wildcats are losing their habitat year by year.",
      story_p2:
        "Through hand-stitched sketchbooks, Canson paper prints, and everyday tees, we hope the stories of Nusantara’s wildlife stay close to your daily life.",
      story_quote:
        "Every piece you bring home directly supports our conservation campaign for Indonesia’s flora and fauna.",
      story_caption:
        "<em>Climb-ready, trail-tested.</em> Artwork rooted in time spent outdoors.",
      cat_kicker: "Catalog & Materials",
      cat_title: "Studio Works & Specifications",
      cat_intro:
        "Made in small batches in Yogyakarta. Tap the thumbnails below each photo to inspect covers, paper, and sizing.",
      nb_tag: "Hand-Stitched Sketchbooks",
      nb_desc:
        "Blank sketchbooks for drawing or daily notes. Each navy cotton cover is screen-printed by hand and bound with manual stitching.",
      spec_paper: "Inner Paper",
      nb_paper_val: "Arena Smooth 100 gsm (blank)",
      spec_cover: "Cover",
      nb_cover_val: "Cotton Fabrique in navy blue",
      spec_support: "Backing",
      spec_tech: "Technique & Ink",
      nb_tech_val: "Hand-bound • Rubber ink for printed elements",
      nb_var1: "Roar Series",
      nb_var2: "Tiger Roar Series",
      ap_tag: "Screen & Relief Prints",
      ap_desc:
        "Manual printmaking on textured paper. Every sheet carries slight variations in ink pressure from being pulled by hand.",
      spec_material: "Paper Stock",
      spec_print: "Technique",
      ap_print_val: "Screen printing & relief printing",
      spec_ink: "Ink",
      spec_char: "Character",
      ap_char_val: "Hand-pulled print texture & detail",
      spec_size: "Dimensions",
      ap_note:
        "Packed in a tracing paper sleeve with an official Kuku Macan sticker seal.",
      ap_pack: "Includes tracing paper sleeve + seal",
      ts_tag: "Wildcat Illustrated Tee",
      ts_desc:
        "Dark blue tee featuring the Caracal in Blue back illustration and a Kuku Macan chest stamp. Built for daily wear and outdoor trails.",
      spec_prod: "Product",
      ts_prod_val: "Wildcat illustrated tee (front & back print)",
      spec_fabric: "Fabric",
      ts_fabric_note:
        "Feel free to confirm fabric details directly via WhatsApp before ordering",
      ts_size_toggle: "Size Chart (S–XXL in cm)",
      btn_order_wa: "Order via WhatsApp",
      btn_shopee: "View on Shopee",
      proc_kicker: "Inside the Studio",
      proc_title: "Made One Piece at a Time by Hand",
      proc_intro:
        "Every cover is screen-printed layer by layer, paper signatures are folded and sewn manually, and even the fabric labels are printed in-house.",
      proc_cap1:
        "<strong>Layered Screen Printing</strong> — Rubber ink pulled by hand over navy fabric using manual registration marks (+).",
      proc_cap2:
        "<strong>Studio Table</strong> — Freshly finished Tiger Roar notebooks alongside framed White Tiger prints.",
      proc_cap3:
        "<strong>Base Color Layers</strong> — Printing the landscape backdrop before adding tiger linework.",
      proc_cap4:
        "<strong>Hand Binding</strong> — Stacks of hand-sewn Arena Smooth 100 gsm signatures on the cutting mat.",
      proc_cap5:
        "<strong>Woven Label Prints</strong> — KUKU MACAN IDN 55188 fabric tags printed in the studio.",
      soc_kicker: "Reviews & Offline Stockists",
      soc_title: "From Collectors & Yogyakarta Art Spaces",
      soc_intro:
        "Besides ordering online, you can feel the paper and print textures in person at three independent spaces in Yogyakarta.",
      testi_2_quote:
        "“Artwork with a strong conservation message and distinctive packaging.”",
      comm_title: "Community & Pop-Up Displays",
      comm_cap1: "Notebook display at TOS! Art Book Shop & Library Yogyakarta.",
      comm_cap2: "Pop-up suitcase booth at an outdoor community camp.",
      stores_title: "Offline Stockists in Yogyakarta",
      btn_maps: "Open Google Maps →",
      close_kicker: "Orders & Inquiries",
      close_title: "Want to Check Stock or Order Directly?",
      close_desc:
        "Message us on WhatsApp to check tee sizes and editions, shop through Shopee, or follow studio updates on Instagram.",
      footer_tag: "Archiving the Wild, Caring for Our Forests.",
    },
  };

  const i18nElements = document.querySelectorAll("[data-i18n]");
  const defaultIdText = {};
  i18nElements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && !(key in defaultIdText)) {
      defaultIdText[key] = el.innerHTML;
    }
  });

  const langButtons = document.querySelectorAll(".lang-btn");
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (!lang) return;

      document.documentElement.lang = lang;
      langButtons.forEach((b) => b.classList.toggle("is-active", b === btn));

      i18nElements.forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (!key) return;
        if (lang === "en" && i18n.en[key]) {
          el.innerHTML = i18n.en[key];
        } else if (lang === "id" && defaultIdText[key]) {
          el.innerHTML = defaultIdText[key];
        }
      });
    });
  });
})();
