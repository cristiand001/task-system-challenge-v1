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
          level > 0 ? "ml-6 border-l-2 border-gray-200 pl-4" : ""
        }`}
      >
        {subtasks.map((subtask) => (
          <div key={subtask.id} className="mb-2">
            <div className="bg-gray-50 p-3 rounded hover:bg-gray-100 transition-colors">
              <div className="flex justify-between items-start gap-3">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{subtask.title}</h4>
                  <div className="flex gap-2 mt-2 items-center">
                    <select
                      value={subtask.status}
                      onChange={(e) =>
                        onUpdate(subtask.id, {
                          status: e.target.value as TaskStatus,
                        })
                      }
                      className="text-xs px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {Object.values(TaskStatus).map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                    {subtask.estimate && (
                      <span className="text-xs text-gray-500">
                        {subtask.estimate}h
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => onDelete(subtask.id)}
                  className="text-red-500 hover:text-red-700 p-1"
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              {isEditing ? (
                <input
                  value={editData.title}
                  onChange={(e) =>
                    setEditData({ ...editData, title: e.target.value })
                  }
                  className="text-xl font-semibold w-full border-b-2 border-blue-500 focus:outline-none"
                />
              ) : (
                <h2 className="text-xl font-semibold">{task.title}</h2>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 ml-4"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Description
            </label>
            {isEditing ? (
              <textarea
                value={editData.description || ""}
                onChange={(e) =>
                  setEditData({ ...editData, description: e.target.value })
                }
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
                rows={3}
              />
            ) : (
              <p className="mt-1 text-gray-600">
                {task.description || "No description"}
              </p>
            )}
          </div>

          {/* Status & Priority */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">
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
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  {Object.values(TaskStatus).map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              ) : (
                <p className="mt-1 text-gray-900">{task.status}</p>
              )}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">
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
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">None</option>
                  {Object.values(TaskPriority).map((priority) => (
                    <option key={priority} value={priority}>
                      {priority}
                    </option>
                  ))}
                </select>
              ) : (
                <p className="mt-1 text-gray-900">{task.priority || "None"}</p>
              )}
            </div>
          </div>

          {/* Estimate */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Estimate (hours)
            </label>
            {isEditing ? (
              <input
                type="number"
                value={editData.estimate || ""}
                onChange={(e) =>
                  setEditData({ ...editData, estimate: Number(e.target.value) })
                }
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            ) : (
              <p className="mt-1 text-gray-900">{task.estimate || "Not set"}</p>
            )}
          </div>

          {/* Estimates Summary */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-gray-700 mb-2">
              Estimates Summary
            </h3>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-gray-500">Pending</p>
                <p className="text-lg font-semibold">
                  {task.estimates.pending}h
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">In Progress</p>
                <p className="text-lg font-semibold">
                  {task.estimates.inProgress}h
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Completed</p>
                <p className="text-lg font-semibold text-green-600">
                  {task.estimates.total -
                    task.estimates.pending -
                    task.estimates.inProgress}
                  h
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Total</p>
                <p className="text-lg font-semibold">{task.estimates.total}h</p>
              </div>
            </div>
          </div>

          {/* Subtasks */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-medium text-gray-700">
                Subtasks ({task.subtasks.length})
              </h3>
              <button
                onClick={() => onCreateSubtask(task.id)}
                className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                Add Subtask
              </button>
            </div>
            {renderSubtasks(task.subtasks)}
          </div>

          {/* Dates */}
          <div className="text-xs text-gray-500 space-y-1">
            <p>Created: {new Date(task.createdAt).toLocaleString()}</p>
            <p>Updated: {new Date(task.updatedAt).toLocaleString()}</p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            {isEditing ? (
              <>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdate}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Save Changes
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onDelete(task.id)}
                  className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-md flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center justify-center gap-2"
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
