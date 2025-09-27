import { Task, TaskStatus, TaskPriority } from "../types/task";
import { CheckCircle2, Clock, Play, XCircle, Circle } from "lucide-react";

interface TaskListProps {
  tasks: Task[];
  onSelectTask: (task: Task) => void;
}

const statusIcons = {
  [TaskStatus.BACKLOG]: <Circle className="w-4 h-4 text-gray-400" />,
  [TaskStatus.UNSTARTED]: <Circle className="w-4 h-4 text-blue-400" />,
  [TaskStatus.STARTED]: <Play className="w-4 h-4 text-yellow-500" />,
  [TaskStatus.COMPLETED]: <CheckCircle2 className="w-4 h-4 text-green-500" />,
  [TaskStatus.CANCELED]: <XCircle className="w-4 h-4 text-red-500" />,
};

const priorityColors = {
  [TaskPriority.LOW]: "bg-gray-100 text-gray-800",
  [TaskPriority.MEDIUM]: "bg-blue-100 text-blue-800",
  [TaskPriority.HIGH]: "bg-orange-100 text-orange-800",
  [TaskPriority.URGENT]: "bg-red-100 text-red-800",
};

export const TaskList = ({ tasks, onSelectTask }: TaskListProps) => {
  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <div
          key={task.id}
          onClick={() => onSelectTask(task)}
          className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow cursor-pointer border border-gray-200"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3 flex-1">
              <div className="mt-1">{statusIcons[task.status]}</div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{task.title}</h3>
                {task.description && (
                  <p className="text-sm text-gray-500 mt-1">
                    {task.description}
                  </p>
                )}
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs text-gray-500">{task.status}</span>
                  {task.priority && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${
                        priorityColors[task.priority]
                      }`}
                    >
                      {task.priority}
                    </span>
                  )}
                  {task.estimate && (
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {task.estimate}h
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Estimates */}
          {task.estimates.total > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="flex gap-4 text-xs">
                <div>
                  <span className="text-gray-500">Pending:</span>
                  <span className="ml-1 font-medium">
                    {task.estimates.pending}h
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">In Progress:</span>
                  <span className="ml-1 font-medium">
                    {task.estimates.inProgress}h
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Total:</span>
                  <span className="ml-1 font-medium">
                    {task.estimates.total}h
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
