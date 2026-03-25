import { useState } from "react";
import Header from "./Components/Header";
import ViewSwitcher from "./Components/ViewSwitcher";
import FilterBar from "./Components/FilterBar";
import ActiveUsers from "./Components/ActiveUsers";
import KanbanView from "./Components/views/KanbanView";
import ListView from "./Components/views/ListView";
import TimelineView from "./Components/views/TimelineView";
import { TaskProvider, useTaskContext } from "./context/TaskContext";
import { mockUsers } from "./data/mockTasks";

type ViewType = "kanban" | "list" | "timeline";

function Dashboard() {
  const [currentView, setCurrentView] = useState<ViewType>("kanban");
  const {
    tasks,
    filters,
    setFilters,
    hasActiveFilters,
    clearFilters,
    updateTaskStatus,
    moveTask,
  } = useTaskContext();

  const activeUsers = mockUsers.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header title="Project Dashboard" />

      <main className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <ViewSwitcher
            currentView={currentView}
            onViewChange={setCurrentView}
          />
          <ActiveUsers users={activeUsers} />
        </div>

        <div className="mb-6">
          <FilterBar
            filters={filters}
            setFilters={setFilters}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={clearFilters}
          />
        </div>

        {currentView === "kanban" && (
          <KanbanView tasks={tasks} onMoveTask={moveTask} />
        )}
        {currentView === "list" && (
          <ListView tasks={tasks} onStatusChange={updateTaskStatus} />
        )}
        {currentView === "timeline" && <TimelineView tasks={tasks} />}
      </main>
    </div>
  );
}

function App() {
  return (
    <TaskProvider>
      <Dashboard />
    </TaskProvider>
  );
}

export default App;
