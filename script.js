import {
  generateButton,
  generateCharacterCheckboxes,
} from './ui.js';

import { characters } from './charactersData.js'; // Import characters data
import {
  setupLengthToggles,
  setupViolenceToggles,
  setupMiscellaneousToggles,
  setupCharacterListToggles,
  setupThemeSelector,
  setupTutorialButton,
  populateStartLocationDropdown,
} from './uiEventListeners.js'; // Import all setup functions

import { handleGenerateClick } from './generationHandler.js'; // Import the main handler

// Setup UI Event Listeners - Attach the new handler function
generateButton.addEventListener('click', handleGenerateClick);

// Initialize character checkboxes on load
generateCharacterCheckboxes(characters);

// Call all setup functions to initialize event listeners and UI state
setupLengthToggles();
setupViolenceToggles();
setupMiscellaneousToggles();
setupCharacterListToggles();
setupThemeSelector();
setupTutorialButton();
populateStartLocationDropdown();