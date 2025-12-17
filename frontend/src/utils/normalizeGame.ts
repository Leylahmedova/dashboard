
import { Game } from "../types";

const safeNumber = (v: any) => (v == null ? 0 : +v || 0);
const normalizeDate = (value: any) =>
    typeof value === "string" && value.length >= 10 ? value.slice(0, 10) : "";

export function normalizeGame(raw: any): Game {
    const {
        id,
        name,
        is_active,
        rtp,
        current_revenue,
        active_players,
        play_count,
        clicks,
        date,
       
    } = raw;

    return {
        id: safeNumber(id),
        name: name || "Undefined game",
        isActive: is_active == 1,
        rtp: safeNumber(rtp),
        currentRevenue: safeNumber(current_revenue),
        activePlayers: safeNumber(active_players),
        playCount: safeNumber(play_count),
        clicks: safeNumber(clicks),
        date: normalizeDate(date),
    };
}