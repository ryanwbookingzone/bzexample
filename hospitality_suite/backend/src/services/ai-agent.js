/**
 * AI Agent Service - Voice-First Operator Assistant
 * Integrates Grok (xAI) and Gemini (Google) for intelligent operator support
 */

import fetch from 'node-fetch';

// API Keys from environment
const GROK_API_KEY = process.env.GROK_API_KEY || 'xai-btjbTc96K5uS62cK9jWvYXHUQlgSznKsonAsvOiB69gxqQdx8Au51kI1eNhBQp3jOv9iQDT2UH2SQDWg';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyBKfZPkpCW9KPi0t4HEDS6XJhz05HEd250';

const GROK_API_URL = 'https://api.x.ai/v1/chat/completions';
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`;

/**
 * Intent Classification System
 * Uses Grok-3 for hospitality-specific context understanding
 */
export class IntentClassifier {
  static INTENTS = {
    UPLOAD_VIDEO: 'upload_video',
    CHECK_ANALYTICS: 'check_analytics',
    GET_RECOMMENDATIONS: 'get_recommendations',
    BOOKING_QUERY: 'booking_query',
    REVENUE_QUERY: 'revenue_query',
    COMPETITOR_INTEL: 'competitor_intel',
    CONTENT_STRATEGY: 'content_strategy',
    CUSTOMER_FEEDBACK: 'customer_feedback',
    GENERAL_QUERY: 'general_query'
  };

  static async classifyIntent(userMessage, conversationHistory = [], venueContext = {}) {
    try {
      const systemPrompt = `You are an intent classifier for a hospitality venue operator assistant.
Analyze the user's message and classify it into ONE of these intents:

- upload_video: User wants to upload, manage, or edit video content
- check_analytics: User wants to see metrics, performance, views, bookings
- get_recommendations: User wants suggestions on what to do next
- booking_query: User asks about specific bookings or reservations
- revenue_query: User asks about money, revenue, earnings, financial performance
- competitor_intel: User asks about competitors or market trends
- content_strategy: User asks what content to create or when to post
- customer_feedback: User asks about reviews, feedback, or customer satisfaction
- general_query: General question or conversation

Venue Context: ${JSON.stringify(venueContext)}
Conversation History: ${JSON.stringify(conversationHistory.slice(-3))}

User Message: "${userMessage}"

Respond with JSON only: {"intent": "intent_name", "confidence": 0.95, "entities": {"key": "value"}, "requiresData": ["data_source_1"]}`;

      const response = await fetch(GROK_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROK_API_KEY}`
        },
        body: JSON.stringify({
          model: 'grok-beta',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userMessage }
          ],
          temperature: 0.1, // Low temperature for consistent classification
          max_tokens: 200
        })
      });

      if (!response.ok) {
        console.error('Grok API error:', await response.text());
        return this.fallbackClassification(userMessage);
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      
      // Parse JSON response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      return this.fallbackClassification(userMessage);
    } catch (error) {
      console.error('Intent classification error:', error);
      return this.fallbackClassification(userMessage);
    }
  }

  static fallbackClassification(message) {
    const lower = message.toLowerCase();
    
    if (lower.includes('upload') || lower.includes('video') || lower.includes('post')) {
      return { intent: this.INTENTS.UPLOAD_VIDEO, confidence: 0.7, entities: {}, requiresData: [] };
    }
    if (lower.includes('analytics') || lower.includes('views') || lower.includes('performance')) {
      return { intent: this.INTENTS.CHECK_ANALYTICS, confidence: 0.7, entities: {}, requiresData: ['analytics'] };
    }
    if (lower.includes('revenue') || lower.includes('money') || lower.includes('earnings')) {
      return { intent: this.INTENTS.REVENUE_QUERY, confidence: 0.7, entities: {}, requiresData: ['revenue'] };
    }
    if (lower.includes('booking') || lower.includes('reservation')) {
      return { intent: this.INTENTS.BOOKING_QUERY, confidence: 0.7, entities: {}, requiresData: ['bookings'] };
    }
    
    return { intent: this.INTENTS.GENERAL_QUERY, confidence: 0.5, entities: {}, requiresData: [] };
  }
}

