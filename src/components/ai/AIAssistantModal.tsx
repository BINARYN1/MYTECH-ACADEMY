import React from 'react';
import { CentralBrainAssistantModal } from './CentralBrainAssistantModal';

export interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLessonContext?: {
    title: string;
    topic: string;
    level: string;
  };
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  currentLessonContext
}) => {
  return (
    <CentralBrainAssistantModal
      isOpen={isOpen}
      onClose={onClose}
      initialContext={{
        lessonTitle: currentLessonContext?.title
      }}
    />
  );
};
