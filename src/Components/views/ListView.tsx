import { useState } from "react";
import type { Status, Task } from "../../types";

interface ListViewProps {
  tasks: Task[];
  onStatusChange: (taskId: string, newStatus: Status) => void;
}

type SortField = "title" | "assignee" | "priority" | "status" | "dueDate";
type SortDirection = "asc" | "desc";

const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
const statusOrder = { todo: 0, "in-progress": 1, "in-review": 2, done: 3 };

const statusOptions: { value: Status; label: string }[] = [
  { value: "todo", label: "To Do" },
  { value: "in-progress", label: "In Progress" },
  { value: "in-review", label: "In Review" },
  { value: "done", label: "Done" },
];

function getStatusLabel(status: Status): string {
  const option = statusOptions.find((o) => o.value === status);
  return option ? option.label : status;
}

function getPriorityStyles(priority: string) {
  switch (priority) {
    case "critical":
      return "bg-red-100 text-red-700";
    case "high":
      return "bg-orange-100 text-orange-700";
    case "medium":
      return "bg-blue-100 text-blue-700";
    case "low":
      return "bg-gray-100 text-gray-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

function isOverdue(dateStr: string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(dateStr);
  return dueDate < today;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function ListView({ tasks, onStatusChange }: ListViewProps) {
  const [sortField, setSortField] = useState<SortField>("dueDate");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    let comparison = 0;

    switch (sortField) {
      case "title":
        comparison = a.title.localeCompare(b.title);
        break;
      case "assignee":
        comparison = a.assignee.localeCompare(b.assignee);
        break;
      case "priority":
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
        break;
      case "status":
        comparison = statusOrder[a.status] - statusOrder[b.status];
        break;
      case "dueDate":
        comparison =
          new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        break;
    }

    return sortDirection === "asc" ? comparison : -comparison;
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return <span className="ml-1">{sortDirection === "asc" ? "↑" : "↓"}</span>;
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
              d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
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
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th
              onClick={() => handleSort("title")}
              className={`text-left px-4 py-3 text-sm font-medium cursor-pointer hover:bg-gray-100 ${
                sortField === "title" ? "text-blue-600" : "text-gray-600"
              }`}
            >
              Title <SortIcon field="title" />
            </th>
            <th
              onClick={() => handleSort("assignee")}
              className={`text-left px-4 py-3 text-sm font-medium cursor-pointer hover:bg-gray-100 ${
                sortField === "assignee" ? "text-blue-600" : "text-gray-600"
              }`}
            >
              Assignee <SortIcon field="assignee" />
            </th>
            <th
              onClick={() => handleSort("priority")}
              className={`text-left px-4 py-3 text-sm font-medium cursor-pointer hover:bg-gray-100 ${
                sortField === "priority" ? "text-blue-600" : "text-gray-600"
              }`}
            >
              Priority <SortIcon field="priority" />
            </th>
            <th
              onClick={() => handleSort("status")}
              className={`text-left px-4 py-3 text-sm font-medium cursor-pointer hover:bg-gray-100 ${
                sortField === "status" ? "text-blue-600" : "text-gray-600"
              }`}
            >
              Status <SortIcon field="status" />
            </th>
            <th
              onClick={() => handleSort("dueDate")}
              className={`text-left px-4 py-3 text-sm font-medium cursor-pointer hover:bg-gray-100 ${
                sortField === "dueDate" ? "text-blue-600" : "text-gray-600"
              }`}
            >
              Due Date <SortIcon field="dueDate" />
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedTasks.map((task) => (
            <tr
              key={task.id}
              className="border-b border-gray-100 hover:bg-gray-50"
            >
              <td className="px-4 py-3 text-sm text-gray-900">{task.title}</td>
              <td className="px-4 py-3 text-sm text-gray-600">
                {task.assignee}
              </td>
              <td className="px-4 py-3">
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityStyles(task.priority)}`}
                >
                  {task.priority.charAt(0).toUpperCase() +
                    task.priority.slice(1)}
                </span>
              </td>
              <td className="px-4 py-3 relative">
                <button
                  onClick={() =>
                    setOpenDropdown(openDropdown === task.id ? null : task.id)
                  }
                  className="text-sm px-2 py-1 border border-gray-200 rounded hover:bg-gray-100"
                >
                  {getStatusLabel(task.status)}
                </button>
                {openDropdown === task.id && (
                  <div className="absolute top-full left-4 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                    {statusOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          onStatusChange(task.id, option.value);
                          setOpenDropdown(null);
                        }}
                        className={`block w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${
                          task.status === option.value
                            ? "bg-blue-50 text-blue-600"
                            : ""
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </td>
              <td
                className={`px-4 py-3 text-sm ${isOverdue(task.dueDate) ? "text-red-600 font-medium" : "text-gray-600"}`}
              >
                {formatDate(task.dueDate)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListView;
