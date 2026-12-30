/*
 * Spack environment generator: entry point.
 *
 * Usage: include nunjucks.min.js, then this file, and add an empty
 *   <div data-spack-generator></div>
 * wherever the generator should appear.
 *
 * This file only loads the real code (app.js and systems/*.js, which are ES
 * modules) from the directory it was served from. Per-system templates live
 * in templates/.
 */
(function () {
  "use strict";

  const baseUrl = new URL(".", document.currentScript.src);

  function fail(message, error) {
    console.error(message, error);
    document.querySelectorAll("[data-spack-generator]").forEach(el => {
      el.textContent = message;
    });
  }

  async function start() {
    if (typeof window.nunjucks === "undefined") {
      fail("Spack generator: nunjucks.min.js must be loaded before generator.js.");
      return;
    }
    try {
      const { mount } = await import(new URL("app.js", baseUrl));
      document.querySelectorAll("[data-spack-generator]").forEach(el => mount(el, baseUrl));
    } catch (error) {
      fail("Spack generator failed to load. Serve this site over HTTP.", error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
