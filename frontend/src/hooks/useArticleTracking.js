import { useState, useEffect, useRef, useCallback } from 'react';
import { logEvent } from '../api';

export function useArticleTracking(articleId) {
  const [timeSpent, setTimeSpent] = useState(0);
  const [markedInteresting, setMarkedInteresting] = useState(false);
  const startTimeRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    startTimeRef.current = Date.now();

    logEvent({
      articleId,
      type: 'open_article'
    });

    intervalRef.current = setInterval(() => {
      setTimeSpent(Date.now() - startTimeRef.current);
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [articleId]);

  const handleClose = useCallback(async () => {
    const finalTimeSpent = Date.now() - startTimeRef.current;

    await logEvent({
      articleId,
      type: 'close_article',
      timeSpentMs: finalTimeSpent,
      markedInteresting
    });

    return { timeSpentMs: finalTimeSpent, markedInteresting };
  }, [articleId, markedInteresting]);

  const toggleInteresting = useCallback(() => {
    setMarkedInteresting(prev => !prev);
  }, []);

  return {
    timeSpent,
    markedInteresting,
    handleClose,
    toggleInteresting
  };
}

