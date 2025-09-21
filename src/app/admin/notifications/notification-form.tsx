"use client";

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  generateNotification,
  type NotificationOutput,
} from '@/ai/flows/automated-notifications';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Mail, Sparkles } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const NotificationInputSchema = z.object({
  notificationType: z.enum([
    'registrationConfirmation',
    'eventReminder',
    'resultAnnouncement',
  ]),
  participantName: z.string().min(1, 'Participant name is required.'),
  eventName: z.string().min(1, 'Event name is required.'),
  eventDate: z.string().min(1, 'Event date is required.'),
  registrationId: z.string().min(1, 'Registration ID is required.'),
  eventResults: z.string().optional(),
  adminName: z.string().min(1, 'Admin name is required.'),
});

type NotificationFormValues = z.infer<typeof NotificationInputSchema>;

export default function NotificationForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState<NotificationOutput | null>(null);

  const form = useForm<NotificationFormValues>({
    resolver: zodResolver(NotificationInputSchema),
    defaultValues: {
      notificationType: 'registrationConfirmation',
      participantName: 'Jane Doe',
      eventName: 'RoboWars',
      eventDate: new Date().toISOString().split('T')[0],
      registrationId: `REG-${Date.now()}`,
      eventResults: '',
      adminName: 'Admin Team',
    },
  });

  async function onSubmit(data: NotificationFormValues) {
    setIsLoading(true);
    setOutput(null);
    try {
      const result = await generateNotification(data);
      setOutput(result);
      toast({
        title: 'Notification Generated!',
        description: 'The email content has been created successfully.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate the notification. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="notificationType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Notification Type</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a notification type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="registrationConfirmation">
                      Registration Confirmation
                    </SelectItem>
                    <SelectItem value="eventReminder">Event Reminder</SelectItem>
                    <SelectItem value="resultAnnouncement">
                      Result Announcement
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="participantName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Participant Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="eventName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Event Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="eventDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Event Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="registrationId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Registration ID</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="eventResults"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Event Results (optional)</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., 'Congratulations! You won 1st place.'" {...field} />
                </FormControl>
                 <FormDescription>Only needed for 'Result Announcement' type.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
              control={form.control}
              name="adminName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Admin/Sender Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Generate Notification
          </Button>
        </form>
      </Form>
      
      <div className="flex items-center justify-center">
        <Separator orientation="vertical" className="hidden lg:block h-3/4" />
        <Separator orientation="horizontal" className="block lg:hidden w-3/4" />
      </div>

      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Generated Email Preview
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading && (
             <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">Generating content...</p>
             </div>
          )}
          {!isLoading && !output && (
             <div className="flex flex-col items-center justify-center h-64 space-y-4 text-center">
                <Sparkles className="h-8 w-8 text-muted-foreground" />
                <p className="text-muted-foreground">The generated email will appear here.</p>
             </div>
          )}
          {output && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="emailSubject" className="text-sm font-semibold">Subject</Label>
                <Input id="emailSubject" readOnly value={output.emailSubject} className="mt-1 bg-white" />
              </div>
              <div>
                <Label htmlFor="emailBody" className="text-sm font-semibold">Body</Label>
                <Textarea id="emailBody" readOnly value={output.emailBody} className="mt-1 h-64 bg-white" />
              </div>
               <Button className="w-full">Copy to Clipboard</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
