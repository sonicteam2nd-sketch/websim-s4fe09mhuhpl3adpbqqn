import { characters as allCharacters } from './charactersData.js';

/**
 * Builds specific trait rules for characters, like Flutter's muteness or Shrimpo's shouting.
 * @param {string[]} selectedCharacterNames - Array of names of selected characters.
 * @returns {string} Formatted string of specific trait rules.
 */
export function buildSpecificTraitRules(selectedCharacterNames) {
  let rules = [];

  // General rule for all characters having physical bodies
  rules.push("- All characters, including those with non-traditional forms (like ghosts, ink blobs, or celestial bodies), possess physical, tangible bodies capable of interaction within the environment (walking, holding objects, etc.). They are not ethereal or incorporeal unless explicitly stated otherwise in their individual description.");

  if (selectedCharacterNames.includes("Flutter")) {
    rules.push("- Flutter is mute; her dialogue should only be '...', '...?', '...!', etc. Other characters should still understand her.");
  }
  if (selectedCharacterNames.includes("Doodleface")) {
    rules.push("- Doodleface is mute; his dialogue should only be '...', '...?', '...!', etc. Other characters should still understand him. He communicates primarily by changing the expression drawn on his whiteboard face.");
  }
  if (selectedCharacterNames.includes("Pebble")) {
    rules.push("- Pebble cannot communicate in English, only barks and growls. Pebble is NOT anthropomorphic; he behaves like a typical dog in terms of movement and interaction with objects and other characters.");
  }
  if (selectedCharacterNames.includes("Coal")) {
    rules.push("- Coal cannot communicate in English, only borks, bwoofs, or growls. Coal is NOT anthropomorphic; she behaves like a typical dog in terms of movement and interaction with objects and other characters.");
  }
  if (selectedCharacterNames.includes("Shrimpo")) {
    rules.push("- Shrimpo always shouts, meaning his dialogue MUST BE IN ALL CAPS.");
  }
  if (selectedCharacterNames.includes("Razzle & Dazzle")) {
    rules.push("- Razzle & Dazzle are conjoined twins and are always together, sharing ONE body. They absolutely CANNOT be separated. Their dialogue should reflect their contrasting personalities (Razzle: excitable, friendly; Dazzle: gloomy, pessimistic, depressive). When they speak, their dialogue should clearly indicate which twin is speaking (e.g., RAZZLE: [dialogue], DAZZLE: [dialogue]).");
  }
  if (selectedCharacterNames.includes("Blot")) {
    rules.push("- Blot speaks in backwards English, barely understood by others. His dialogue should be grammatically reversed (e.g., 'Hello, I am Blot' becomes 'Blot am I, olleh').");
  }
  if (selectedCharacterNames.includes("Scraps")) {
    rules.push("- Scraps talks in regular English. She does NOT meow. However, she might hiss when angry.");
  }
  if (selectedCharacterNames.includes("Finn")) {
    rules.push("- Finn is an anthropomorphic fish bowl. He IS the fishbowl, not a fish *in* a fishbowl. He has a body and limbs, and he contains water, but no visible fish or objects inside his head.");
  }
  if (selectedCharacterNames.includes("Gravel")) {
    rules.push("- Gravel, the three-headed rock dog, primarily communicates through barks and howls. He is NOT anthropomorphic and generally behaves like a dog. However, he possesses soul magic that VERY RARELY allows him to speak in English. This should be an extremely infrequent and impactful event in the script, not a regular occurrence.");
  }
  if (selectedCharacterNames.includes("Calc")) {
    rules.push("- Calc is mute and has no mouth; he can only communicate using Morse code beeps. His dialogue should be written as a series of dots and dashes (e.g., '.... . .-. . / .. / -.-. --- -- .'). Other characters may or may not understand him depending on the narrative needs.");
  }
  if (selectedCharacterNames.includes("Prototype Eggson")) {
    rules.push("- Prototype Eggson is a baby and can only speak in gibberish (e.g., 'Goo goo, ga ga'). Other characters should react to this appropriately, likely not understanding them but inferring meaning from tone and action.");
  }
  if (selectedCharacterNames.includes("Mossy")) {
    rules.push("- Mossy cannot communicate in English, only barks and whimpers. Mossy is NOT anthropomorphic; she behaves like a typical dog in terms of movement and interaction with objects and other characters.");
  }

  if (selectedCharacterNames.includes("Eclipse")) {
    rules.push("- Eclipse has a dual nature. She is normally kindhearted and excited. However, if she is in a dark or dimly lit environment, her personality MUST shift to become more aggressive, hostile, and somewhat violent. This change should be a significant character trait and plot point when scenes take place in darkness.");
  }

  if (selectedCharacterNames.includes("Prototype Eclipse")) {
    rules.push("- Prototype Eclipse is ALWAYS hostile and aggressive, regardless of the lighting. They drool frequently and have a feral nature. Their dialogue should consist of growls, snarls, and broken, aggressive speech.");
  }

  if (selectedCharacterNames.includes("Prototype Gourdy")) {
    rules.push("- Prototype Gourdy is ALWAYS hostile and aggressive, regardless of the lighting. They drool frequently and have a feral nature. Their dialogue should consist of growls, snarls, and broken, aggressive speech.");
  }

  if (selectedCharacterNames.includes("Umbra")) {
    rules.push("- Umbra uses specific nicknames for certain characters when referring to them: Gourdy is 'Pumpkin pie', Connie is 'Scare queen', and Toodles is 'Little brat'. She may have other nicknames for characters as well. Her emo personality should be reflected in her dialogue, and she should express disdain for healthy food when relevant.");
  }

  if (selectedCharacterNames.includes("Prototype Boxten")) {
    rules.push("- Prototype Boxten does not show facial expressions. He communicates his primary emotions (happy/sad) by flipping the cardboard box on his head, which has a happy face drawn on one side and a sad face on the other. This action should be described in scene directions when his mood changes significantly.");
  }

  if (selectedCharacterNames.includes("Prototype Vee")) {
    rules.push("- Prototype Vee is a TV screen attached to rails on the ceiling and cannot move on the ground. Their movement is restricted to where the rails are present. They speak through a virtual assistant, which is represented by a smiley face on their screen. The dialogue should be from the assistant, but attributed to Prototype Vee.");
  }

  return rules.length > 0 ? rules.join('\n') : "";
}

