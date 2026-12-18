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

export function bindRails(): void {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-rail]").forEach((rail) => {
    const track = rail.querySelector("[data-rail-track]");
    if (!(track instanceof HTMLElement)) return;
    const cards = [...track.querySelectorAll(":scope > li")];
    const dots = [...rail.querySelectorAll("[data-rail-dot]")];

    const step = () => {
      const card = cards[0];
      if (!(card instanceof HTMLElement)) return 280;
      const styles = getComputedStyle(track);
      const gap = Number.parseFloat(styles.columnGap || styles.gap || "0");
      return card.getBoundingClientRect().width + (Number.isFinite(gap) ? gap : 0);
    };

    const update = () => {
      const width = Math.max(step(), 1);
      const index = Math.min(cards.length - 1, Math.max(0, Math.round(track.scrollLeft / width)));
      dots.forEach((dot, dotIndex) => {
        const active = dotIndex === index;
        dot.classList.toggle("is-active", active);
        if (active) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    };

    const scrollToIndex = (index: number) => {
      const card = cards[index];
      if (!(card instanceof HTMLElement)) return;
      track.scrollTo({ left: card.offsetLeft, behavior: motion ? "auto" : "smooth" });
    };

    rail.querySelector("[data-rail-prev]")?.addEventListener("click", () => {
      track.scrollBy({ left: -step(), behavior: motion ? "auto" : "smooth" });
    });
    rail.querySelector("[data-rail-next]")?.addEventListener("click", () => {
      track.scrollBy({ left: step(), behavior: motion ? "auto" : "smooth" });
    });
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => scrollToIndex(index));
    });
    track.addEventListener("scroll", update, { passive: true });
    update();
  });
}

export function initSite(): void {
  if (document.documentElement.dataset.siteBound === "true") return;
  document.documentElement.dataset.siteBound = "true";
  bindAnalytics();
  bindMobileNav();
  bindRails();
  bindFloatingWhatsApp();
}
