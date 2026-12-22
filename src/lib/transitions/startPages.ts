import { initHomeStage } from "@/components/home/homeView/homeStage";
import { formatClock } from "@/lib/time/formatClock";

const paintClock = () => {
  const clock = document.querySelector("[data-clock]");
  if (clock) clock.textContent = `[${formatClock(new Date())}]`;
};

const setUpPage = () => {
  paintClock();
  // Al volver de una ficha, la portada abre el proyecto que se estaba viendo.
  const project = document.querySelector<HTMLElement>("[data-current-project]");
  try {
    if (project) sessionStorage.setItem("project", project.dataset["currentProject"] ?? "");
  } catch {
    // Sin almacenamiento, la portada abre el primero.
  }
  initHomeStage();
};

/** -1, 0 o 1: hacia dónde queda la página de destino en el menú. */
const pushStep = (from: URL, to: URL) => {
  const bio = document.querySelector<HTMLMetaElement>('meta[name="bio-paths"]')?.content ?? "";
  const position = (url: URL) => (bio.split(" ").includes(url.pathname) ? 1 : 0);
  return position(to) - position(from);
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

  document.addEventListener("astro:before-preparation", (event) => {
    const step = pushStep(event.from, event.to);
    push = step === 0 ? undefined : step > 0 ? "left" : "right";
    const root = document.documentElement;
    delete root.dataset["pushed"];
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
    if (push || event.newDocument.documentElement.lang !== document.documentElement.lang)
      root.dataset["pushed"] = "";
    if (!push) return;
    root.dataset["push"] = push;
    void event.viewTransition.finished.finally(
      () => delete document.documentElement.dataset["push"],
    );
  });

  document.addEventListener("astro:after-swap", setUpPage);

  setUpPage();
  setInterval(paintClock, 1000);
}
