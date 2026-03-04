import React, { useState } from 'react';

const emergencies = [
  {
    id: 'tss',
    title: 'Toxic Shock Syndrome (TSS)',
    icon: '⚠️',
    symptoms: [
      'Sudden high fever (over 38.9°C / 102°F)',
      'Vomiting or diarrhea',
      'Rash resembling sunburn on palms/soles',
      'Dizziness or fainting',
      'Confusion or disorientation',
    ],
    action: 'Remove tampon or menstrual cup immediately. Go to the emergency room. TSS is life-threatening and requires urgent care.',
  },
  {
    id: 'heavy',
    title: 'Abnormally Heavy Bleeding',
    icon: '🩸',
    symptoms: [
      'Soaking a pad or tampon every hour for 2+ hours',
      'Passing clots larger than a coin',
      'Bleeding for more than 7 days',
      'Feeling very weak, pale, or short of breath',
    ],
    action: 'Rest and stay hydrated. If soaking through pads hourly, seek medical attention. May indicate fibroids, hormonal issues, or other conditions.',
  },
  {
    id: 'pain',
    title: 'Severe Pelvic Pain',
    icon: '😣',
    symptoms: [
      'Debilitating cramps not relieved by painkillers',
      'Pain outside of your period',
      'Pain during or after intercourse',
      'Pain that radiates to your back or legs',
    ],
    action: 'This may indicate endometriosis, ovarian cysts, or PID. Consult a doctor. Use a heating pad for temporary relief.',
  },
  {
    id: 'missed',
    title: 'Missed Period',
    icon: '📅',
    symptoms: [
      'No period for 7+ days past expected date',
      'Missed periods for 3+ consecutive months',
      'Accompanied by unusual discharge or pain',
    ],
    action: 'Take a pregnancy test if sexually active. Stress, illness, or weight changes can delay periods. Consult a doctor if it persists.',
  },
];

const EmergencyInfo: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const item = emergencies.find(e => e.id === selected);

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-xl font-bold text-red-500">Emergency Info</h2>
      <p className="text-sm text-gray-500">Know when to seek help. Tap a topic to learn more.</p>

      <div className="grid grid-cols-1 gap-3">
        {emergencies.map(e => (
          <button
            key={e.id}
            onClick={() => setSelected(e.id === selected ? null : e.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left text-sm font-medium transition ${
              selected === e.id
                ? 'bg-red-500 text-white border-red-500'
                : 'bg-red-50 text-gray-700 border-red-200 hover:bg-red-100'
            }`}
          >
            <span className="text-xl">{e.icon}</span>
            {e.title}
          </button>
        ))}
      </div>

      {item && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 space-y-3">
          <h3 className="text-lg font-bold text-red-500">{item.icon} {item.title}</h3>
          <div>
            <p className="font-semibold text-red-400 text-sm mb-1">Warning Signs:</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
              {item.symptoms.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-red-400 text-sm mb-1">What To Do:</p>
            <p className="text-sm text-gray-600">{item.action}</p>
          </div>
          <a
            href="https://www.google.com/maps/search/hospital+near+me"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-red-500 text-white py-2 rounded-xl text-sm font-semibold hover:bg-red-600 transition"
          >
            Find Nearest Hospital
          </a>
        </div>
      )}
    </div>
  );
};

export default EmergencyInfo;