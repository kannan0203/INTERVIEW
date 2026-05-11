import React, { useState } from 'react';
import { FiPlay, FiMic } from 'react-icons/fi';

const InterviewCard = ({ question, onAnswerChange, answer }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recognition, setRecognition] = useState(null);

  const startVoiceRecording = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognitionInstance = new SpeechRecognition();

    recognitionInstance.onstart = () => {
      setIsRecording(true);
    };

    recognitionInstance.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map(result => result[0].transcript)
        .join('');
      onAnswerChange(transcript);
    };

    recognitionInstance.onend = () => {
      setIsRecording(false);
    };

    recognitionInstance.start();
    setRecognition(recognitionInstance);
  };

  const stopVoiceRecording = () => {
    if (recognition) {
      recognition.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="card animate-fade-in">
      <div className="mb-4">
        <h2 className="text-xl font-bold mb-2">{question.question}</h2>
        {question.hints && question.hints.length > 0 && (
          <details className="mb-4">
            <summary className="cursor-pointer text-sm text-blue-600 font-semibold">💡 View Hints</summary>
            <ul className="mt-2 ml-4 list-disc text-sm text-gray-600">
              {question.hints.map((hint, idx) => (
                <li key={idx}>{hint}</li>
              ))}
            </ul>
          </details>
        )}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Your Answer:</label>
        <textarea
          value={answer}
          onChange={(e) => onAnswerChange(e.target.value)}
          placeholder="Type your answer here..."
          rows={6}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={isRecording ? stopVoiceRecording : startVoiceRecording}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white font-semibold transition ${
            isRecording ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'
          }`}
        >
          <FiMic /> {isRecording ? 'Stop Recording' : 'Record Answer'}
        </button>
      </div>
    </div>
  );
};

export default InterviewCard;
