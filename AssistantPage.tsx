import React, { useState, useRef } from 'react';

const cannedResponses: Record<string, string> = {
  cramps: 'For cramps, try a heating pad on your lower abdomen, gentle stretching, or ibuprofen. Staying hydrated and avoiding caffeine can also help.',
  bloating: 'Bloating is common before and during your period. Reduce salt intake, drink more water, and try light exercise like walking.',
  mood: 'Mood swings are caused by hormonal fluctuations. Try journaling, talking to a friend, or light meditation. You are not alone!',
  late: 'A late period can be caused by stress, diet changes, illness, or hormonal shifts. If it is more than 7 days late, consider taking a pregnancy test or consulting a doctor.',
  flow: 'Heavy flow can sometimes indicate conditions like fibroids or endometriosis. If you are soaking through a pad/tampon every hour, see a healthcare provider.',
  pms: 'PMS symptoms typically appear 1-2 weeks before your period. Calcium supplements, regular exercise, and reducing sugar can ease symptoms.',
};

const getResponse = (input: string): string => {
  const lower = input.toLowerCase();
  const keys = Object.keys(cannedResponses);
  for (let i = 0; i < keys.length; i++) {
    if (lower.includes(keys[i])) return cannedResponses[keys[i]];
  }
  return 'I am here to help with period-related questions! Try asking about cramps, bloating, mood, late periods, heavy flow, or PMS.';
};

const AssistantPage: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Hi! I am your FemCare AI assistant. Ask me anything about your period, symptoms, or menstrual health.' }
  ]);
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user' as const, text: input };
    const aiMsg = { role: 'ai' as const, text: getResponse(input) };
    setMessages(prev => [...prev, userMsg, aiMsg]);
    setInput('');
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const startVoice = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice recognition is not supported in this browser.');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };
    recognition.start();
  };

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-xl font-bold text-pink-600 mb-3">AI Health Assistant</h2>

      <div className="flex-1 overflow-y-auto space-y-3 mb-4 max-h-96">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`rounded-2xl px-4 py-2 max-w-xs text-sm shadow ${
              msg.role === 'user'
                ? 'bg-pink-500 text-white'
                : 'bg-white text-gray-700 border border-pink-100'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2">
        <button
          onClick={startVoice}
          className={`p-2 rounded-full border ${listening ? 'bg-pink-200 border-pink-400' : 'bg-white border-pink-300'}`}
          title="Voice input"
        >
          Mic
        </button>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          placeholder="Ask about cramps, mood, flow..."
          className="flex-1 border border-pink-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300"
        />
        <button
          onClick={sendMessage}
          className="bg-pink-500 text-white px-4 py-2 rounded-full text-sm hover:bg-pink-600 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default AssistantPage;
