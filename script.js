const groups = {
  attributes: {
    limit: 40,
    min: 1,
    max: 8,
    names: ["Fuerza", "Agilidad", "Entereza", "Inteligencia", "Percepción", "Presencia", "Esencia", "Voluntad"]
  },
  skills: {
    limit: 45,
    min: 0,
    max: 5,
    names: [
      "Armas", "Cuerpo a cuerpo", "Defensa", "Acrobacia", "Estrategia", "Supervivencia",
      "Sigilo", "Reflejos", "Resistencia", "Historia divina", "Ocultismo", "Investigación",
      "Medicina", "Runas", "Alquimia", "Política", "Deducción", "Control mágico",
      "Persuasión", "Empatía", "Engaño", "Intimidación", "Etiqueta", "Liderazgo",
      "Seducción", "Interpretación", "Negociación"
    ]
  }
};

const storageKey = "forja-personajes-v1";
const values = {
  attributes: Object.fromEntries(groups.attributes.names.map(name => [name, 1])),
  skills: Object.fromEntries(groups.skills.names.map(name => [name, 0]))
};

let currentCharacterId = null;
let profileImage = "";
let largeImage = "";

const nameInput = document.querySelector("#character-name");
const profilePreview = document.querySelector("#profile-preview");
const largePreview = document.querySelector("#large-preview");
const savedSelect = document.querySelector("#saved-characters");
const statusMessage = document.querySelector("#status-message");
const characterEditor = document.querySelector("#character-editor");
const characterSheet = document.querySelector("#character-sheet");
const diceDialog = document.querySelector("#dice-dialog");
const diceStage = document.querySelector("#dice-stage");
const diceTitle = document.querySelector("#dice-title");
const diceTotal = document.querySelector("#dice-total");
const diceClose = document.querySelector("#dice-close");
const cropDialog = document.querySelector("#crop-dialog");
const cropStage = document.querySelector("#crop-stage");
const cropElement = document.querySelector("#crop-image");
const cropZoom = document.querySelector("#crop-zoom");
const cropZoomValue = document.querySelector("#crop-zoom-value");
const deleteConfirmDialog = document.querySelector("#delete-confirm-dialog");
const deleteConfirmTitle = document.querySelector("#delete-confirm-title");
let pendingDeleteId = null;
let cropSource = null;
let cropBaseScale = 1;
let cropOffsetX = 0;
let cropOffsetY = 0;
let dragPosition = null;
let diceBox = null;

function rollD20OverInterface(name, bonus) {
  if (diceBox?.rolling) return;

  diceTitle.textContent = `Tirada de ${name}`;
  diceTotal.textContent = "El dado está rodando...";
  diceClose.hidden = true;
  diceDialog.showModal();

  try {
    if (!diceBox) diceBox = new DICE.dice_box(diceStage);
    else diceBox.reinit(diceStage);
    diceBox.setDice("1d20");
    diceBox.start_throw(
      () => null,
      notation => {
        const dieValue = notation.result?.[0];
        if (notation.error || !Number.isInteger(dieValue) || dieValue < 1 || dieValue > 20) {
          diceTotal.textContent = "No se pudo determinar el resultado del dado.";
          setStatus("La tirada no terminó correctamente. Inténtalo de nuevo.", "error");
        } else {
          const outcome = `1d20 (${dieValue}) + ${bonus} = ${dieValue + bonus}`;
          diceTotal.textContent = outcome;
        }
        diceClose.hidden = false;
        diceClose.focus();
      }
    );
  } catch (error) {
    diceDialog.close();
    setStatus(`No se pudo iniciar el dado 3D: ${error.message}`, "error");
  }
}

diceClose.addEventListener("click", () => diceDialog.close());
diceDialog.addEventListener("cancel", event => {
  if (diceClose.hidden) event.preventDefault();
});
window.addEventListener("resize", () => {
  if (diceBox && diceDialog.open) diceBox.reinit(diceStage);
});

function renderGroup(groupName) {
  const section = document.querySelector(`[data-group="${groupName}"]`);
  const grid = section.querySelector(".grid");
  grid.replaceChildren();

  for (const name of groups[groupName].names) {
    const row = document.createElement("div");
    row.className = "stat";

    const label = document.createElement("span");
    label.className = "stat-name";
    label.textContent = name;

    const stepper = document.createElement("div");
    stepper.className = "stepper";

    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.textContent = "−";
    decrease.setAttribute("aria-label", `Quitar un punto de ${name}`);
    decrease.addEventListener("click", () => changeValue(groupName, name, -1));

    const value = document.createElement("span");
    value.className = "value";
    value.setAttribute("aria-label", `Puntos en ${name}`);

    const increase = document.createElement("button");
    increase.type = "button";
    increase.textContent = "+";
    increase.setAttribute("aria-label", `Añadir un punto a ${name}`);
    increase.addEventListener("click", () => changeValue(groupName, name, 1));

    stepper.append(decrease, value, increase);
    row.append(label, stepper);
    grid.append(row);
    row.statControls = { decrease, value, increase };
  }
}

