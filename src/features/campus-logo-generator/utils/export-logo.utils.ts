import { EXPORT_SIZE } from "../data/campus-logo.data";
import type { FileType } from "../types/campus-logo.types";

function toSvgBlob(svg: SVGSVGElement, { withText }: { withText: boolean }): Blob {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.removeAttribute("class");
  copy.setAttribute("width", String(EXPORT_SIZE));
  copy.setAttribute("height", String(EXPORT_SIZE));

  const text = copy.querySelector("text");
  if (withText) text?.setAttribute("font-family", "Plus Jakarta Sans, Arial, sans-serif");
  else text?.remove();

  return new Blob([new XMLSerializer().serializeToString(copy)], { type: "image/svg+xml" });
}

async function toPngBlob(svg: SVGSVGElement): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = EXPORT_SIZE;
  canvas.height = EXPORT_SIZE;
  const context = canvas.getContext("2d");
  const text = svg.querySelector("text");
  if (!context || !text) throw new Error("Canvas is not available");

  const url = URL.createObjectURL(toSvgBlob(svg, { withText: false }));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    context.drawImage(image, 0, 0, EXPORT_SIZE, EXPORT_SIZE);
  } finally {
    URL.revokeObjectURL(url);
  }

  await document.fonts.ready;
  const scale = EXPORT_SIZE / svg.viewBox.baseVal.width;
  const read = (name: string) => Number(text.getAttribute(name));
  context.globalAlpha = read("opacity");
  context.fillStyle = text.getAttribute("fill") ?? "#ffffff";
  context.font = `700 ${read("font-size") * scale}px ${getComputedStyle(text).fontFamily}`;
  context.textAlign = "right";
  context.fillText(text.textContent ?? "", read("x") * scale, read("y") * scale);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("PNG export failed"))));
  });
}

export async function downloadLogo(svg: SVGSVGElement, code: string, fileType: FileType) {
  const blob = fileType === "svg" ? toSvgBlob(svg, { withText: true }) : await toPngBlob(svg);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${code.replace(/[^\p{L}\p{N}-]+/gu, "-")}-logo.${fileType}`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
