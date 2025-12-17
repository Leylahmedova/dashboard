import { normalizeGame } from "../utils/normalizeGame";
import { Game } from "../types";

export async function fetchGames(): Promise<Game[]> {
  const response = await fetch("http://localhost/affiliate-dashboard/backend/getGames.php");
  const data = await response.json();
  return data.map(normalizeGame);
}
export async function deleteGame(id: number): Promise<boolean> {
    const response = await fetch("http://localhost/affiliate-dashboard/backend/deleteGame.php", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id }),
    });

    if (!response.ok) {
        console.error("API Error:", response.statusText);
        return false;
    }

    const data = await response.json();

    if (data.success) {
        return true;
    } else {
        console.error("Delete error:", data.message || data.error);
        return false;
    }
}