function updateGroup(groupName) {
  const section = document.querySelector(`[data-group="${groupName}"]`);
  const { limit, min, max } = groups[groupName];
  const total = Object.values(values[groupName]).reduce((sum, value) => sum + value, 0);
  const counter = section.querySelector(".counter");
  const meter = section.querySelector(".meter span");

  counter.querySelector("strong").textContent = total;
  counter.classList.toggle("complete", total === limit);
  meter.style.width = `${Math.min(total / limit * 100, 100)}%`;
  meter.classList.toggle("complete", total === limit);

  for (const row of section.querySelectorAll(".stat")) {
    const name = row.querySelector(".stat-name").textContent;
    const { decrease, value, increase } = row.statControls;
    const current = values[groupName][name];
    value.textContent = current;
    decrease.disabled = current <= min;
    increase.disabled = current >= max || total >= limit;
  }

  const allComplete = Object.entries(groups).every(([name, config]) =>
    Object.values(values[name]).reduce((sum, value) => sum + value, 0) === config.limit
  );
  const ready = document.querySelector(".ready");
  ready.textContent = allComplete
    ? "¡Personaje listo! Has repartido todos los puntos."
    : "Aún quedan puntos por repartir.";
  ready.classList.toggle("complete", allComplete);
}

function changeValue(groupName, name, amount) {
  const { min, max, limit } = groups[groupName];
  const current = values[groupName][name];
  const total = Object.values(values[groupName]).reduce((sum, value) => sum + value, 0);
  if (amount > 0 && total >= limit) return;
  values[groupName][name] = Math.max(min, Math.min(max, current + amount));
  updateGroup(groupName);
}

function setStatus(message, type = "") {
  statusMessage.textContent = message;
  statusMessage.className = `status${type ? ` ${type}` : ""}`;
}

function getCharacters() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return [];

    const characters = JSON.parse(stored);
    if (!Array.isArray(characters)) {
      throw new Error("El archivo de personajes guardado no tiene un formato válido.");
    }
    return characters;
  } catch (error) {
    if (error?.name === "SecurityError") {
      throw new Error("El navegador bloqueó el almacenamiento local. Permite los datos del sitio e inténtalo de nuevo.");
    }
    if (error instanceof SyntaxError) {
      throw new Error("Los personajes guardados están dañados o tienen un formato no válido.");
    }
    throw error;
  }
}

function saveCharacters(characters) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(characters));
  } catch (error) {
    if (error?.name === "QuotaExceededError" || error?.code === 22 || error?.code === 1014) {
      throw new Error("El navegador no tiene suficiente espacio de almacenamiento. Prueba con imágenes más pequeñas.");
    }
    if (error?.name === "SecurityError") {
      throw new Error("El navegador bloqueó el almacenamiento local. Permite los datos del sitio e inténtalo de nuevo.");
    }
    throw new Error("El navegador no pudo guardar los datos. Comprueba la configuración de almacenamiento del sitio.");
  }
}

function refreshSavedCharacters(selectedId = currentCharacterId) {
  const characters = getCharacters();
  savedSelect.replaceChildren(new Option("Selecciona un personaje guardado", ""));
  for (const character of characters) {
    savedSelect.add(new Option(character.name || "Personaje sin nombre", character.id));
  }
  savedSelect.value = characters.some(character => character.id === selectedId) ? selectedId : "";
  document.querySelector("#load-character").disabled = !savedSelect.value;
  document.querySelector("#delete-character").disabled = !savedSelect.value;
}

function setViewMode(viewing) {
  characterSheet.hidden = !viewing;
  characterEditor.hidden = viewing;
  document.querySelector("#save-character").hidden = viewing;
}

function renderSheetStats(container, groupName) {
  container.replaceChildren();
  for (const name of groups[groupName].names) {
    const stat = document.createElement("div");
    stat.className = "sheet-stat";
    const label = document.createElement("span");
    label.textContent = name;
    const bonus = values[groupName][name];
    const rollButton = document.createElement("button");
    rollButton.className = "sheet-roll-bonus";
    rollButton.type = "button";
    rollButton.textContent = `+${bonus}`;
    rollButton.setAttribute("aria-label", `Tirar ${name}: 1d20 más ${bonus}`);
    rollButton.addEventListener("click", () => {
      rollD20OverInterface(name, bonus);
    });
    stat.append(label, rollButton);
    container.append(stat);
  }
}

