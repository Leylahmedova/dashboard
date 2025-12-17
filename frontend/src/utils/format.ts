
import { Game, SummaryMetrics } from "../types";

interface Accumulator {
    totalRevenue: number;
    totalActivePlayers: number;
    totalPlayCount: number;
    totalClicks: number;
    weightedRTPNumerator: number; 
}

export function calculateSummaryMetrics(games: Game[]): SummaryMetrics {
    
    if (games.length === 0) {
        return {
            totalRevenue: 0, totalActivePlayers: 0, totalPlayCount: 0, 
            totalClicks: 0, weightedAverageRTP: 0 
        };
    }

    const totals = games.reduce<Accumulator>(
        (acc, g) => {
            const rev = g.currentRevenue;
            const rtp = g.rtp; 

            acc.totalRevenue += rev;
            acc.totalActivePlayers += g.activePlayers;
            acc.totalPlayCount += g.playCount;
            acc.totalClicks += g.clicks;

            acc.weightedRTPNumerator += (rtp / 100) * rev; 
            
            return acc;
        },
        {
            totalRevenue: 0,
            totalActivePlayers: 0,
            totalPlayCount: 0,
            totalClicks: 0,
            weightedRTPNumerator: 0,
        }
    );

   
    const weightedAverageRTP = totals.totalRevenue > 0
        ? (totals.weightedRTPNumerator / totals.totalRevenue) * 100 
        : 0;

    return {
        totalRevenue: totals.totalRevenue,
        totalActivePlayers: totals.totalActivePlayers,
        totalPlayCount: totals.totalPlayCount,
        totalClicks: totals.totalClicks,
        weightedAverageRTP: parseFloat(weightedAverageRTP.toFixed(2)), 
    };
}


export const getTodayDate = (): string => {
    const today = new Date();
    const offset = today.getTimezoneOffset() * 60000;
    const localTime = today.getTime() - offset;
    const localDate = new Date(localTime);
    
    return localDate.toISOString().split('T')[0];
};