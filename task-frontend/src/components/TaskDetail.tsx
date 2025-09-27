import { Task, TaskStatus, TaskPriority, UpdateTaskDTO } from "../types/task";
import { X, Trash2, Plus, Edit2 } from "lucide-react";
import { useState } from "react";

interface TaskDetailProps {
  task: Task;
  onClose: () => void;
  onUpdate: (id: string, data: UpdateTaskDTO) => void;
  onDelete: (id: string) => void;
  onCreateSubtask: (parentId: string) => void;
}

export const TaskDetail = ({
  task,
  onClose,
  onUpdate,
  onDelete,
  onCreateSubtask,
}: TaskDetailProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<UpdateTaskDTO>({
    title: task.title,
    description: task.description,
    priority: task.priority,
    status: task.status,
    estimate: task.estimate,
  });

  const handleUpdate = () => {
    onUpdate(task.id, editData);
    setIsEditing(false);
  };

  const renderSubtasks = (subtasks: Task[], level = 0) => {
    if (subtasks.length === 0) return null;

    return (
      <div
        className={`mt-2 ${
          level > 0
            ? "ml-6 border-l-2 border-gray-200 dark:border-gray-700 pl-4"
            : ""
        }`}
      >
        {subtasks.map((subtask) => (
          <div key={subtask.id} className="mb-2">
            <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <div className="flex justify-between items-start gap-3">
                <div className="flex-1">
                  <h4 className="font-medium text-sm text-gray-900 dark:text-gray-100">
                    {subtask.title}
                  </h4>
                  <div className="flex gap-2 mt-2 items-center">
                    <select
                      value={subtask.status}
                      onChange={(e) =>
                        onUpdate(subtask.id, {
                          status: e.target.value as TaskStatus,
                        })
                      }
                      className="text-xs px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {Object.values(TaskStatus).map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                    {subtask.estimate && (
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {subtask.estimate}h
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => onDelete(subtask.id)}
                  className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 p-1 transition-colors"
                  title="Delete subtask"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            {renderSubtasks(subtask.subtasks, level + 1)}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="glass dark:bg-gray-800/90 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 glass dark:bg-gray-800/95 border-b border-gray-200 dark:border-gray-700 p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              {isEditing ? (
                <input
                  value={editData.title}
                  onChange={(e) =>
                    setEditData({ ...editData, title: e.target.value })
                  }
                  className="text-xl font-semibold w-full border-b-2 border-blue-500 bg-transparent text-gray-900 dark:text-gray-100 focus:outline-none"
                />
              ) : (
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  {task.title}
                </h2>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 ml-4 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Description
            </label>
            {isEditing ? (
              <textarea
                value={editData.description || ""}
                onChange={(e) =>
                  setEditData({ ...editData, description: e.target.value })
                }
                className="mt-1 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                rows={3}
              />
            ) : (
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                {task.description || "No description"}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Status
              </label>
              {isEditing ? (
                <select
                  value={editData.status}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      status: e.target.value as TaskStatus,
                    })
                  }
                  className="mt-1 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  {Object.values(TaskStatus).map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              ) : (
                <p className="mt-1 text-gray-900 dark:text-gray-100">
                  {task.status}
                </p>
              )}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Priority
              </label>
              {isEditing ? (
                <select
                  value={editData.priority || ""}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      priority: e.target.value as TaskPriority,
                    })
                  }
                  className="mt-1 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  <option value="">None</option>
                  {Object.values(TaskPriority).map((priority) => (
                    <option key={priority} value={priority}>
                      {priority}
                    </option>
                  ))}
                </select>
              ) : (
                <p className="mt-1 text-gray-900 dark:text-gray-100">
                  {task.priority || "None"}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Estimate (hours)
            </label>
            {isEditing ? (
              <input
                type="number"
                value={editData.estimate || ""}
                onChange={(e) =>
                  setEditData({ ...editData, estimate: Number(e.target.value) })
                }
                className="mt-1 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            ) : (
              <p className="mt-1 text-gray-900 dark:text-gray-100">
                {task.estimate || "Not set"}
              </p>
            )}
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Estimates Summary
            </h3>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Pending
                </p>
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {task.estimates.pending}h
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  In Progress
                </p>
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {task.estimates.inProgress}h
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Completed
                </p>
                <p className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">
                  {task.estimates.total -
                    task.estimates.pending -
                    task.estimates.inProgress}
                  h
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Total
                </p>
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {task.estimates.total}h
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Subtasks ({task.subtasks.length})
              </h3>
              <button
                onClick={() => onCreateSubtask(task.id)}
                className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Subtask
              </button>
            </div>
            {renderSubtasks(task.subtasks)}
          </div>

          <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
            <p>Created: {new Date(task.createdAt).toLocaleString()}</p>
            <p>Updated: {new Date(task.updatedAt).toLocaleString()}</p>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            {isEditing ? (
              <>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdate}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all"
                >
                  Save Changes
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onDelete(task.id)}
                  className="px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 flex items-center justify-center gap-2 transition-all"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit Task
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