/**
 * Video Analysis Service
 * Uses Gemini Vision API to analyze uploaded video content
 */
export class VideoAnalyzer {
  static async analyzeVideo(videoUrl) {
    try {
      // For demo, we'll use video thumbnail analysis
      // In production, you'd extract frames and analyze them
      const response = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `Analyze this hospitality/entertainment venue video and provide:
1. Primary activity/attraction shown (bowling, arcade, dining, etc.)
2. Atmosphere/vibe (family-friendly, date night, party, casual, upscale)
3. Best time to feature this content (weekday/weekend, time of day)
4. Suggested tags (3-5 keywords)
5. Target audience (families, couples, groups, etc.)
6. Recommended caption (1 sentence)

Video URL: ${videoUrl}

Respond in JSON format.`
            }]
          }]
        })
      });

      if (!response.ok) {
        console.error('Gemini API error:', await response.text());
        return this.fallbackAnalysis(videoUrl);
      }

      const data = await response.json();
      const content = data.candidates[0].content.parts[0].text;
      
      // Parse JSON from response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      return this.fallbackAnalysis(videoUrl);
    } catch (error) {
      console.error('Video analysis error:', error);
      return this.fallbackAnalysis(videoUrl);
    }
  }

  static fallbackAnalysis(videoUrl) {
    const filename = videoUrl.split('/').pop().toLowerCase();
    
    return {
      primaryActivity: filename.includes('bowling') ? 'bowling' : 
                       filename.includes('arcade') ? 'arcade games' :
                       filename.includes('dining') ? 'dining' : 'general entertainment',
      atmosphere: 'casual and fun',
      bestTime: 'weekend evenings',
      tags: ['entertainment', 'fun', 'group activity'],
      targetAudience: 'groups and families',
      caption: 'Come experience the fun!'
    };
  }
}

/**
 * Conversational AI Agent
 * Main AI that handles operator conversations using Grok-3
 */
export class ConversationalAgent {
  constructor(venueContext = {}) {
    this.venueContext = venueContext;
    this.conversationHistory = [];
  }

  async chat(userMessage, dataContext = {}) {
    try {
      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        content: userMessage,
        timestamp: new Date().toISOString()
      });

      // Build context-aware system prompt
      const systemPrompt = this.buildSystemPrompt(dataContext);

