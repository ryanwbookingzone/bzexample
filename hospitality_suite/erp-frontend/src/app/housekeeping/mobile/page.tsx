'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle, AlertCircle, Home, User, Clock, ChevronRight } from 'lucide-react';
import { frappeClient } from '@/lib/api/frappe';

interface Task {
  room_number: string;
  room_type: string;
  floor: number;
  status: string;
  housekeeping_status: string;
  priority: 'High' | 'Medium' | 'Low';
}

export default function MobileHousekeepingPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [userName] = useState('Maria Garcia'); // TODO: Get from auth

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const rooms = await frappeClient.getList('Hotel Room', {
        filters: [
          ['housekeeping_status', 'in', ['Vacant Dirty', 'Occupied Dirty', 'Inspection']]
        ],
        fields: ['room_number', 'room_type', 'floor', 'status', 'housekeeping_status'],
        orderBy: 'floor asc, room_number asc'
      });

      const tasksWithPriority = rooms.map(room => ({
        ...room,
        priority: getPriority(room.housekeeping_status, room.status)
      }));

      setTasks(tasksWithPriority);
      
      // Auto-select first high priority task
      const firstHighPriority = tasksWithPriority.find(t => t.priority === 'High');
      if (firstHighPriority) {
        setCurrentTask(firstHighPriority);
      }
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPriority = (housekeepingStatus: string, roomStatus: string): 'High' | 'Medium' | 'Low' => {
    if (roomStatus === 'Occupied' && housekeepingStatus === 'Occupied Dirty') return 'High';
    if (housekeepingStatus.includes('Dirty')) return 'High';
    if (housekeepingStatus === 'Inspection') return 'Medium';
    return 'Low';
  };

  const handleStartCleaning = async (room: Task) => {
    try {
      await frappeClient.call('hotel.api.update_housekeeping_status', {
        room_number: room.room_number,
        status: 'Inspection'
      });
      
      setCurrentTask({ ...room, housekeeping_status: 'Inspection' });
      await loadTasks();
    } catch (error) {
      console.error('Error starting cleaning:', error);
      alert('Error updating status');
    }
  };

  const handleMarkClean = async (room: Task) => {
    try {
      const newStatus = room.status === 'Available' ? 'Vacant Clean' : 'Occupied Clean';
      
      await frappeClient.call('hotel.api.update_housekeeping_status', {
        room_number: room.room_number,
        status: newStatus
      });
      
      alert(`✅ Room ${room.room_number} marked as clean!`);
      
      setCurrentTask(null);
      await loadTasks();
    } catch (error) {
      console.error('Error marking clean:', error);
      alert('Error updating status');
    }
  };

  const getPriorityColor = (priority: string) => {
    if (priority === 'High') return 'bg-red-500';
    if (priority === 'Medium') return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getPriorityBadge = (priority: string) => {
    if (priority === 'High') return 'bg-red-100 text-red-700';
    if (priority === 'Medium') return 'bg-yellow-100 text-yellow-700';
    return 'bg-green-100 text-green-700';
  };

  const stats = {
    pending: tasks.filter(t => t.housekeeping_status.includes('Dirty')).length,
    inProgress: tasks.filter(t => t.housekeeping_status === 'Inspection').length,
    high: tasks.filter(t => t.priority === 'High').length
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-purple-600 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-6 pb-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-purple-200 text-sm mb-1">Housekeeper</div>
            <h1 className="text-2xl font-bold">{userName}</h1>
          </div>
          <User className="w-12 h-12 bg-white/20 rounded-full p-2" />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/20 backdrop-blur rounded-xl p-4 text-center">
            <div className="text-3xl font-bold mb-1">{stats.pending}</div>
            <div className="text-xs text-purple-100">Pending</div>
          </div>
          <div className="bg-white/20 backdrop-blur rounded-xl p-4 text-center">
            <div className="text-3xl font-bold mb-1">{stats.inProgress}</div>
            <div className="text-xs text-purple-100">In Progress</div>
          </div>
          <div className="bg-white/20 backdrop-blur rounded-xl p-4 text-center">
            <div className="text-3xl font-bold mb-1 text-red-200">{stats.high}</div>
            <div className="text-xs text-purple-100">Urgent</div>
          </div>
        </div>
      </div>

      {/* Current Task */}
      {currentTask && (
        <div className="-mt-4 mx-4 mb-6">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-6 h-6 text-purple-600" />
                <h2 className="text-lg font-bold text-gray-900">Current Room</h2>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${getPriorityBadge(currentTask.priority)}`}>
                {currentTask.priority} Priority
              </span>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 mb-6">
              <div className="text-center mb-4">
                <Home className="w-12 h-12 text-purple-600 mx-auto mb-2" />
                <div className="text-5xl font-bold text-gray-900 mb-1">{currentTask.room_number}</div>
                <div className="text-sm text-gray-600">{currentTask.room_type}</div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white rounded-lg p-3">
                  <div className="text-gray-500 text-xs mb-1">Floor</div>
                  <div className="font-semibold text-gray-900">{currentTask.floor}</div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-gray-500 text-xs mb-1">Status</div>
                  <div className="font-semibold text-gray-900">{currentTask.status}</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              {currentTask.housekeeping_status.includes('Dirty') && (
                <button
                  onClick={() => handleStartCleaning(currentTask)}
                  className="w-full py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-xl font-bold text-lg hover:from-yellow-600 hover:to-yellow-700 transition-all shadow-lg flex items-center justify-center space-x-2"
                >
                  <Clock size={24} />
                  <span>Start Cleaning</span>
                </button>
              )}

              {currentTask.housekeeping_status === 'Inspection' && (
                <button
                  onClick={() => handleMarkClean(currentTask)}
                  className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-bold text-lg hover:from-green-600 hover:to-green-700 transition-all shadow-lg flex items-center justify-center space-x-2"
                >
                  <CheckCircle size={24} />
                  <span>Mark as Clean</span>
                </button>
              )}

              <button
                onClick={() => setCurrentTask(null)}
                className="w-full py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
              >
                View All Tasks
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Task List */}
      {!currentTask && (
        <div className="px-4">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Your Tasks ({tasks.length})</h3>
          
          {tasks.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">All Done! 🎉</h3>
              <p className="text-gray-600">No cleaning tasks at the moment</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.map((task) => (
                <button
                  key={task.room_number}
                  onClick={() => setCurrentTask(task)}
                  className="w-full bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-shadow text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-3 rounded-full ${getPriorityColor(task.priority)}`}></div>
                      
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-xl font-bold text-gray-900">{task.room_number}</span>
                          <span className="text-xs text-gray-500">Floor {task.floor}</span>
                        </div>
                        <div className="text-sm text-gray-600">{task.room_type}</div>
                        <div className="text-xs text-gray-500 mt-1">{task.housekeeping_status}</div>
                      </div>
                    </div>

                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Bottom Padding */}
      <div className="h-24"></div>
    </div>
  );
}

