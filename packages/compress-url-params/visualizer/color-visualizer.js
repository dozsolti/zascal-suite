import { compressHSL, decompressHSL } from "../dist/index.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const tiles = 5; // lightness levels
const tw = 360,
  th = 100;
canvas.width = tw * tiles;
canvas.height = th * 3;
const img = ctx.createImageData(canvas.width, th);

function update() {
  const defaultResolution = {
    hue: 512,
    saturation: 64,
    lightness: 8,
  };

  function hslToRgb(h, s, l) {
    // h: 0-360, s and l: 0-1
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
    return [f(0) * 255, f(8) * 255, f(4) * 255];
  }

  for (let t = 0; t < tiles; t++) {
    const light = (t + 1) / (tiles + 1); // 1/6 ... 5/6, skips pure black and white
    for (let y = 0; y < th; y++) {
      const sat = 1 - y / (th - 1);
      for (let x = 0; x < tw; x++) {
        const [r, g, b] = hslToRgb((x / tw) * 360, sat, light);
        const i = (y * canvas.width + t * tw + x) * 4;
        img.data[i] = r;
        img.data[i + 1] = g;
        img.data[i + 2] = b;
        img.data[i + 3] = 255;
      }
    }
  }
  ctx.putImageData(img, 0, 0);

  const img2 = ctx.createImageData(canvas.width, th);

  for (let t = 0; t < tiles; t++) {
    const light = (t + 1) / (tiles + 1); // 1/6 ... 5/6, skips pure black and white
    for (let y = 0; y < th; y++) {
      const sat = 1 - y / (th - 1);
      for (let x = 0; x < tw; x++) {
        // const [r,g,b] = hslToRgb((x / tw) * 360, sat, light);
        const encHSL = compressHSL(
          { h: (x / tw) * 360, s: sat * 100, l: light * 100 },
          defaultResolution,
        );
        if (encHSL.length != 3) console.log(encHSL.length);
        const decHSL = decompressHSL(encHSL, defaultResolution);
        const [r, g, b] = hslToRgb(decHSL.h, decHSL.s / 100, decHSL.l / 100);
        // console.log(sat,decHSL.s,light,decHSL.l)
        const i = (y * canvas.width + t * tw + x) * 4;
        img2.data[i] = r;
        img2.data[i + 1] = g;
        img2.data[i + 2] = b;
        img2.data[i + 3] = 255;
      }
    }
  }
  ctx.putImageData(img2, 0, 100);

  const imgDiff = ctx.createImageData(canvas.width, th);
  for (let t = 0; t < tiles; t++) {
    for (let y = 0; y < th; y++) {
      for (let x = 0; x < tw; x++) {
        const i = (y * canvas.width + t * tw + x) * 4;

        const diffR = Math.abs(img.data[i] - img2.data[i]);
        const diffG = Math.abs(img.data[i + 1] - img2.data[i + 1]);
        const diffB = Math.abs(img.data[i + 2] - img2.data[i + 2]);
        if (diffR === 0 && diffG === 0 && diffB === 0) {
          imgDiff.data[i + 3] = 0; // make fully transparent if no difference
        }
        imgDiff.data[i] = diffR;
        imgDiff.data[i + 1] = diffG;
        imgDiff.data[i + 2] = diffB;
        if (!(diffR === 0 && diffG === 0 && diffB === 0)) {
          imgDiff.data[i + 3] = 255;
        }
      }
    }
  }
  ctx.putImageData(imgDiff, 0, 200);
}
update();
canvas.addEventListener("pointermove", (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * (canvas.width / r.width);
  const y = (e.clientY - r.top) * (canvas.height / r.height);
  const [R, G, B] = ctx.getImageData(x, y, 1, 1).data;
  const [R2, G2, B2] = ctx.getImageData(x, y + 100, 1, 1).data;
  document.getElementById("color").innerText =
    R +
    " " +
    G +
    " " +
    B +
    "\n" +
    (R2 + " " + G2 + " " + B2) +
    "\n" +
    (Math.abs(R - R2) + " " + Math.abs(G - G2) + " " + Math.abs(B - B2));
});
