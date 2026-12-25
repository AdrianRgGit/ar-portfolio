import { initHomeStage } from "@/components/home/homeView/homeStage";
import { formatClock } from "@/lib/time/formatClock";

const paintClock = () => {
  const clock = document.querySelector("[data-clock]");
  if (clock) clock.textContent = `[${formatClock(new Date())}]`;
};

/** Los vídeos de las fichas se reproducen solos, sin sonido, salvo con movimiento reducido. */
const playVideos = () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (const video of document.querySelectorAll<HTMLVideoElement>("video[data-autoplay]")) {
    // Al cambiar de página, el atributo no basta para que el navegador lo dé por silenciado.
    video.muted = true;
    // Si el navegador no deja, se queda en el póster.
    void video.play().catch(() => undefined);
  }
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
  playVideos();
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
    root.dataset["to"] = document.documentElement.dataset["to"] ?? "";
    void event.viewTransition.finished.finally(() => {
      delete document.documentElement.dataset["push"];
      delete document.documentElement.dataset["travel"];
    });
  });

  document.addEventListener("astro:after-swap", setUpPage);

  setUpPage();
  setInterval(paintClock, 1000);
}
