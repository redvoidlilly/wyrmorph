import { shell } from "./shell.js";
import { leg, hindLegFiles } from "./leg.js";
import { neck } from "./neck.js";
import { cheek } from "./cheek.js";
import { nose } from "./nose.js";
import { eye } from "./eye.js";
import { earhorn } from "./earhorn.js";
import { eyebrow } from "./eyebrow.js";
import { tail } from "./tail.js";
import { colors, secondaryColor, primaryColor, eyeColor } from "./color.js";
import { primaryMarks } from "./primaryMarks.js";
import { secondaryMarks } from "./secondaryMarks.js";
import { tertiary } from "./tertiary.js";
import { spriteLayer } from "./layer.js";
import { rollInfused, rollSelectedTraits, rollMarks, basicTraits, defaultRoll } from "../roll.js";

export function renderCreature(Roll, renderer) { //render the creature on specified renderer
  const sprites = [];

  const addTraitFiles = (trait, colorChannel) => {
    if (!trait || !trait.files) return;

    for (const src of trait.files) {
      sprites.push({ //pushes src and z to the sprites array
        src,
        zIndex: spriteLayer(src),
        colorChannel
      });
    }
  };

  addTraitFiles(Roll.shell, "primaryColor"); // Main trait groups
  addTraitFiles(Roll.leg, "secondaryColor");
  addTraitFiles(Roll.neck, "secondaryColor");
  addTraitFiles(Roll.cheek, "secondaryColor");
  addTraitFiles(Roll.nose, "primaryColor");
  addTraitFiles(Roll.eye, "eyeColor");
  addTraitFiles(Roll.earhorn, "primaryColor");
  addTraitFiles(Roll.eyebrow, "secondaryColor");
  addTraitFiles(Roll.tail, "secondaryColor");
  addTraitFiles(Roll.tertiary, "primaryColor");
  addTraitFiles({ files: rollMarks(Roll.primaryMark, Roll) }, "primaryColor");
  addTraitFiles({ files: rollMarks(Roll.secondaryMark, Roll) }, "secondaryColor");

  if (Roll.leg.hindleg) { // hindlegs for certain traits
    addTraitFiles({ files: hindLegFiles }, "secondaryColor");
  }

  sprites.sort((a, b) => a.zIndex - b.zIndex); 
  renderer.replaceChildren();

  for (let i = 0; i < sprites.length; i++) {
    const sprite = sprites[i];
    const selectedColor = Roll[sprite.colorChannel];

    if (selectedColor && sprite.src.includes("_color_")) { 
      const tint = document.createElement("div");
      tint.className = "layer tint-mask";
      tint.dataset.colorChannel = sprite.colorChannel;
      tint.style.zIndex = sprite.zIndex;
      tint.style.setProperty("--tint-color", selectedColor.hex);
      tint.style.setProperty("--mask-image", `url("${sprite.src}")`);
      renderer.appendChild(tint);
    } else { //in case of missing color channel 
      const image = document.createElement("img");
      image.className = "layer";
      image.src = sprite.src;
      image.alt = "";
      image.style.zIndex = sprite.zIndex;
      renderer.appendChild(image);
    }
  }
}
window.renderCreature = renderCreature;

export function renderRandomCreature() { //for random button 
  renderCreature(rollInfused(), document.getElementById("morphRenderer"));
}