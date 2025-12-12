/**
 * AI Assistant API Routes
 * Handles voice commands, intent classification, and conversational AI
 */

import express from 'express';
import { IntentClassifier, VideoAnalyzer, ConversationalAgent, ProactiveIntelligence } from '../services/ai-agent.js';

const router = express.Router();

// In-memory conversation sessions (use Redis in production)
const conversationSessions = new Map();

/**
 * POST /api/ai/chat
 * Main conversational endpoint
 */
router.post('/chat', async (req, res) => {
  try {
    const { message, sessionId, venueContext } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Get or create conversation session
    let agent = conversationSessions.get(sessionId);
    if (!agent) {
      agent = new ConversationalAgent(venueContext || {});
      conversationSessions.set(sessionId, agent);
    }

    // Classify intent first
    const classification = await IntentClassifier.classifyIntent(
      message,
      agent.conversationHistory,
      venueContext
    );

    // Fetch required data based on intent
    const dataContext = await fetchDataForIntent(classification);

    // Generate conversational response
    const response = await agent.chat(message, dataContext);

    res.json({
      success: true,
      response: response.message,
      intent: classification.intent,
      confidence: classification.confidence,
      suggestions: response.suggestions,
      actions: response.actions,
      data: dataContext
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process message',
      response: "I'm having trouble right now. Can you try rephrasing that?"
    });
  }
});

/**
 * POST /api/ai/classify-intent
 * Classify user intent without full conversation
 */
router.post('/classify-intent', async (req, res) => {
  try {
    const { message, venueContext } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const classification = await IntentClassifier.classifyIntent(message, [], venueContext);

    res.json({
      success: true,
      ...classification
    });
  } catch (error) {
    console.error('Intent classification error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to classify intent'
    });
  }
});

/**
 * POST /api/ai/analyze-video
 * Analyze video content using Gemini Vision
 */
router.post('/analyze-video', async (req, res) => {
  try {
    const { videoUrl, videoFile } = req.body;

    if (!videoUrl && !videoFile) {
      return res.status(400).json({ error: 'Video URL or file is required' });
    }

    const analysis = await VideoAnalyzer.analyzeVideo(videoUrl || videoFile);

    res.json({
      success: true,
      analysis
    });
  } catch (error) {
    console.error('Video analysis error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to analyze video'
    });
  }
});

/**
 * GET /api/ai/insights
 * Get proactive insights for venue
 */
router.get('/insights', async (req, res) => {
  try {
    const { venueId } = req.query;

    // Fetch venue data (mock for demo)
    const venueData = await getVenueData(venueId);

    // Generate insights
    const insights = await ProactiveIntelligence.generateInsights(venueData);

    res.json({
      success: true,
      insights
    });
  } catch (error) {
    console.error('Insights generation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate insights'
    });
  }
});

/**
 * POST /api/ai/voice-command
 * Process voice command (speech-to-text handled client-side)
 */
router.post('/voice-command', async (req, res) => {
  try {
    const { transcript, sessionId, venueContext } = req.body;

    if (!transcript) {
      return res.status(400).json({ error: 'Transcript is required' });
    }

    // Get or create conversation session
    let agent = conversationSessions.get(sessionId);
    if (!agent) {
      agent = new ConversationalAgent(venueContext || {});
      conversationSessions.set(sessionId, agent);
    }

    // Classify intent
    const classification = await IntentClassifier.classifyIntent(
      transcript,
      agent.conversationHistory,
      venueContext
    );

    // Fetch required data
    const dataContext = await fetchDataForIntent(classification);

    // Generate response
    const response = await agent.chat(transcript, dataContext);

    // Execute actions if confidence is high
    const actions = [];
    if (classification.confidence > 0.8) {
      actions.push(...executeIntentActions(classification, dataContext));
    }

    res.json({
      success: true,
      transcript,
      response: response.message,
      intent: classification.intent,
      confidence: classification.confidence,
      actions,
      suggestions: response.suggestions
    });
  } catch (error) {
    console.error('Voice command error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process voice command'
    });
  }
});

/**
 * DELETE /api/ai/session/:sessionId
 * Clear conversation history
 */
router.delete('/session/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    conversationSessions.delete(sessionId);

    res.json({
      success: true,
      message: 'Session cleared'
    });
  } catch (error) {
    console.error('Session clear error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to clear session'
    });
  }
});

/**
 * Helper: Fetch data based on intent
 */
async function fetchDataForIntent(classification) {
  const data = {};

  if (classification.requiresData.includes('analytics')) {
    data.analytics = getMockAnalytics();
  }

  if (classification.requiresData.includes('bookings')) {
    data.bookings = getMockBookings();
  }

  if (classification.requiresData.includes('revenue')) {
    data.revenue = getMockRevenue();
  }

  return data;
}

/**
 * Helper: Execute actions based on intent
 */
function executeIntentActions(classification, dataContext) {
  const actions = [];

  switch (classification.intent) {
    case 'check_analytics':
      actions.push({
        type: 'show_analytics',
        data: dataContext.analytics
      });
      break;

    case 'booking_query':
      actions.push({
        type: 'show_bookings',
        data: dataContext.bookings
      });
      break;

    case 'revenue_query':
      actions.push({
        type: 'show_revenue',
        data: dataContext.revenue
      });
      break;

    case 'upload_video':
      actions.push({
        type: 'open_upload_dialog'
      });
      break;

    default:
      break;
  }

  return actions;
}

/**
 * Helper: Get venue data (mock for demo)
 */
async function getVenueData(venueId) {
  return {
    videos: [
      { id: 1, category: 'Bowling', title: 'Friday Night Bowling', views24h: 450, avgViews: 200 },
      { id: 2, category: 'Arcade', title: 'VR Experience', views24h: 180, avgViews: 150 }
    ],
    videoPerformance: [
      { id: 1, title: 'Friday Night Bowling', views24h: 450, avgViews: 200 },
      { id: 2, title: 'VR Experience', views24h: 680, avgViews: 150 }
    ],
    searchQueries: {
      'birthday parties': 45,
      'date night': 32,
      'kids activities': 28
    },
    bookings: [
      { date: '2025-01-17', count: 23 },
      { date: '2025-01-18', count: 18 }
    ],
    historical: {
      avgBookingsPerDay: 20
    }
  };
}

/**
 * Mock data helpers (replace with real DB queries)
 */
function getMockAnalytics() {
  return {
    views_today: 1247,
    views_yesterday: 982,
    bookings_today: 23,
    bookings_yesterday: 18,
    conversion_rate: 0.067,
    top_video: {
      title: 'VR Arcade Friday Night',
      views: 680
    }
  };
}

function getMockBookings() {
  return [
    { id: 1, customer: 'John Smith', time: '7:00 PM', activity: 'Bowling', status: 'confirmed' },
    { id: 2, customer: 'Jane Doe', time: '8:00 PM', activity: 'Arcade', status: 'confirmed' },
    { id: 3, customer: 'Mike Johnson', time: '9:00 PM', activity: 'Dining', status: 'pending' }
  ];
}

function getMockRevenue() {
  return {
    today: 5420,
    yesterday: 4890,
    week_to_date: 32150,
    month_to_date: 128600,
    growth_vs_last_week: 0.18
  };
}

export default router;

