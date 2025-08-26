import { useEffect, useState, useRef } from 'react';
import { topicIcons, type TopicType } from './Icons';
import type { TextBox } from '../hooks/usePhysicsEngine';
import { calculateBoxDimensions } from '../utils/textMeasurement';
import './FallingTextBox.css';

interface FallingTextBoxProps {
  textBox: TextBox;
}

export const FallingTextBox: React.FC<FallingTextBoxProps> = ({ textBox }) => {
  const [position, setPosition] = useState({ x: 0, y: 0, rotation: 0 });
  const animationRef = useRef<number>(0);
  const IconComponent = topicIcons[textBox.topic as TopicType];

  useEffect(() => {
    const updatePosition = () => {
      if (textBox.body) {
        setPosition({
          x: textBox.body.position.x,
          y: textBox.body.position.y,
          rotation: textBox.body.angle,
        });
      }
      animationRef.current = requestAnimationFrame(updatePosition);
    };

    updatePosition();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [textBox.body]);

  // 동적 크기 계산
  const { width: totalWidth, height: totalHeight } = calculateBoxDimensions(
    textBox.text,
  );

  return (
    <div
      className="falling-text-box"
      style={{
        transform: `translate(${position.x - totalWidth / 2}px, ${
          position.y - totalHeight / 2
        }px) rotate(${position.rotation}rad)`,
        width: `${totalWidth}px`,
        height: `${totalHeight}px`,
      }}
    >
      <div className="text-box-icon">
        <IconComponent size={20} />
      </div>
      <span className="text-box-content">{textBox.text}</span>
    </div>
  );
};
