import { useState, useRef, useEffect } from "react";
import type { Filters, Priority, Status } from "../types";
import { mockUsers } from "../data/mockTasks";
interface FilterBarProps {
  filters: Filters;
  setFilters: (filters: Filters) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

const statusOptions: { value: Status; label: string }[] = [
  { value: "todo", label: "To Do" },
  { value: "in-progress", label: "In Progress" },
  { value: "in-review", label: "In Review" },
  { value: "done", label: "Done" },
];

const priorityOptions: { value: Priority; label: string }[] = [
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

function FilterBar({
  filters,
  setFilters,
  hasActiveFilters,
  onClearFilters,
}: FilterBarProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleStatusChange = (status: Status) => {
    const newStatus = filters.status.includes(status)
      ? filters.status.filter((s) => s !== status)
      : [...filters.status, status];
    setFilters({ ...filters, status: newStatus });
  };

  const handlePriorityChange = (priority: Priority) => {
    const newPriority = filters.priority.includes(priority)
      ? filters.priority.filter((p) => p !== priority)
      : [...filters.priority, priority];
    setFilters({ ...filters, priority: newPriority });
  };

  const handleAssigneeChange = (assignee: string) => {
    const newAssignee = filters.assignee.includes(assignee)
      ? filters.assignee.filter((a) => a !== assignee)
      : [...filters.assignee, assignee];
    setFilters({ ...filters, assignee: newAssignee });
  };

  return (
    <div ref={dropdownRef} className="flex flex-wrap items-center gap-3">
      <div className="relative">
        <button
          onClick={() => toggleDropdown("status")}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:bg-gray-50 flex items-center gap-2"
        >
          Status
          {filters.status.length > 0 && (
            <span className="bg-blue-100 text-blue-700 text-xs px-1.5 rounded">
              {filters.status.length}
            </span>
          )}
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        {openDropdown === "status" && (
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[150px]">
            {statusOptions.map((option) => (
              <label
                key={option.value}
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={filters.status.includes(option.value)}
                  onChange={() => handleStatusChange(option.value)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm">{option.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="relative">
        <button
          onClick={() => toggleDropdown("priority")}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:bg-gray-50 flex items-center gap-2"
        >
          Priority
          {filters.priority.length > 0 && (
            <span className="bg-blue-100 text-blue-700 text-xs px-1.5 rounded">
              {filters.priority.length}
            </span>
          )}
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        {openDropdown === "priority" && (
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[150px]">
            {priorityOptions.map((option) => (
              <label
                key={option.value}
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={filters.priority.includes(option.value)}
                  onChange={() => handlePriorityChange(option.value)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm">{option.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="relative">
        <button
          onClick={() => toggleDropdown("assignee")}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:bg-gray-50 flex items-center gap-2"
        >
          Assignee
          {filters.assignee.length > 0 && (
            <span className="bg-blue-100 text-blue-700 text-xs px-1.5 rounded">
              {filters.assignee.length}
            </span>
          )}
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        {openDropdown === "assignee" && (
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-[150px]">
            {mockUsers.map((user) => (
              <label
                key={user.id}
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={filters.assignee.includes(user.name)}
                  onChange={() => handleAssigneeChange(user.name)}
                  className="rounded border-gray-300"
                />
                <span className="text-sm">{user.name}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <input
          type="date"
          value={filters.dueDateFrom}
          onChange={(e) =>
            setFilters({ ...filters, dueDateFrom: e.target.value })
          }
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
          placeholder="From"
        />
        <span className="text-gray-400">to</span>
        <input
          type="date"
          value={filters.dueDateTo}
          onChange={(e) =>
            setFilters({ ...filters, dueDateTo: e.target.value })
          }
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
          placeholder="To"
        />
      </div>

      {hasActiveFilters && (
        <button
          onClick={onClearFilters}
          className="px-3 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}

export default FilterBar;
