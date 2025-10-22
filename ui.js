import { characters } from './charactersData.js'; // Only import characters data
import {
  setupLengthToggles, // New import
  setupViolenceToggles, // New import
  setupMiscellaneousToggles, // New import
  setupCharacterListToggles, // New import
  setupThemeSelector, // New import
  setupTutorialButton, // New import
  populateStartLocationDropdown, // New import for dropdown population
} from './uiEventListeners.js'; // New file for event listeners

// DOM Elements
const promptInput = document.getElementById('prompt');
export const generateButton = document.getElementById('generate');
const outputDiv = document.getElementById('output');
const characterListDiv = document.getElementById('character-list');
export const characterListContainer = document.getElementById('character-list-container'); // Export for use in uiEventListeners
export const toggleCharactersButton = document.getElementById('toggle-characters'); // Export for use in uiEventListeners
const placeholder = document.getElementById('placeholder');
export const fullLengthToggle = document.getElementById('fullLengthToggle'); // Export for use in uiEventListeners
export const superFullLengthToggle = document.getElementById('superFullLengthToggle'); // Export for use in uiEventListeners
export const movieLengthToggle = document.getElementById('movieLengthToggle'); // Export for use in uiEventListeners
export const marathonScriptToggle = document.getElementById('marathonScriptToggle'); // Export for use in uiEventListeners
export const marathonScriptWarningDiv = document.getElementById('marathon-script-warning'); // Export for use in uiEventListeners
export const ultrascriptToggle = document.getElementById('ultrascriptToggle'); // Export for use in uiEventListeners
export const ultrascriptWarningDiv = document.getElementById('ultrascript-warning'); // Export for use in uiEventListeners
export const violentModeToggle = document.getElementById('violentModeToggle'); // Export for use in uiEventListeners
export const violentModeWarningDiv = document.getElementById('violent-mode-warning'); // Export for use in uiEventListeners
export const veryViolentModeToggle = document.getElementById('veryViolentModeToggle'); // Export for use in uiEventListeners
export const veryViolentModeWarningDiv = document.getElementById('very-violent-mode-warning'); // Export for use in uiEventListeners
export const ultraviolenceToggle = document.getElementById('ultraviolenceToggle'); // Export for use in uiEventListeners
export const ultraviolenceWarningDiv = document.getElementById('ultraviolence-warning'); // Export for use in uiEventListeners
export const gorefestToggle = document.getElementById('gorefestToggle'); // Export for use in uiEventListeners
export const gorefestWarningDiv = document.getElementById('gorefest-warning'); // Export for use in uiEventListeners
export const absoluteBloodshedToggle = document.getElementById('absoluteBloodshedToggle'); // Export for use in uiEventListeners
export const absoluteBloodshedWarningDiv = document.getElementById('absolute-bloodshed-warning'); // Export for use in uiEventListeners
export const themeSelector = document.getElementById('themeSelector'); // New export for theme selector
export const selectAllCharactersButton = document.getElementById('select-all-characters'); // Export for use in uiEventListeners
export const tutorialButton = document.getElementById('tutorialButton'); // Export for use in uiEventListeners
export const profanityToggle = document.getElementById('profanityToggle'); // Export for use in uiEventListeners
export const profanityWarningDiv = document.getElementById('profanity-warning'); // Export for use in uiEventListeners
export const subplotsToggle = document.getElementById('subplotsToggle'); // Export for use in uiEventListeners
export const subplotsWarningDiv = document.getElementById('subplots-warning'); // This is still 'subplotsWarningDiv'
export const selectRandomCharactersButton = document.getElementById('select-random-characters'); // Export for use in uiEventListeners
export const unselectAllCharactersButton = document.getElementById('unselect-all-characters'); // New export for unselect all button
export const startLocationSelect = document.getElementById('startLocationSelect'); // Export the new dropdown

// Function to generate character checkboxes with sections
export function generateCharacterCheckboxes(chars) {
  characterListDiv.innerHTML = '';
  if (chars.length > 0) {
    placeholder.style.display = 'none';
  } else {
    placeholder.style.display = 'block';
  }

  let currentSection = null;
  chars.forEach((character, index) => {
    if (character.section && character.section !== currentSection) {
      currentSection = character.section;
      const sectionHeader = document.createElement('h3');
      sectionHeader.classList.add('character-section-header');
      sectionHeader.textContent = currentSection;
      characterListDiv.appendChild(sectionHeader);
    }

    const characterRow = document.createElement('div');
    characterRow.classList.add('character-row');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `character${index + 1}`;
    checkbox.name = 'character';
    checkbox.value = character.name;

    const label = document.createElement('label');
    label.htmlFor = `character${index + 1}`;
    label.textContent = character.name;

    const descriptionDiv = document.createElement('div');
    descriptionDiv.classList.add('character-description');
    descriptionDiv.textContent = character.description;

    characterRow.appendChild(checkbox);
    characterRow.appendChild(label);

    characterListDiv.appendChild(characterRow);
    characterListDiv.appendChild(descriptionDiv);
  });
}

// --- Exported functions to interact with UI state ---

export function getPromptValue() {
  return promptInput.value;
}

export function getSelectedCharacterNames() {
  return Array.from(document.querySelectorAll('input[name="character"]:checked')).map(checkbox => checkbox.value);
}

export function isFullLengthChecked() {
  return fullLengthToggle.checked;
}

export function isSuperFullLengthChecked() {
  return superFullLengthToggle.checked;
}

export function isMovieLengthChecked() {
  return movieLengthToggle.checked;
}

export function isMarathonScriptChecked() {
  return marathonScriptToggle.checked;
}

export function isUltrascriptChecked() {
  return ultrascriptToggle.checked;
}

export function isViolentModeChecked() {
  return violentModeToggle.checked;
}

export function isVeryViolentModeChecked() {
  return veryViolentModeToggle.checked;
}

export function isUltraviolenceChecked() {
  return ultraviolenceToggle.checked;
}

export function isGorefestChecked() {
  return gorefestToggle.checked;
}

export function isAbsoluteBloodshedChecked() {
  return absoluteBloodshedToggle.checked;
}

export function isProfanityChecked() {
  return profanityToggle.checked;
}

export function isSubplotsChecked() {
  return subplotsToggle.checked;
}

export function getSelectedStartLocation() {
  return startLocationSelect.value;
}

export function updateOutput(text) {
  outputDiv.textContent = text;
}

// --- Initialization ---
// Generate character checkboxes on load
generateCharacterCheckboxes(characters);
// Setup event listeners and apply saved preferences
// Call the new setup functions
setupLengthToggles();
setupViolenceToggles();
setupMiscellaneousToggles();
setupCharacterListToggles();
setupThemeSelector(); // Renamed from setupDarkModeToggle
setupTutorialButton();
populateStartLocationDropdown(); // Call the new function to populate the dropdown