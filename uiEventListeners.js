import {
  fullLengthToggle,
  superFullLengthToggle,
  movieLengthToggle,
  marathonScriptToggle,
  marathonScriptWarningDiv,
  ultrascriptToggle,
  ultrascriptWarningDiv,
  violentModeToggle,
  violentModeWarningDiv,
  veryViolentModeToggle,
  veryViolentModeWarningDiv,
  ultraviolenceToggle,
  ultraviolenceWarningDiv,
  gorefestToggle,
  gorefestWarningDiv,
  absoluteBloodshedToggle,
  absoluteBloodshedWarningDiv,
  profanityToggle,
  profanityWarningDiv,
  subplotsToggle,
  subplotsWarningDiv, // This is still 'subplotsWarningDiv'
  characterListContainer,
  toggleCharactersButton,
  selectAllCharactersButton,
  selectRandomCharactersButton,
  themeSelector,
  tutorialButton,
  unselectAllCharactersButton, // New import
  startLocationSelect, // New import for the dropdown
} from './ui.js';

import { characters } from './charactersData.js'; // Import characters data to use with select all
import { generalLocations } from './promptSections.js'; // Import general locations

/**
 * Helper function to update warning visibility for violence toggles.
 * This is now an internal function to this module, not exported.
 */
function updateViolenceWarnings() {
  violentModeWarningDiv.style.display = violentModeToggle.checked ? 'block' : 'none';
  veryViolentModeWarningDiv.style.display = veryViolentModeToggle.checked ? 'block' : 'none';
  ultraviolenceWarningDiv.style.display = ultraviolenceToggle.checked ? 'block' : 'none';
  gorefestWarningDiv.style.display = gorefestToggle.checked ? 'block' : 'none';
  absoluteBloodshedWarningDiv.style.display = absoluteBloodshedToggle.checked ? 'block' : 'none';
}

/**
 * Sets up event listeners for episode length toggles.
 */
export function setupLengthToggles() {
  const lengthToggles = [
    { toggle: fullLengthToggle, warning: null },
    { toggle: superFullLengthToggle, warning: null },
    { toggle: movieLengthToggle, warning: null },
    { toggle: marathonScriptToggle, warning: marathonScriptWarningDiv },
    { toggle: ultrascriptToggle, warning: ultrascriptWarningDiv },
  ];

  lengthToggles.forEach(currentToggle => {
    currentToggle.toggle.addEventListener('change', () => {
      if (currentToggle.toggle.checked) {
        // If this toggle is checked, uncheck all other length toggles
        lengthToggles.forEach(otherToggle => {
          if (otherToggle.toggle !== currentToggle.toggle && otherToggle.toggle.checked) {
            otherToggle.toggle.checked = false;
            if (otherToggle.warning) {
              otherToggle.warning.style.display = 'none';
            }
          }
        });
        // Show warning for the currently checked toggle if it has one
        if (currentToggle.warning) {
          currentToggle.warning.style.display = 'block';
        }
      } else {
        // If this toggle is unchecked, hide its warning
        if (currentToggle.warning) {
          currentToggle.warning.style.display = 'none';
        }
      }
    });
  });
}

/**
 * Sets up event listeners for violence mode toggles.
 */
export function setupViolenceToggles() {
  const violenceToggles = [
    { toggle: violentModeToggle, warning: violentModeWarningDiv },
    { toggle: veryViolentModeToggle, warning: veryViolentModeWarningDiv },
    { toggle: ultraviolenceToggle, warning: ultraviolenceWarningDiv },
    { toggle: gorefestToggle, warning: gorefestWarningDiv },
    { toggle: absoluteBloodshedToggle, warning: absoluteBloodshedWarningDiv },
  ];

  violenceToggles.forEach(currentToggle => {
    currentToggle.toggle.addEventListener('change', () => {
      if (currentToggle.toggle.checked) {
        // If this toggle is checked, uncheck all other violence toggles
        violenceToggles.forEach(otherToggle => {
          if (otherToggle.toggle !== currentToggle.toggle && otherToggle.toggle.checked) {
            otherToggle.toggle.checked = false;
          }
        });
      }
      // Update all warnings after potential changes
      updateViolenceWarnings();
    });
  });

  // Initialize warning visibility for violence toggles on load
  updateViolenceWarnings();
}

