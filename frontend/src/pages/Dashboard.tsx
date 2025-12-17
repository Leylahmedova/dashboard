import { useState, useMemo, useCallback, lazy, Suspense } from "react";
import * as React from 'react';
import { useDashboardContext } from "../context/DashboardContext";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
const KpiCards = lazy(() => import('../components/KpiCards'));
const GamesTable = lazy(() => import('../components/GamesTable'));
const Pagination = lazy(() => import('../components/Pagination'));
const SearchFilter = lazy(() => import('../components/SearchFilter'));
const DailyRevenueChart = lazy(() => import('../components/DailyRevenueChart'));
const DailyClicksChart = lazy(() => import('../components/DailyClicksChart'));
const RevenueShareChart = lazy(() => import('../components/RevenueShareChart'));

import { calculateSummaryMetrics } from "../utils/format";
import {
  aggregateDailyRevenue,
  aggregateDailyClicks,
  aggregateCombinedRevenueShare,
} from "../utils/chartData";
import { deleteGame } from "../api/api";

type SortKey = "clicks" | "playCount";
type SortDir = "asc" | "desc";
type SortOption = `${SortKey}-${SortDir}`;

const chartStyle: React.CSSProperties = { marginBottom: "20px" };

function DashboardContent() {
  const { state, dispatch } = useDashboardContext();
  const [selectedDays, setSelectedDays] = useState<7 | 30>(7);



//   const handleDaysChange =()=>(days: 7 | 30) => {
//     setSelectedDays(days);
// };
  const handleDaysChange = useCallback((days: 7 | 30) => {
    setSelectedDays(days);
}, []);



  const filteredGames = useMemo(() => {
    let filtered = state.games;
    if (state.searchTerm) filtered = filtered.filter(g => g.name.toLowerCase().includes(state.searchTerm.toLowerCase()));
    if (state.selectedDate) filtered = filtered.filter(g => g.date === state.selectedDate);
    return filtered;
  }, [state.games, state.searchTerm, state.selectedDate]);




  const sortedGames = useMemo(() => {
    const sorted = [...filteredGames];
    const sortOption = state.sortOption as SortOption | "";
    if (!sortOption) return sorted;
    const [key, dir] = sortOption.split("-") as [SortKey, SortDir];
    const direction = dir === "asc" ? 1 : -1;
    sorted.sort((a, b) => (Number(a[key]) - Number(b[key])) * direction);
    return sorted;
  }, [filteredGames, state.sortOption]);




  const paginatedGames = useMemo(() => {
    const start = (state.currentPage - 1) * state.pageSize;
    return sortedGames.slice(start, start + state.pageSize);
  }, [sortedGames, state.currentPage, state.pageSize]);

  const totalPages = useMemo(() => Math.ceil(sortedGames.length / state.pageSize), [sortedGames.length, state.pageSize]);

 



  const summary = useMemo(() => calculateSummaryMetrics(state.games), [state.gamesUpdatedAt]);

  const dailyRevenueData = useMemo(
    () => aggregateDailyRevenue(state.games, selectedDays),
    [state.gamesUpdatedAt, selectedDays]
  );

  const dailyClicksData = useMemo(
    () => aggregateDailyClicks(state.games, 60),
    [state.gamesUpdatedAt]);

  const combinedShareData = useMemo(
    () => aggregateCombinedRevenueShare(state.games, 10),
    [state.gamesUpdatedAt]
  );

 
  const onSearchChange = useCallback((value: string) => dispatch({ type: "SET_SEARCH", payload: value }), [dispatch]);
  const onSortChange = useCallback((value: SortOption | "") => dispatch({ type: "SET_SORT", payload: value }), [dispatch]);
  const onDateChange = useCallback((value: string) => dispatch({ type: "SET_DATE", payload: value }), [dispatch]);
  const onReset = useCallback(() => dispatch({ type: "RESET_FILTERS" }), [dispatch]);
  const onPageChange = useCallback((page: number) => dispatch({ type: "SET_PAGE", payload: page }), [dispatch]);

  const handleDeleteGame = useCallback(async (id: number) => {
    const ok = await deleteGame(id);
    if (ok) dispatch({ type: "REMOVE_GAME", payload: id });
    else alert("Failed to delete the game.");
  }, [dispatch]);

  if (state.loading) return <div>Loading...</div>;
  if (state.error) return <div>Error: {state.error}</div>;

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-container">
        <TopBar />

        <Suspense fallback={<div>Loading...</div>}>
          <KpiCards summary={summary} />
        </Suspense>

        <div className="revenue-charts">
          <Suspense fallback={<div>Loading...</div>}>
            <div style={chartStyle}>
              <DailyRevenueChart
                chartData={dailyRevenueData}
                selectedDays={selectedDays}
                onDaysChange={handleDaysChange}
              />
            </div>
          </Suspense>

          <Suspense fallback={<div>Loading...</div>}>
            <div style={chartStyle}>
              <span>Top 10 Games by Revenue and Play Count</span>
              <RevenueShareChart
                labels={combinedShareData.labels}
                revenueData={combinedShareData.data}
                totalRevenue={combinedShareData.totalRevenue}
                playCounts={combinedShareData.playCounts}
                title=""
              />
            </div>
          </Suspense>
        </div>

        <div className="click-chart">
          <Suspense fallback={<div>Loading...</div>}>
            <div style={chartStyle}>
              <DailyClicksChart
                labels={dailyClicksData.labels}
                clicksData={dailyClicksData.data}
              />
            </div>
          </Suspense>
        </div>

        <Suspense fallback={<div>Loading...</div>}>
          <SearchFilter
            searchTerm={state.searchTerm}
            onSearchChange={onSearchChange}
            sortOption={state.sortOption}
            onSortChange={onSortChange}
            selectedDate={state.selectedDate}
            onDateChange={onDateChange}
            onReset={onReset}
          />
        </Suspense>

        <Suspense fallback={<div>Data loading...</div>}>
          <GamesTable games={paginatedGames} onDeleteGame={handleDeleteGame} />
          <Pagination currentPage={state.currentPage} totalPages={totalPages} onPageChange={onPageChange} />
        </Suspense>
      </div>
    </div>
  );
}

export default DashboardContent;
