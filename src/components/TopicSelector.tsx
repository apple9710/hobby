import React from 'react';
import { topicIcons, type TopicType } from './Icons';
import './TopicSelector.css';

interface TopicSelectorProps {
  selectedTopic: TopicType;
  onTopicChange: (topic: TopicType) => void;
}

const topics: TopicType[] = [
  'GAME',
  'BOOK',
  'MOVIE',
  'MUSIC',
  'FOOD',
  'TRAVEL',
  'SPORT',
  'ART',
  'TECH',
  'FASHION',
  'NATURE',
  'HOBBY',
];

export const TopicSelector: React.FC<TopicSelectorProps> = ({
  selectedTopic,
  onTopicChange,
}) => {
  return (
    <div className="topic-selector">
      {topics.map((topic) => {
        const IconComponent = topicIcons[topic];
        return (
          <button
            key={topic}
            className={`topic-button ${
              selectedTopic === topic ? 'selected' : ''
            }`}
            onClick={() => onTopicChange(topic)}
            title={topic}
          >
            <IconComponent size={24} />
          </button>
        );
      })}
    </div>
  );
};
