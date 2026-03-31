'use client';

import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

interface Player {
  _id: string;
  name: string;
  role: string;
  stats: {
    runs: number;
    wickets: number;
    strikeRate: number;
  };
  basePrice: number;
  bidPrice?: number;
}

interface Team {
  userId: string;
  username: string;
  teamName: string;
  budget: number;
  players: Player[];
}

const AnalyticsDashboard = ({ teams }: { teams: Team[] }) => {
  // Calculate team strength scores
  const teamStrengthData = teams.map(team => {
    const totalRuns = team.players.reduce((sum, p) => sum + p.stats.runs, 0);
    const totalWickets = team.players.reduce((sum, p) => sum + p.stats.wickets, 0);
    const avgSR = team.players.reduce((sum, p) => sum + p.stats.strikeRate, 0) / (team.players.length || 1);
    
    // Score formula: (runs * 0.3) + (wickets * 0.5) + (strike_rate * 0.2)
    const score = (totalRuns * 0.01 * 0.3) + (totalWickets * 1 * 0.5) + (avgSR * 0.2);
    
    return {
      name: team.teamName,
      score: Math.round(score),
      runs: totalRuns,
      wickets: totalWickets,
      avgSR: Math.round(avgSR)
    };
  }).sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-12 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Team Strength Bar Chart */}
        <div className="bg-white p-8 rounded-3xl shadow-xl">
          <h3 className="text-xl font-black text-gray-800 mb-8 uppercase tracking-tight flex items-center gap-3">
             <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
             Team Strength Rankings
          </h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teamStrengthData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Performers Table */}
        <div className="bg-white p-8 rounded-3xl shadow-xl">
          <h3 className="text-xl font-black text-gray-800 mb-8 uppercase tracking-tight flex items-center gap-3">
             <div className="w-2 h-8 bg-green-500 rounded-full"></div>
             Best Value Signings
          </h3>
          <div className="space-y-4">
             {teams.flatMap(t => t.players).slice(0, 5).map((player, i) => (
                <div key={player._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white border-2 border-gray-100 rounded-full flex items-center justify-center font-bold text-gray-400">
                         {i + 1}
                      </div>
                      <div>
                         <p className="font-bold text-gray-800">{player.name}</p>
                         <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">{player.role}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="font-black text-blue-600">₹{player.basePrice} Cr</p>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Base Price</p>
                   </div>
                </div>
             ))}
          </div>
        </div>
      </div>

      {/* Comparison Radar (Optional) */}
      <div className="bg-white p-8 rounded-3xl shadow-xl">
          <h3 className="text-xl font-black text-gray-800 mb-8 uppercase tracking-tight flex items-center gap-3">
             <div className="w-2 h-8 bg-purple-600 rounded-full"></div>
             Team Attributes Comparison
          </h3>
          <div className="h-[500px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={teamStrengthData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="name" />
                <PolarRadiusAxis />
                <Radar name="Strength" dataKey="score" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
