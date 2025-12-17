import { Game } from "../types";
export const aggregateDailyRevenue = (games: Game[], days: number = 7) => {
  const dailyRevenueMap = new Map<string, number>();
  const allDates = new Set<string>();

  games.forEach((game) => {
    const date = game.date;
    const revenue = Number(game.currentRevenue) || 0;

    if (date && date.match(/^\d{4}-\d{2}-\d{2}$/)) {
      allDates.add(date);
      const currentTotal = dailyRevenueMap.get(date) || 0;
      dailyRevenueMap.set(date, currentTotal + revenue);
    }
  });

  const sortedUniqueDates = Array.from(allDates).sort();
  const lastNDates = sortedUniqueDates.slice(-days);

  const finalDates = lastNDates;

  const labels = finalDates.map((date) => {
    const formattedDate = new Date(date + "T00:00:00");
    return `${formattedDate.getDate()}/${formattedDate.getMonth() + 1}`;
  });

  const data = finalDates.map((date) => dailyRevenueMap.get(date) || 0);

  return { labels, data };
};

export const aggregateDailyClicks = (games: Game[], days: number = 60) => {
  const dailyClicksMap = new Map<string, number>();
  const allDates = new Set<string>();

  games.forEach((game) => {
    const date = game.date;
    const clicks = Number(game.clicks) || 0;

    if (date && date.match(/^\d{4}-\d{2}-\d{2}$/)) {
      allDates.add(date);
      const currentTotal = dailyClicksMap.get(date) || 0;
      dailyClicksMap.set(date, currentTotal + clicks);
    }
  });

  const sortedUniqueDates = Array.from(allDates).sort();
  const lastNDates = sortedUniqueDates.slice(-days);

  const finalDates = lastNDates;

  const labels = finalDates.map((date) => {
    const formattedDate = new Date(date + "T00:00:00");
    return `${formattedDate.getDate()}/${formattedDate.getMonth() + 1}`;
  });

  const data = finalDates.map((date) => dailyClicksMap.get(date) || 0);

  return { labels, data };
};

export const aggregateCombinedRevenueShare = (
  games: Game[],
  topN: number = 10
) => {
  const gameDataMap = new Map<string, { revenue: number; playCount: number }>();
  let totalRevenue = 0;

  games.forEach((game) => {
    const rev = Number(game.currentRevenue) || 0;
    const pc = Number(game.playCount) || 0;
    totalRevenue += rev;

    const currentData = gameDataMap.get(game.name) || {
      revenue: 0,
      playCount: 0,
    };
    gameDataMap.set(game.name, {
      revenue: currentData.revenue + rev,
      playCount: currentData.playCount + pc,
    });
  });

  if (totalRevenue === 0) {
    return { labels: [], data: [], totalRevenue: 0, playCounts: [] };
  }
  const sortedGames = Array.from(gameDataMap.entries()).sort(
    ([, dataA], [, dataB]) => dataB.revenue - dataA.revenue
  );

  const topGames = sortedGames.slice(0, topN);

  const labels = topGames.map(([name]) => name);
  const revenueData = topGames.map(([, data]) => data.revenue);
  const playCounts = topGames.map(([, data]) => data.playCount);

  return { labels, data: revenueData, totalRevenue, playCounts };
};