function renderCharacterSheet(character) {
  document.querySelector("#sheet-name").textContent = character.name || "Personaje sin nombre";
  const profileContainer = document.querySelector("#sheet-profile-image");
  profileContainer.replaceChildren();
  if (character.profileImage) {
    const profile = document.createElement("img");
    profile.src = character.profileImage;
    profile.alt = `Foto de perfil de ${character.name || "personaje"}`;
    profileContainer.append(profile);
  } else {
    profileContainer.textContent = "Sin foto de perfil";
  }

  renderSheetStats(document.querySelector("#sheet-attributes"), "attributes");
  renderSheetStats(document.querySelector("#sheet-skills"), "skills");

  const imageContainer = document.querySelector("#sheet-image");
  imageContainer.replaceChildren();
  const imageSource = character.largeImage || character.profileImage;
  if (imageSource) {
    const image = document.createElement("img");
    image.src = imageSource;
    image.alt = `Imagen de ${character.name || "personaje"}`;
    imageContainer.append(image);
  } else {
    imageContainer.textContent = "Este personaje aún no tiene una imagen.";
  }

  const storyContainer = document.querySelector("#sheet-story");
  storyContainer.replaceChildren();
  for (const [field, label] of [
    ["lore", "Lore"],
    ["personality", "Rasgos de personalidad"],
    ["ideals", "Ideales"],
    ["flaws", "Defectos"]
  ]) {
    const article = document.createElement("article");
    article.className = "sheet-story-card";
    const heading = document.createElement("h4");
    heading.textContent = label;
    const text = document.createElement("p");
    text.textContent = character[field] || "Sin completar.";
    article.append(heading, text);
    storyContainer.append(article);
  }
}

function renderImage(container, data, placeholder, altText) {
  container.replaceChildren();
  if (!data) {
    container.textContent = placeholder;
    return;
  }
  const image = document.createElement("img");
  image.src = data;
  image.alt = altText;
  container.append(image);
}

function setImages() {
  renderImage(profilePreview, profileImage, "Sin foto", "Foto de perfil del personaje");
  renderImage(largePreview, largeImage, "Aún no hay una imagen grande", "Imagen grande del personaje");
}

function characterData(id = currentCharacterId) {
  return {
    id: id || crypto.randomUUID(),
    name: nameInput.value.trim(),
    profileImage,
    largeImage,
    lore: document.querySelector("#lore").value,
    personality: document.querySelector("#personality").value,
    ideals: document.querySelector("#ideals").value,
    flaws: document.querySelector("#flaws").value,
    attributes: { ...values.attributes },
    skills: { ...values.skills },
    updatedAt: new Date().toISOString()
  };
}

function loadCharacter(character) {
  nameInput.value = character.name || "";
  for (const field of ["lore", "personality", "ideals", "flaws"]) {
    document.querySelector(`#${field}`).value = character[field] || "";
  }
  for (const groupName of Object.keys(groups)) {
    for (const name of groups[groupName].names) {
      values[groupName][name] = character[groupName]?.[name] ?? groups[groupName].min;
    }
    updateGroup(groupName);
  }
  profileImage = character.profileImage || "";
  largeImage = character.largeImage || "";
  setImages();
  currentCharacterId = character.id;
  refreshSavedCharacters(currentCharacterId);
  renderCharacterSheet(character);
  setViewMode(true);
  setStatus(`Se cargó "${character.name || "Personaje sin nombre"}". Puedes editarlo y guardar los cambios.`);
}

function resetForm() {
  currentCharacterId = null;
  setViewMode(false);
  nameInput.value = "";
  for (const field of ["lore", "personality", "ideals", "flaws"]) {
    document.querySelector(`#${field}`).value = "";
  }
  for (const [groupName, config] of Object.entries(groups)) {
    for (const name of config.names) values[groupName][name] = config.min;
    updateGroup(groupName);
  }
  profileImage = "";
  largeImage = "";
  document.querySelector("#profile-file").value = "";
  document.querySelector("#large-file").value = "";
  setImages();
  refreshSavedCharacters("");
}

