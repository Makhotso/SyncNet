import React, { useMemo } from 'react';
import type { AnalysisResult } from '../types';
import { Sentiment } from '../types';

interface KeywordCloudProps {
  results: AnalysisResult[];
}

const SENTIMENT_CONFIG = {
  [Sentiment.Positive]: {
    label: 'Positive',
    textColor: 'text-green-700 dark:text-green-300',
    borderColor: 'border-green-200 dark:border-green-800',
    bgColor: 'bg-green-50 dark:bg-green-900/10',
    badgeColor: 'bg-green-100 dark:bg-green-900',
    headerColor: 'text-green-800 dark:text-green-200',
  },
  [Sentiment.Neutral]: {
    label: 'Neutral',
    textColor: 'text-yellow-700 dark:text-yellow-300',
    borderColor: 'border-yellow-200 dark:border-yellow-800',
    bgColor: 'bg-yellow-50 dark:bg-yellow-900/10',
    badgeColor: 'bg-yellow-100 dark:bg-yellow-900',
    headerColor: 'text-yellow-800 dark:text-yellow-200',
  },
  [Sentiment.Negative]: {
    label: 'Negative',
    textColor: 'text-red-700 dark:text-red-300',
    borderColor: 'border-red-200 dark:border-red-800',
    bgColor: 'bg-red-50 dark:bg-red-900/10',
    badgeColor: 'bg-red-100 dark:bg-red-900',
    headerColor: 'text-red-800 dark:text-red-200',
  },
};

export const KeywordCloud: React.FC<KeywordCloudProps> = ({ results }) => {
  const categorizedKeywords = useMemo(() => {
    const keywordMap = new Map<string, { count: number; sentiments: Record<Sentiment, number> }>();
    
    results.forEach(result => {
      result.keywords.forEach(keyword => {
        const lowerKeyword = keyword.toLowerCase().trim();
        if (!lowerKeyword) return;
        
        if (!keywordMap.has(lowerKeyword)) {
          keywordMap.set(lowerKeyword, { 
            count: 0, 
            sentiments: { 
              [Sentiment.Positive]: 0, 
              [Sentiment.Negative]: 0, 
              [Sentiment.Neutral]: 0 
            } 
          });
        }
        const current = keywordMap.get(lowerKeyword)!;
        current.count++;
        current.sentiments[result.sentiment]++;
        keywordMap.set(lowerKeyword, current);
      });
    });

    const groups = {
        [Sentiment.Positive]: [] as { text: string; count: number }[],
        [Sentiment.Neutral]: [] as { text: string; count: number }[],
        [Sentiment.Negative]: [] as { text: string; count: number }[],
    };

    if (keywordMap.size === 0) {
        return groups;
    }

    keywordMap.forEach((data, keyword) => {
        let dominantSentiment: Sentiment = Sentiment.Neutral;
        const pos = data.sentiments[Sentiment.Positive];
        const neg = data.sentiments[Sentiment.Negative];
        const neu = data.sentiments[Sentiment.Neutral];

        if (pos > neg && pos > neu) {
            dominantSentiment = Sentiment.Positive;
        } else if (neg > pos && neg > neu) {
            dominantSentiment = Sentiment.Negative;
        }
        // else Neutral
        
        groups[dominantSentiment].push({ text: keyword, count: data.count });
    });

    // Sort by count descending
    groups[Sentiment.Positive].sort((a, b) => b.count - a.count);
    groups[Sentiment.Neutral].sort((a, b) => b.count - a.count);
    groups[Sentiment.Negative].sort((a, b) => b.count - a.count);

    return groups;
  }, [results]);

  const hasKeywords = Object.values(categorizedKeywords).some((group: any) => group.length > 0);

  if (!hasKeywords) {
    return <p className="text-center text-gray-500 dark:text-brand-subtle py-10">No keywords to display.</p>;
  }

  const renderColumn = (sentiment: Sentiment) => {
    const items = categorizedKeywords[sentiment];
    const config = SENTIMENT_CONFIG[sentiment];

    return (
      <div className={`flex flex-col h-full rounded-xl border ${config.borderColor} ${config.bgColor} overflow-hidden shadow-sm`}>
          <div className={`p-4 border-b ${config.borderColor} bg-white/50 dark:bg-black/20`}>
             <h3 className={`text-lg font-bold text-center uppercase tracking-wide ${config.headerColor} flex justify-center items-center gap-2`}>
                {config.label}
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/80 dark:bg-black/30 opacity-80">{items.length}</span>
             </h3>
          </div>
          <div className="flex-grow overflow-y-auto max-h-96 p-2 space-y-1">
              {items.length > 0 ? (
                  items.map((item, idx) => (
                      <div key={`${item.text}-${idx}`} className="flex justify-between items-center px-3 py-2 rounded-lg hover:bg-white/60 dark:hover:bg-black/20 transition-colors">
                          <span className={`font-medium ${config.textColor} capitalize truncate mr-2`}>{item.text}</span>
                          <span className={`text-xs font-mono ${config.badgeColor} ${config.textColor} px-2 py-0.5 rounded-full flex-shrink-0`}>{item.count}</span>
                      </div>
                  ))
              ) : (
                  <div className="h-full flex flex-col items-center justify-center p-8 opacity-40">
                      <p className="text-sm italic">No {config.label.toLowerCase()} keywords</p>
                  </div>
              )}
          </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-2">
      {renderColumn(Sentiment.Positive)}
      {renderColumn(Sentiment.Neutral)}
      {renderColumn(Sentiment.Negative)}
    </div>
  );
};