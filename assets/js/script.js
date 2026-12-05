document.addEventListener("click", async (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const printButton = target.closest("[data-print]");
  if (printButton) {
    window.print();
    return;
  }

  const copyButton = target.closest("[data-copy]");
  if (!(copyButton instanceof HTMLButtonElement)) return;

  const prompt = copyButton.parentElement?.querySelector("[data-prompt]");
  if (!prompt) {
    throw new Error("No se encontró el texto del ejemplo para copiar.");
  }

  try {
    await navigator.clipboard.writeText(prompt.textContent ?? "");
    copyButton.textContent = "Copiado";
    window.setTimeout(() => {
      copyButton.textContent = "Copiar ejemplo";
    }, 2000);
  } catch (error) {
    copyButton.textContent = "Seleccioná el texto para copiar";
    console.error("No se pudo copiar el ejemplo al portapapeles.", error);
  }
});

const videoSection = document.querySelector("[data-video-url]");
const videoUrl = videoSection?.getAttribute("data-video-url")?.trim();

if (videoSection && videoUrl) {
  const url = new URL(videoUrl);
  const allowedHosts = [
    "youtube.com",
    "www.youtube.com",
    "m.youtube.com",
    "youtu.be",
    "www.youtu.be",
  ];

  let videoId = null;
  if (allowedHosts.includes(url.hostname) && ["http:", "https:"].includes(url.protocol)) {
    if (url.hostname.endsWith("youtu.be")) {
      videoId = url.pathname.slice(1);
    } else {
      videoId = url.searchParams.get("v")
        ?? url.pathname.match(/^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]+)\/?$/)?.[1]
        ?? null;
    }
  }

  const iframe = videoSection.querySelector("iframe");
  const videoNavLink = document.querySelector("[data-video-nav]");
  if (
    !/^[A-Za-z0-9_-]{11}$/.test(videoId ?? "")
    || !(iframe instanceof HTMLIFrameElement)
    || !(videoNavLink instanceof HTMLAnchorElement)
  ) {
    throw new Error("La URL del video debe ser un enlace válido de YouTube.");
  }

  iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
  videoSection.hidden = false;
  videoNavLink.hidden = false;
}
