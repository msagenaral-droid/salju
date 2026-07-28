import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { mockAccounts, mockAnalyticsMap, mockPosts, mockMessages } from './src/mockData';
import { InstagramPost, DirectMessage } from './src/types';

// In-memory data store for live additions
let postsStore: InstagramPost[] = [...mockPosts];
let messagesStore: DirectMessage[] = [...mockMessages];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client lazily/safely
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is not set. Gemini endpoints will return fallback AI responses.');
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // --- REST API ENDPOINTS ---

  // Get Accounts List
  app.get('/api/accounts', (req, res) => {
    res.json(mockAccounts);
  });

  // Get Analytics for Account
  app.get('/api/analytics/:handle', (req, res) => {
    const { handle } = req.params;
    const analytics = mockAnalyticsMap[handle] || mockAnalyticsMap['urban_aesthetics'];
    res.json(analytics);
  });

  // Get Posts for Account
  app.get('/api/posts/:handle', (req, res) => {
    const { handle } = req.params;
    const accountPosts = postsStore.filter((p) => p.accountHandle === handle);
    res.json(accountPosts);
  });

  // Create or Schedule New Post
  app.post('/api/posts', (req, res) => {
    const newPostData = req.body;
    const newPost: InstagramPost = {
      id: `post_${Date.now()}`,
      accountHandle: newPostData.accountHandle || 'urban_aesthetics',
      type: newPostData.type || 'image',
      mediaUrl: newPostData.mediaUrl || 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=80',
      additionalMedia: newPostData.additionalMedia || [],
      caption: newPostData.caption || '',
      hashtags: newPostData.hashtags || [],
      postedAt: newPostData.postedAt || new Date().toISOString(),
      status: newPostData.status || 'published',
      likesCount: newPostData.status === 'published' ? Math.floor(Math.random() * 500) + 50 : 0,
      commentsCount: 0,
      sharesCount: 0,
      savesCount: 0,
      reach: newPostData.status === 'published' ? Math.floor(Math.random() * 2000) + 200 : 0,
      impressions: newPostData.status === 'published' ? Math.floor(Math.random() * 3000) + 300 : 0,
      engagementRate: newPostData.status === 'published' ? 4.5 : 0,
      pinned: false,
    };

    postsStore.unshift(newPost);
    res.status(201).json(newPost);
  });

  // Delete Post
  app.delete('/api/posts/:id', (req, res) => {
    const { id } = req.params;
    postsStore = postsStore.filter((p) => p.id !== id);
    res.json({ success: true, id });
  });

  // Get Messages
  app.get('/api/messages/:handle', (req, res) => {
    res.json(messagesStore);
  });

  // Send DM Reply
  app.post('/api/messages/reply', (req, res) => {
    const { messageId, text } = req.body;
    const conversation = messagesStore.find((m) => m.id === messageId);
    if (!conversation) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    const newMsg = {
      id: `msg_${Date.now()}`,
      sender: 'user' as const,
      text,
      timestamp: 'Just now',
    };

    conversation.messages.push(newMsg);
    conversation.lastMessage = `You: ${text}`;
    conversation.timestamp = 'Just now';

    res.json(conversation);
  });

  // --- GEMINI AI INTEGRATIONS (SERVER-SIDE) ---

  // 1. AI Caption Generator
  app.post('/api/ai/generate-caption', async (req, res) => {
    const { topic, tone, niche, includeEmoji, includeHashtags, callToAction } = req.body;
    const ai = getAiClient();

    if (!ai) {
      return res.json({
        caption: `✨ Elevating your daily space with ${topic || 'aesthetic design'}. Clean lines, subtle tones, and timeless functionality. ${callToAction || 'Tap the link in bio to explore more!'}`,
        hashtags: ['#interiorinspo', '#minimalism', '#designstudio', '#aesthetic', '#lifestyle'],
        ctaSuggestion: callToAction || 'Drop a comment below with your favorite detail!',
      });
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Generate an engaging Instagram caption for an account in the "${niche || 'Lifestyle & Design'}" niche.
Topic/Image description: "${topic}".
Tone: ${tone || 'aesthetic & inspiring'}.
Include Emojis: ${includeEmoji !== false ? 'Yes' : 'No'}.
Desired Call to Action: "${callToAction || 'Ask followers to comment or save the post'}".

Return a clean JSON object with:
- "caption": The formatted caption text.
- "hashtags": Array of 8-12 high-performing niche hashtags (including the # symbol).
- "ctaSuggestion": A strong call-to-action suggestion.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              caption: { type: Type.STRING },
              hashtags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              ctaSuggestion: { type: Type.STRING },
            },
            required: ['caption', 'hashtags', 'ctaSuggestion'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json(parsed);
    } catch (err: any) {
      console.error('Gemini Caption Generation Error:', err);
      res.json({
        caption: `✨ Elevating ${topic || 'your grid'} with intentional details. Clean aesthetics & modern simplicity.`,
        hashtags: ['#aesthetic', '#designinspo', '#creatorgrid', '#lifestyle', '#instagramgrid'],
        ctaSuggestion: 'Save this post for your next project inspiration!',
      });
    }
  });

  // 2. AI Hashtag Suggestions
  app.post('/api/ai/suggest-hashtags', async (req, res) => {
    const { topic, niche } = req.body;
    const ai = getAiClient();

    if (!ai) {
      return res.json({
        hashtags: ['#designinspiration', '#aestheticfeed', '#modernliving', '#minimalism', '#contentcreator', '#instagramdashboard', '#visualidentity', '#curatedlife'],
      });
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Provide 15 targeted, high-reach Instagram hashtags for a post about "${topic}" in the "${niche}" niche. Mix high-density (popular) and low-density (niche community) hashtags.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              hashtags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ['hashtags'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json(parsed);
    } catch (err) {
      res.json({
        hashtags: ['#designinspo', '#aestheticfeed', '#creativestudio', '#trendingreels', '#minimalism'],
      });
    }
  });

  // 3. AI Account Audit & Growth Strategy Advisor
  app.post('/api/ai/audit-account', async (req, res) => {
    const { handle, accountStats, topPostType } = req.body;
    const ai = getAiClient();

    if (!ai) {
      return res.json({
        overallScore: 88,
        summary: `Account @${handle} demonstrates strong audience engagement and high reel watch retention. Strategic growth lies in posting more multi-slide Carousels during peak evening hours.`,
        strengths: [
          'Exceptional Reel completion rate (82%+ avg watch time)',
          'High share-to-like ratio indicating viral value',
          'Consistent visual branding across grid posts',
        ],
        weaknesses: [
          'Under-utilizing Instagram Stories for daily audience touchpoints',
          'Captions lack direct comment-triggering call-to-actions',
        ],
        growthRecommendations: [
          {
            category: 'Content Format',
            actionItem: 'Post 2 educational Carousels weekly showcasing step-by-step design processes.',
            expectedImpact: 'High',
          },
          {
            category: 'Posting Schedule',
            actionItem: 'Schedule Reels between 6:00 PM and 8:30 PM EST for maximum reach.',
            expectedImpact: 'High',
          },
          {
            category: 'Community Engagement',
            actionItem: 'Reply to comments within 30 minutes of posting to boost algorithm velocity.',
            expectedImpact: 'Medium',
          },
        ],
        trendingHashtags: ['#designprocess', '#spatialdesign', '#reelsviral', '#creatorstudio', '#aestheticreels'],
      });
    }

    try {
      const prompt = `Conduct a expert Instagram Account Audit and Growth Strategy for account "@${handle}".
Account details:
Followers: ${accountStats?.followersCount || 128000}
Top Content Format: ${topPostType || 'Reels & Carousels'}
Recent Reach: ${accountStats?.reach || 842000}

Provide an insightful, actionable growth report in JSON with:
- overallScore: number (1-100)
- summary: string (2-3 sentences)
- strengths: array of strings (3 bullet points)
- weaknesses: array of strings (2 bullet points)
- growthRecommendations: array of objects { category, actionItem, expectedImpact ("High"|"Medium"|"Low") }
- trendingHashtags: array of 5 trending hashtags for this niche.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallScore: { type: Type.NUMBER },
              summary: { type: Type.STRING },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              growthRecommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    category: { type: Type.STRING },
                    actionItem: { type: Type.STRING },
                    expectedImpact: { type: Type.STRING },
                  },
                },
              },
              trendingHashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ['overallScore', 'summary', 'strengths', 'weaknesses', 'growthRecommendations', 'trendingHashtags'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json(parsed);
    } catch (err: any) {
      console.error('Gemini Audit Error:', err);
      res.json({
        overallScore: 85,
        summary: `Strong account metrics for @${handle}. Focus on increasing Carousel frequency and optimizing story engagement stickers.`,
        strengths: ['High reel retention', 'Clean visual branding'],
        weaknesses: ['Story consistency'],
        growthRecommendations: [
          { category: 'Schedule', actionItem: 'Post consistently during peak evening hours.', expectedImpact: 'High' },
        ],
        trendingHashtags: ['#creatorgrowth', '#instagramreels', '#contentstrategy'],
      });
    }
  });

  // 4. AI Smart DM Reply Generator
  app.post('/api/ai/smart-dm-reply', async (req, res) => {
    const { contactName, contactMessage, tone } = req.body;
    const ai = getAiClient();

    if (!ai) {
      return res.json({
        reply: `Hi ${contactName}! Thanks so much for reaching out. We would love to collaborate! Could you email our partnership team at hello@urbanaesthetics.design with your media kit? ✨`,
      });
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Draft a professional yet friendly Instagram Direct Message reply to ${contactName}.
Sender Message: "${contactMessage}"
Tone: ${tone || 'Warm, professional, & concise'}.

Return a JSON object with:
- "reply": The recommended reply message string.`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: { type: Type.STRING },
            },
            required: ['reply'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      res.json(parsed);
    } catch (err) {
      res.json({
        reply: `Hi ${contactName}! Thanks for your message. We appreciate your support and will get back to you shortly!`,
      });
    }
  });

  // Vite Middleware integration for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Instagram Dashboard Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
