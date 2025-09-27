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
import { Plus, Filter } from "lucide-react";

function App() {
  const queryClient = useQueryClient();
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
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Task Management</h1>
          <p className="text-gray-500 mt-1">
            Manage your tasks and subtasks efficiently
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <div className="flex items-center gap-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={filters.status || ""}
              onChange={(e) =>
                setFilters({ ...filters, status: e.target.value || undefined })
              }
              className="px-3 py-2 border border-gray-300 rounded-md"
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
              className="px-3 py-2 border border-gray-300 rounded-md"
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
              className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Create Button */}
        <div className="mb-6">
          <button
            onClick={() => {
              setParentId(undefined);
              setShowForm(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-5 h-5" />
            Create Task
          </button>
        </div>

        {/* Task List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
            <p className="mt-2 text-gray-500">Loading tasks...</p>
          </div>
        ) : (
          <TaskList tasks={data?.tasks || []} onSelectTask={setSelectedTask} />
        )}

        {/* Empty State */}
        {!isLoading && data?.tasks?.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500">
              No tasks found. Create your first task!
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
