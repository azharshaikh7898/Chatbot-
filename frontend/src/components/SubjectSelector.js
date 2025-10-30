import React from 'react';
import './SubjectSelector.css';

const SubjectSelector = ({ subjects, currentSubject, onSubjectChange }) => {
  return (
    <div className="subject-selector">
      <label>Select Subject: </label>
      <select 
        value={currentSubject} 
        onChange={(e) => onSubjectChange(e.target.value)}
      >
        {subjects.map((subject) => (
          <option key={subject} value={subject}>
            {subject}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SubjectSelector;