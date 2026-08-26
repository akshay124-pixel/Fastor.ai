import React from 'react';
import '../styles/CustomKeyboard.css';

function CustomKeyboard({ onKeyPress }) {
  const keys = [
    [
      { value: '1', label: '1', sublabel: '' },
      { value: '2', label: '2', sublabel: 'ABC' },
      { value: '3', label: '3', sublabel: 'DEF' }
    ],
    [
      { value: '4', label: '4', sublabel: 'GHI' },
      { value: '5', label: '5', sublabel: 'JKL' },
      { value: '6', label: '6', sublabel: 'MNO' }
    ],
    [
      { value: '7', label: '7', sublabel: 'PQRS' },
      { value: '8', label: '8', sublabel: 'TUV' },
      { value: '9', label: '9', sublabel: 'WXYZ' }
    ],
    [
      { value: '', label: '', sublabel: '' },
      { value: '0', label: '0', sublabel: '' },
      { value: 'backspace', label: '⌫', sublabel: '' }
    ]
  ];

  const handleClick = (value) => {
    if (value) {
      onKeyPress(value);
    }
  };

  return (
    <div className="custom-keyboard">
      {keys.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row">
          {row.map((key, keyIndex) => (
            <button
              key={keyIndex}
              className={`keyboard-key ${key.value === '' ? 'empty' : ''} ${key.value === 'backspace' ? 'backspace' : ''}`}
              onClick={() => handleClick(key.value)}
              disabled={key.value === ''}
            >
              <span className="key-label">{key.label}</span>
              {key.sublabel && <span className="key-sublabel">{key.sublabel}</span>}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

export default CustomKeyboard;