/**
 * Builds a clarification note for Pebble and Coal's communication if they are selected.
 * @param {string[]} selectedCharacterNames - Array of names of selected characters.
 * @returns {string} Clarification string.
 */
export function buildPebbleCoalClarification(selectedCharacterNames) {
  if (selectedCharacterNames.includes("Pebble") || selectedCharacterNames.includes("Coal") || selectedCharacterNames.includes("Gravel") || selectedCharacterNames.includes("Mossy")) {
    return `\n**IMPORTANT NOTE about Pebble, Coal, Gravel, and Mossy's communication:** When Pebble, Coal, Gravel, or Mossy are present and interacting, ensure other characters react realistically to their barks/growls/bwoofs/howls as their primary form of communication. Do not have other characters understand complex sentences from them, but rather infer their meaning from context, tone, or accompanying actions. For Gravel specifically, remember he can only speak on extremely rare occasions due to his magic; this should be a significant plot point if it occurs.`;
  }
  return "";
}

/**
 * Builds character size clarification notes, especially for small characters.
 * @param {Array<Object>} selectedMainCharacters - Array of selected main character objects.
 * @param {Array<Object>} selectedToonHandlers - Array of selected Toon Handler objects.
 * @param {string[]} selectedCharacterNames - Array of names of selected characters.
 * @returns {string} Size clarification string.
 */
export function buildCharacterSizeClarification(selectedMainCharacters, selectedToonHandlers, selectedCharacterNames) {
  const hasSmallCharacters = selectedMainCharacters.some(char => ["Pebble", "Toodles"].includes(char.name));

  let clarification = "";

  // Only add clarification if there are small characters
  if (hasSmallCharacters) {
    clarification += `\n**IMPORTANT NOTE about character sizes:**\n`;
    clarification += `- Characters like Pebble and Toodles are small. Describe interactions appropriately (e.g., being picked up, climbing on things, looking up at others).\n`;
  }
  return clarification;
}

/**
 * Builds the ichor instruction for the AI prompt based on violence options.
 * @param {Object} options - Violence options.
 * @param {Array<Object>} selectedMainCharacters - Array of selected main character objects.
 * @param {Array<Object>} selectedToonHandlers - Array of selected Toon Handler objects.
 * @returns {string} Ichor instruction string.
 */
export function buildIchorInstruction(options, selectedMainCharacters, selectedToonHandlers) {
  const { isViolentMode, isVeryViolentMode, isUltraviolence, isGorefest, isAbsoluteBloodshed } = options;
  const anyViolentMode = isViolentMode || isVeryViolentMode || isUltraviolence || isGorefest || isAbsoluteBloodshed;

  if (anyViolentMode) { // Only add ichor instruction if a violent mode is enabled
    let instruction = `\n**VERY IMPORTANT NOTE about injuries (Conditional):**\n`;
    instruction += `If a character sustains an injury that would typically cause external fluid loss (e.g., bleeding, internal fluid leakage):
- For all Main Characters (e.g., Dandy, Boxten, Flutter, etc.), refer to their bodily fluids as "ichor" instead of blood. Describe ichor as a thick, black, viscous, or metallic-smelling substance.
- For all Toon Handlers (e.g., Devan Reed, Austin Russo, etc.), refer to their bodily fluids as "blood" (normal human blood).
This distinction is CRITICAL. Do NOT use "blood" for Main Characters and Do NOT use "ichor" for Toon Handlers.`;
    return instruction;
  }
  return "";
}