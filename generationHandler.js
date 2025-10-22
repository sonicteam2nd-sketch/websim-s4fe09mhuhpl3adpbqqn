import {
  generateButton,
  getPromptValue,
  getSelectedCharacterNames,
  isFullLengthChecked,
  isViolentModeChecked,
  updateOutput,
  isVeryViolentModeChecked,
  isSuperFullLengthChecked,
  isMovieLengthChecked,
  isUltraviolenceChecked,
  isMarathonScriptChecked,
  isGorefestChecked,
  isProfanityChecked,
  isUltrascriptChecked,
  isSubplotsChecked,
  isAbsoluteBloodshedChecked,
  getSelectedStartLocation,
} from './ui.js';

import { prepareSelectedCharacters } from './characterUtils.js';
import { generateScript } from './api.js';

let currentRetryCount = 0; // Keep track of retries for the current generation session

/**
 * Handles the click event for the generate button, orchestrating the script generation process.
 */
export async function handleGenerateClick() {
  const prompt = getPromptValue();
  const checkedCharacterNames = getSelectedCharacterNames();
  const selectedStartLocation = getSelectedStartLocation(); // Get selected starting location

  // Input validation
  if (!prompt) {
    updateOutput('Please enter a prompt.');
    return;
  }

  if (checkedCharacterNames.length < 2) {
    updateOutput('Please select at least two characters.');
    return;
  }

  const options = {
    isFullLength: isFullLengthChecked(),
    isSuperFullLength: isSuperFullLengthChecked(),
    isMovieLength: isMovieLengthChecked(),
    isMarathonScript: isMarathonScriptChecked(),
    isUltrascript: isUltrascriptChecked(),
    isViolentMode: isViolentModeChecked(),
    isVeryViolentMode: isVeryViolentModeChecked(),
    isUltraviolence: isUltraviolenceChecked(),
    isGorefest: isGorefestChecked(),
    isAbsoluteBloodshed: isAbsoluteBloodshedChecked(),
    isProfanity: isProfanityChecked(),
    isSubplots: isSubplotsChecked(),
    startLocation: selectedStartLocation, // Pass starting location
  };

  // Prepare selected characters using the utility function
  const selectedCharacters = prepareSelectedCharacters(checkedCharacterNames);

  // Increment retry count before each generation attempt
  currentRetryCount++;

  // Update loading text based on length toggles
  let loadingText = 'Generating script...';
  if (options.isUltrascript) {
    loadingText = 'Generating ULTRASCRIPT... This will take an EXCEPTIONALLY long time and consume a significant amount of resources. Prepare for a very, very extended wait. Go grab multiple snacks, watch a movie, and maybe even take a nap!';
  } else if (options.isMarathonScript) {
    loadingText = 'Generating MARATHON script... This will take a VERY long time. Go grab a snack, a drink, and maybe watch a movie while you wait!';
  } else if (options.isMovieLength) {
    loadingText = 'Yeah, this is gonna take a while.';
  } else if (options.isSuperFullLength) {
    loadingText = 'Generating SUPER-length script... This might take a bit longer.';
  } else if (options.isFullLength) {
    loadingText = 'Generating full-length script... This might take a bit longer.';
  } else {
    loadingText = 'Generating short script...';
  }

  if (currentRetryCount > 1) { // Only show retry count if it's not the first attempt
    loadingText = `Retrying script generation (attempt ${currentRetryCount})... ` + loadingText;
  }

  updateOutput(loadingText);

  try {
    // Call the API function to generate the script, passing the retry count
    const script = await generateScript(prompt, selectedCharacters, options, currentRetryCount);

    // Update the UI with the generated script
    updateOutput(script);
    // currentRetryCount is not reset here, allowing for continuous regeneration with incrementing retry count

  } catch (error) {
    // Handle errors and update the UI with the error message
    console.error('Script generation process failed:', error);
    updateOutput(`An error occurred: ${error.message}. Please try again.`);
    // The retry count is already incremented at the start of the function, so no need to increment here.
  }
}