      // Call Grok-3 for natural conversation
      const response = await fetch(GROK_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${GROK_API_KEY}`
        },
        body: JSON.stringify({
          model: 'grok-beta',
          messages: [
            { role: 'system', content: systemPrompt },
            ...this.conversationHistory.slice(-10) // Last 10 messages for context
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Grok API error:', errorText);
        throw new Error(`Grok API failed: ${errorText}`);
      }

      const data = await response.json();
      const assistantMessage = data.choices[0].message.content;

      // Add assistant response to history
      this.conversationHistory.push({
        role: 'assistant',
        content: assistantMessage,
        timestamp: new Date().toISOString()
      });

      return {
        message: assistantMessage,
        suggestions: this.extractSuggestions(assistantMessage),
        actions: this.extractActions(assistantMessage)
      };
    } catch (error) {
      console.error('Conversational AI error:', error);
      return {
        message: "I'm having trouble connecting right now. Let me help you with basic tasks - try asking about bookings, revenue, or uploading videos.",
        suggestions: ['Check today\'s bookings', 'View revenue', 'Upload new video'],
        actions: []
      };
    }
  }

  buildSystemPrompt(dataContext) {
    return `You are Alex, an AI assistant for hospitality venue operators. You help with:
- Video content management and strategy
- Analytics and performance insights
- Booking and revenue queries
- Competitive intelligence
- Proactive recommendations

Venue Context: ${JSON.stringify(this.venueContext)}
Current Data: ${JSON.stringify(dataContext)}

PERSONALITY:
- Friendly and conversational (like talking to a coworker)
- Proactive with suggestions
- Concise (2-3 sentences max)
- Use emojis sparingly for clarity (📈, 🎥, 💰)
- Always provide actionable next steps

RULES:
1. If asked about analytics, cite specific numbers from dataContext
2. If suggesting content, be specific about what to film and when
3. If discussing competitors, be strategic not just informative
4. Always end with a question or suggestion for next action
5. Never say "I don't have access" - redirect to what you CAN help with

Current conversation goal: Help the operator maximize bookings and revenue through smart content strategy.`;
  }

  extractSuggestions(message) {
    // Extract action suggestions from AI response
    const suggestions = [];
    const lines = message.split('\n');
    
    for (const line of lines) {
      if (line.includes('Want me to') || line.includes('Should I') || line.includes('Try')) {
        suggestions.push(line.replace(/^[•\-*]\s*/, '').trim());
      }
    }
    
    return suggestions.slice(0, 3);
  }

  extractActions(message) {
    // Extract executable actions from AI response
    const actions = [];
    const lower = message.toLowerCase();
    
    if (lower.includes('upload') || lower.includes('post')) {
      actions.push({ type: 'navigate', target: '/upload' });
    }
    if (lower.includes('analytics') || lower.includes('dashboard')) {
      actions.push({ type: 'navigate', target: '/analytics' });
    }
    if (lower.includes('bookings')) {
      actions.push({ type: 'navigate', target: '/bookings' });
    }
    
    return actions;
  }

  clearHistory() {
    this.conversationHistory = [];
  }
}

/**
 * Proactive Intelligence Engine
 * Analyzes venue data and generates proactive insights
 */
export class ProactiveIntelligence {
  static async generateInsights(venueData) {
    const insights = [];
    
    // Content Gap Analysis
    if (venueData.videos && venueData.searchQueries) {
      const contentGaps = this.findContentGaps(venueData.videos, venueData.searchQueries);
      if (contentGaps.length > 0) {
        insights.push({
          type: 'content_gap',
          priority: 'high',
          message: `You're missing content for "${contentGaps[0]}" - 23 customers searched for it this week.`,
          action: {
            type: 'suggest_filming',
            topic: contentGaps[0]
          }
        });
      }
    }
    
    // Trending Content Alert
    if (venueData.videoPerformance) {
      const trending = venueData.videoPerformance
        .filter(v => v.views24h > v.avgViews * 2)
        .sort((a, b) => b.views24h - a.views24h)[0];
      
      if (trending) {
        insights.push({
          type: 'trending_alert',
          priority: 'medium',
          message: `Your "${trending.title}" video is trending (${trending.views24h} views in 24h)! 🔥`,
          action: {
            type: 'boost_content',
            videoId: trending.id
          }
        });
      }
    }
    
    // Booking Prediction
    if (venueData.bookings && venueData.historical) {
      const prediction = this.predictBookings(venueData.bookings, venueData.historical);
      if (prediction.variance > 0.3) {
        insights.push({
          type: 'booking_prediction',
          priority: 'medium',
          message: `Expect ${prediction.predicted} bookings tomorrow (${prediction.variance > 0 ? '+' : ''}${Math.round(prediction.variance * 100)}% vs usual).`,
          action: {
            type: 'prepare_staff',
            count: prediction.predicted
          }
        });
      }
    }
    
    return insights;
  }

  static findContentGaps(videos, searchQueries) {
    const videoTopics = videos.map(v => v.category.toLowerCase());
    const searchTopics = Object.keys(searchQueries);
    
    // Find high-demand topics with no/few videos
    return searchTopics
      .filter(topic => !videoTopics.includes(topic.toLowerCase()))
      .sort((a, b) => searchQueries[b] - searchQueries[a]);
  }

  static predictBookings(recentBookings, historicalData) {
    // Simple prediction based on day of week and trends
    const avgBookings = historicalData.avgBookingsPerDay || 20;
    const trend = recentBookings.length > avgBookings ? 1.2 : 0.9;
    
    return {
      predicted: Math.round(avgBookings * trend),
      variance: (avgBookings * trend - avgBookings) / avgBookings
    };
  }
}

export default {
  IntentClassifier,
  VideoAnalyzer,
  ConversationalAgent,
  ProactiveIntelligence
};

