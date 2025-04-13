import React, { useState } from 'react';
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';
import {
  DropdownContainer,
  DropdownButton,
  DropdownList,
  DropdownItem,
} from './AdType.styled';

interface Option {
  value: string;
  label: string;
}

interface AdTypeProps {
  options: Option[];
  selectedValue?: string;
  onSelect: (value: string) => void;
  placeholder?: string;
}

const AdType: React.FC<AdTypeProps> = ({
  options,
  selectedValue,
  onSelect,
  placeholder = '선택하세요',
}) => {
  const [$isOpen, setIsOpen] = useState(false);

  const handleSelect = (value: string) => {
    onSelect(value);
    setIsOpen(false);
  };

  const selectedLabel = options.find(option => option.value === selectedValue)?.label || placeholder;
  const buttonStyle = {
    color: selectedValue ? '#333' : '#B7B7B7',
  };

  return (
    <DropdownContainer>
      <DropdownButton 
        onClick={() => setIsOpen(!$isOpen)}
        style={buttonStyle}
      >
        {selectedLabel}
        {$isOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
      </DropdownButton>
      <DropdownList $isOpen={$isOpen}>
        {options.map((option) => (
          <DropdownItem
            key={option.value}
            onClick={() => handleSelect(option.value)}
          >
            {option.label}
          </DropdownItem>
        ))}
      </DropdownList>
    </DropdownContainer>
  );
};

export default AdType;
