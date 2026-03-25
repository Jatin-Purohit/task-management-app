import { useMemo } from "react";
import type { Task } from "../../types";

interface TimelineViewProps {
  tasks: Task[];
}

function getPriorityColor(priority: string) {
  switch (priority) {
    case "critical":
      return "bg-red-400";
    case "high":
      return "bg-orange-400";
    case "medium":
      return "bg-blue-400";
    case "low":
      return "bg-gray-400";
    default:
      return "bg-gray-400";
  }
}

function TimelineView({ tasks }: TimelineViewProps) {
  const today = new Date();

  const { days, monthStart } = useMemo(() => {
    const year = today.getFullYear();
    const month = today.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const start = new Date(year, month, 1);

    const daysArray = [];
    for (let i = 1; i <= daysInMonth; i++) {
      daysArray.push(i);
    }

    return { days: daysArray, monthStart: start };
  }, []);

  const monthName = today.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const todayDate = today.getDate();

  const getTaskPosition = (task: Task) => {
    const startDate = task.startDate
      ? new Date(task.startDate)
      : new Date(task.dueDate);
    const endDate = new Date(task.dueDate);

    const startDay =
      startDate.getMonth() === monthStart.getMonth() ? startDate.getDate() : 1;
    const endDay =
      endDate.getMonth() === monthStart.getMonth()
        ? endDate.getDate()
        : days.length;

    const left = ((startDay - 1) / days.length) * 100;
    const width = ((endDay - startDay + 1) / days.length) * 100;

    return { left: `${left}%`, width: `${Math.max(width, 2)}%` };
  };

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="text-gray-400 mb-2">
          <svg
            className="w-16 h-16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <p className="text-gray-500 text-lg">No tasks found</p>
        <p className="text-gray-400 text-sm">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-medium text-gray-800">{monthName}</h3>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          <div className="flex border-b border-gray-200 bg-gray-50">
            <div className="w-48 flex-shrink-0 px-4 py-2 text-sm font-medium text-gray-600">
              Task
            </div>
            <div className="flex-1 flex">
              {days.map((day) => (
                <div
                  key={day}
                  className={`flex-1 text-center py-2 text-xs ${
                    day === todayDate
                      ? "bg-blue-100 font-medium text-blue-700"
                      : "text-gray-500"
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>
          </div>

          {tasks.map((task) => {
            const position = getTaskPosition(task);

            return (
              <div
                key={task.id}
                className="flex border-b border-gray-100 hover:bg-gray-50"
              >
                <div className="w-48 flex-shrink-0 px-4 py-3 text-sm text-gray-900 truncate">
                  {task.title}
                </div>
                <div className="flex-1 relative py-2">
                  <div
                    className="absolute top-0 bottom-0 w-px bg-blue-500 z-10"
                    style={{
                      left: `${((todayDate - 0.5) / days.length) * 100}%`,
                    }}
                  />

                  <div
                    className={`absolute top-1/2 -translate-y-1/2 h-6 rounded ${getPriorityColor(task.priority)} opacity-80 hover:opacity-100 transition-opacity`}
                    style={{ left: position.left, width: position.width }}
                    title={`${task.title} - ${task.assignee}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-4 border-t border-gray-200 flex gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-400" />
          <span className="text-xs text-gray-600">Critical</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-orange-400" />
          <span className="text-xs text-gray-600">High</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-blue-400" />
          <span className="text-xs text-gray-600">Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-gray-400" />
          <span className="text-xs text-gray-600">Low</span>
        </div>
        <div className="flex items-center gap-2 ml-4">
          <div className="w-px h-3 bg-blue-500" />
          <span className="text-xs text-gray-600">Today</span>
        </div>
      </div>
    </div>
  );
}

export default TimelineView;
