export async function getCharacters() {
  const CHARACTERS =
    "https://dragonball-api.com/api/characters";

  const rawData = await fetch(CHARACTERS);
  if (!rawData.ok) {
    throw new Error("Failed to fetch characters");
  }
  const json = await rawData.json();

  const items = json.items;

  return items.map(function (item) {
    return {
      id: item.id,
      name: item.name,
      ki: item.ki,
      description: item.description,
      image: item.image,
    };
  });
}
