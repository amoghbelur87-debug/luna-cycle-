import React, { useState } from 'react';

const moods = [
  { id: 'happy', label: 'Happy', icon: '😊' },
  { id: 'sad', label: 'Sad', icon: '😢' },
  { id: 'anxious', label: 'Anxious', icon: '😰' },
  { id: 'irritable', label: 'Irritable', icon: '😤' },
  { id: 'calm', label: 'Calm', icon: '😌' },
  { id: 'tired', label: 'Tired', icon: '😴' },
  { id: 'energetic', label: 'Energetic', icon: '⚡' },
  { id: 'emotional', label: 'Emotional', icon: '🥺' },
];

const moodTips: Record<string, string> = {
  happy: 'Great! Keep doing what you love. Share your positivity with others!',
  sad: 'It is okay to feel sad. Try journaling, talking to a friend, or watching your favorite show.',
  anxious: 'Try deep breathing: inhale for 4 counts, hold for 4, exhale for 4. You are safe.',
  irritable: 'Hormones can cause irritability. Take a short walk, avoid triggers, and give yourself grace.',
  calm: 'Wonderful! Use this calm energy for self-care, meditation, or creative activities.',
  tired: 'Rest is important. Take a nap if you can, eat iron-rich foods, and stay hydrated.',
  energetic: 'Channel that energy into exercise, a project, or something you enjoy!',
  emotional: 'Feeling emotional is valid. Let yourself feel it, then do something nurturing like a warm bath or comfort food.',
};

const MoodTracker: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [log, setLog] = useState<{ mood: string; time: string }[]>([]);

  const selectMood = (id: string) => {
    setSelectedMood(id);
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLog(prev => [{ mood: id, time }, ...prev.slice(0, 4)]);
  };

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-xl font-bold text-pink-600">Mood Tracker</h2>
      <p className="text-sm text-gray-500">How are you feeling right now?</p>

      <div className="grid grid-cols-4 gap-2">
        {moods.map(m => (
          <button
            key={m.id}
            onClick={() => selectMood(m.id)}
            className={`flex flex-col items-center py-2 px-1 rounded-xl border text-xs font-medium transition ${
              selectedMood === m.id
                ? 'bg-pink-500 text-white border-pink-500'
                : 'bg-pink-50 text-gray-700 border-pink-200 hover:bg-pink-100'
            }`}
          >
            <span className="text-2xl">{m.icon}</span>
            {m.label}
          </button>
        ))}
      </div>

      {selectedMood && (
        <div className="bg-pink-50 border border-pink-200 rounded-xl p-4">
          <p className="font-semibold text-pink-600 mb-1">
            {moods.find(m => m.id === selectedMood)?.icon} Feeling {selectedMood}
          </p>
          <p className="text-sm text-gray-600">{moodTips[selectedMood]}</p>
        </div>
      )}

      {log.length > 0 && (
        <div>
          <p className="text-xs text-gray-400 font-semibold uppercase mb-2">Today's Log</p>
          <div className="space-y-1">
            {log.map((entry, i) => (
              <div key={i} className="flex justify-between text-sm text-gray-500 bg-pink-50 rounded-lg px-3 py-1">
                <span>{moods.find(m => m.id === entry.mood)?.icon} {entry.mood}</span>
                <span>{entry.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MoodTracker;