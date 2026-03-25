type ViewType = "kanban" | "list" | "timeline";

interface ViewSwitcherProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

function ViewSwitcher({ currentView, onViewChange }: ViewSwitcherProps) {
  const views: { key: ViewType; label: string }[] = [
    { key: "kanban", label: "Kanban" },
    { key: "list", label: "List" },
    { key: "timeline", label: "Timeline" },
  ];

  return (
    <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
      {views.map((view) => (
        <button
          key={view.key}
          onClick={() => onViewChange(view.key)}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
            currentView === view.key
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          {view.label}
        </button>
      ))}
    </div>
  );
}

export default ViewSwitcher;