/**
 * Sets up event listeners for miscellaneous toggles (Profanity, Subplots).
 */
export function setupMiscellaneousToggles() {
  // Event listener for Profanity toggle
  profanityToggle.addEventListener('change', () => {
    profanityWarningDiv.style.display = profanityToggle.checked ? 'block' : 'none';
  });

  // Event listener for Subplots toggle
  subplotsToggle.addEventListener('change', () => {
    subplotsWarningDiv.style.display = subplotsToggle.checked ? 'block' : 'none';
  });
}

/**
 * Sets up event listeners for character list toggles and select all.
 */
export function setupCharacterListToggles() {
  // Event listener for toggling character list visibility
  toggleCharactersButton.addEventListener('click', () => {
    characterListContainer.classList.toggle('collapsed');
    if (characterListContainer.classList.contains('collapsed')) {
      toggleCharactersButton.textContent = '+';
      selectAllCharactersButton.style.display = 'none';
      selectRandomCharactersButton.style.display = 'none'; // Hide random button
      unselectAllCharactersButton.style.display = 'none'; // Hide unselect all button
    } else {
      toggleCharactersButton.textContent = '-';
      selectAllCharactersButton.style.display = 'inline-block';
      selectRandomCharactersButton.style.display = 'inline-block'; // Show random button
      unselectAllCharactersButton.style.display = 'inline-block'; // Show unselect all button
    }
  });

  // Event listener for select all characters button
  selectAllCharactersButton.addEventListener('click', () => {
    const checkboxes = characterListContainer.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
      checkbox.checked = true;
    });
    // Ensure placeholder is hidden if characters are selected
    if (characters.length > 0) {
      const placeholder = characterListContainer.querySelector('#placeholder');
      if (placeholder) placeholder.style.display = 'none';
    }
  });

  // Event listener for select random characters button
  selectRandomCharactersButton.addEventListener('click', () => {
    const checkboxes = Array.from(characterListContainer.querySelectorAll('input[type="checkbox"]'));

    // Deselect all first
    checkboxes.forEach(checkbox => {
      checkbox.checked = false;
    });

    // Determine how many characters to select (e.g., between 2 and half of total)
    const minSelect = 2;
    // Ensure maxSelect is not negative if there are fewer than 2 characters
    const maxSelect = Math.max(minSelect, Math.floor(checkboxes.length / 2));
    const numToSelect = Math.floor(Math.random() * (maxSelect - minSelect + 1)) + minSelect;

    // Shuffle checkboxes array to pick random ones
    const shuffledCheckboxes = checkboxes.sort(() => 0.5 - Math.random());

    // Select the first 'numToSelect' characters
    for (let i = 0; i < numToSelect; i++) {
      if (shuffledCheckboxes[i]) {
        shuffledCheckboxes[i].checked = true;
      }
    }

    // Ensure placeholder is hidden if characters are selected
    if (characters.length > 0) {
      const placeholder = characterListContainer.querySelector('#placeholder');
      if (placeholder) placeholder.style.display = 'none';
    }
  });

  // Event listener for unselect all characters button (NEW)
  unselectAllCharactersButton.addEventListener('click', () => {
    const checkboxes = characterListContainer.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
      checkbox.checked = false;
    });
    // Optionally, show placeholder again if no characters are selected
    // This condition should check if NO characters are selected, not just if `characters.length` is 0
    if (checkboxes.length > 0 && Array.from(checkboxes).every(cb => !cb.checked)) {
      const placeholder = characterListContainer.querySelector('#placeholder');
      if (placeholder) placeholder.style.display = 'block';
    }
  });
}

/**
 * Sets up event listener and applies saved state for the theme selector.
 */
