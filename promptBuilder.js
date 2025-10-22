import { getSelectedCharacterRelationships } from './characterUtils.js';
import { characters } from './charactersData.js'; // Import all characters
import { characterAppearances } from './characterAppearances.js'; // Import character appearances
import {
  buildCharacterInfo,
  buildLengthInstruction,
  buildViolentInstruction,
  buildProfanityInstruction,
  buildRetryInstruction,
  buildLocationInfo,
  buildConclusionInstruction,
  buildSubplotsInstruction,
  buildAdditionalCharacterNotes,
  buildStartingLocationInstruction, // New import
} from './promptSections.js'; // Import from the new promptSections.js
import {
  buildSpecificTraitRules,
  buildPebbleCoalClarification,
  buildCharacterSizeClarification,
  buildIchorInstruction,
} from './specificInstructions.js'; // Import from the new specificInstructions.js

// Function to build the detailed prompt for the AI
export async function buildPrompt({ prompt, selectedCharacters, options, retryCount = 0 }) {
  const {
    isFullLength,
    isSuperFullLength,
    isMovieLength,
    isMarathonScript,
    isUltrascript,
    isViolentMode,
    isVeryViolentMode,
    isUltraviolence,
    isGorefest,
    isAbsoluteBloodshed,
    isProfanity,
    isSubplots,
    startLocation, // Destructure new option
  } = options;

  const selectedMainCharacters = selectedCharacters.filter(char => char.section === "Main Characters");
  const selectedToonHandlers = selectedCharacters.filter(char => char.section === "Toon Handlers");
  const selectedZandersParadiseToons = selectedCharacters.filter(char => char.section === "Zander's Paradise Toons");
  const selectedPrototypeToons = selectedCharacters.filter(char => char.section === "Prototype Toons"); // New filter for Prototype Toons
  const selectedCharacterNames = selectedCharacters.map(char => char.name);

  // Prepare character information for the AI, including *only* the selected characters, separated by type.
  // Pass characterAppearances to buildCharacterInfo
  const characterListPrompt = buildCharacterInfo(selectedMainCharacters, selectedToonHandlers, characterAppearances);

  const wordCountInstruction = buildLengthInstruction({
    isFullLength,
    isSuperFullLength,
    isMovieLength,
    isMarathonScript,
    isUltrascript
  });

  const violentInstruction = buildViolentInstruction({
    isViolentMode,
    isVeryViolentMode,
    isUltraviolence,
    isGorefest,
    isAbsoluteBloodshed
  });

  // New profanity instruction
  const profanityInstruction = buildProfanityInstruction({ isProfanity });

  // Get relationships for selected characters (filters for pairs where both are selected)
  const selectedRelationships = getSelectedCharacterRelationships(selectedCharacterNames);

  // Build specific trait rules string based on individual selected characters
  const specificTraitRules = buildSpecificTraitRules(selectedCharacterNames);

  // Build additional character notes (e.g., Astro cannot float, Flutter/Flyte armlessness)
  const additionalCharacterNotes = buildAdditionalCharacterNotes(selectedCharacterNames);

  // Assemble the unique speech/trait/relationship instruction section
  let uniqueSpeechInstruction = ``;
  if (selectedRelationships.length > 0 || specificTraitRules !== "" || additionalCharacterNotes !== "") {
    uniqueSpeechInstruction += `\n**EXTREMELY IMPORTANT NOTE about dialogue, character voices, specific traits, and physical limitations:**\n`;

    if (selectedRelationships.length > 0) {
      uniqueSpeechInstruction += `**Character Relationships (These characters are related, and their interactions should reflect this):**\n`;
      selectedRelationships.forEach(rel => {
        uniqueSpeechInstruction += `- ${rel.name} and ${rel.relatedTo} are ${rel.relationship}s.\n`;
      });
    }

    if (specificTraitRules !== "") {
      if (selectedRelationships.length > 0) {
        uniqueSpeechInstruction += `\n**Other Specific Character Traits & Dialogue Rules:**\n`;
      }
      uniqueSpeechInstruction += specificTraitRules;
    }

    if (additionalCharacterNotes !== "") {
      if (selectedRelationships.length > 0 || specificTraitRules !== "") {
        uniqueSpeechInstruction += `\n**Important Physical Limitations/Notes:**\n`;
      }
      uniqueSpeechInstruction += additionalCharacterNotes;
    }

    uniqueSpeechInstruction += `
For characters without specific speech instructions, assume they speak regular English.
Failure to follow these character voice and trait instructions will result in a poor script.
`;
  }

  // Conditionally add Pebble/Coal clarification
  const pebbleCoalClarification = buildPebbleCoalClarification(selectedCharacterNames);

  // Conditionally add Character Size Clarification
  const characterSizeClarification = buildCharacterSizeClarification(selectedMainCharacters, selectedToonHandlers, selectedCharacterNames);

  // Conditionally add Ichor Instruction
  const ichorInstruction = buildIchorInstruction({
    isViolentMode,
    isVeryViolentMode,
    isUltraviolence,
    isGorefest,
    isAbsoluteBloodshed
  }, selectedMainCharacters, selectedToonHandlers);

  // Build retry instruction
  const retryInstruction = buildRetryInstruction(retryCount);

  // Build location information, passing selectedCharacterNames
  const locationInfo = buildLocationInfo(selectedCharacterNames);

  // Build subplots instruction
  const subplotsInstruction = buildSubplotsInstruction({ isSubplots });

  // Build conclusion instruction
  const conclusionInstruction = buildConclusionInstruction({
    isFullLength,
    isSuperFullLength,
    isMovieLength,
    isMarathonScript,
    isUltrascript
  });

  // Build starting location instruction
  const startingLocationInstruction = buildStartingLocationInstruction(startLocation);

  const detailedPrompt = `
**READ THESE INSTRUCTIONS CAREFULLY AND ADHERE TO THEM STRICTLY throughout the generation process.**

**CRITICAL INSTRUCTIONS FOR ACCURACY:**
1.  **!!! STRICTLY ONLY USE THE SELECTED CHARACTERS AND SPELL THEIR NAMES CORRECTLY !!!**: For all roles, you MUST use only the characters provided in the specific list below titled "Characters available for the script". Any character *not* explicitly listed there **MUST NOT** appear, have dialogue, or participate in the story in any way. You MUST spell their names **CORRECTLY** at all times. This is the single most important constraint.
2.  **!!! STRICTLY ADHERE TO THE USER'S PROMPT IDEA !!!**: The generated script **MUST** directly and thoroughly develop the core idea provided in the initial prompt: "${prompt}". This is the central narrative concept that the entire script should be based on. The plot, events, and character interactions **MUST** revolve around this specific prompt idea, using only the selected characters. This is a paramount instruction.
3.  **STRICT CHARACTER TRAITS & VOICES / RELATIONSHIPS / LIMITATIONS:** Pay **EXTREME ATTENTION** to the character descriptions and the specific notes provided in the section titled "EXTREMELY IMPORTANT NOTE about dialogue, character voices, specific traits, and physical limitations" *if present*. Follow ALL rules regarding unique speech patterns, character abilities/limitation, character nature, provided relationships, and physical limitations (e.g., Astro cannot float, Flutter's armlessness). This also includes the general rule that all characters have physical, tangible bodies.
4.  **STRICT SIZE CLARIFICATIONS:** Adhere to the "IMPORTANT NOTE about character sizes" *if present* when describing character interactions and locations. Do NOT describe characters in ways that violate the size constraints for their category.
5.  **CONDITIONAL INJURY RULE:** Follow the "VERY IMPORTANT NOTE about injuries (Conditional)" *only if present* and *only if* a character sustains an injury that would typically cause external fluid loss ( bleeding). In such cases, use "ichor" for Main Characters and regular blood for Toon Handlers. Do NOT apply this rule to minor injuries like bruises.
6.  **STRICT LENGTH REQUIREMENT:** Generate a script that closely matches the word count specified by the length toggles (Full, SUPER, Movie, Marathon, or ULTRASCRIPT). For Movie Length, this means targeting 15000-20000 words with a complex plot. For Marathon Script, this means targeting 30000-40000 words with highly extensive plot development, numerous acts, interwoven storylines, complex character arcs, and deep exploration of themes. For ULTRASCRIPT, this means targeting 50000-60000 words with unparalleled plot complexity, numerous deeply interconnected storylines, profound character development, and an epic scale.
7.  **LOCATION USAGE:** Prioritize using locations from the "Locations in Gardenview" list provided. However, if a specific scene requires a common area not explicitly listed (e.g., a meeting room, staff break room, an office), you are permitted to introduce such a location, ensuring it remains consistent with the setting of an educational center and museum. Do NOT invent fantastical or external locations.
8.  **CONDITIONAL PROFANITY:** Follow the "IMPORTANT NOTE about Profanity (Conditional)" *only if present*. If it is present, ensure characters use uncensored strong language as appropriate.
9.  **NO ROMANTIC RELATIONSHIPS (Unless Explicitly Prompted):** Unless the user's prompt explicitly states a romantic relationship or storyline, characters should **NOT** engage in any romantic interactions, expressions of affection, or discussions of romance. Focus solely on platonic friendships, professional relationships, or familial bonds.
${conclusionInstruction}

Generate an episode script based on the following idea: "${prompt}".
The script must take place in "Gardenview", an educational center and museum where the characters live.

${characterListPrompt}
${selectedZandersParadiseToons.length > 0 ? `\n\nZander's Paradise Toons (Decommissioned or Prototype characters. They should have dialogue and be primary participants, and their motivations often involve plotting against Dandy):
${selectedZandersParadiseToons.map(char => {
    let info = `- ${char.name}: ${char.description}`;
    const appearance = characterAppearances[char.name];
    if (appearance) {
      info += ` (Appearance: ${appearance})`;
    }
    return info;
  }).join('\n')}` : ''}
${selectedPrototypeToons.length > 0 ? `\n\nPrototype Toons (Early or alternate versions of other characters. They should have dialogue and be primary participants, and their personalities may differ significantly from their final counterparts):
${selectedPrototypeToons.map(char => {
    let info = `- ${char.name}: ${char.description}`;
    const appearance = characterAppearances[char.name];
    if (appearance) {
      info += ` (Appearance: ${appearance})`;
    }
    return info;
  }).join('\n')}` : ''}
This list contains the **ONLY** characters permitted in this script. No other characters are allowed.

${locationInfo}

${startingLocationInstruction}

${uniqueSpeechInstruction}${pebbleCoalClarification}${characterSizeClarification}${ichorInstruction}${profanityInstruction}${subplotsInstruction}

Notes for the AI:
Use the personalities, traits, and *appearance* of the characters provided to influence their overall behavior and reactions. Focus on the most salient personality traits to drive the narrative and key interactions, but feel free to incorporate other, more subtle traits when they naturally fit the scene or character development; they can behave naturally within the scene while their core traits guide their decisions and interactions. Focus the script on the interactions and plot points involving ONLY these characters from the provided list. Try to incorporate their appearances into descriptions or actions where it makes sense.
Structure the script with scene headings (starting with "SCENE"), character names (in caps before dialogue), and dialog.
Be creative and incorporate their unique traits. ${wordCountInstruction} ${violentInstruction}${retryInstruction}

**FINAL ACCURACY CHECK:** Before outputting, mentally review the generated script last time to ensure it strictly adheres to ALL the CRITICAL INSTRUCTIONS and notes provided above, including **absolutely** the user's prompt idea, the character list, voices, sizes (if the note was included), injury rules (if the note was included and relevant injury occurred), length (especially for Movie Length), **profanity (if enabled)**, **subplots (if enabled)**, and **ONLY using the allowed locations from Gardenview**.

Respond directly with JSON, following this JSON schema, and no other text.
interface Response {
  script: string;
}
`;

  return detailedPrompt;
}