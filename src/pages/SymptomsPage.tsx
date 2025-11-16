import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import SymptomSearch from '../components/SymptomSearch';
import SelectedSymptoms from '../components/SelectedSymptoms';

const SymptomsPage: React.FC = () => {
  const allSymptoms = ['Febre', 'Dor de cabeça', 'Tosse', 'Fadiga', 'Náusea'];
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const handleToggleSymptom = (name: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(name) ? prev.filter(s => s !== name) : [...prev, name]
    );
  };

  const handleRemoveSymptom = (name: string) => {
    setSelectedSymptoms(prev => prev.filter(s => s !== name));
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <SymptomSearch
        symptoms={allSymptoms}
        selectedSymptoms={selectedSymptoms}
        onToggleSymptom={handleToggleSymptom}
      />
      <SelectedSymptoms
        selectedSymptoms={selectedSymptoms}
        onRemoveSymptom={handleRemoveSymptom}
      />
    </div>
  );
};

export default SymptomsPage;
