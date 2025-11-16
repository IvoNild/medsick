import React from 'react';

interface SymptomCardProps {
  name: string;
  checked: boolean;
  onChange: () => void;
}

const SymptomCard: React.FC<SymptomCardProps> = ({ name, checked, onChange }) => {
  return (
    <div className="flex items-center justify-between p-2 border mb-2 rounded-lg border-gray-400">
      <span>{name}</span>
      <input type="checkbox" checked={checked} onChange={onChange} className='cursor-pointer w-[15px] h-[15px]'/>
    </div>
  );
};

export default SymptomCard;
