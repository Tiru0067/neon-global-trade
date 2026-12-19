/**
 * Neon — Corporate Export & Import Website
 * Header, navigation, and Hero section interactions
 */

(function () {
  "use strict";

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-navigation");

  if (!header) {
    return;
  }

  // Update header scrolled state after scrolling past 40px
  let scrollTicking = false;
  function updateHeaderScrollState() {
    scrollTicking = false;
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateHeaderScrollState);
      }
    },
    { passive: true }
  );
  updateHeaderScrollState();

  // Smooth-scroll to top instead of reloading when clicking a link to the current page
  header.addEventListener("click", function (event) {
    const link = event.target.closest("a[href]");
    if (!link || link.hash) {
      return;
    }
    const isCurrent =
      link.getAttribute("aria-current") === "page" ||
      link.pathname === window.location.pathname;
    if (isCurrent) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  // Mobile navigation drawer controls
  if (navToggle && primaryNav) {
    function setMenuOpen(isOpen) {
      navToggle.setAttribute("aria-expanded", String(isOpen));
      primaryNav.classList.toggle("is-open", isOpen);
      header.classList.toggle("is-menu-open", isOpen);
    }

    navToggle.addEventListener("click", function () {
      const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    // Close menu when selecting any navigation link
    primaryNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenuOpen(false);
      }
    });

    // Close menu when clicking outside the header
    document.addEventListener("click", function (event) {
      if (
        navToggle.getAttribute("aria-expanded") === "true" &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    // Close menu on Escape key and restore focus to toggle button
    document.addEventListener("keydown", function (event) {
      if (
        event.key === "Escape" &&
        navToggle.getAttribute("aria-expanded") === "true"
      ) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    // Reset mobile drawer state when resizing back to desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  const reducedMotionQuery = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // Hero background video readiness & Play/Pause control
  const heroVideo = document.getElementById("hero-video");
  const heroVideoToggle = document.getElementById("hero-video-toggle");

  if (heroVideo) {
    const prefersReducedMotion = reducedMotionQuery.matches;

    function markVideoReady() {
      heroVideo.classList.add("is-ready");
    }

    if (heroVideo.readyState >= 1) {
      markVideoReady();
    } else {
      heroVideo.addEventListener("loadedmetadata", markVideoReady, { once: true });
      heroVideo.addEventListener("loadeddata", markVideoReady, { once: true });
      heroVideo.addEventListener("canplay", markVideoReady, { once: true });
    }

    function syncVideoButton(isPaused) {
      if (!heroVideoToggle) {
        return;
      }
      const label = isPaused ? "Play background video" : "Pause background video";
      heroVideoToggle.setAttribute("aria-pressed", String(isPaused));
      heroVideoToggle.setAttribute("aria-label", label);
      heroVideoToggle.setAttribute("title", label);
    }

    if (prefersReducedMotion) {
      heroVideo.pause();
      syncVideoButton(true);
    }

    if (heroVideoToggle) {
      heroVideoToggle.addEventListener("click", function () {
        if (heroVideo.paused) {
          heroVideo.play().catch(function () {});
          syncVideoButton(false);
        } else {
          heroVideo.pause();
          syncVideoButton(true);
        }
      });
    }
  }

  // Hero multi-modal transport selector & trade enquiry panel
  const heroForm = document.getElementById("hero-enquiry-form");
  const transportInput = document.getElementById("hero-transport-mode");
  const modeSelector = document.querySelector(".mode-selector");
  const modeOptions = Array.from(
    document.querySelectorAll('.mode-option[role="radio"]')
  );
  const heroStatus = document.getElementById("hero-form-status");
  const originInput = document.getElementById("hero-origin");
  const destinationInput = document.getElementById("hero-destination");
  const enquiryHeading = document.getElementById("hero-enquiry-heading");
  let setHeroTransportMode = null;
  let setHeroServiceContext = null;
  let setHeroProductCategory = null;
  let setHeroTradeType = null;
  let selectedHeroService = "";

  if (modeOptions.length && transportInput) {
    const modeConfig = {
      sea: {
        label: "Sea Freight",
        origin: "Origin port or city",
        destination: "Destination port or city",
      },
      air: {
        label: "Air Freight",
        origin: "Origin airport or city",
        destination: "Destination airport or city",
      },
      land: {
        label: "Land Transport",
        origin: "Origin city or border hub",
        destination: "Destination city or border hub",
      },
    };

    function selectTransportMode(modeKey, shouldFocus) {
      const config = modeConfig[modeKey];
      if (!config) {
        return;
      }
      selectedHeroService = "";
      if (heroStatus && heroStatus.hasAttribute("data-service-notice")) {
        heroStatus.hidden = true;
        heroStatus.textContent = "";
        heroStatus.removeAttribute("data-service-notice");
        heroStatus.classList.remove("hero-form-status--notice");
      }
      transportInput.value = config.label;
      if (originInput) {
        originInput.placeholder = config.origin;
      }
      if (destinationInput) {
        destinationInput.placeholder = config.destination;
      }
      modeOptions.forEach(function (btn, index) {
        const isMatch = btn.getAttribute("data-hero-mode") === modeKey;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-checked", String(isMatch));
        btn.setAttribute("tabindex", isMatch ? "0" : "-1");
        if (isMatch) {
          if (modeSelector) {
            modeSelector.style.setProperty("--active-mode-index", String(index));
          }
          if (shouldFocus) {
            btn.focus();
          }
        }
      });
    }

    setHeroTransportMode = selectTransportMode;

    modeOptions.forEach(function (btn, index) {
      btn.setAttribute("tabindex", btn.classList.contains("is-active") ? "0" : "-1");

      btn.addEventListener("click", function () {
        selectTransportMode(btn.getAttribute("data-hero-mode"), false);
      });

      btn.addEventListener("keydown", function (event) {
        let nextIndex = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          nextIndex = (index + 1) % modeOptions.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          nextIndex = (index - 1 + modeOptions.length) % modeOptions.length;
        }
        if (nextIndex !== null) {
          event.preventDefault();
          const nextMode = modeOptions[nextIndex].getAttribute("data-hero-mode");
          selectTransportMode(nextMode, true);
        }
      });
    });
  }

  if (heroForm && heroStatus) {
    const tradeTypeSelect = document.getElementById("hero-trade-type");
    const categorySelect = document.getElementById("hero-product-category");
    const emailInput = document.getElementById("hero-email");
    const customSelectControllers = [];

    function closeAllCustomSelects(exceptMenu) {
      customSelectControllers.forEach(function (ctrl) {
        if (ctrl.menu !== exceptMenu) {
          ctrl.close(false);
        }
      });
    }

    function createSvgIcon(className, pathData, strokeWidth) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", className);
      svg.setAttribute("viewBox", "0 0 16 16");
      svg.setAttribute("fill", "none");
      svg.setAttribute("aria-hidden", "true");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", pathData);
      path.setAttribute("stroke", "currentColor");
      path.setAttribute("stroke-width", strokeWidth);
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      svg.appendChild(path);
      return svg;
    }

    function initCustomSelect(selectEl) {
      if (!selectEl) {
        return;
      }
      const wrapper = document.createElement("div");
      wrapper.className = "custom-select";
      selectEl.parentNode.insertBefore(wrapper, selectEl);
      wrapper.appendChild(selectEl);

      selectEl.classList.add("custom-select-native");
      selectEl.tabIndex = -1;
      selectEl.setAttribute("aria-hidden", "true");

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "custom-select-trigger";
      trigger.setAttribute("role", "combobox");
      trigger.setAttribute("aria-haspopup", "listbox");
      trigger.setAttribute("aria-expanded", "false");

      const menuId = selectEl.id + "-listbox";
      trigger.setAttribute("aria-controls", menuId);

      const labelEl = document.querySelector('label[for="' + selectEl.id + '"]');
      if (labelEl) {
        const labelId = selectEl.id + "-label";
        labelEl.id = labelId;
        trigger.setAttribute("aria-labelledby", labelId);
        labelEl.addEventListener("click", function (event) {
          event.preventDefault();
          trigger.focus();
        });
      }

      const valueSpan = document.createElement("span");
      valueSpan.className = "custom-select-value is-placeholder";

      const chevron = createSvgIcon(
        "custom-select-chevron",
        "M4 6l4 4 4-4",
        "1.75"
      );

      trigger.appendChild(valueSpan);
      trigger.appendChild(chevron);
      wrapper.appendChild(trigger);

      const menu = document.createElement("ul");
      menu.id = menuId;
      menu.className = "custom-select-menu";
      menu.setAttribute("role", "listbox");
      if (labelEl) {
        menu.setAttribute("aria-labelledby", labelEl.id);
      }
      menu.hidden = true;

      const optionEls = [];
      let placeholderText = "";

      Array.from(selectEl.options).forEach(function (opt) {
        if (opt.disabled && !opt.value) {
          placeholderText = opt.textContent;
          return;
        }
        const li = document.createElement("li");
        li.id = selectEl.id + "-opt-" + optionEls.length;
        li.className = "custom-select-option";
        li.setAttribute("role", "option");
        li.setAttribute("data-value", opt.value);
        li.setAttribute("aria-selected", String(opt.selected));

        const textSpan = document.createElement("span");
        textSpan.textContent = opt.textContent;

        const checkSvg = createSvgIcon(
          "custom-select-check",
          "M3.5 8.5 6.5 11.5 12.5 4.5",
          "1.9"
        );

        li.appendChild(textSpan);
        li.appendChild(checkSvg);
        menu.appendChild(li);
        optionEls.push(li);
      });

      wrapper.appendChild(menu);

      let focusedIndex = -1;

      function syncTriggerDisplay() {
        const selectedOpt = selectEl.options[selectEl.selectedIndex];
        if (selectedOpt && selectedOpt.value) {
          valueSpan.textContent = selectedOpt.textContent;
          valueSpan.classList.remove("is-placeholder");
        } else {
          valueSpan.textContent = placeholderText || "Select option";
          valueSpan.classList.add("is-placeholder");
        }
      }

      function setFocusedOption(idx, shouldScroll) {
        focusedIndex = idx;
        optionEls.forEach(function (li, i) {
          const isFocused = i === focusedIndex;
          li.classList.toggle("is-focused", isFocused);
          if (isFocused) {
            trigger.setAttribute("aria-activedescendant", li.id);
            if (shouldScroll) {
              li.scrollIntoView({ block: "nearest" });
            }
          }
        });
      }

      function openMenu(highlightInitial) {
        closeAllCustomSelects(menu);
        menu.hidden = false;
        trigger.setAttribute("aria-expanded", "true");
        requestAnimationFrame(function () {
          menu.classList.add("is-open");
        });
        const selectedIdx = optionEls.findIndex(function (li) {
          return li.getAttribute("data-value") === selectEl.value;
        });
        if (selectedIdx >= 0) {
          setFocusedOption(selectedIdx, true);
        } else if (highlightInitial) {
          setFocusedOption(0, true);
        } else {
          focusedIndex = -1;
        }
      }

      function closeMenu(restoreFocus) {
        if (menu.hidden) {
          return;
        }
        menu.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
        trigger.removeAttribute("aria-activedescendant");
        menu.hidden = true;
        focusedIndex = -1;
        optionEls.forEach(function (li) {
          li.classList.remove("is-focused");
        });
        if (restoreFocus) {
          trigger.focus();
        }
      }

      function setValue(val, shouldFocus) {
        selectEl.value = val;
        optionEls.forEach(function (item) {
          item.setAttribute(
            "aria-selected",
            String(item.getAttribute("data-value") === val)
          );
        });
        syncTriggerDisplay();
        selectEl.dispatchEvent(new Event("change", { bubbles: true }));
        if (shouldFocus) {
          closeMenu(true);
        }
      }

      function chooseOption(idx) {
        const li = optionEls[idx];
        if (!li) {
          return;
        }
        setValue(li.getAttribute("data-value"), true);
      }

      trigger.addEventListener("click", function () {
        if (menu.hidden) {
          openMenu(false);
        } else {
          closeMenu(false);
        }
      });

      trigger.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          if (menu.hidden) {
            openMenu(true);
          } else {
            const delta = event.key === "ArrowDown" ? 1 : -1;
            const next =
              focusedIndex < 0
                ? 0
                : (focusedIndex + delta + optionEls.length) % optionEls.length;
            setFocusedOption(next, true);
          }
        } else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (menu.hidden) {
            openMenu(true);
          } else if (focusedIndex >= 0) {
            chooseOption(focusedIndex);
          }
        } else if (event.key === "Escape") {
          if (!menu.hidden) {
            event.preventDefault();
            closeMenu(true);
          }
        } else if (event.key === "Tab") {
          closeMenu(false);
        }
      });

      optionEls.forEach(function (li, idx) {
        li.addEventListener("mouseenter", function () {
          setFocusedOption(idx, false);
        });
        li.addEventListener("click", function () {
          chooseOption(idx);
        });
      });

      selectEl._customTrigger = trigger;
      selectEl._setCustomValue = setValue;
      syncTriggerDisplay();
      customSelectControllers.push({ menu: menu, close: closeMenu });
    }

    initCustomSelect(tradeTypeSelect);
    initCustomSelect(categorySelect);

    setHeroProductCategory = function (categoryName) {
      selectedHeroService = "";
      if (categorySelect && categorySelect._setCustomValue && categoryName) {
        categorySelect._setCustomValue(categoryName, false);
      }
    };

    setHeroTradeType = function (tradeType) {
      selectedHeroService = "";
      if (tradeTypeSelect && tradeTypeSelect._setCustomValue && tradeType) {
        tradeTypeSelect._setCustomValue(tradeType, false);
      }
    };

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".custom-select")) {
        closeAllCustomSelects(null);
      }
    });

    const fields = [
      tradeTypeSelect,
      categorySelect,
      originInput,
      destinationInput,
      emailInput,
    ];

    function clearFieldErrors() {
      fields.forEach(function (field) {
        if (field) {
          field.classList.remove("is-invalid");
          field.removeAttribute("aria-invalid");
          if (field._customTrigger) {
            field._customTrigger.classList.remove("is-invalid");
            field._customTrigger.removeAttribute("aria-invalid");
          }
        }
      });
      heroStatus.hidden = true;
      heroStatus.textContent = "";
      heroStatus.removeAttribute("data-service-notice");
      heroStatus.classList.remove(
        "hero-form-status--error",
        "hero-form-status--notice"
      );
    }

    setHeroServiceContext = function (serviceName) {
      clearFieldErrors();
      selectedHeroService = serviceName || "";
      if (selectedHeroService) {
        heroStatus.className = "hero-form-status hero-form-status--notice";
        heroStatus.setAttribute("data-service-notice", "true");
        heroStatus.textContent =
          "Enquiring about " +
          selectedHeroService +
          " — complete your trade details below.";
        heroStatus.hidden = false;
      }
    };

    function showFormError(field, message) {
      const target = field._customTrigger || field;
      target.classList.add("is-invalid");
      target.setAttribute("aria-invalid", "true");
      target.focus();
      heroStatus.className = "hero-form-status hero-form-status--error";
      heroStatus.textContent = message;
      heroStatus.hidden = false;
    }

    fields.forEach(function (field) {
      if (field) {
        field.addEventListener("input", clearFieldErrors);
        field.addEventListener("change", clearFieldErrors);
      }
    });

    heroForm.addEventListener("submit", function (event) {
      event.preventDefault();
      clearFieldErrors();

      const tradeType = tradeTypeSelect ? tradeTypeSelect.value : "";
      const category = categorySelect ? categorySelect.value : "";
      const origin = originInput ? originInput.value.trim() : "";
      const destination = destinationInput ? destinationInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!tradeType) {
        showFormError(tradeTypeSelect, "Please select a trade type.");
        return;
      }

      if (!category) {
        showFormError(categorySelect, "Please select a product category.");
        return;
      }

      if (!origin) {
        showFormError(originInput, "Please enter an origin city, port, or country.");
        return;
      }

      if (!destination) {
        showFormError(destinationInput, "Please enter a destination city, port, or country.");
        return;
      }

      if (!emailValid) {
        showFormError(emailInput, "Please enter a valid business email address.");
        return;
      }

      const mode = transportInput ? transportInput.value : "Sea Freight";
      const subjectLabel = selectedHeroService
        ? selectedHeroService
        : tradeType + " (" + mode + ")";
      const serviceHeader = selectedHeroService
        ? "Service Enquiry: " + selectedHeroService
        : "Freight Mode: " + mode;
      const subject = encodeURIComponent(
        "Neon Trade Enquiry: " + subjectLabel
      );
      const body = encodeURIComponent(
        serviceHeader +
          "\nTrade Type: " +
          tradeType +
          "\nProduct Category: " +
          category +
          "\nOrigin: " +
          origin +
          "\nDestination: " +
          destination +
          "\nBusiness Email: " +
          email
      );

      heroStatus.className = "hero-form-status hero-form-status--notice";
      heroStatus.textContent =
        "All fields validated. Online form submission is not yet connected — ";
      const mailLink = document.createElement("a");
      mailLink.className = "hero-form-status-link";
      mailLink.href = "mailto:?subject=" + subject + "&body=" + body;
      mailLink.textContent = "open your email client";
      heroStatus.appendChild(mailLink);
      heroStatus.appendChild(
        document.createTextNode(" with these enquiry details.")
      );
      heroStatus.hidden = false;
    });
  }

  // Section CTA links that scroll to the Hero enquiry form with pre-filled context
  const heroJumpLinks = document.querySelectorAll(
    "[data-select-hero-mode], [data-hero-service], [data-select-hero-category], [data-select-hero-trade-type]"
  );
  if (heroJumpLinks.length && enquiryHeading) {
    heroJumpLinks.forEach(function (trigger) {
      trigger.addEventListener("click", function (event) {
        const mode = trigger.getAttribute("data-select-hero-mode");
        const service = trigger.getAttribute("data-hero-service");
        const category = trigger.getAttribute("data-select-hero-category");
        const tradeType = trigger.getAttribute("data-select-hero-trade-type");

        if (mode && setHeroTransportMode) {
          setHeroTransportMode(mode, false);
        } else if (service && setHeroServiceContext) {
          setHeroServiceContext(service);
        } else if (category && setHeroProductCategory) {
          setHeroProductCategory(category);
        } else if (tradeType && setHeroTradeType) {
          setHeroTradeType(tradeType);
        }

        event.preventDefault();
        enquiryHeading.scrollIntoView({
          behavior: reducedMotionQuery.matches ? "auto" : "smooth",
          block: "start",
        });
      });
    });
  }

  // Reusable scroll-reveal animations for homepage sections
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (revealItems.length) {
    const reducedMotion = reducedMotionQuery.matches;

    if (!reducedMotion && "IntersectionObserver" in window) {
      document.documentElement.classList.add("js-reveal");

      const revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-reveal", "revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
      );

      revealItems.forEach(function (item) {
        revealObserver.observe(item);
      });
    } else {
      revealItems.forEach(function (item) {
        item.setAttribute("data-reveal", "revealed");
      });
    }
  }

  // Feedback dialog (Section 15: Share Your Feedback)
  const feedbackDialog = document.getElementById("feedback-dialog");
  const openFeedbackBtns = document.querySelectorAll("[data-open-feedback]");
  const closeFeedbackBtns = document.querySelectorAll("[data-close-feedback]");
  const feedbackForm = document.getElementById("feedback-form");
  const feedbackStatus = document.getElementById("feedback-status");

  if (feedbackDialog && openFeedbackBtns.length) {
    let lastTrigger = null;

    openFeedbackBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        lastTrigger = btn;
        if (feedbackStatus) {
          feedbackStatus.hidden = true;
          feedbackStatus.textContent = "";
        }
        if (typeof feedbackDialog.showModal === "function") {
          feedbackDialog.showModal();
        } else {
          feedbackDialog.setAttribute("open", "");
        }
        const firstInput = feedbackDialog.querySelector("input");
        if (firstInput) firstInput.focus();
      });
    });

    closeFeedbackBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (typeof feedbackDialog.close === "function") {
          feedbackDialog.close();
        } else {
          feedbackDialog.removeAttribute("open");
        }
      });
    });

    feedbackDialog.addEventListener("click", function (event) {
      if (event.target === feedbackDialog && typeof feedbackDialog.close === "function") {
        feedbackDialog.close();
      }
    });

    feedbackDialog.addEventListener("close", function () {
      if (lastTrigger) lastTrigger.focus();
    });
  }

  if (feedbackForm && feedbackStatus) {
    feedbackForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const nameInput = document.getElementById("feedback-name");
      const emailInput = document.getElementById("feedback-email");
      const roleSelect = document.getElementById("feedback-role");
      const msgInput = document.getElementById("feedback-message");

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const role = roleSelect ? roleSelect.value : "";
      const msg = msgInput ? msgInput.value.trim() : "";
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      let errorMsg = "";
      let invalidEl = null;

      if (!name) {
        errorMsg = "Please enter your name.";
        invalidEl = nameInput;
      } else if (!emailValid) {
        errorMsg = "Please enter a valid business email address.";
        invalidEl = emailInput;
      } else if (!role) {
        errorMsg = "Please select your relationship with Neon.";
        invalidEl = roleSelect;
      } else if (!msg) {
        errorMsg = "Please enter your feedback message.";
        invalidEl = msgInput;
      }

      if (errorMsg) {
        feedbackStatus.className = "hero-form-status hero-form-status--error";
        feedbackStatus.textContent = errorMsg;
        feedbackStatus.hidden = false;
        if (invalidEl) invalidEl.focus();
        return;
      }

      const consentInput = document.getElementById("feedback-consent");
      const hasConsent = Boolean(consentInput && consentInput.checked);

      feedbackStatus.className = "hero-form-status";
      feedbackStatus.textContent = hasConsent
        ? "Your feedback details passed validation (publication consent noted). Live submission is not connected in this preview build."
        : "Your private feedback details passed validation (no publication consent granted). Live submission is not connected in this preview build.";
      feedbackStatus.hidden = false;
    });
  }
})();
