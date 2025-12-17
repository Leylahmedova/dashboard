import {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  useEffect,
} from "react";
import {
  dashboardReducer,
  initialDashboardState,
  DashboardState,
  DashboardAction,
} from "./dashboardReducer";
import { fetchGames } from "../api/api";
import { getTodayDate } from "../utils/format";
const initialContextState: DashboardState = {
  ...initialDashboardState,
  selectedDate: getTodayDate(),
};

const DashboardContext = createContext<{
  state: DashboardState;
  dispatch: React.Dispatch<DashboardAction>;
}>({
  state: initialContextState,

  dispatch: () => null,
});

export const DashboardProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(dashboardReducer, initialContextState);

  useEffect(() => {
    const load = async () => {
      dispatch({ type: "SET_LOADING", payload: true });

      try {
        const data = await fetchGames();

        dispatch({ type: "SET_GAMES", payload: data });
      } catch (err) {
        dispatch({
          type: "SET_ERROR",
          payload: err instanceof Error ? err.message : "Unknown error",
        });
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    load();
  }, []);
  return (
    <DashboardContext.Provider value={{ state, dispatch }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboardContext = () => useContext(DashboardContext);
