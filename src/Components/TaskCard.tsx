import type { Task } from "../types";

interface TaskCardProps {
  task: Task;
  isDragging?: boolean;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();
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
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function TaskCard({ task, isDragging }: TaskCardProps) {
  const overdue = isOverdue(task.dueDate);

  return (
    <div
      className={`bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow ${
        isDragging ? "opacity-50 rotate-2" : ""
      }`}
    >
      <h3 className="text-sm font-medium text-gray-900 mb-3">{task.title}</h3>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-medium">
            {getInitials(task.assignee)}
          </div>
          <span
            className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityStyles(task.priority)}`}
          >
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
        </div>

        <span
          className={`text-xs ${overdue ? "text-red-600 font-medium" : "text-gray-500"}`}
        >
          {formatDate(task.dueDate)}
        </span>
      </div>
    </div>
  );
}

export default TaskCard;
