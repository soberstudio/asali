import { useState, useEffect } from 'preact/hooks';

export default function ExpandableText({ fullText, maxLines = 3 }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };
  
  return (
    <div className="expandable-text">
           <button 
        className="btn btn-small btn-outlined expandable-toggle"
        onClick={handleToggle}
      >
        <svg 
          className={`expandable-icon ${isExpanded ? 'expanded' : 'collapsed'}`}
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="currentColor"
        >
          <path d="M7 14l5-5 5 5z"/>
        </svg>
      </button>
      <div className={`expandable-content ${isExpanded ? 'expanded' : 'collapsed'}`}>
        <p>{fullText}</p>
      </div>
 
    </div>
  );
}