import { shell } from "./spriteHandlers/shell.js";
import { leg, hindLegFiles } from "./spriteHandlers/leg.js";
import { neck } from "./spriteHandlers/neck.js";
import { cheek } from "./spriteHandlers/cheek.js";
import { nose } from "./spriteHandlers/nose.js";
import { eye } from "./spriteHandlers/eye.js";
import { earhorn } from "./spriteHandlers/earhorn.js";
import { eyebrow } from "./spriteHandlers/eyebrow.js";
import { tail } from "./spriteHandlers/tail.js";
import { colors, secondaryColor, primaryColor, eyeColor } from "./spriteHandlers/color.js";
import { primaryMarks } from "./spriteHandlers/primaryMarks.js";
import { secondaryMarks } from "./spriteHandlers/secondaryMarks.js";
import { tertiary } from "./spriteHandlers/tertiary.js";
import { spriteLayer } from "./spriteHandlers/layer.js";
import { rollLootbox, buildCSDropPost, buildFRDropPost, displayDropPreview, rollInfused, rollSelectedTraits, rollMarks, basicTraits, defaultRoll } from "./roll.js";
import { renderCreature, renderRandomCreature } from "./spriteHandlers/renderer.js";

function showTab(event, tabName) { // tab button functionality 
  var i, tabContent, tabName;

  // hide all
  tabContent = document.getElementsByClassName("tabContent");
  for (i = 0; i < tabContent.length; i++) {
    tabContent[i].style.display = "none";
  }

  // set inactive
  tabContent = document.getElementsByClassName("tabContent");
  for (i = 0; i < tabContent.length; i++) {
    tabContent[i].className = tabContent[i].className.replace("active", "");
  }

  // set active
  document.getElementById(tabName).style.display = "block";
  event.currentTarget.className += "active";
}
window.showTab = showTab;


function copyText(elementId) { // copy bbcode to clipboard buttons function
  var postText = document.getElementById(elementId);
  // Select the text field
  postText.select();
  postText.setSelectionRange(0, 99999); 
   // Copy the text inside the text field
  navigator.clipboard.writeText(postText.value);
  // Alert the copied text
  alert("Copied the text: " + postText.value);
} 
window.copyText = copyText;

document.getElementById("CSdropRoller").addEventListener("click", function() { // generate drop results + build bbcode

    const chestType = document.querySelector(
        'input[name="chestType"]:checked'
    )?.value;

    if (!chestType) return;

    const results = rollLootbox(chestType);
    displayDropPreview(results);

    document.getElementById("dropPostBBCode").value =
        buildCSDropPost(results);
});

document.getElementById("FRdropRoller").addEventListener("click", function() { // same as above but for FR bbcode

    const chestType = document.querySelector(
        'input[name="chestType"]:checked'
    )?.value;

    if (!chestType) return;

    const results = rollLootbox(chestType);
    displayDropPreview(results);

    document.getElementById("dropPostBBCode").value =
        buildFRDropPost(results);
});

const traitLists = {
  shell,
  leg,
  neck,
  cheek,
  nose,
  eye,
  earhorn,
  eyebrow,
  tail,
  tertiary,
  primaryMark: primaryMarks,
  secondaryMark: secondaryMarks,
  primaryColor: primaryColor,
  secondaryColor: secondaryColor,
  eyeColor: eyeColor
};

const traitDropdownLabels = {
  shell: "shellcluster",
  leg: "pawscale",
  neck: "collamoon",
  cheek: "chespike",
  nose: "snootooth",
  eye: "oculaorb",
  earhorn: "crowncrystal",
  eyebrow: "antepetal",
  tail: "tailfig",
  tertiary: "tristar",
  primaryMark: "primaloop",
  secondaryMark: "auxloop",
  primaryColor: "primaswirl",
  secondaryColor: "auxswirl",
  eyeColor: "oculaswirl"
};

function writeMorphControls() {
  const controls = document.getElementById("morphControls");
  const traitNames = Object.keys(traitLists);

  for (let i = 0; i < traitNames.length; i++) {
    const traitName = traitNames[i];
    const traitList = traitLists[traitName];
    const label = document.createElement("label");
    const select = document.createElement("select");

    label.htmlFor = `morph-${traitName}`;
    label.textContent = traitDropdownLabels[traitName];
    select.id = `morph-${traitName}`; 

    for (let j = 0; j < traitList.length; j++) {
      const option = document.createElement("option");
      option.value = traitList[j].name;
      option.textContent = traitList[j].name;
      select.appendChild(option); //automatically generates dropdowns options for each trait
    }

    select.value = basicTraits[traitName];
    select.addEventListener("change", function() { // updates preview when dropdown option selected
      basicTraits[traitName] = select.value;
      const selectedTraits = rollSelectedTraits(basicTraits);
      renderCreature(selectedTraits, document.getElementById("morphRenderer"));
    }); 

    const control = document.createElement("div");
    control.className = "singleTrait";

    const rollButton = document.createElement("button");
    rollButton.type = "button";
    rollButton.textContent = "R";

    rollButton.addEventListener("click", () => {
      
      const alternatives = traitList.filter(trait => trait.name !== select.value);
      if (alternatives.length === 0) return; // unique check reroller

      const rolledTrait =
        alternatives[Math.floor(Math.random() * alternatives.length)];

      select.value = rolledTrait.name;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });

    label.appendChild(select);
    control.append(rollButton, label);
    controls.appendChild(control);
  }
}

// renderCreature(defaultRoll, document.getElementById("previewRenderer"));
renderCreature(defaultRoll, document.getElementById("dressupRenderer"));
renderCreature(defaultRoll, document.getElementById("morphRenderer"));
writeMorphControls();
document.getElementById("rollRandomButton")?.addEventListener("click", renderRandomCreature);
