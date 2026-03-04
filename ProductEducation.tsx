import React, { useState } from 'react';

const products = [
  {
    id: 'pads',
    name: 'Pads',
    icon: '🩹',
    description: 'Adhesive absorbent pads worn inside underwear. Best for beginners and overnight use.',
    usage: [
      'Remove backing and stick to underwear.',
      'Change every 4-6 hours or when saturated.',
      'Use overnight pads for sleeping.',
      'Dispose of in a bin, never flush.',
    ],
    safety: 'Change regularly to avoid odor and irritation. Use unscented pads if you have sensitive skin.',
    flowMatch: 'light to heavy',
  },
  {
    id: 'tampons',
    name: 'Tampons',
    icon: '🔵',
    description: 'Inserted into the vaginal canal to absorb flow internally. Great for swimming and sports.',
    usage: [
      'Wash hands before and after insertion.',
      'Use the lightest absorbency needed.',
      'Change every 4-8 hours.',
      'Never leave in for more than 8 hours (TSS risk).',
    ],
    safety: 'Risk of Toxic Shock Syndrome (TSS) if left too long. Always use lowest absorbency for your flow.',
    flowMatch: 'light to heavy',
  },
  {
    id: 'cups',
    name: 'Menstrual Cups',
    icon: '🥤',
    description: 'Reusable silicone cup inserted to collect flow. Eco-friendly and cost-effective.',
    usage: [
      'Sterilize before first use each cycle.',
      'Fold and insert, then twist to seal.',
      'Empty every 8-12 hours.',
      'Rinse with water and reinsert.',
    ],
    safety: 'Clean thoroughly between uses. Replace every 1-2 years. Not recommended for IUD users without consulting a doctor.',
    flowMatch: 'light to heavy',
  },
  {
    id: 'panties',
    name: 'Period Panties',
    icon: '👙',
    description: 'Absorbent underwear that replaces disposable products. Washable and reusable.',
    usage: [
      'Wear as regular underwear.',
      'Rinse in cold water after use.',
      'Machine wash on cold, hang dry.',
      'Replace every 1-2 years.',
    ],
    safety: 'Rinse immediately after use to prevent staining. Do not use fabric softener as it reduces absorbency.',
    flowMatch: 'light to moderate',
  },
  {
    id: 'cloth',
    name: 'Cloth Pads',
    icon: '🧣',
    description: 'Reusable fabric pads that snap or clip to underwear. Eco-friendly alternative to disposables.',
    usage: [
      'Snap or clip to underwear like a regular pad.',
      'Change every 4-6 hours.',
      'Soak in cold water after use.',
      'Wash with mild detergent and air dry.',
    ],
    safety: 'Keep a wet bag for storage when away from home. Wash thoroughly to prevent bacteria growth.',
    flowMatch: 'light to moderate',
  },
];

const ProductEducation: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);

  const product = products.find(p => p.id === selected);

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-xl font-bold text-pink-600">Product Education</h2>
      <p className="text-sm text-gray-500">Learn about menstrual products and how to use them safely.</p>

      <div className="flex flex-wrap gap-2">
        {products.map(p => (
          <button
            key={p.id}
            onClick={() => setSelected(p.id === selected ? null : p.id)}
            className={`flex items-center gap-1 px-3 py-2 rounded-full border text-sm font-medium transition ${
              selected === p.id
                ? 'bg-pink-500 text-white border-pink-500'
                : 'bg-pink-50 text-gray-700 border-pink-200 hover:bg-pink-100'
            }`}
          >
            {p.icon} {p.name}
          </button>
        ))}
      </div>

      {product && (
        <div className="bg-pink-50 border border-pink-200 rounded-2xl p-4 space-y-3">
          <h3 className="text-lg font-bold text-pink-600">{product.icon} {product.name}</h3>
          <p className="text-sm text-gray-600">{product.description}</p>

          <div>
            <p className="font-semibold text-pink-500 text-sm mb-1">How to Use:</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
              {product.usage.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-pink-500 text-sm mb-1">Safety Tips:</p>
            <p className="text-sm text-gray-600">{product.safety}</p>
          </div>

          <div className="text-xs text-pink-400 bg-pink-100 rounded-lg px-3 py-1 inline-block">
            Best for: {product.flowMatch} flow
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductEducation;