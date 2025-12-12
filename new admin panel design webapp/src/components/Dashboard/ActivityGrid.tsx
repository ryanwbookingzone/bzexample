import React from 'react';
import { Activity } from '../../types';
import { Scaling as Bowling, DoorOpen, Axe, Gamepad2, Music, Trophy } from 'lucide-react';

interface ActivityGridProps {
  activities: Activity[];
}

const ActivityGrid: React.FC<ActivityGridProps> = ({ activities }) => {
  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'bowling':
        return Bowling;
      case 'escape-room':
        return DoorOpen;
      case 'axe-throwing':
        return Axe;
      case 'arcade':
        return Gamepad2;
      case 'concert':
        return Music;
      case 'sports':
        return Trophy;
      default:
        return Bowling;
    }
  };

  const getStatusColor = (status: Activity['status']) => {
    switch (status) {
      case 'available':
        return 'bg-green-500';
      case 'in-use':
        return 'bg-blue-500';
      case 'maintenance':
        return 'bg-yellow-500';
      case 'reserved':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getActivityImage = (type: Activity['type']) => {
    switch (type) {
      case 'bowling':
        return 'https://images.pexels.com/photos/4257698/pexels-photo-4257698.jpeg';
      case 'escape-room':
        return 'https://images.pexels.com/photos/5428836/pexels-photo-5428836.jpeg';
      case 'axe-throwing':
        return 'https://images.pexels.com/photos/8989495/pexels-photo-8989495.jpeg';
      case 'arcade':
        return 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg';
      case 'concert':
        return 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg';
      case 'sports':
        return 'https://images.pexels.com/photos/3659173/pexels-photo-3659173.jpeg';
      default:
        return 'https://images.pexels.com/photos/1462935/pexels-photo-1462935.jpeg';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {activities.map((activity) => {
        const Icon = getActivityIcon(activity.type);
        const statusColor = getStatusColor(activity.status);
        const backgroundImage = getActivityImage(activity.type);

        return (
          <div
            key={activity.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 group"
          >
            <div 
              className="h-48 bg-cover bg-center relative overflow-hidden"
              style={{ backgroundImage: `url(${backgroundImage})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-medium text-white text-xl mb-1">{activity.name}</h3>
                <p className="text-gray-200 text-sm">{activity.location}</p>
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium text-white ${statusColor}`}>
                    {activity.status}
                  </div>
                </div>
                <span className="font-semibold text-blue-600">${activity.pricePerHour}/hr</span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Capacity</span>
                  <span className="font-medium text-gray-900">
                    {activity.currentOccupancy}/{activity.capacity}
                  </span>
                </div>

                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all duration-300"
                    style={{
                      width: `${(activity.currentOccupancy / activity.capacity) * 100}%`,
                    }}
                  />
                </div>

                <button className="w-full py-2 mt-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ActivityGrid;