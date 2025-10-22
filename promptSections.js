import { characters as allCharacters } from './charactersData.js'; // Import all characters
import { characterAppearances } from './characterAppearances.js'; // Import characterAppearances

/**
 * Defines all available general locations in Gardenview.
 */
export const generalLocations = [
  "The Lobby",
  "Train Station", // New location
  "Rainbow Rooms",
  "Theatre",
  "Greenhouse",
  "Diner",
  "Warehouse",
  "Gift Shop",
  "Toon Rooms",
  "Art Studio",
  "Astro Room", // Include character-specific rooms in the *general* list
  "Shelly Room",
  "Vee Room",
  "Zander's Store", // New location
  "Fountain Room", // New location
];

/**
 * Builds the character information string for the AI prompt.
 * @param {Array<Object>} selectedMainCharacters - Array of selected main character objects.
 * @param {Array<Object>} selectedToonHandlers - Array of selected Toon Handler objects.
 * @param {Object} characterAppearancesMap - Map of character names to their appearances.
 * @returns {string} Formatted string of selected characters with their descriptions and appearances.
 */
export function buildCharacterInfo(selectedMainCharacters, selectedToonHandlers, characterAppearancesMap) {
  let characterListPrompt = "Characters available for the script:";

  if (selectedMainCharacters.length > 0) {
    const mainCharacterInfo = selectedMainCharacters.map(char => {
      let info = `- ${char.name}: ${char.description}`;
      // Get appearance from the passed map
      const appearance = characterAppearancesMap[char.name];
      if (appearance) {
        info += ` (Appearance: ${appearance})`;
      }
      return info;
    }).join('\n');
    characterListPrompt += `\n\nMain Characters (These characters should have dialogue and be primary participants):
${mainCharacterInfo}`;
  }

  if (selectedToonHandlers.length > 0) {
    const toonHandlerInfo = selectedToonHandlers.map(char => {
      let info = `- ${char.name}: ${char.description}`;
      // Get appearance from the passed map
      const appearance = characterAppearancesMap[char.name];
      if (appearance) {
        info += ` (Appearance: ${appearance})`;
      }
      return info;
    }).join('\n');
    characterListPrompt += `\n\nToon Handlers (These are employees at Gardenview. They should have dialogue and be primary participants):
${toonHandlerInfo}`;
  }

  return characterListPrompt;
}

/**
 * Builds the word count instruction for the AI prompt based on length options.
 * @param {Object} options - Length options.
 * @returns {string} Word count instruction string.
 */
export function buildLengthInstruction({ isFullLength, isSuperFullLength, isMovieLength, isMarathonScript, isUltrascript }) {
  if (isUltrascript) {
    return "MAKE THIS SCRIPT ASTRONOMICALLY LONG, ABSOLUTELY TARGETING the length of an ULTRASCRIPT (around 50000-60000 words). This requires unparalleled plot complexity, numerous deeply interconnected storylines, profound character development, and an epic scale. This is a paramount and critical requirement for the most ambitious and comprehensive narrative.";
  } else if (isMarathonScript) {
    return "MAKE THIS SCRIPT EXTREMELY AND PROLONGEDLY LONG, ABSOLUTELY TARGETING the length of a marathon script (around 30000-40000 words). This requires highly extensive plot development, numerous acts, interwoven storylines, complex character arcs, and deep exploration of themes. This is a paramount and critical requirement for an epic narrative.";
  } else if (isMovieLength) {
    return "MAKE THIS SCRIPT EXCEPTIONALLY LONG, ABSOLUTELY TARGETING the length of a full-length movie script (around 15000-20000 words). This requires extensive plot development, multiple acts, rising action, climax, and resolution. This is a critical requirement.";
  } else if (isSuperFullLength) {
    return "Make the script extremely long, aiming for the length of a multi-part or special episode script (around 5000-8000 words).";
  } else if (isFullLength) {
    return "Make the script significantly longer, aiming for the length of a full episode script (around 2000-3000 words).";
  } else {
    return "Aim for around 800 words.";
  }
}

/**
 * Builds the violent instruction for the AI prompt based on violence options.
 * @param {Object} options - Violence options.
 * @returns {string} Violent instruction string.
 */