export function setupThemeSelector() {
  themeSelector.addEventListener('change', () => {
    const selectedTheme = themeSelector.value;
    document.body.classList.remove('dark-mode', 'midnight-mode', 'boxten-mode', 'brightney-mode', 'connie-mode', 'cosmo-mode', 'finn-mode', 'flutter-mode', 'gigi-mode'); // Remove all theme classes

    if (selectedTheme === 'dark') {
      document.body.classList.add('dark-mode');
    } else if (selectedTheme === 'midnight') {
      document.body.classList.add('midnight-mode');
    } else if (selectedTheme === 'boxten') {
      document.body.classList.add('boxten-mode');
    } else if (selectedTheme === 'brightney') {
      document.body.classList.add('brightney-mode');
    } else if (selectedTheme === 'connie') {
      document.body.classList.add('connie-mode');
    } else if (selectedTheme === 'cosmo') {
      document.body.classList.add('cosmo-mode');
    } else if (selectedTheme === 'finn') {
      document.body.classList.add('finn-mode');
    } else if (selectedTheme === 'flutter') {
      document.body.classList.add('flutter-mode');
    } else if (selectedTheme === 'gigi') {
      document.body.classList.add('gigi-mode');
    }
    // 'light' theme has no class

    localStorage.setItem('theme', selectedTheme);
  });

  // Apply theme on page load based on local storage
  const savedTheme = localStorage.getItem('theme') || 'light';
  themeSelector.value = savedTheme;

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  } else if (savedTheme === 'midnight') {
    document.body.classList.add('midnight-mode');
  } else if (savedTheme === 'boxten') {
    document.body.classList.add('boxten-mode');
  } else if (savedTheme === 'brightney') {
    document.body.classList.add('brightney-mode');
  } else if (savedTheme === 'connie') {
    document.body.classList.add('connie-mode');
  } else if (savedTheme === 'cosmo') {
    document.body.classList.add('cosmo-mode');
  } else if (savedTheme === 'finn') {
    document.body.classList.add('finn-mode');
  } else if (savedTheme === 'flutter') {
    document.body.classList.add('flutter-mode');
  } else if (savedTheme === 'gigi') {
    document.body.classList.add('gigi-mode');
  }
}

/**
 * Sets up event listener and applies saved state for dark mode.
 */
export function setupDarkModeToggle() {
  darkModeToggle.addEventListener('change', () => {
    if (darkModeToggle.checked) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('darkMode', 'enabled');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('darkMode', 'disabled');
    }
  });

  // Apply dark mode on page load based on local storage
  if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    darkModeToggle.checked = true;
  } else {
    document.body.classList.remove('dark-mode');
    darkModeToggle.checked = false;
  }
}

/**
 * Sets up event listener for the tutorial button.
 */
export function setupTutorialButton() {
  tutorialButton.addEventListener('click', () => {
    alert("Welcome to Dandy's World Episode Generator!\n\n" +
      "Here's how to use it:\n\n" +
      "1. Enter your episode idea into the text area.\n\n" +
      "2. Select at least two characters you want in your script. (Use 'Select All' or 'Select Random' for convenience!)\n\n" +
      "3. Choose an episode length: 'Full', 'SUPER', 'Movie', 'Marathon', or 'ULTRASCRIPT'. Be aware that 'Marathon' and 'ULTRASCRIPT' scripts take a very, VERY long time to generate!\n\n" +
      "4. Optionally, select a 'Violent Mode' for more intense content. There are warnings for the more extreme options!\n\n" +
      "5. If you dare, enable 'Profanity' to allow uncensored swearing in the script. Note: Profanity might still appear rarely even if this is off, but enabling it guarantees its use.\n\n" +
      "6. If you want additional minor plotlines running alongside the main narrative, enable 'More Subplots'.\n\n" +
      "7. Optionally, choose a specific 'Starting Location' for your episode. By default, it will be random.\n\n" +
      "8. Click 'Generate Episode Script' and wait for the AI to create your story!\n\n" +
      "Please note: The AI is an advanced language model, but it is prone to making mistakes. The generated script may not always be perfect or exactly as you imagined, and you might need to generate multiple times to achieve your desired result. Providing more detail in your prompt can often lead to better outcomes!"
    );
  });
}

/**
 * Populates the starting location dropdown with available locations.
 */
export function populateStartLocationDropdown() {
  // Clear existing options, keeping "Random"
  startLocationSelect.innerHTML = '<option value="Random">Random</option>';

  // Filter out character-specific rooms that should not be starting locations
  const locationsToAdd = generalLocations.filter(location =>
    !["Astro Room", "Shelly Room", "Vee Room"].includes(location)
  );

  // Add general locations
  locationsToAdd.forEach(location => {
    const option = document.createElement('option');
    option.value = location;
    option.textContent = location;
    startLocationSelect.appendChild(option);
  });
}