function compressImage(file, maxDimension) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("El archivo seleccionado no es una imagen válida."));
      image.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("No se pudo procesar la imagen en este navegador."));
          return;
        }
        context.fillStyle = "#1b211b";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function handleImageUpload(input, maxDimension, setImage) {
  const [file] = input.files;
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    setStatus("Elige un archivo de imagen válido.", "error");
    input.value = "";
    return;
  }
  try {
    const image = await compressImage(file, maxDimension);
    setImage(image);
    setImages();
    setStatus("Imagen añadida. Guarda el personaje para conservarla.");
  } catch (error) {
    setStatus(error.message, "error");
  }
}

document.querySelector("#profile-file").addEventListener("change", event =>
  openProfileCrop(event.currentTarget)
);
document.querySelector("#large-file").addEventListener("change", event =>
  handleImageUpload(event.currentTarget, 1400, image => { largeImage = image; })
);

function loadImageFile(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("No se pudo abrir la imagen seleccionada."));
    };
    image.src = objectUrl;
  });
}

async function openProfileCrop(input) {
  const [file] = input.files;
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    setStatus("Elige un archivo de imagen válido.", "error");
    input.value = "";
    return;
  }

  try {
    cropSource = await loadImageFile(file);
    cropElement.src = cropSource.src;
    cropOffsetX = 0;
    cropOffsetY = 0;
    cropZoom.value = "1";
    cropDialog.showModal();
    renderCropPreview();
    cropZoom.focus();
  } catch (error) {
    setStatus(error.message, "error");
    input.value = "";
  }
}

function renderCropPreview() {
  if (!cropSource || !cropDialog.open) return;
  const stageWidth = cropStage.clientWidth;
  const stageHeight = cropStage.clientHeight;
  cropBaseScale = Math.max(
    stageWidth / cropSource.naturalWidth,
    stageHeight / cropSource.naturalHeight
  );
  const zoom = Number(cropZoom.value);
  const imageWidth = cropSource.naturalWidth * cropBaseScale * zoom;
  const imageHeight = cropSource.naturalHeight * cropBaseScale * zoom;
  cropOffsetX = Math.max(
    (stageWidth - imageWidth) / 2,
    Math.min((imageWidth - stageWidth) / 2, cropOffsetX)
  );
  cropOffsetY = Math.max(
    (stageHeight - imageHeight) / 2,
    Math.min((imageHeight - stageHeight) / 2, cropOffsetY)
  );
  cropElement.style.width = `${imageWidth}px`;
  cropElement.style.height = `${imageHeight}px`;
  cropElement.style.left = `${(stageWidth - imageWidth) / 2 + cropOffsetX}px`;
  cropElement.style.top = `${(stageHeight - imageHeight) / 2 + cropOffsetY}px`;
  cropZoomValue.value = `${Math.round(zoom * 100)}%`;
}

function cleanupCrop() {
  if (cropSource?.src.startsWith("blob:")) URL.revokeObjectURL(cropSource.src);
  cropElement.removeAttribute("src");
  document.querySelector("#profile-file").value = "";
  cropSource = null;
  dragPosition = null;
}

async function applyProfileCrop() {
  if (!cropSource) return;
  try {
    const stageWidth = cropStage.clientWidth;
    const stageHeight = cropStage.clientHeight;
    const zoom = Number(cropZoom.value);
    const scale = cropBaseScale * zoom;
    const left = (stageWidth - cropSource.naturalWidth * scale) / 2 + cropOffsetX;
    const top = (stageHeight - cropSource.naturalHeight * scale) / 2 + cropOffsetY;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("No se pudo preparar el recorte en este navegador.");

    context.drawImage(
      cropSource,
      -left / scale,
      -top / scale,
      stageWidth / scale,
      stageHeight / scale,
      0,
      0,
      canvas.width,
      canvas.height
    );
    profileImage = canvas.toDataURL("image/jpeg", 0.88);
    setImages();
    cropDialog.close("apply");
    cleanupCrop();
    setStatus("Foto de perfil recortada. Guarda el personaje para conservarla.");
  } catch (error) {
    setStatus(error.message, "error");
  }
}

cropZoom.addEventListener("input", renderCropPreview);
cropStage.addEventListener("pointerdown", event => {
  if (!cropSource) return;
  cropStage.setPointerCapture(event.pointerId);
  dragPosition = { x: event.clientX, y: event.clientY };
});
cropStage.addEventListener("pointermove", event => {
  if (!dragPosition) return;
  cropOffsetX += event.clientX - dragPosition.x;
  cropOffsetY += event.clientY - dragPosition.y;
  dragPosition = { x: event.clientX, y: event.clientY };
  renderCropPreview();
});
cropStage.addEventListener("pointerup", () => { dragPosition = null; });
cropStage.addEventListener("pointercancel", () => { dragPosition = null; });
document.querySelector("#apply-crop").addEventListener("click", applyProfileCrop);
cropDialog.querySelectorAll('[value="cancel"]').forEach(button =>
  button.addEventListener("click", cleanupCrop)
);
cropDialog.addEventListener("cancel", cleanupCrop);
cropDialog.addEventListener("close", cleanupCrop);
window.addEventListener("resize", renderCropPreview);

