import { create } from 'zustand';

interface HousekeepingTask {
  id: string;
  roomNumber: string;
  type: 'checkout' | 'stayover' | 'vacant' | 'deep-clean';
  assignedTo: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'completed';
  dueTime: string;
  notes?: string;
}

interface TaskStore {
  tasks: HousekeepingTask[];
  selectedTask: HousekeepingTask | null;
  setTasks: (tasks: HousekeepingTask[]) => void;
  setSelectedTask: (task: HousekeepingTask | null) => void;
  updateTaskStatus: (taskId: string, status: HousekeepingTask['status']) => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  selectedTask: null,
  setTasks: (tasks) => set({ tasks }),
  setSelectedTask: (task) => set({ selectedTask: task }),
  updateTaskStatus: (taskId, status) => set((state) => ({
    tasks: state.tasks.map(t => t.id === taskId ? { ...t, status } : t)
  })),
}));

