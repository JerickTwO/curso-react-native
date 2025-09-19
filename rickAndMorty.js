export async function getCharacters() {
  // Fetch a list of Rick and Morty characters
  const API_URL = "https://rickandmortyapi.com/api/character";

  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`Network error: ${res.status}`);
    const json = await res.json();

    const results = json?.results ?? [];

    // Map fields to match what's consumed in App.js (value, icon_url, id)
    return results.map((item) => {
      const { id, name, image, gender } = item;
      return {
        id,
        name: name,
        icon_url: image,
        gender: gender,
      };
    });
  } catch (error) {
    console.error("getCharacters error:", error);
    return [];
  }
}