import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { question, userAnswer } = await request.json();

    if (!question || !userAnswer) {
      return NextResponse.json({ error: 'Both question and userAnswer are required' }, { status: 400 });
    }

    const answer = userAnswer.trim();
    const answerLower = answer.toLowerCase();
    const wordCount = answer.split(/\s+/).filter(Boolean).length;

    let score = 5;
    let strengths: string[] = [];
    let weaknesses: string[] = [];
    let suggestions: string[] = [];

    // 1. Check for extremely short answers
    if (wordCount < 5) {
      score = 2;
      strengths = ["Prompt response submission"];
      weaknesses = [
        "Extremely brief answer",
        "Lacks explanation, details, or definitions of terms",
        "Does not address the technical aspects of the question"
      ];
      suggestions = [
        "Elaborate on definitions: explain what the terms mean and how they apply",
        "Provide a real-world scenario or project where you implemented this concept",
        "Aim to write at least 2-3 complete sentences detailing your thought process"
      ];
    } else if (wordCount < 15) {
      score = 4;
      strengths = ["Identifies the core concept briefly"];
      weaknesses = [
        "Lacks detailed supporting arguments or examples",
        "Sentence structure is too brief and lacks technical depth"
      ];
      suggestions = [
        "Include technical terms related to the question (e.g., hooks, schemas, indexing)",
        "Structure your response using the STAR method (Situation, Task, Action, Result) if describing past projects",
        "Describe the trade-offs or alternatives of the technology mentioned"
      ];
    } else {
      // Analyze content for positive and negative traits
      const technicalKeywords = [
        'render', 'state', 'hook', 'component', 'props', 'context', 'redux', 'virtual dom',
        'list', 'tuple', 'mutable', 'dict', 'generator', 'yield', 'lambda', 'decorator',
        'join', 'index', 'primary key', 'foreign key', 'group by', 'aggregate', 'where',
        'docker', 'container', 'kubernetes', 'pod', 'ci/cd', 'pipeline', 'terraform', 'aws',
        'async', 'promise', 'callback', 'complexity', 'o(1)', 'o(n)', 'memory', 'cpu'
      ];

      const matchedKeywords = technicalKeywords.filter(keyword => answerLower.includes(keyword));
      
      // Calculate dynamic score based on keyword match and word count
      const keywordScoreBonus = Math.min(matchedKeywords.length * 1.5, 4); // max 4 points bonus
      const wordCountScore = Math.min(wordCount / 15, 4); // max 4 points for length
      
      // Base score of 2, add up to 8 points based on metrics
      score = Math.min(Math.round(2 + keywordScoreBonus + wordCountScore), 10);

      // Strengths based on criteria
      if (wordCount > 40) {
        strengths.push("Excellent detail level and depth of explanation");
      } else {
        strengths.push("Good descriptive structure");
      }

      if (matchedKeywords.length >= 2) {
        strengths.push(`Effective use of key technical terminology (${matchedKeywords.slice(0, 3).join(', ')})`);
      } else {
        strengths.push("Direct answer targeting the core question");
      }

      if (answerLower.includes('example') || answerLower.includes('instance') || answerLower.includes('project') || answerLower.includes('code')) {
        strengths.push("Mentions practical examples or implementation scenarios");
      }

      // Weaknesses based on criteria
      if (score < 7) {
        weaknesses.push("Missing discussion on performance trade-offs or edge cases");
        if (matchedKeywords.length < 2) {
          weaknesses.push("Could incorporate more industry-standard terminology");
        }
      } else if (score < 9) {
        weaknesses.push("Minor structural flow details could be tightened");
        weaknesses.push("Could expand slightly on alternative patterns or architectural comparisons");
      } else {
        weaknesses.push("No major weaknesses; response is professional and precise");
      }

      // Suggestions based on score
      if (score < 6) {
        suggestions.push("Describe the theoretical foundation: why is this concept designed this way?");
        suggestions.push("Write a pseudocode illustration or walk through a quick code snippet in your mind");
      } else if (score < 8) {
        suggestions.push("To reach an outstanding level, discuss scaling implications or performance optimizations");
        suggestions.push("Clarify common pitfalls or debugging steps related to this concept");
      } else {
        suggestions.push("Perfect! Try to deliver this answer within 90 seconds in a live verbal interview");
        suggestions.push("Consider drawing comparison lines with competing technologies (e.g., React vs Vue or SQL vs NoSQL)");
      }
    }

    return NextResponse.json({
      score,
      strengths,
      weaknesses,
      suggestions,
      wordCount,
      keywordMatchCount: strengths.length - 1
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('Error in mock interview evaluation:', error);
    return NextResponse.json({ error: 'Failed to process request: ' + errorMessage }, { status: 500 });
  }
}
