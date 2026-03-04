import React, { useState } from 'react';

const symptoms = [
  { id: 'cramps', label: 'Cramps', icon: '😣' },
  { id: 'headache', label: 'Headache', icon: '🤕' },
  { id: 'bloating', label: 'Bloating', icon: '😮' },
  { id: 'fatigue', label: 'Fatigue', icon: '😴' },
  { id: 'nausea', label: 'Nausea', icon: '🤢' },
  { id: 'backpain', label: 'Back Pain', icon: '🦴' },
  { id: 'acne', label: 'Acne', icon: '😔' },
  { id: 'insomnia', label: 'Insomnia', icon: '🌙' },
];

const advice: Record<string, string> = {
  cramps: 'Apply a heating pad to your lower abdomen. Try ibuprofen or naproxen. Gentle yoga stretches can also relieve cramps.',
  headache: 'Stay hydrated, rest in a dark room, and try a cold compress. Hormonal headaches often ease after your period starts.',
  bloating: 'Reduce salt and processed food intake. Drink plenty of water and try light exercise like walking.',
  fatigue: 'Iron-rich foods like spinach and lentils can help. Rest when needed and avoid excessive caffeine.',
  nausea: 'Eat small, frequent meals. Ginger tea or ginger candies can help. Avoid greasy or spicy foods.',
  backpain: 'Try a warm compress on your lower back. Gentle stretching and over-the-counter pain relievers can provide relief.',
  acne: 'Keep skin clean and moisturized. Avoid touching your face. Hormonal acne often clears after your period ends.',
  insomnia: 'Maintain a consistent sleep schedule. Avoid screens before bed. Chamomile tea or magnesium supplements may help.',
};

const SymptomAnalyzer: React.FC = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const [showAdvice, setShowAdvice] = useState(false);

  const toggle = (id: string) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
    setShowAdvice(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-xl font-bold text-pink-600">Symptom Analyzer</h2>
      <p className="text-sm text-gray-500">Select your symptoms to get personalized advice:</p>

      <div className="grid grid-cols-2 gap-3">
        {symptoms.map(s => (
          <button
            key={s.id}
            onClick={() => toggle(s.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition ${
              selected.includes(s.id)
                ? 'bg-pink-500 text-white border-pink-500'
                : 'bg-pink-50 text-gray-700 border-pink-200 hover:bg-pink-100'
            }`}
          >
            <span>{s.icon}</span> {s.label}
          </button>
        ))}
      </div>

      {selected.length > 0 && (
        <button
          onClick={() => setShowAdvice(true)}
          className="w-full bg-pink-500 text-white py-2 rounded-xl font-semibold hover:bg-pink-600 transition"
        >
          Get Advice
        </button>
      )}

      {showAdvice && selected.length > 0 && (
        <div className="space-y-3">
          {selected.map(id => (
            <div key={id} className="bg-pink-50 border border-pink-200 rounded-xl p-3">
              <p className="font-semibold text-pink-600 capitalize mb-1">
                {symptoms.find(s => s.id === id)?.icon} {id}
              </p>
              <p className="text-sm text-gray-600">{advice[id]}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SymptomAnalyzer;