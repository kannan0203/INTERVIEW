import React from 'react';
import { FiAward } from 'react-icons/fi';

const LeaderboardTable = ({ leaderboard }) => {
  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <FiAward /> Top Performers
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="text-left py-3 px-4 font-semibold">Rank</th>
              <th className="text-left py-3 px-4 font-semibold">Name</th>
              <th className="text-center py-3 px-4 font-semibold">Interviews</th>
              <th className="text-center py-3 px-4 font-semibold">Avg Score</th>
              <th className="text-right py-3 px-4 font-semibold">Total Score</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard?.map((user, idx) => (
              <tr key={user._id} className="border-b hover:bg-gray-100 transition">
                <td className="py-3 px-4">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-purple-600 text-white font-bold">
                    {idx + 1}
                  </span>
                </td>
                <td className="py-3 px-4">{user.name}</td>
                <td className="py-3 px-4 text-center">{user.totalInterviews}</td>
                <td className="py-3 px-4 text-center font-semibold">{user.averageScore}%</td>
                <td className="py-3 px-4 text-right font-bold text-lg">{user.totalScore}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaderboardTable;
