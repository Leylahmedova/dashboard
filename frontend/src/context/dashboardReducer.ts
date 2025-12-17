import { Game, SummaryMetrics } from "../types";
import { calculateSummaryMetrics, getTodayDate } from "../utils/format";

export type DashboardState = {
  games: Game[];
  summary: SummaryMetrics;
  selectedDate: string | null;
  loading: boolean;
  error: string | null;
  searchTerm: string;
  sortOption: string;
  currentPage: number;
  pageSize: number;
  gamesUpdatedAt: number;
};

export type DashboardAction =
  | { type: "SET_GAMES"; payload: Game[] }
  | { type: "REMOVE_GAME"; payload: number }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "SET_SEARCH"; payload: string }
  | { type: "SET_SORT"; payload: string }
  | { type: "SET_DATE"; payload: string | null }
  | { type: "SET_PAGE"; payload: number }
  | { type: "RESET_FILTERS" };

export const initialDashboardState: DashboardState = {
  games: [],
  summary: {
    totalRevenue: 0,
    totalActivePlayers: 0,
    weightedAverageRTP: 0,
    totalPlayCount: 0,
    totalClicks: 0,
  },
  selectedDate: null,
  loading: true,
  error: null,
  searchTerm: "",
  sortOption: "",
  currentPage: 1,
  pageSize: 10,
  gamesUpdatedAt: Date.now(),
};

export function dashboardReducer(
  state: DashboardState,
  action: DashboardAction
): DashboardState {
  switch (action.type) {
    case "SET_GAMES":
      return {
        ...state,
        games: action.payload,
        summary: calculateSummaryMetrics(action.payload),
        gamesUpdatedAt: Date.now(),
      };

    case "REMOVE_GAME":
      const updatedGames = state.games.filter((g) => g.id !== action.payload);

      return {
        ...state,
        games: updatedGames,
        summary: calculateSummaryMetrics(updatedGames),
        currentPage: 1,
        gamesUpdatedAt: Date.now(),
      };

    case "SET_LOADING":
      return { ...state, loading: action.payload };

    case "SET_ERROR":
      return { ...state, error: action.payload };

    case "SET_SEARCH":
      return { ...state, searchTerm: action.payload, currentPage: 1 };

    case "SET_SORT":
      return { ...state, sortOption: action.payload };

    case "SET_DATE":
      return { ...state, selectedDate: action.payload, currentPage: 1 };

    case "SET_PAGE":
      return { ...state, currentPage: action.payload };

    case "RESET_FILTERS":
      return {
        ...state,
        searchTerm: "",
        sortOption: "",
        currentPage: 1,
        selectedDate: getTodayDate(),
      };

    default:
      return state;
  }
}
