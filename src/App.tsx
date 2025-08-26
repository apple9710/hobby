import { useState } from 'react';
import { TopicSelector } from './components/TopicSelector';
import { TextInput } from './components/TextInput';
import { FallingTextBox } from './components/FallingTextBox';
import { usePhysicsEngine } from './hooks/usePhysicsEngine';
import type { TopicType } from './components/Icons';
import './App.css';

function App() {
  const [selectedTopic, setSelectedTopic] = useState<TopicType>('GAME');
  const { textBoxes, addTextBox } = usePhysicsEngine();

  const handleTextSubmit = (text: string) => {
    addTextBox(text, selectedTopic);
  };

  return (
    <div className="app">
      <div className="game-ui">
        <div className="top-section">
          <h1 className="game-title">Physics Text Game</h1>
          <TopicSelector
            selectedTopic={selectedTopic}
            onTopicChange={setSelectedTopic}
          />
          <TextInput
            onSubmit={handleTextSubmit}
            placeholder={`${selectedTopic} 관련 텍스트를 입력하세요...`}
          />
        </div>

        <div className="text-boxes-count">{textBoxes.length}/8 텍스트 박스</div>
      </div>

      {/* 떨어지는 텍스트 박스들 렌더링 */}
      {textBoxes.map((textBox) => (
        <FallingTextBox key={textBox.id} textBox={textBox} />
      ))}
    </div>
  );
}

export default App;
