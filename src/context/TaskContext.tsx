import {
  createContext,
  useContext,
  useReducer,
  useMemo,
  type ReactNode,
} from "react";
import { mockTasks } from "../data/mockTasks";
import type { Filters, Status, Task } from "../types";

type Action =
  | { type: "UPDATE_STATUS"; payload: { taskId: string; status: Status } }
  | { type: "SET_FILTERS"; payload: Filters }
  | { type: "CLEAR_FILTERS" };

interface TaskState {
  tasks: Task[];
  filters: Filters;
}

const defaultFilters: Filters = {
  status: [],
  priority: [],
  assignee: [],
  dueDateFrom: "",
  dueDateTo: "",
};

const initialState: TaskState = {
  tasks: mockTasks,
  filters: defaultFilters,
};

function taskReducer(state: TaskState, action: Action): TaskState {
  switch (action.type) {
    case "UPDATE_STATUS":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.taskId
            ? { ...task, status: action.payload.status }
            : task,
        ),
      };
    case "SET_FILTERS":
      return {
        ...state,
        filters: action.payload,
      };
    case "CLEAR_FILTERS":
      return {
        ...state,
        filters: defaultFilters,
      };
    default:
      return state;
  }
}

interface TaskContextValue {
  tasks: Task[];
  allTasks: Task[];
  filters: Filters;
  hasActiveFilters: boolean;
  setFilters: (filters: Filters) => void;
  clearFilters: () => void;
  updateTaskStatus: (taskId: string, newStatus: Status) => void;
  moveTask: (taskId: string, newStatus: Status) => void;
}

const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const filteredTasks = useMemo(() => {
    return state.tasks.filter((task) => {
      const f = state.filters;
      if (f.status.length > 0 && !f.status.includes(task.status)) return false;
      if (f.priority.length > 0 && !f.priority.includes(task.priority))
        return false;
      if (f.assignee.length > 0 && !f.assignee.includes(task.assignee))
        return false;
      if (f.dueDateFrom && task.dueDate < f.dueDateFrom) return false;
      if (f.dueDateTo && task.dueDate > f.dueDateTo) return false;
      return true;
    });
  }, [state.tasks, state.filters]);

  const hasActiveFilters = useMemo(() => {
    const f = state.filters;
    return (
      f.status.length > 0 ||
      f.priority.length > 0 ||
      f.assignee.length > 0 ||
      f.dueDateFrom !== "" ||
      f.dueDateTo !== ""
    );
  }, [state.filters]);

  const setFilters = (filters: Filters) => {
    dispatch({ type: "SET_FILTERS", payload: filters });
  };

  const clearFilters = () => {
    dispatch({ type: "CLEAR_FILTERS" });
  };

  const updateTaskStatus = (taskId: string, newStatus: Status) => {
    dispatch({ type: "UPDATE_STATUS", payload: { taskId, status: newStatus } });
  };

  const moveTask = (taskId: string, newStatus: Status) => {
    updateTaskStatus(taskId, newStatus);
  };

  const value: TaskContextValue = {
    tasks: filteredTasks,
    allTasks: state.tasks,
    filters: state.filters,
    hasActiveFilters,
    setFilters,
    clearFilters,
    updateTaskStatus,
    moveTask,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTaskContext() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used inside TaskProvider");
  }
  return context;
}
