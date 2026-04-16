import { SNAKE_TYPES } from '../utils/gameConstants';

const SnakeSelector = ({ selectedType, onSelect }) => {
  const types = Object.entries(SNAKE_TYPES);

  return (
    <div className="snake-selector">
      <h3>Snake Type</h3>
      <div className="snake-options">
        {types.map(([key, type]) => (
          <button
            key={key}
            className={`snake-option ${selectedType === key ? 'selected' : ''}`}
            onClick={() => onSelect(key)}
          >
            <div
              className="snake-preview"
              style={{
                backgroundColor: type.colors.head,
                borderColor: type.colors.border,
              }}
            />
            <span>{type.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SnakeSelector;