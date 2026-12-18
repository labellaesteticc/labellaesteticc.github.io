import { trackEvent, type AnalyticsPayload } from "./analytics";

function payloadFromElement(element: Element): AnalyticsPayload | null {
  const name = element.getAttribute("data-analytics");
  const service = element.getAttribute("data-service")?.trim();

  if (name === "click_whatsapp") return { event: "click_whatsapp" };
  if (name === "click_instagram") return { event: "click_instagram" };
  if (name === "click_booking") {
    return service ? { event: "click_booking", service } : { event: "click_booking" };
  }
  if (name === "click_whatsapp_service" && service) {
    return { event: "click_whatsapp_service", service };
  }
  return null;
}

export function bindAnalytics(): void {
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const source = target.closest("[data-analytics]");
    if (!source) return;
    const payload = payloadFromElement(source);
    if (payload) trackEvent(payload);
  });
}

export function bindMobileNav(): void {
  const details = document.querySelector("[data-mobile-nav]");
  if (!(details instanceof HTMLDetailsElement)) return;

  details.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest("a")) {
      details.open = false;
    }
  });

  details.addEventListener("keydown", (event) => {
    if (event.key === "Escape") details.open = false;
  });
}

export function bindFloatingWhatsApp(): void {
  const fab = document.querySelector("[data-floating-whatsapp]");
  if (!(fab instanceof HTMLElement) || !("IntersectionObserver" in window)) return;

  const cornerTargets = [
    ...document.querySelectorAll(
      ".hero-mosaic, a.button, .text-action, h1, h2, h3, h4",
    ),
  ];
  const contact = document.getElementById("contato");
  const cornerHits = new Set<Element>();
  let contactVisible = false;
  let cornerObserver: IntersectionObserver | null = null;

  const apply = () => {
    const hide = cornerHits.size > 0 || contactVisible;
    fab.classList.toggle("is-hidden", hide);
    fab.setAttribute("aria-hidden", hide ? "true" : "false");
    if (hide) fab.setAttribute("tabindex", "-1");
    else fab.removeAttribute("tabindex");
  };

  const watchCorner = () => {
    cornerObserver?.disconnect();
    cornerHits.clear();
    const zone = 96;
    const top = Math.max(0, window.innerHeight - zone);
    const left = Math.max(0, window.innerWidth - zone);
    cornerObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) cornerHits.add(entry.target);
          else cornerHits.delete(entry.target);
        }
        apply();
      },
      { rootMargin: `-${top}px 0px 0px -${left}px`, threshold: 0 },
    );
    for (const target of cornerTargets) cornerObserver.observe(target);
  };

  if (contact) {
    const contactObserver = new IntersectionObserver(
      ([entry]) => {
        contactVisible = entry?.isIntersecting ?? false;
        apply();
      },
      { threshold: 0.25 },
    );
    contactObserver.observe(contact);
  }

  watchCorner();
  window.addEventListener("resize", watchCorner);
}

export function bindHeaderOffset(): void {
  const header = document.querySelector(".site-header");
  if (!(header instanceof HTMLElement)) return;

  const apply = () => {
    const height = Math.ceil(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--header-offset", `${height + 16}px`);
  };

  apply();
  new ResizeObserver(apply).observe(header);
}

export function bindRails(): void {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-rail]").forEach((rail) => {
    if (!(rail instanceof HTMLElement)) return;
    const track = rail.querySelector("[data-rail-track]");
    if (!(track instanceof HTMLElement)) return;
    const cards = [...track.querySelectorAll(":scope > li")].filter(
      (card): card is HTMLElement => card instanceof HTMLElement,
    );
    const dots = [...rail.querySelectorAll("[data-rail-dot]")];
    if (cards.length === 0) return;

    const gap = () => {
      const styles = getComputedStyle(track);
      const value = Number.parseFloat(styles.columnGap || styles.gap || "0");
      return Number.isFinite(value) ? value : 0;
    };

    const visibleCount = () => {
      const card = cards[0];
      if (!card) return 1;
      const cardWidth = card.getBoundingClientRect().width;
      const space = gap();
      if (cardWidth <= 0) return 1;
      const raw = (track.clientWidth + space) / (cardWidth + space);
      return Math.max(1, Math.min(cards.length, Math.round(raw)));
    };

    const maxIndex = () => Math.max(0, cards.length - visibleCount());

    const nearestIndex = () => {
      const left = track.scrollLeft;
      const limit = maxIndex();
      let best = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      cards.forEach((card, index) => {
        if (index > limit) return;
        const distance = Math.abs(card.offsetLeft - left);
        if (distance < bestDistance) {
          best = index;
          bestDistance = distance;
        }
      });
      return best;
    };

    const update = () => {
      const index = nearestIndex();
      const limit = maxIndex();
      const atEnd = index >= limit;
      rail.classList.toggle("is-end", atEnd);
      rail.classList.toggle("is-static", limit === 0);
      dots.forEach((dot, dotIndex) => {
        if (!(dot instanceof HTMLElement)) return;
        const reachable = dotIndex <= limit;
        dot.hidden = !reachable;
        const active = reachable && dotIndex === index;
        dot.classList.toggle("is-active", active);
        if (active) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    };

    const scrollToIndex = (index: number) => {
      const next = Math.max(0, Math.min(maxIndex(), index));
      const card = cards[next];
      if (!card) return;
      track.scrollTo({ left: card.offsetLeft, behavior: motion ? "auto" : "smooth" });
    };

    rail.querySelector("[data-rail-prev]")?.addEventListener("click", () => {
      scrollToIndex(nearestIndex() - 1);
    });
    rail.querySelector("[data-rail-next]")?.addEventListener("click", () => {
      scrollToIndex(nearestIndex() + 1);
    });
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => scrollToIndex(index));
    });
    track.addEventListener("scroll", update, { passive: true });
    track.addEventListener("scrollend", update);
    window.addEventListener("resize", update);

    {
      let pointerId: number | null = null;
      let startX = 0;
      let startLeft = 0;
      let dragged = false;
      let suppressClick = false;

      track.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        pointerId = event.pointerId;
        startX = event.clientX;
        startLeft = track.scrollLeft;
        dragged = false;
        track.classList.add("is-dragging");
        if (event.target instanceof Element && !event.target.closest("a, button")) {
          event.preventDefault();
        }
        track.setPointerCapture(event.pointerId);
      });

      track.addEventListener("pointermove", (event) => {
        if (pointerId !== event.pointerId) return;
        const delta = event.clientX - startX;
        if (Math.abs(delta) > 4) dragged = true;
        track.scrollLeft = startLeft - delta;
      });

      const finish = (event: PointerEvent) => {
        if (pointerId !== event.pointerId) return;
        pointerId = null;
        track.classList.remove("is-dragging");
        if (dragged) {
          suppressClick = true;
          scrollToIndex(nearestIndex());
        }
      };

      track.addEventListener("pointerup", finish);
      track.addEventListener("pointercancel", finish);
      track.addEventListener(
        "click",
        (event) => {
          if (!suppressClick) return;
          event.preventDefault();
          event.stopPropagation();
          suppressClick = false;
        },
        true,
      );
    }

    update();
  });
}

export function initSite(): void {
  if (document.documentElement.dataset.siteBound === "true") return;
  document.documentElement.dataset.siteBound = "true";
  bindAnalytics();
  bindMobileNav();
  bindHeaderOffset();
  bindRails();
  bindFloatingWhatsApp();
}
