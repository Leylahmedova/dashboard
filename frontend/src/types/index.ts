
export interface Game {
    id: number;
    name: string;
    isActive: boolean;
    rtp: number; 
    currentRevenue: number; 
    activePlayers: number;
    playCount: number;
    clicks: number;
    date: string; 
}
export interface SummaryMetrics {
    totalRevenue: number;
    totalActivePlayers: number;
    weightedAverageRTP: number;
    totalPlayCount: number;
    totalClicks: number;
}
export interface GameStat {
    game_id: number;
    date: string; 
    revenue: number
}