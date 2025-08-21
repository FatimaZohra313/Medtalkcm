import React from 'react';
import { 
  Users, 
  FileText, 
  Calendar, 
  TrendingUp,
  Eye,
  MessageSquare,
  Heart,
  Activity
} from 'lucide-react';

const stats = [
  {
    title: 'Total Articles',
    value: '156',
    change: '+12%',
    changeType: 'positive' as const,
    icon: FileText,
    color: 'blue'
  },
  {
    title: 'Active Doctors',
    value: '24',
    change: '+3',
    changeType: 'positive' as const,
    icon: Users,
    color: 'green'
  },
  {
    title: 'Appointments Today',
    value: '18',
    change: '+5',
    changeType: 'positive' as const,
    icon: Calendar,
    color: 'purple'
  },
  {
    title: 'Page Views',
    value: '12.5K',
    change: '+8.2%',
    changeType: 'positive' as const,
    icon: Eye,
    color: 'orange'
  }
];

const recentActivity = [
  {
    id: 1,
    type: 'article',
    title: 'New article published: "Heart Health Tips"',
    time: '2 hours ago',
    icon: FileText
  },
  {
    id: 2,
    type: 'appointment',
    title: 'New appointment booked with Dr. Smith',
    time: '4 hours ago',
    icon: Calendar
  },
  {
    id: 3,
    type: 'doctor',
    title: 'Dr. Johnson updated profile',
    time: '6 hours ago',
    icon: Users
  },
  {
    id: 4,
    type: 'comment',
    title: 'New comment on "Diabetes Management"',
    time: '8 hours ago',
    icon: MessageSquare
  }
];

export const Dashboard: React.FC = () => {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with MedTalk today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-500 text-blue-600 bg-blue-50',
            green: 'bg-green-500 text-green-600 bg-green-50',
            purple: 'bg-purple-500 text-purple-600 bg-purple-50',
            orange: 'bg-orange-500 text-orange-600 bg-orange-50'
          };
          
          return (
            <div key={stat.title} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg ${colorClasses[stat.color].split(' ')[2]} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${colorClasses[stat.color].split(' ')[1]}`} />
                </div>
                <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                  stat.changeType === 'positive' ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'
                }`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-gray-600 text-sm">{stat.title}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
            <Activity className="w-5 h-5 text-gray-500" />
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 font-medium">{activity.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
            <TrendingUp className="w-5 h-5 text-gray-500" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors group">
              <FileText className="w-8 h-8 text-gray-400 group-hover:text-blue-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700 group-hover:text-blue-700">New Article</p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors group">
              <Users className="w-8 h-8 text-gray-400 group-hover:text-green-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700 group-hover:text-green-700">Add Doctor</p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors group">
              <Heart className="w-8 h-8 text-gray-400 group-hover:text-purple-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700 group-hover:text-purple-700">New Service</p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors group">
              <Calendar className="w-8 h-8 text-gray-400 group-hover:text-orange-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-700 group-hover:text-orange-700">View Calendar</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};