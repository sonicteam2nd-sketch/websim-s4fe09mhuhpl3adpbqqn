import { characters } from './charactersData.js';
import { characterAppearances } from './characterAppearances.js'; // Import characterAppearances

// Define character relationships
export const characterRelationships = [
  { name: "Flutter", relationship: "sibling", relatedTo: "Flyte" },
  { name: "Flyte", relationship: "sibling", relatedTo: "Flutter" },
  { name: "Goob", relationship: "sibling", relatedTo: "Scraps" },
  { name: "Scraps", relationship: "sibling", relatedTo: "Goob" },
  { name: "Cosmo", relationship: "cousin", relatedTo: "Ginger" },
  { name: "Ginger", relationship: "cousin", relatedTo: "Cosmo" },
  { name: "Soulvester", relationship: "twin sibling", relatedTo: "Connie" },
  { name: "Connie", relationship: "twin sibling", relatedTo: "Soulvester" },
  // Katherine's relationships
  { name: "Katherine", relationship: "therapist and client", relatedTo: "Cocoa" },
  { name: "Cocoa", relationship: "therapist and client", relatedTo: "Katherine" },
  { name: "Katherine", relationship: "close friends", relatedTo: "Bassie" },
  { name: "Bassie", relationship: "close friends", relatedTo: "Katherine" },
  { name: "Katherine", relationship: "former best friends, now hated", relatedTo: "Scraps" },
  { name: "Scraps", relationship: "former best friends, now hated", relatedTo: "Katherine" },
  { name: "Katherine", relationship: "former best friends, now hated", relatedTo: "Flutter" },
  { name: "Flutter", relationship: "former best friends, now hated", relatedTo: "Katherine" },
  { name: "Katherine", relationship: "hates", relatedTo: "Goob" },
  { name: "Goob", relationship: "is hated by", relatedTo: "Katherine" },
  { name: "Katherine", relationship: "hates", relatedTo: "Flyte" },
  { name: "Flyte", relationship: "is hated by", relatedTo: "Katherine" },
  // Mac's relationships
  { name: "Mac", relationship: "close friends", relatedTo: "Foxtrot" },
  { name: "Foxtrot", relationship: "close friends", relatedTo: "Mac" },
  // Wolfgang's relationships
  { name: "Wolfgang", relationship: "brother", relatedTo: "Foxtrot" },
  { name: "Foxtrot", relationship: "brother", relatedTo: "Wolfgang" },
  // Sattu's relationships
  { name: "Sattu", relationship: "has a crush on", relatedTo: "Astro" },
  { name: "Astro", relationship: "is the subject of a crush by", relatedTo: "Sattu" },
  // Giftin's relationships
  { name: "Giftin", relationship: "cousin", relatedTo: "Boxten" },
  { name: "Boxten", relationship: "cousin", relatedTo: "Giftin" },
  // Mossy's relationships
  { name: "Mossy", relationship: "pet", relatedTo: "Prototype Cocoa" },
  { name: "Prototype Cocoa", relationship: "owner", relatedTo: "Mossy" },
  // Fluffy's relationships
  { name: "Fluffy", relationship: "dislikes", relatedTo: "Bassie" },
  { name: "Bassie", relationship: "is disliked by", relatedTo: "Fluffy" },
  // Gourdy's relationships
  { name: "Gourdy", relationship: "good friends", relatedTo: "Toodles" },
  { name: "Toodles", relationship: "good friends", relatedTo: "Gourdy" },
  // Millard Reed's relationships
  { name: "Millard Reed", relationship: "brother", relatedTo: "Devan Reed" },
  { name: "Devan Reed", relationship: "brother", relatedTo: "Millard Reed" },
  { name: "Millard Reed", relationship: "hates", relatedTo: "Devan Reed" },
  { name: "Devan Reed", relationship: "is hated by", relatedTo: "Millard Reed" },
  { name: "Millard Reed", relationship: "hates", relatedTo: "Dandy" },
  { name: "Dandy", relationship: "is hated by", relatedTo: "Millard Reed" },
  // Umbra's relationships
  { name: "Umbra", relationship: "best friends", relatedTo: "Connie" },
  { name: "Connie", relationship: "best friends", relatedTo: "Umbra" },
  { name: "Umbra", relationship: "wants to eat", relatedTo: "Cosmo" },
  { name: "Cosmo", relationship: "is the subject of Umbra's desire to eat", relatedTo: "Umbra" },
  // Add more relationships as needed
];

/**
 * Filters the main character list by selected names and merges in appearance data.
 * @param {string[]} checkedCharacterNames - Array of names of selected characters.
 * @returns {Array<Object>} Array of selected character objects with description, section, and appearance merged.
 */
export function prepareSelectedCharacters(checkedCharacterNames) {
  return characters
    .filter(character => checkedCharacterNames.includes(character.name))
    .map(character => {
      // Find the character from the original `characters` array to get the `section`
      // and then add appearance from characterAppearances
      const fullCharacterData = characters.find(c => c.name === character.name);
      return {
        ...fullCharacterData, // Use spread to get all original properties including section
        appearance: characterAppearances[character.name] || null, // Add appearance from the new file
      };
    });
}

/**
 * Gets relationships for selected characters.
 * @param {string[]} selectedCharacterNames - Array of names of selected characters.
 * @returns {Array<{ name: string, relationship: string, relatedTo: string }>} Array of relevant relationships.
 */
export function getSelectedCharacterRelationships(selectedCharacterNames) {
  return characterRelationships.filter(rel =>
    selectedCharacterNames.includes(rel.name) && selectedCharacterNames.includes(rel.relatedTo)
  );
}