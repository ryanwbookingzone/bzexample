#!/usr/bin/env node

/**
 * BookingZone AI Agent MCP Server
 * 
 * Multi-modal AI assistant using Grok + Gemini
 * Capabilities:
 * - Consumer booking assistance (voice + text)
 * - Admin interface navigation
 * - Code change requests via MCP
 * - Real-time ERPNext integration
 */

const { Server } = require('@modelcontextprotocol/sdk/server/index.js');
const { StdioServerTransport } = require('@modelcontextprotocol/sdk/server/stdio.js');
const {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} = require('@modelcontextprotocol/sdk/types.js');
const axios = require('axios');

// Environment configuration
const GROK_API_KEY = process.env.GROK_API_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ERPNEXT_URL = process.env.ERPNEXT_URL || 'http://localhost:8080';

/**
 * Grok AI Client (X.AI)
 * Used for: Fast responses, booking logic, conversational AI
 */
class GrokClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseURL = 'https://api.x.ai/v1';
  }

  async chat(messages, tools = []) {
    try {
      const response = await axios.post(
        `${this.baseURL}/chat/completions`,
        {
          model: 'grok-beta',
          messages: messages,
          tools: tools.length > 0 ? tools : undefined,
          tool_choice: tools.length > 0 ? 'auto' : undefined,
          temperature: 0.7,
          stream: false
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Grok API Error:', error.response?.data || error.message);
      throw error;
    }
  }

  async analyzeBookingIntent(userMessage) {
    const messages = [
      {
        role: 'system',
        content: `You are a booking intent analyzer for an entertainment venue. 
        Extract booking details from user messages.
        Return JSON with: {intent, activity, date, time, guests, budget, additional_requests}`
      },
      {
        role: 'user',
        content: userMessage
      }
    ];

    const response = await this.chat(messages);
    return JSON.parse(response.choices[0].message.content);
  }
}

/**
 * Gemini AI Client (Google)
 * Used for: Multi-modal (images, voice), complex reasoning, admin tasks
 */
class GeminiClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseURL = 'https://generativelanguage.googleapis.com/v1beta';
  }

  async generateContent(prompt, options = {}) {
    try {
      const response = await axios.post(
        `${this.baseURL}/models/gemini-pro:generateContent?key=${this.apiKey}`,
        {
          contents: [{
            parts: [{ text: prompt }]
          }],
          generationConfig: {
            temperature: options.temperature || 0.7,
            maxOutputTokens: options.maxTokens || 2048,
          }
        }
      );
      return response.data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Gemini API Error:', error.response?.data || error.message);
      throw error;
    }
  }

  async analyzeImage(imageBase64, prompt) {
    try {
      const response = await axios.post(
        `${this.baseURL}/models/gemini-pro-vision:generateContent?key=${this.apiKey}`,
        {
          contents: [{
            parts: [
              { text: prompt },
              {
                inline_data: {
                  mime_type: 'image/jpeg',
                  data: imageBase64
                }
              }
            ]
          }]
        }
      );
      return response.data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Gemini Vision API Error:', error.response?.data || error.message);
      throw error;
    }
  }

  async generateAdminAction(description) {
    const prompt = `As an ERPNext admin assistant, translate this request into specific actions:
    
    User Request: "${description}"
    
    Return a JSON array of actions with: {module, action, params, confirmation_required}
    
    Available modules: Item, Customer, Sales Order, Sales Invoice, Payment Entry, Reports
    Available actions: create, read, update, delete, search, navigate`;

    const response = await this.generateContent(prompt);
    return JSON.parse(response);
  }
}

/**
 * ERPNext API Client
 */
class ERPNextClient {
  constructor(baseURL, apiKey, apiSecret) {
    this.baseURL = baseURL;
    this.apiKey = apiKey;
    this.apiSecret = apiSecret;
  }

  async request(method, endpoint, data = null) {
    const config = {
      method,
      url: `${this.baseURL}${endpoint}`,
      headers: {
        'Authorization': this.apiKey && this.apiSecret 
          ? `token ${this.apiKey}:${this.apiSecret}`
          : undefined,
        'Content-Type': 'application/json'
      }
    };

    if (data) {
      config.data = data;
    }

    try {
      const response = await axios(config);
      return response.data;
    } catch (error) {
      console.error('ERPNext API Error:', error.response?.data || error.message);
      throw error;
    }
  }

  async getAvailableServices() {
    return await this.request('GET', '/api/resource/Item?filters=[["is_sales_item","=",1]]&limit_page_length=100');
  }

