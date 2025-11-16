import React, { useState } from 'react';
import SymptomCard from './SymptomCard';

interface SymptomSearchProps {
  symptoms: string[];
  selectedSymptoms: string[];
  onToggleSymptom: (name: string) => void;
}

const SymptomSearch: React.FC<SymptomSearchProps> = ({ symptoms, selectedSymptoms, onToggleSymptom }) => {
  const [search, setSearch] = useState('');

  const filteredSymptoms = symptoms.filter(s =>
    s.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-1/2 p-4 px-12">
      <input
        type="text"
        placeholder="Pesquisar sintomas..."
        className="w-full p-2 border rounded mb-4"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="flex flex-col">
        {filteredSymptoms.map(symptom => (
          <SymptomCard
            key={symptom}
            name={symptom}
            checked={selectedSymptoms.includes(symptom)}
            onChange={() => onToggleSymptom(symptom)}
          />
        ))}
      </div>
    </div>
  );
};

export default SymptomSearch;
