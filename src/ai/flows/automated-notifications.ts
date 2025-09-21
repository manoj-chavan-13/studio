'use server';

/**
 * @fileOverview Automated notification system using GenAI to generate personalized email updates for participants.
 *
 * - generateNotification - A function to generate personalized email notifications.
 * - NotificationInput - The input type for the generateNotification function.
 * - NotificationOutput - The return type for the generateNotification function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NotificationInputSchema = z.object({
  notificationType: z
    .enum(['registrationConfirmation', 'eventReminder', 'resultAnnouncement'])
    .describe('The type of notification to generate.'),
  participantName: z.string().describe('The name of the participant.'),
  eventName: z.string().describe('The name of the event.'),
  eventDate: z.string().describe('The date of the event.'),
  registrationId: z.string().describe('The unique registration ID.'),
  eventResults: z.string().optional().describe('The results of the event (if applicable).'),
  adminName: z.string().describe('The name of the admin generating the notification.'),
});

export type NotificationInput = z.infer<typeof NotificationInputSchema>;

const NotificationOutputSchema = z.object({
  emailSubject: z.string().describe('The subject of the email.'),
  emailBody: z.string().describe('The body of the email.'),
});

export type NotificationOutput = z.infer<typeof NotificationOutputSchema>;

export async function generateNotification(input: NotificationInput): Promise<NotificationOutput> {
  return automatedNotificationsFlow(input);
}

const notificationPrompt = ai.definePrompt({
  name: 'notificationPrompt',
  input: {schema: NotificationInputSchema},
  output: {schema: NotificationOutputSchema},
  prompt: `You are an AI assistant that generates personalized email notifications for participants of a technical festival.

You will receive the following information:
- Notification Type: {{{notificationType}}}
- Participant Name: {{{participantName}}}
- Event Name: {{{eventName}}}
- Event Date: {{{eventDate}}}
- Registration ID: {{{registrationId}}}
- Event Results: {{{eventResults}}}
- Admin Name: {{{adminName}}}

Based on this information, generate an email subject and body that is appropriate for the notification type.

If the notification type is registrationConfirmation, confirm the participant's registration for the event and provide their registration ID.
If the notification type is eventReminder, remind the participant about the upcoming event and provide the event date.
If the notification type is resultAnnouncement, announce the results of the event and congratulate the participant (if applicable).

The email should be professional, friendly, and informative.

Output:
Email Subject: [Generated Email Subject]
Email Body: [Generated Email Body]`,
});

const automatedNotificationsFlow = ai.defineFlow(
  {
    name: 'automatedNotificationsFlow',
    inputSchema: NotificationInputSchema,
    outputSchema: NotificationOutputSchema,
  },
  async input => {
    const {output} = await notificationPrompt(input);
    return output!;
  }
);
