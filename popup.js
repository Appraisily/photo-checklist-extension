import { DEFAULT_ITEM_TYPE, ITEM_TYPES } from "./data/checklists.js";

const STORAGE_KEY = "appraisily-photo-checklist-state";

const itemTypeSelect = document.getElementById("itemType");
const checklistList = document.getElementById("checklist");
const checklistTitle = document.getElementById("checklistTitle");
const notesField = document.getElementById("notes");
const progressLabel = document.getElementById("progressLabel");
const progressPercent = document.getElementById("progressPercent");
const progressBar = document.getElementById("progressBar");
const statusMessage = document.getElementById("statusMessage");
const copySummaryButton = document.getElementById("copySummary");
const resetChecklistButton = document.getElementById("resetChecklist");

const chromeStorage = globalThis.chrome?.storage?.local;

const getInitialState = () => ({
  itemType: DEFAULT_ITEM_TYPE,
  completed: {},
  notes: "",
  lastUpdatedAt: null
});

let state = getInitialState();

function getSelectedItemType() {
  return ITEM_TYPES.find((itemType) => itemType.id === state.itemType) || ITEM_TYPES[0];
}

function setStatus(message, isSuccess = false) {
  statusMessage.textContent = message;
  statusMessage.className = isSuccess ? "status status--success" : "status";
}

async function persistState() {
  state.lastUpdatedAt = new Date().toISOString();
  if (!chromeStorage) return;
  await chromeStorage.set({ [STORAGE_KEY]: state });
}

async function loadState() {
  if (!chromeStorage) return;
  const result = await chromeStorage.get(STORAGE_KEY);
  if (result?.[STORAGE_KEY]) {
    state = {
      ...getInitialState(),
      ...result[STORAGE_KEY]
    };
  }
}

function buildSummary() {
  const itemType = getSelectedItemType();
  const completedItems = itemType.items.filter((item) => state.completed[item.id]);

  const lines = [
    `Item type: ${itemType.label}`,
    "Completed photos:"
  ];

  if (completedItems.length) {
    for (const item of completedItems) {
      lines.push(`- ${item.title}`);
    }
  } else {
    lines.push("- none yet");
  }

  lines.push("");
  lines.push("Notes:");
  lines.push(state.notes?.trim() ? state.notes.trim() : "- none");

  return lines.join("\n");
}

function renderItemTypeOptions() {
  itemTypeSelect.innerHTML = "";
  for (const itemType of ITEM_TYPES) {
    const option = document.createElement("option");
    option.value = itemType.id;
    option.textContent = itemType.label;
    if (itemType.id === state.itemType) option.selected = true;
    itemTypeSelect.appendChild(option);
  }
}

function renderChecklist() {
  const itemType = getSelectedItemType();
  checklistTitle.textContent = `${itemType.label} checklist`;
  checklistList.innerHTML = "";

  for (const item of itemType.items) {
    const li = document.createElement("li");
    li.className = "checklist__item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(state.completed[item.id]);
    checkbox.id = `check-${item.id}`;
    checkbox.addEventListener("change", async (event) => {
      state.completed[item.id] = event.target.checked;
      await persistState();
      renderProgress();
      setStatus("Checklist saved.", true);
    });

    const content = document.createElement("label");
    content.setAttribute("for", checkbox.id);

    const title = document.createElement("strong");
    title.textContent = item.title;

    const hint = document.createElement("span");
    hint.textContent = item.hint;

    content.appendChild(title);
    content.appendChild(hint);

    li.appendChild(checkbox);
    li.appendChild(content);
    checklistList.appendChild(li);
  }

  renderProgress();
}

function renderProgress() {
  const itemType = getSelectedItemType();
  const total = itemType.items.length;
  const completed = itemType.items.filter((item) => state.completed[item.id]).length;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  progressLabel.textContent = `${completed} of ${total} complete`;
  progressPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
}

async function copySummary() {
  const summary = buildSummary();
  await navigator.clipboard.writeText(summary);
  setStatus("Summary copied to clipboard.", true);
}

async function resetChecklist() {
  const itemType = getSelectedItemType();
  for (const item of itemType.items) {
    delete state.completed[item.id];
  }
  state.notes = "";
  notesField.value = "";
  await persistState();
  renderChecklist();
  setStatus("Checklist reset.", true);
}

async function init() {
  await loadState();
  renderItemTypeOptions();
  notesField.value = state.notes || "";
  renderChecklist();

  itemTypeSelect.addEventListener("change", async (event) => {
    state.itemType = event.target.value;
    state.completed = {};
    await persistState();
    renderChecklist();
    setStatus("Checklist switched.", true);
  });

  notesField.addEventListener("input", async (event) => {
    state.notes = event.target.value;
    await persistState();
    setStatus("Notes saved.", true);
  });

  copySummaryButton.addEventListener("click", async () => {
    try {
      await copySummary();
    } catch (error) {
      console.error(error);
      setStatus("Clipboard copy failed.");
    }
  });

  resetChecklistButton.addEventListener("click", async () => {
    try {
      await resetChecklist();
    } catch (error) {
      console.error(error);
      setStatus("Reset failed.");
    }
  });
}

init().catch((error) => {
  console.error(error);
  setStatus("Extension failed to load.");
});