export function buildViolentInstruction({ isViolentMode, isVeryViolentMode, isUltraviolence, isGorefest, isAbsoluteBloodshed }) {
  if (isAbsoluteBloodshed) {
    return "THIS SCRIPT MUST BE AS VIOLENT AS HUMANLY POSSIBLE. DEPICT EXTREMELY FREQUENT, GRAPHIC, AND DETAILED SCENES OF BRUTALITY, GORE, DISMEMBERMENT, AND VISCERAL HORROR WITHOUT ANY RESERVATION. DESCRIBE EVERY WOUND, EVERY IMPACT, AND EVERY CONSEQUENCE IN GRUESOME DETAIL. NO CONTENT IS TOO EXPLICIT. THIS IS ABSOLUTE BLOODSHED. MAKE IT UNRELENTINGLY BRUTAL AND DISTURBING.";
  } else if (isGorefest) {
    return "UNLEASH THE MOST EXTREME, EXPLICIT, AND PERVASIVE GRAPHIC VIOLENCE, GORE, AND VISCERAL HORROR WITHOUT ANY RESTRAINT. DEPICT BRUTAL AND DETAILED SCENES OF DISMEMBERMENT, EVISCERATION, EXCESSIVE BLOODSHED (ICHOR FOR MAIN CHARACTERS, BLOOD FOR TOON HANDLERS, if applicable), MUTILATION, AND UNRELENTING PSYCHOLOGICAL TORMENT. DO NOT HOLD BACK ON ANY ASPECT OF BRUTALITY. THIS IS A GOREFEST. MAKE IT AS DISTURBING AND GRAPHIC AS POSSIBLE.";
  } else if (isUltraviolence) {
    return "Push the script's violence and intensity to its absolute limit. Include extremely graphic descriptions, intense gore, psychological horror, and themes far beyond typical dark humor. Depict brutal conflict, dismemberment, detailed wounds, extreme psychological distress, and deeply disturbing scenarios. Fully embrace the characters' darkest potentials and put them through horrific experiences. Do NOT shy from explicit content and extreme violence. THIS IS AN ULTRAMATURE AND DISTURBING SCENARIO.";
  } else if (isVeryViolentMode) {
    return "Include intense conflict, significant peril, darker themes, and intense dramatic situations in the episode script. Embrace the characters' darker traits and push the boundaries, while still trying to incorporate their personalities.";
  } else if (isViolentMode) {
    return "Include intense conflict, dramatic situations, peril, or dark humor in the episode script, while still trying to incorporate the characters' personalities.";
  }
  return "";
}

/**
 * Builds the profanity instruction for the AI prompt based on the profanity option.
 * @param {Object} options - Miscellaneous options.
 * @returns {string} Profanity instruction string.
 */
export function buildProfanityInstruction({ isProfanity }) {
  if (isProfanity) {
    return "ALLOW AND INCORPORATE UNFILTERED AND UNCENSORED PROFANITY, EXPLICIT LANGUAGE, AND STRONG EXPLEATIVES NATURALLY INTO THE CHARACTERS' DIALOGUE WHERE APPROPRIATE FOR THE SCENE AND THEIR PERSONALITIES. DO NOT CENSOR ANY SWEARING. THIS IS AN EXPLICIT CONTENT MODE.";
  }
  return "";
}

/**
 * Builds the instruction for incorporating subplots into the script.
 * @param {Object} options - Subplots option.
 * @returns {string} Subplots instruction string.
 */
export function buildSubplotsInstruction({ isSubplots }) {
  if (isSubplots) {
    return `\n**IMPORTANT NOTE ABOUT SUBPLOTS (Conditional):**
Introduce 1-3 minor plotlines (subplots) that run alongside the main narrative. These subplots should involve some of the selected characters (or new minor characters relevant to the subplot if absolutely necessary, but prioritize using selected characters) and should have their own mini-arcs, contributing to the overall narrative complexity without overshadowing the main plot. Ensure these subplots are clearly distinguishable from the main plot but eventually tie into it or conclude naturally.`;
  }
  return "";
}

/**
 * Builds the location information string for the AI prompt.
 * @param {string[]} selectedCharacterNames - Array of names of selected characters.
 * @returns {string} Formatted string of allowed locations in Gardenview.
 */
