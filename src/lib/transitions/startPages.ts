import { initHomeStage } from "@/components/home/homeView/homeStage";
import { formatClock } from "@/lib/time/formatClock";

const paintClock = () => {
  const clock = document.querySelector("[data-clock]");
  if (clock) clock.textContent = `[${formatClock(new Date())}]`;
};

const setUpPage = () => {
  paintClock();
  // La portada abre después el proyecto de la última ficha vista.
  const project = document.querySelector<HTMLElement>("[data-current-project]");
  try {
    if (project) sessionStorage.setItem("project", project.dataset["currentProject"] ?? "");
  } catch {
    // Sin almacenamiento, la portada abre el primero.
  }
  initHomeStage();
};

const paths = (name: string) =>
  document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)?.content.split(" ") ?? [];

/** -1, 0 o 1: solo se empuja entre Trabajos y Bio, hacia donde va la marca del menú. */
const pushStep = (from: URL, to: URL) => {
  const position = (url: URL) => (paths("bio-paths").includes(url.pathname) ? 1 : 0);
  return position(to) - position(from);
};

/** De la portada a una ficha o al revés: el sólido se queda y la columna se releva. */
const isTravel = (from: URL, to: URL) =>
  pushStep(from, to) === 0 &&
  paths("home-paths").includes(from.pathname) !== paths("home-paths").includes(to.pathname);

/**
 * Cómo salir de una ficha desplazada: en dos columnas se desplaza solo la derecha; en una, la
 * página entera, y entonces se empuja como entre Trabajos y Bio.
 */
const scrolledPart = () => {
  if (!document.querySelector("[data-current-project]")) return undefined;
  if (document.querySelector("[data-below-scroll]")?.scrollTop) return "column";
  return document.querySelector("main")?.scrollTop ? "page" : undefined;
};

/** Espera a las imágenes de la página que llega (como mucho 1,5 s) para que no aparezcan tarde. */
const decodeImages = async (page: Document) => {
  const images = [...page.querySelectorAll<HTMLImageElement>("main img")].map((image) => {
    image.loading = "eager";
    image.decoding = "sync";
    const preload = new Image();
    preload.sizes = image.sizes;
    preload.srcset = image.srcset;
    preload.src = image.getAttribute("src") ?? "";
    // Si una falla, se navega igual.
    return preload.decode().catch(() => undefined);
  });
  await Promise.race([Promise.all(images), new Promise((resolve) => setTimeout(resolve, 1500))]);
};

/**
 * Con el enrutador de cliente los scripts se ejecutan una sola vez: aquí se prepara
 * cada página antes de que se pinte.
 */
export function startPages() {
  let push: string | undefined;
  let travel = false;
  let stage: number | undefined;

  document.addEventListener("astro:before-preparation", (event) => {
    const step = pushStep(event.from, event.to);
    push = step === 0 ? undefined : step > 0 ? "left" : "right";
    const root = document.documentElement;
    travel = isTravel(event.from, event.to);
    if (travel) root.dataset["travel"] = "";
    root.dataset["to"] = paths("home-paths").includes(event.to.pathname) ? "home" : "project";
    // En una columna, la ficha copia el alto que tenía el sólido en la portada.
    stage = document.querySelector("[data-stage]")?.clientHeight ?? stage;
    // Antes de capturar la página actual, para que salga entera.
    if (push) root.dataset["push"] = push;

    const load = event.loader;
    event.loader = async () => {
      await load();
      await decodeImages(event.newDocument);
      // Lo último antes de capturar: mientras carga aún se puede desplazar.
      const scrolled = push ? undefined : scrolledPart();
      if (scrolled) root.dataset["scrolled"] = scrolled;
      if (scrolled === "page" && travel) {
        travel = false;
        delete root.dataset["travel"];
        push = "right";
        root.dataset["push"] = push;
      }
    };
  });

  document.addEventListener("astro:before-swap", (event) => {
    const root = event.newDocument.documentElement;
    root.classList.add("js");
    // Si la página llega empujando, o es la misma en otro idioma, viene entera: sin revelados.
    if (stage) root.style.setProperty("--stage", `${stage}px`);
    // El sólido llega con la luz que tenía: al abrir la ficha solo cambia el color.
    const drawn = document.querySelector("[data-stage] path")?.getAttribute("d");
    if (travel && drawn)
      event.newDocument.querySelector("[data-solid-box] path")?.setAttribute("d", drawn);
    if (push || travel || root.lang !== document.documentElement.lang) root.dataset["pushed"] = "";
    if (push) root.dataset["push"] = push;
    if (travel) root.dataset["travel"] = "";
    const { scrolled } = document.documentElement.dataset;
    if (scrolled) root.dataset["scrolled"] = scrolled;
    root.dataset["to"] = document.documentElement.dataset["to"] ?? "";
    void event.viewTransition.finished.finally(() => {
      delete document.documentElement.dataset["push"];
      delete document.documentElement.dataset["travel"];
      delete document.documentElement.dataset["scrolled"];
    });
  });

  document.addEventListener("astro:after-swap", setUpPage);

  setUpPage();
  setInterval(paintClock, 1000);
}
