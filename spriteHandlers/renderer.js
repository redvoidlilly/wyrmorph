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

  const addTraitFiles = (trait) => {
    if (!trait || !trait.files) return;

    for (let i = 0; i < trait.files.length; i++) {
      const src = trait.files[i];

      sprites.push({ //pushes src and z to the sprites array
        src: src,
        zIndex: spriteLayer(src)
      });
    }
  };

  addTraitFiles(Roll.shell); // Main trait groups
  addTraitFiles(Roll.leg);
  addTraitFiles(Roll.neck);
  addTraitFiles(Roll.cheek);
  addTraitFiles(Roll.nose);
  addTraitFiles(Roll.eye);
  addTraitFiles(Roll.earhorn);
  addTraitFiles(Roll.eyebrow);
  addTraitFiles(Roll.tail);
  addTraitFiles(Roll.tertiary);
  addTraitFiles({ files: rollMarks(Roll.primaryMark, Roll) });
  addTraitFiles({ files: rollMarks(Roll.secondaryMark, Roll) });

  if (Roll.leg.hindleg) { // hindlegs for certain traits
    addTraitFiles({ files: hindLegFiles });
  }

  sprites.sort((a, b) => a.zIndex - b.zIndex); 
  renderer.replaceChildren();

  for (let i = 0; i < sprites.length; i++) { //img element generation for each sprite
    const image = document.createElement("img");
    image.className = "layer";
    image.src = sprites[i].src;
    image.alt = "";
    image.style.zIndex = sprites[i].zIndex;
    renderer.appendChild(image);
  }
}
window.renderCreature = renderCreature;

export function renderRandomCreature() { //for random button 
  renderCreature(rollInfused(), document.getElementById("morphRenderer"));
}