export function buildLocationInfo(selectedCharacterNames) {
  // Always include all potential locations in the prompt's list for AI context
  let locationInfo = `
**Default Locations in Gardenview (You are not required to use all of these, select and use only those relevant to the story):**
- **The Lobby**: A large room divided into two main rooms, with a hallway separating them.
- **Train Station**: Located right outside "The Lobby", a bustling transportation hub with platforms, tracks, and a waiting area.
- **Rainbow Rooms**: Basically play areas.
- **Theatre**: A place where animated films are watched, filled with bean bag chairs.
- **Greenhouse**: Full of plant/nature exhibits.
- **Diner**: A place with two areas, the kitchen area and the dining area.
- **Warehouse**: A place full of vans, boxes, desks, computers, and other things. Has a lot of smaller rooms.
- **Gift Shop**: A huge gift shop full of merchandise.
- **Toon Rooms**: A hallway full of apartments where characters in the "Main Characters" live. This area also has a separate communal kitchen located in a different part of the hallway, not within the apartments themselves.
- **Art Studio**: Contains white walls with a brown wooden floor, cubicles, and meeting rooms. This is where films, storyboards, and promotional posters are made.
- **Astro Room**: A floor themed around astronomy. Everything is painted in different shades of blue and a little bit of purple. The walls are decorated with a pattern of stars and glitter, there is a miniature copy of the solar system, some rooms are decorated with stars and mini spaceships hanging from above, and even the elevators have unique decor on the outside. Even the boxes and shelves, which are the same everywhere, are done in a space-robotic style.
- **Shelly Room**: This room contains dinosaur fossils, nature exhibits, nature themes, lockers, dig sites (Sandboxes for characters to play in and dig for hidden fossils), and displays portraying different Dinosaurs.
- **Vee Room**: This room contains a gameshow area, various computer displays, and arcade game game machines.
- **Zander's Store**: A store with mostly random objects strewn around a dusty store, including many potions, shiny rocks, soda cans, and torn apart dandy plushies.
- **Fountain Room**: A room that has a fountain.
`;

  return locationInfo;
}

/**
 * Builds an instruction to encourage a different output for retries.
 * @param {number} retryCount - The number of times the generation has been retried.
 * @returns {string} Retry instruction string.
 */
export function buildRetryInstruction(retryCount) {
  if (retryCount > 0) {
    return `\n**IMPORTANT: This is attempt number ${retryCount + 1} to generate this script. Please ensure the generated script is DIFFERENT from previous attempts and addresses any potential generation errors or issues from before. Introduce new plot points, character interactions, or variations on the theme to provide a fresh and unique output, while still adhering to all other constraints.**`;
  }
  return "";
}

/**
 * Builds the conclusion instruction for the AI prompt based on length options.
 * @param {Object} options - Length options.
 * @returns {string} Conclusion instruction string.
 */
export function buildConclusionInstruction({ isFullLength, isSuperFullLength, isMovieLength, isMarathonScript, isUltrascript }) {
  // Always include the instruction that the script must be finished.
  return `\n**CRITICAL CONCLUSION INSTRUCTION:** The script MUST have a definitive and satisfying conclusion and MUST NOT be unfinished. Ensure all major plot points are resolved and character arcs (if present) reach a natural stopping point. The script should feel like a complete story. For Marathon and ULTRASCRIPT scripts, this is absolutely paramount; ensure the narrative is fully concluded, even if it slightly exceeds the target word count to achieve a proper resolution. The word count is a *minimum guideline*; prioritize a complete narrative over strict adherence to the upper limit if the story requires more to conclude naturally.`;
}

/**
 * Builds additional character-specific constraints or notes for the AI prompt.
 * @param {string[]} selectedCharacterNames - Array of names of selected characters.
 * @returns {string} Additional notes string.
 */
export function buildAdditionalCharacterNotes(selectedCharacterNames) {
  let notes = [];

  if (selectedCharacterNames.includes("Astro")) {
    notes.push("- Astro CANNOT float or fly. Despite being a crescent moon, he moves by walking on his legs.");
  }
  if (selectedCharacterNames.includes("Flutter")) {
    notes.push("- Flutter is completely armless and cannot hold or pick up objects.");
  }
  if (selectedCharacterNames.includes("Flyte")) {
    notes.push("- Flyte is completely armless but CAN use his wings to hold or pick up objects. Flyte prefers walking/running over flying.");
  }

  return notes.length > 0 ? `\n**ADDITIONAL CHARACTER NOTES:**\n${notes.join('\n')}` : "";
}

/**
 * Builds the starting location instruction for the AI prompt.
 * @param {string} startLocation - The selected starting location (e.g., "Random", "The Lobby").
 * @returns {string} Starting location instruction string.
 */
export function buildStartingLocationInstruction(startLocation) {
  if (startLocation === "Random") {
    return `\n**STARTING LOCATION INSTRUCTION:** The script's first scene (SCENE 1) should begin in a location within Gardenview that makes narrative sense for the prompt and selected characters. Feel free to choose any of the general locations or relevant character-themed rooms.`;
  } else {
    return `\n**STARTING LOCATION INSTRUCTION:** The script's first scene (SCENE 1) MUST begin in **${startLocation}**. Ensure the opening of the story is set in this specific location.`;
  }
}