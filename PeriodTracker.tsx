import React, { useState } from 'react';

const PeriodTracker: React.FC = () => {
  const [lastPeriod, setLastPeriod] = useState('');
  const [cycleLength, setCycleLength] = useState(28);
  const [nextPeriod, setNextPeriod] = useState<string | null>(null);

  const calculateNext = () => {
    if (!lastPeriod) return;
    const date = new Date(lastPeriod);
    date.setDate(date.getDate() + cycleLength);
    setNextPeriod(date.toDateString());
  };

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-xl font-bold text-pink-600">Period Tracker</h2>

      <div>
        <label className="block text-sm text-gray-600 mb-1">Last Period Start Date</label>
        <input
          type="date"
          value={lastPeriod}
          onChange={e => setLastPeriod(e.target.value)}
          className="w-full border border-pink-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
        />
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1">Cycle Length (days)</label>
        <input
          type="number"
          value={cycleLength}
          min={21}
          max={35}
          onChange={e => setCycleLength(Number(e.target.value))}
          className="w-full border border-pink-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
        />
      </div>

      <button
        onClick={calculateNext}
        className="w-full bg-pink-500 text-white py-2 rounded-xl font-semibold hover:bg-pink-600 transition"
      >
        Calculate Next Period
      </button>

      {nextPeriod && (
        <div className="bg-pink-50 border border-pink-200 rounded-xl p-4 text-center">
          <p className="text-gray-600 text-sm">Your next period is expected on</p>
          <p className="text-pink-600 font-bold text-lg">{nextPeriod}</p>
        </div>
      )}
    </div>
  );
};

export default PeriodTracker;