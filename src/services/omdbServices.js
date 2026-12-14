// A chave da API vem do ficheiro .env.local (ver .env.example).
const apiKey = import.meta.env.VITE_OMDB_API_KEY;
if (!apiKey) {
  console.warn("VITE_OMDB_API_KEY não está definida. Copie .env.example para .env.local e adicione a sua chave OMDb.");
}
const baseUrl = "https://www.omdbapi.com/";

// Função para buscar detalhes do filme
export async function fetchMovieDetails(titleOrId) {
  const query = titleOrId.startsWith("tt") ? `i=${titleOrId}` : `t=${titleOrId}`;
  const url = `${baseUrl}?${query}&apikey=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "True") {
      return data; // Retorna os dados do filme
    } else {
      console.error("Filme não encontrado:", data.Error);
      return null;
    }
  } catch (error) {
    console.error("Erro ao buscar dados do filme:", error);
    return null;
  }
}
