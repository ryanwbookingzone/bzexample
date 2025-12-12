'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle, Clock, AlertCircle, User, Home, RefreshCw } from 'lucide-react';
import { frappeClient } from '@/lib/api/frappe';

interface HousekeepingTask {
  room_number: string;
  room_type: string;
  floor: number;
  status: string;
  housekeeping_status: string;
  priority: 'High' | 'Medium' | 'Low';
  assignee?: string;
  notes?: string;
}

export default function HousekeepingPage() {
  const [tasks, setTasks] = useState<HousekeepingTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedTask, setSelectedTask] = useState<HousekeepingTask | null>(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const rooms = await frappeClient.getList('Hotel Room', {
        fields: ['room_number', 'room_type', 'floor', 'status', 'housekeeping_status'],
        orderBy: 'floor asc, room_number asc'
      });

      const tasksWithPriority = rooms.map(room => ({
        ...room,
        priority: getPriority(room.housekeeping_status, room.status),
        assignee: undefined,
        notes: undefined
      }));

      setTasks(tasksWithPriority);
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

  const getStatusColor = (status: string) => {
    if (status.includes('Clean')) return 'text-green-600 bg-green-50';
    if (status.includes('Dirty')) return 'text-red-600 bg-red-50';
    if (status === 'Inspection') return 'text-yellow-600 bg-yellow-50';
    return 'text-gray-600 bg-gray-50';
  };

  const getPriorityColor = (priority: string) => {
    if (priority === 'High') return 'bg-red-500';
    if (priority === 'Medium') return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const handleStatusUpdate = async (roomNumber: string, newStatus: string) => {
    try {
      await frappeClient.call('hotel.api.update_housekeeping_status', {
        room_number: roomNumber,
        status: newStatus
      });
      
      await loadTasks();
      setSelectedTask(null);
      
      alert(`✅ Room ${roomNumber} marked as ${newStatus}`);
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating room status');
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filterStatus === 'all') return true;
    if (filterStatus === 'dirty') return task.housekeeping_status.includes('Dirty');
    if (filterStatus === 'clean') return task.housekeeping_status.includes('Clean');
    if (filterStatus === 'inspection') return task.housekeeping_status === 'Inspection';
    return true;
  });

  const stats = {
    total: tasks.length,
    dirty: tasks.filter(t => t.housekeeping_status.includes('Dirty')).length,
    clean: tasks.filter(t => t.housekeeping_status.includes('Clean')).length,
    inspection: tasks.filter(t => t.housekeeping_status === 'Inspection').length,
    high: tasks.filter(t => t.priority === 'High').length
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
              <Sparkles className="w-8 h-8 mr-3 text-purple-600" />
              Housekeeping Dashboard
            </h1>
            <p className="text-gray-600">Room cleaning status and task management</p>
          </div>
          <button
            onClick={loadTasks}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm font-medium">Total Rooms</span>
              <Home className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm font-medium">Needs Cleaning</span>
              <AlertCircle className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-red-600">{stats.dirty}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm font-medium">Clean</span>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-green-600">{stats.clean}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm font-medium">Inspection</span>
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="text-3xl font-bold text-yellow-600">{stats.inspection}</div>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl shadow-sm p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-purple-100 text-sm font-medium">High Priority</span>
              <AlertCircle className="w-5 h-5 text-purple-200" />
            </div>
            <div className="text-3xl font-bold">{stats.high}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">Filter:</span>
          
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === 'all'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({tasks.length})
          </button>

          <button
            onClick={() => setFilterStatus('dirty')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === 'dirty'
                ? 'bg-red-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Needs Cleaning ({stats.dirty})
          </button>

          <button
            onClick={() => setFilterStatus('clean')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === 'clean'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Clean ({stats.clean})
          </button>

          <button
            onClick={() => setFilterStatus('inspection')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === 'inspection'
                ? 'bg-yellow-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Inspection ({stats.inspection})
          </button>
        </div>

        {/* Task List */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Floor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cleaning Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTasks.map((task) => (
                <tr key={task.room_number} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`w-3 h-3 rounded-full ${getPriorityColor(task.priority)}`}></div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Home className="w-4 h-4 mr-2 text-gray-400" />
                      <span className="text-sm font-bold text-gray-900">{task.room_number}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{task.room_type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{task.floor}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      task.status === 'Available' ? 'bg-green-100 text-green-700' :
                      task.status === 'Occupied' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(task.housekeeping_status)}`}>
                      {task.housekeeping_status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex space-x-2">
                      {task.housekeeping_status.includes('Dirty') && (
                        <button
                          onClick={() => handleStatusUpdate(task.room_number, 'Inspection')}
                          className="px-3 py-1 bg-yellow-600 text-white rounded-lg text-xs font-medium hover:bg-yellow-700 transition-colors"
                        >
                          Start Cleaning
                        </button>
                      )}
                      {task.housekeeping_status === 'Inspection' && (
                        <button
                          onClick={() => handleStatusUpdate(task.room_number, task.status === 'Available' ? 'Vacant Clean' : 'Occupied Clean')}
                          className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 transition-colors"
                        >
                          Mark Clean
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
          <h3 className="font-semibold text-gray-900 mb-4">Priority Legend</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-700">High - Occupied dirty rooms (urgent)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-gray-700">Medium - Needs inspection</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-700">Low - Already clean</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
