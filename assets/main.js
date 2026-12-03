"use strict";

// Progressive enhancement: navigation stays visible if JavaScript is unavailable.
(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  const header = document.querySelector(".site-header");
  if (!toggle || !nav || !header) return;

  const mobile = window.matchMedia("(max-width: 600px)");
  const label = toggle.querySelector(".menu-label");

  function setMenu(open, restoreFocus = false) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.dataset.expanded = String(open);
    if (label) label.textContent = open ? "Close" : "Menu";
    if (restoreFocus && mobile.matches) toggle.focus();
  }

  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link || !mobile.matches) return;
    setMenu(false);
    // Move focus out of the now-hidden navigation without overriding native scrolling.
    const destination = document.getElementById(link.hash.slice(1));
    if (destination) destination.focus({ preventScroll: true });
  });

  // A rapid resize can hide a focused link before matchMedia dispatches its event.
  // Recover focus only if the browser dropped it to the document body.
  nav.addEventListener("focusout", (event) => {
    if (event.relatedTarget || !mobile.matches) return;
    queueMicrotask(() => {
      if (document.activeElement === document.body && getComputedStyle(nav).display === "none") {
        toggle.focus();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobile.matches && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false, true);
    }
  });

  document.addEventListener("click", (event) => {
    if (mobile.matches && !header.contains(event.target)) setMenu(false);
  });

  document.addEventListener("focusin", (event) => {
    if (mobile.matches && !header.contains(event.target)) setMenu(false);
  });

  mobile.addEventListener("change", () => {
    const focusWouldBeHidden = mobile.matches && nav.contains(document.activeElement);
    setMenu(false, focusWouldBeHidden);
  });

  setMenu(false);
  toggle.hidden = false;
  document.documentElement.classList.add("has-js");
})();
