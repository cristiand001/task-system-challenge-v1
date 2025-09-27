import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "./services/api";
import { TaskList } from "./components/TaskList";
import { TaskForm } from "./components/TaskForm";
import { TaskDetail } from "./components/TaskDetail";
import {
  Task,
  CreateTaskDTO,
  UpdateTaskDTO,
  TaskStatus,
  TaskPriority,
} from "./types/task";
import { Plus, Filter, CheckCircle2, Moon, Sun } from "lucide-react";
import { useDarkMode } from "./hooks/useDarkMode";

function App() {
  const queryClient = useQueryClient();
  const { isDark, toggleDarkMode } = useDarkMode();
  const [showForm, setShowForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [parentId, setParentId] = useState<string | undefined>();
  const [filters, setFilters] = useState<{
    status?: string;
    priority?: string;
  }>({});

  // Fetch tasks
  const { data, isLoading } = useQuery({
    queryKey: ["tasks", filters],
    queryFn: () => api.getTasks(filters),
  });

  // Fetch task detail
  const { data: taskDetail } = useQuery({
    queryKey: ["task", selectedTask?.id],
    queryFn: () => api.getTask(selectedTask!.id),
    enabled: !!selectedTask,
  });

  // Create task mutation
  const createMutation = useMutation({
    mutationFn: (task: CreateTaskDTO) => api.createTask(task),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      if (parentId) {
        queryClient.invalidateQueries({ queryKey: ["task", parentId] });
      }
      setShowForm(false);
      setParentId(undefined);
    },
  });

  // Update task mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskDTO }) =>
      api.updateTask(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["task"] });
    },
  });

  // Delete task mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      setSelectedTask(null);
    },
  });

  const handleCreateTask = (data: CreateTaskDTO) => {
    createMutation.mutate({ ...data, parentId });
  };

  const handleCreateSubtask = (taskParentId: string) => {
    setParentId(taskParentId);
    setSelectedTask(null);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header with gradient */}
        <div className="mb-12 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
              <CheckCircle2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
                Task Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Organize your work efficiently
              </p>
            </div>
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-3 rounded-xl glass hover:bg-white/60 dark:hover:bg-gray-700/60 transition-all group"
            aria-label="Toggle dark mode"
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:rotate-45 transition-transform duration-300" />
            ) : (
              <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:-rotate-12 transition-transform duration-300" />
            )}
          </button>
        </div>

        {/* Filters Card */}
        <div className="glass rounded-2xl p-6 card-shadow-lg mb-8 animate-in fade-in duration-500">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium">
              <Filter className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>Filters</span>
            </div>
            <select
              value={filters.status || ""}
              onChange={(e) =>
                setFilters({ ...filters, status: e.target.value || undefined })
              }
              className="px-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-gray-100 backdrop-blur focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">All Status</option>
              {Object.values(TaskStatus).map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <select
              value={filters.priority || ""}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  priority: e.target.value || undefined,
                })
              }
              className="px-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-gray-100 backdrop-blur focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">All Priorities</option>
              {Object.values(TaskPriority).map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
            <button
              onClick={() => setFilters({})}
              className="px-4 py-2.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white/50 dark:hover:bg-gray-700/50 rounded-xl transition-all"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Create Button */}
        <div className="mb-8">
          <button
            onClick={() => {
              setParentId(undefined);
              setShowForm(true);
            }}
            className="group flex items-center gap-3 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-500 dark:to-indigo-500 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 dark:hover:from-blue-600 dark:hover:to-indigo-600 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
            <span className="font-semibold">Create Task</span>
          </button>
        </div>

        {/* Task List */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-200 dark:border-blue-900 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin"></div>
            </div>
            <p className="mt-4 text-gray-600 dark:text-gray-400 font-medium">
              Loading tasks...
            </p>
          </div>
        ) : (
          <TaskList tasks={data?.tasks || []} onSelectTask={setSelectedTask} />
        )}

        {/* Empty State */}
        {!isLoading && data?.tasks?.length === 0 && (
          <div className="glass rounded-2xl p-16 text-center card-shadow-lg">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/50 dark:to-indigo-900/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              No tasks yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Create your first task to get started with your productivity
              journey
            </p>
          </div>
        )}

        {/* Modals */}
        {showForm && (
          <TaskForm
            onSubmit={handleCreateTask}
            onClose={() => {
              setShowForm(false);
              setParentId(undefined);
            }}
            parentId={parentId}
          />
        )}

        {selectedTask && taskDetail && (
          <TaskDetail
            task={taskDetail}
            onClose={() => setSelectedTask(null)}
            onUpdate={(id, data) => updateMutation.mutate({ id, data })}
            onDelete={(id) => deleteMutation.mutate(id)}
            onCreateSubtask={handleCreateSubtask}
          />
        )}
      </div>
    </div>
  );
}

export default App;
