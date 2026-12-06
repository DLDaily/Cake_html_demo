/**
 * 暖爐菓子室 Warm Oven Patisserie — 全站互動與 GTM / GA4 追蹤腳本
 */

(function () {
  "use strict";

  // 確保 dataLayer 已初始化，方便未接駁 GTM 前或接駁後安全推入事件
  window.dataLayer = window.dataLayer || [];

  // 1. 手機版選單開關
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. 產品頁分類篩選
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card[data-category]");

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const selected = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");

        productCards.forEach(function (card) {
          const category = card.getAttribute("data-category");
          if (selected === "all" || category === selected) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  }

  // 3. WhatsApp 點擊追蹤：推入 dataLayer 事件 whatsapp_click 供 GTM -> GA4 使用
  const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');

  whatsappLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      const clickLocation = link.getAttribute("data-wa-location") || "unknown";
      const productName = link.getAttribute("data-product-name") || "一般查詢";
      const productPrice = link.getAttribute("data-product-price") || "";

      const eventPayload = {
        event: "whatsapp_click",
        whatsapp_number: "852-6542xxxx",
        click_location: clickLocation,
        product_name: productName,
        product_price: productPrice,
        page_path: window.location.pathname,
        page_title: document.title,
        link_url: link.href
      };

      window.dataLayer.push(eventPayload);
    });
  });
})();