document.querySelector("#save-character").addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (!name) {
    setStatus("Escribe un nombre antes de guardar el personaje.", "error");
    nameInput.focus();
    return;
  }

  try {
    const characters = getCharacters();
    const character = characterData();
    const existingIndex = characters.findIndex(item => item.id === character.id);
    if (existingIndex === -1) characters.push(character);
    else characters[existingIndex] = character;
    saveCharacters(characters);
    currentCharacterId = character.id;
    refreshSavedCharacters(currentCharacterId);
    renderCharacterSheet(character);
    setViewMode(true);
    setStatus(`"${name}" se guardó correctamente.`, "success");
  } catch (error) {
    setStatus(`No se pudo guardar el personaje: ${error.message}`, "error");
  }
});

document.querySelector("#new-character").addEventListener("click", () => {
  resetForm();
  setStatus("Ficha nueva lista.");
});

document.querySelector("#edit-character").addEventListener("click", () => {
  setViewMode(false);
  setStatus("Editando la ficha. Guarda los cambios para actualizarla.");
});

document.querySelector("#load-character").addEventListener("click", () => {
  if (!savedSelect.value) {
    setStatus("Selecciona un personaje para cargarlo.", "error");
    return;
  }
  try {
    const character = getCharacters().find(item => item.id === savedSelect.value);
    if (!character) {
      refreshSavedCharacters("");
      setStatus("No se encontró ese personaje guardado. Actualicé la lista.", "error");
      return;
    }
    loadCharacter(character);
  } catch (error) {
    setStatus(`No se pudo cargar el personaje: ${error.message}`, "error");
  }
});

savedSelect.addEventListener("change", () => {
  document.querySelector("#load-character").disabled = !savedSelect.value;
  document.querySelector("#delete-character").disabled = !savedSelect.value;
});

document.querySelector("#delete-character").addEventListener("click", () => {
  if (!savedSelect.value) return;
  try {
    const character = getCharacters().find(item => item.id === savedSelect.value);
    if (!character) {
      refreshSavedCharacters("");
      setStatus("No se encontró ese personaje guardado. Actualicé la lista.", "error");
      return;
    }
    pendingDeleteId = character.id;
    deleteConfirmTitle.textContent = `¿Quieres deshacerte de «${character.name || "Personaje sin nombre"}»? ¿Estás seguro?`;
    deleteConfirmDialog.showModal();
    document.querySelector("#cancel-delete").focus();
  } catch (error) {
    setStatus(`No se pudo preparar la eliminación: ${error.message}`, "error");
  }
});

document.querySelector("#cancel-delete").addEventListener("click", () => {
  deleteConfirmDialog.close();
});

deleteConfirmDialog.addEventListener("close", () => {
  pendingDeleteId = null;
});

document.querySelector("#confirm-delete").addEventListener("click", () => {
  if (!pendingDeleteId) return;
  const characterId = pendingDeleteId;
  try {
    const characters = getCharacters();
    const character = characters.find(item => item.id === characterId);
    if (!character) {
      refreshSavedCharacters("");
      deleteConfirmDialog.close();
      setStatus("No se encontró ese personaje guardado. Actualicé la lista.", "error");
      return;
    }
    const remaining = characters.filter(item => item.id !== characterId);
    saveCharacters(remaining);
    if (character?.id === currentCharacterId) resetForm();
    refreshSavedCharacters("");
    deleteConfirmDialog.close();
    setStatus(`"${character.name || "Personaje"}" se eliminó de este navegador.`, "success");
  } catch (error) {
    deleteConfirmDialog.close();
    setStatus(`No se pudo eliminar el personaje: ${error.message}`, "error");
  }
});

document.querySelector("#reset-values").addEventListener("click", () => {
  for (const [groupName, config] of Object.entries(groups)) {
    for (const name of config.names) values[groupName][name] = config.min;
    updateGroup(groupName);
  }
  setStatus("Se reiniciaron los atributos y las habilidades. Guarda para conservar los cambios.");
});

for (const groupName of Object.keys(groups)) {
  renderGroup(groupName);
  updateGroup(groupName);
}

try {
  refreshSavedCharacters("");
} catch (error) {
  setStatus(`No se pudo leer la lista de personajes: ${error.message}`, "error");
}
setImages();