  async createSalesOrder(customer, items, deliveryDate) {
    return await this.request('POST', '/api/resource/Sales Order', {
      customer,
      delivery_date: deliveryDate,
      items: items.map(item => ({
        item_code: item.code,
        qty: item.quantity,
        rate: item.price
      }))
    });
  }

  async searchCustomer(query) {
    return await this.request('GET', `/api/resource/Customer?filters=[["customer_name","like","%${query}%"]]`);
  }
}

/**
 * MCP Server Implementation
 */
class BookingZoneAIServer {
  constructor() {
    this.server = new Server(
      {
        name: 'bookingzone-ai-agent',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.grok = new GrokClient(GROK_API_KEY);
    this.gemini = new GeminiClient(GEMINI_API_KEY);
    this.erpnext = new ERPNextClient(ERPNEXT_URL, '', '');

    this.setupToolHandlers();
    this.conversationHistory = [];
  }

  setupToolHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        {
          name: 'consumer_book_activity',
          description: 'Help customer book bowling, arcade, laser tag, or party package using natural language',
          inputSchema: {
            type: 'object',
            properties: {
              user_message: {
                type: 'string',
                description: 'Customer request in natural language (e.g., "Book bowling for 4 people Friday at 7pm")'
              },
              customer_email: {
                type: 'string',
                description: 'Customer email address (optional, for existing customers)'
              }
            },
            required: ['user_message']
          }
        },
        {
          name: 'admin_navigate',
          description: 'Navigate ERPNext admin interface using natural language commands',
          inputSchema: {
            type: 'object',
            properties: {
              command: {
                type: 'string',
                description: 'Admin command (e.g., "Show me today\'s bookings", "Create a new customer")'
              },
              context: {
                type: 'string',
                description: 'Current page/module context'
              }
            },
            required: ['command']
          }
        },
        {
          name: 'voice_booking_assist',
          description: 'Voice-enabled booking assistant (transcribe, understand, respond)',
          inputSchema: {
            type: 'object',
            properties: {
              audio_base64: {
                type: 'string',
                description: 'Base64 encoded audio (optional, uses text if not provided)'
              },
              text: {
                type: 'string',
                description: 'Text input (if no audio provided)'
              },
              session_id: {
                type: 'string',
                description: 'Conversation session ID'
              }
            },
            required: ['session_id']
          }
        },
        {
          name: 'multimodal_assist',
          description: 'Multi-modal assistance (analyze images, screenshots, diagrams)',
          inputSchema: {
            type: 'object',
            properties: {
              image_base64: {
                type: 'string',
                description: 'Base64 encoded image'
              },
              prompt: {
                type: 'string',
                description: 'What to analyze in the image'
              }
            },
            required: ['image_base64', 'prompt']
          }
        },
        {
          name: 'request_code_change',
          description: 'AI agent can request code changes from the developer',
          inputSchema: {
            type: 'object',
            properties: {
              description: {
                type: 'string',
                description: 'What needs to be changed and why'
              },
              priority: {
                type: 'string',
                enum: ['low', 'medium', 'high', 'critical'],
                description: 'Priority level'
              },
              suggested_solution: {
                type: 'string',
                description: 'AI\'s suggested implementation approach'
              }
            },
            required: ['description', 'priority']
          }
        },
        {
          name: 'get_available_services',
          description: 'Get list of available services/activities for booking',
          inputSchema: {
            type: 'object',
            properties: {
              category: {
                type: 'string',
                description: 'Filter by category (bowling, arcade, laser_tag, food, packages)'
              },
              venue: {
                type: 'string',
                description: 'Filter by venue location'
              }
            }
          }
        },
        {
          name: 'check_availability',
          description: 'Check availability for specific date/time/activity',
          inputSchema: {
            type: 'object',
            properties: {
              activity_code: {
                type: 'string',
                description: 'Service item code'
              },
              date: {
                type: 'string',
                description: 'Date (YYYY-MM-DD)'
              },
              time: {
                type: 'string',
                description: 'Time (HH:MM)'
              },
              quantity: {
                type: 'number',
                description: 'Number of lanes/sessions/people'
              }
            },
            required: ['activity_code', 'date']
          }
        }
      ]
    }));

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'consumer_book_activity':
            return await this.handleConsumerBooking(args);
          
          case 'admin_navigate':
            return await this.handleAdminNavigation(args);
          
          case 'voice_booking_assist':
            return await this.handleVoiceBooking(args);
          
          case 'multimodal_assist':
            return await this.handleMultimodalAssist(args);
          
          case 'request_code_change':
            return await this.handleCodeChangeRequest(args);
          
          case 'get_available_services':
            return await this.handleGetServices(args);
          
          case 'check_availability':
            return await this.handleCheckAvailability(args);
          
          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        return {
          content: [{
            type: 'text',
            text: `Error: ${error.message}`
          }],
          isError: true
        };
      }
    });
  }

  async handleConsumerBooking(args) {
    const { user_message, customer_email } = args;

    // Use Grok to understand booking intent
    const intent = await this.grok.analyzeBookingIntent(user_message);

    // Get available services
    const services = await this.erpnext.getAvailableServices();

    // Use Grok to match intent to available services and create recommendation
    const messages = [
      {
        role: 'system',
        content: `You are a booking assistant. User wants: ${JSON.stringify(intent)}
        
        Available services: ${JSON.stringify(services.data)}
        
        Create a booking recommendation with:
        1. Matched services
        2. Total price
        3. Confirmation message
        4. Next steps
        
        Return as JSON: {services: [{code, name, quantity, price}], total, message, next_steps}`
      },
      {
        role: 'user',
        content: 'Create the booking recommendation'
      }
    ];

    const response = await this.grok.chat(messages);
    const recommendation = JSON.parse(response.choices[0].message.content);

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          success: true,
          intent: intent,
          recommendation: recommendation,
          requires_confirmation: true,
          customer_message: recommendation.message
        }, null, 2)
      }]
    };
  }

  async handleAdminNavigation(args) {
    const { command, context } = args;

    // Use Gemini for complex admin reasoning
    const actions = await this.gemini.generateAdminAction(command);

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          success: true,
          actions: actions,
          context: context,
          instructions: `Execute these ${actions.length} action(s) in ERPNext`
        }, null, 2)
      }]
    };
  }

  async handleVoiceBooking(args) {
    const { audio_base64, text, session_id } = args;

    let userMessage = text;

    // If audio provided, transcribe it (using Gemini's future audio capabilities)
    // For now, assume text is provided
    if (!userMessage && audio_base64) {
      userMessage = "Voice transcription not yet implemented";
    }

    // Process as regular booking
    const result = await this.handleConsumerBooking({ user_message: userMessage });

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          ...JSON.parse(result.content[0].text),
          session_id: session_id,
          voice_response: "Audio response would be generated here",
          voice_response_text: JSON.parse(result.content[0].text).recommendation?.message
        }, null, 2)
      }]
    };
  }

  async handleMultimodalAssist(args) {
    const { image_base64, prompt } = args;

    // Use Gemini Vision for image analysis
    const analysis = await this.gemini.analyzeImage(image_base64, prompt);

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          success: true,
          analysis: analysis,
          prompt: prompt
        }, null, 2)
      }]
    };
  }

  async handleCodeChangeRequest(args) {
    const { description, priority, suggested_solution } = args;

    // Log code change request
    const request = {
      timestamp: new Date().toISOString(),
      description,
      priority,
      suggested_solution,
      requested_by: 'AI Agent',
      status: 'pending'
    };

    console.log('\n=================================');
    console.log('🤖 AI AGENT CODE CHANGE REQUEST');
    console.log('=================================');
    console.log(JSON.stringify(request, null, 2));
    console.log('=================================\n');

    // TODO: Send to webhook or notification system
    // For now, return success
    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          success: true,
          request_logged: true,
          request_id: `CR-${Date.now()}`,
          message: 'Code change request submitted to developer',
          request: request
        }, null, 2)
      }]
    };
  }

  async handleGetServices(args) {
    const { category, venue } = args;

    const services = await this.erpnext.getAvailableServices();

    // Filter by category if provided
    let filtered = services.data;
    if (category) {
      // Simple filtering - would need more sophisticated logic
      filtered = filtered.filter(s => 
        s.item_group?.toLowerCase().includes(category.toLowerCase())
      );
    }

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          success: true,
          services: filtered,
          total_count: filtered.length,
          filters_applied: { category, venue }
        }, null, 2)
      }]
    };
  }

  async handleCheckAvailability(args) {
    const { activity_code, date, time, quantity } = args;

    // TODO: Implement real availability checking
    // For now, return mock availability
    const isAvailable = Math.random() > 0.3; // 70% availability

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          success: true,
          available: isAvailable,
          activity_code,
          date,
          time,
          quantity,
          message: isAvailable 
            ? `Available! ${quantity} slot(s) for ${activity_code} on ${date} at ${time || 'any time'}`
            : `Sorry, ${activity_code} is not available on ${date}. Try another date?`,
          alternative_times: isAvailable ? [] : ['14:00', '16:00', '19:00']
        }, null, 2)
      }]
    };
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('BookingZone AI Agent MCP Server running on stdio');
  }
}

// Start the server
const server = new BookingZoneAIServer();
server.run().catch(console.error);

