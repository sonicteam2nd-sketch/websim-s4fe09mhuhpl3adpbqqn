import { buildPrompt } from './promptBuilder.js';

/**
 * Calls the AI API to generate a script based on the prompt, selected characters, and options.
 * @param {string} prompt - The user's prompt.
 * @param {Array<Object>} selectedCharacters - Array of selected character objects.
 * @param {Object} options - Generation options (length, violence modes, profanity).
 * @param {number} retryCount - The number of times this generation has been retried.
 * @returns {Promise<string>} A promise that resolves with the generated script text.
 * @throws {Error} If the API call fails or the response format is unexpected.
 */
export async function generateScript(prompt, selectedCharacters, options, retryCount = 0) {
  try {
    const detailedPrompt = await buildPrompt({
      prompt,
      selectedCharacters,
      options,
      retryCount, // Pass retryCount to buildPrompt
    });

    const completion = await websim.chat.completions.create({
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: detailedPrompt
            },
          ],
        },
      ],
      json: true,
    });

    const data = JSON.parse(completion.content);

    if (data && data.script) {
      return data.script;
    } else {
      throw new Error('API response missing script content.');
    }
  } catch (error) {
    console.error('Error generating script:', error);
    // Rethrow the error so the handler can catch it and update the UI
    throw new Error(`Script generation failed: ${error.message}`);
  }
}