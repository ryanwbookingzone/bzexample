import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/shared/lib/api-client';
import { useTaskStore } from '../store/task-store';

// Mock data for demo
const mockTasks = [
  {
    id: '1',
    roomNumber: '101',
    type: 'checkout' as const,
    assignedTo: 'Maria Garcia',
    priority: 'high' as const,
    status: 'pending' as const,
    dueTime: new Date(Date.now() + 3600000).toISOString(),
    notes: 'Guest checked out at 11 AM'
  },
  {
    id: '2',
    roomNumber: '205',
    type: 'stayover' as const,
    assignedTo: 'John Smith',
    priority: 'medium' as const,
    status: 'in-progress' as const,
    dueTime: new Date(Date.now() + 7200000).toISOString()
  },
  {
    id: '3',
    roomNumber: '312',
    type: 'vacant' as const,
    assignedTo: 'Lisa Chen',
    priority: 'low' as const,
    status: 'completed' as const,
    dueTime: new Date(Date.now() - 1800000).toISOString()
  },
  {
    id: '4',
    roomNumber: '108',
    type: 'deep-clean' as const,
    assignedTo: 'Maria Garcia',
    priority: 'high' as const,
    status: 'pending' as const,
    dueTime: new Date(Date.now() + 10800000).toISOString(),
    notes: 'Full deep clean required'
  },
];

export function useHousekeepingTasks() {
  const setTasks = useTaskStore((state) => state.setTasks);

  const query = useQuery({
    queryKey: ['housekeeping-tasks'],
    queryFn: async () => {
      // TODO: Replace with real API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setTasks(mockTasks);
      return mockTasks;
    },
  });

  return {
    tasks: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
  };
}

export function useUpdateTaskStatus() {
  const queryClient = useQueryClient();
  const updateTaskStatus = useTaskStore((state) => state.updateTaskStatus);

  return useMutation({
    mutationFn: async ({ taskId, status }: { taskId: string; status: string }) => {
      // TODO: Replace with real API call
      await new Promise(resolve => setTimeout(resolve, 300));
      updateTaskStatus(taskId, status as any);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['housekeeping-tasks'] });
    },
  });
}

