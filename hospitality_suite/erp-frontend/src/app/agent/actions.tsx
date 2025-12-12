'use server';

import { createAI, createStreamableUI, getMutableAIState, streamUI } from 'ai/rsc';
import { google } from '@ai-sdk/google';
import { z } from 'zod';
import { BookingCard } from '@/components/agent/booking-card';
import { GroupVotingCard } from '@/components/agent/group-voting-card';
import { ImmersiveView } from '@/components/agent/immersive-view';
import { BotMessage, Spinner } from '@/components/agent/message';
import { fetchVenues, Venue } from '@/lib/api-client';
import React from 'react';

// Define the state types
export type ClientMessage = {
  id: number;
  role: 'user' | 'assistant';
  display: React.ReactNode;
};

export type ServerMessage = {
  role: 'user' | 'assistant' | 'system';
  content: string;
};

export async function submitUserMessage(input: string) {
  'use server';

  const history = getMutableAIState<typeof AI>();
  
  // Update history with user message
  history.update([
    ...history.get(),
    { role: 'user', content: input }
  ]);

  const ui = createStreamableUI(
    <BotMessage className="items-center">
      <Spinner />
    </BotMessage>
  );

  (async () => {
    try {
      const result = await streamUI({
        model: google('models/gemini-1.5-pro-latest') as any,
        system: `You are the BookingZone Interactive Agent (2030 Edition).
Your goal is to help users find and book out-of-home entertainment experiences.
You do NOT just talk. You "generate" interfaces.

TOOLS AVAILABLE:
1. 'showVenues': Use when user asks for options/venues.
2. 'createGroupVote': Use when user mentions friends, group, voting, or organizing.
3. 'showImmersiveView': Use when user wants to "see", "view", "preview", or "tour" a venue.

Be concise, futuristic, and helpful.
Context: The user is looking for fun things to do tonight.
Current time: 7:00 PM Friday.
User location: Downtown.`,
        messages: [...history.get(), { role: 'user', content: input }],
        text: ({ content, done }) => {
          if (done) {
            const currentMessages = history.get();
            history.done([
              ...currentMessages,
              { role: 'assistant', content }
            ] as ServerMessage[]);
            ui.done(
              <BotMessage>
                {content}
              </BotMessage>
            );
          } else {
            ui.update(
              <BotMessage>
                {content}
              </BotMessage>
            );
          }
          return <></>;
        },
        tools: {
          showVenues: {
            description: 'Show booking options for venues matching the user criteria',
            parameters: z.object({
              type: z.enum(['bowling', 'arcade', 'vr', 'dining', 'cinema', 'any']).optional(),
              count: z.number().default(3).describe('Number of venues to show'),
            }),
            generate: async function* ({ type, count }) {
              yield <BotMessage><Spinner /></BotMessage>;
              
              try {
                const matches = await fetchVenues(type);
                
                // If API returns empty, handle gracefully
                if (!matches || matches.length === 0) {
                    const messages = history.get();
                    history.done([
                        ...messages,
                        { role: 'assistant', content: `[No venues found for ${type}]` }
                    ] as ServerMessage[]);
                    return (
                        <BotMessage>
                            I checked the live database, but I couldn't find any available {type || 'entertainment'} venues matching your criteria right now.
                        </BotMessage>
                    );
                }
                
                const results = matches.slice(0, count);
                
                const messages = history.get();
                history.done([
                    ...messages,
                    { role: 'assistant', content: `[Showing ${results.length} ${type || 'entertainment'} venues]` }
                ] as ServerMessage[]);

                return (
                    <div className="space-y-4 my-4">
                    <BotMessage>
                        I found {results.length} options for you.
                    </BotMessage>
                    <div className="flex flex-col gap-4 overflow-x-auto pb-4 snap-x">
                        {results.map((venue: Venue) => (
                        <BookingCard key={venue.id} venue={venue} />
                        ))}
                    </div>
                    </div>
                );

              } catch (error: any) {
                  console.error('Tool Error:', error);
                  const messages = history.get();
                  history.done([
                    ...messages,
                    { role: 'assistant', content: `[Error fetching venues: ${error.message}]` }
                  ] as ServerMessage[]);
                  
                  return (
                      <BotMessage className="text-red-400">
                          ⚠️ Connection Error: I cannot reach the central venue database right now. Please try again later.
                      </BotMessage>
                  );
              }
            },
          },
          createGroupVote: {
            description: 'Create a voting card for a group of friends to choose a venue',
            parameters: z.object({
              activityType: z.string().describe('The type of activity (e.g. Bowling)'),
              friends: z.array(z.string()).default(['Mike', 'Sarah', 'Jen']).describe('Names of friends'),
            }),
            generate: async function* ({ activityType, friends }) {
              yield <BotMessage><Spinner /></BotMessage>;

              const messages = history.get();
              history.done([
                ...messages,
                { role: 'assistant', content: `[Created group vote for ${activityType} with ${friends.join(', ')}]` }
              ] as ServerMessage[]);

              return (
                <div className="my-4">
                   <BotMessage>
                    I've contacted {friends.join(', ')}. Here is the live voting status:
                  </BotMessage>
                  <div className="mt-4">
                    <GroupVotingCard 
                        title={`${activityType} Night`}
                        friends={friends}
                        options={[
                            { id: 'opt1', name: 'Neon Lanes', time: '7:00 PM', votes: 1, voters: ['ME'] },
                            { id: 'opt2', name: 'Retro Bowl', time: '8:30 PM', votes: 0, voters: [] },
                            { id: 'opt3', name: 'Luxury Strikes', time: '9:00 PM', votes: 0, voters: [] },
                        ]}
                    />
                  </div>
                </div>
              );
            }
          },
          showImmersiveView: {
            description: 'Show a 3D or video immersive preview of a specific venue',
            parameters: z.object({
              venueName: z.string().describe('Name of the venue'),
              type: z.enum(['video', '3d']).default('video'),
            }),
            generate: async function* ({ venueName, type }) {
              yield <BotMessage><Spinner /></BotMessage>;

              const messages = history.get();
              history.done([
                ...messages,
                { role: 'assistant', content: `[Showing immersive view of ${venueName}]` }
              ] as ServerMessage[]);

              return (
                <div className="my-4">
                   <BotMessage>
                    Transporting you to {venueName}...
                  </BotMessage>
                  <div className="mt-4">
                    <ImmersiveView 
                        venueName={venueName}
                        type={type}
                        url="/video/demo.mp4"
                    />
                  </div>
                </div>
              );
            }
          }
        },
      });

      return result;
    } catch (error) {
      console.error('AI Error:', error);
      ui.done(
        <BotMessage>
          System Malfunction: Unable to connect to Neural Grid (API Key Missing?). 
          Please set GOOGLE_GENERATIVE_AI_API_KEY in .env.local
        </BotMessage>
      );
    }
  })();

  return {
    id: Date.now(),
    display: ui.value,
  };
}

// Create the AI provider
export const AI = createAI<ServerMessage[], ClientMessage[]>({
  actions: {
    submitUserMessage,
  },
  initialUIState: [],
  initialAIState: [],
});
