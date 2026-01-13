'use client';

import { useState, useEffect, useMemo } from 'react';
import { useUser, useFirebase, useMemoFirebase } from '@/firebase/provider';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Loader2, LogOut, Send, Trash2, Users, Image as ImageIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { format } from 'date-fns';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import Image from 'next/image';

type Campaign = {
  id: string;
  title: string;
  subject: string;
  body: string;
  bannerImageUrl?: string;
  createdAt: { toDate: () => Date };
  sentAt: { toDate: () => Date } | null;
};

type Subscriber = {
    id: string;
    email: string;
    subscribedAt: { toDate: () => Date };
}

export default function AdminDashboard() {
  const { user, isUserLoading } = useUser();
  const { firestore, auth } = useFirebase();
  const router = useRouter();
  const { toast } = useToast();

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [bannerImage, setBannerImage] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);

  const campaignsRef = useMemoFirebase(() => firestore && user ? collection(firestore, 'email_campaigns') : null, [firestore, user]);
  const { data: campaigns, isLoading: campaignsLoading } = useCollection<Campaign>(campaignsRef);

  const subscribersRef = useMemoFirebase(() => firestore && user ? collection(firestore, 'subscribers') : null, [firestore, user]);
  const { data: subscribers, isLoading: subscribersLoading } = useCollection<Subscriber>(subscribersRef);


  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/admin/login');
    }
  }, [user, isUserLoading, router]);
  
  const handleBannerImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setBannerImage(reader.result as string);
        };
        reader.readAsDataURL(file);
    }
  }


  const handleSendCampaign = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firestore || !campaignsRef || !user) return;
    setIsSending(true);

    try {
      const newCampaign = {
        title,
        subject,
        body,
        bannerImageUrl: bannerImage,
        createdAt: serverTimestamp(),
        sentAt: null,
      };
      
      // 1. Save the campaign to Firestore
      const docRef = await addDoc(campaignsRef, newCampaign);

      // 2. Trigger the API to "send" the email
      const idToken = await user.getIdToken();
      const response = await fetch('/api/send-campaign', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${idToken}`
          },
          body: JSON.stringify({ campaignId: docRef.id }),
      });

      if (!response.ok) {
        const errorData = await response.json();
         if (response.status === 500 && errorData.error?.includes('RESEND_API_KEY is not set')) {
            throw new Error('Email sending failed: The RESEND_API_KEY is missing on the server. Please configure it.');
        }
        throw new Error(errorData.error || 'Failed to send campaign');
      }

      toast({
        title: 'Campaign Sent!',
        description: 'Your email campaign has been successfully queued for sending.',
      });

      setTitle('');
      setSubject('');
      setBody('');
      setBannerImage(null);

    } catch (error: any) {
      console.error('Error sending campaign:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message || 'There was a problem sending the campaign.',
      });
    } finally {
      setIsSending(false);
    }
  };

  const handleLogout = () => {
    auth.signOut();
    router.push('/admin/login');
  };
  
  const formatDate = (date: { toDate: () => Date } | null | undefined) => {
    if (!date) return 'N/A';
    return format(date.toDate(), 'MMM d, yyyy, h:mm a');
  };


  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
            <Button variant="ghost" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
            </Button>
        </div>
      </header>
      
      <main className="container mx-auto p-4 md:p-8 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Create New Email Campaign</CardTitle>
                    <CardDescription>Draft and send an email to all your subscribers.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSendCampaign} className="space-y-4">
                        <Input
                        type="text"
                        placeholder="Campaign Title (for internal reference)"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="bg-background"
                        />
                        <Input
                        type="text"
                        placeholder="Email Subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        required
                        className="bg-background"
                        />

                        <div>
                            <label htmlFor="banner-upload" className="block text-sm font-medium text-muted-foreground mb-2">Banner Image (Optional)</label>
                            <Input
                                id="banner-upload"
                                type="file"
                                accept="image/*"
                                onChange={handleBannerImageUpload}
                                className="bg-background file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                            />
                        </div>
                        
                        {bannerImage && (
                            <div className="mt-4">
                                <p className="text-sm font-medium text-muted-foreground mb-2">Image Preview:</p>
                                <Image src={bannerImage} alt="Banner preview" width={500} height={200} className="rounded-lg object-cover w-full" />
                            </div>
                        )}

                        <Textarea
                        placeholder="Email Body (HTML is supported)"
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        required
                        className="min-h-[200px] bg-background"
                        />
                        <Button type="submit" disabled={isSending} className="w-full">
                        {isSending ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                            <Send className="mr-2 h-4 w-4" />
                        )}
                        Send Campaign
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Past Campaigns</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Subject</TableHead>
                                <TableHead>Created</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {campaignsLoading ? (
                                <TableRow><TableCell colSpan={3} className="text-center"><Loader2 className="mx-auto h-6 w-6 animate-spin" /></TableCell></TableRow>
                            ) : campaigns && campaigns.length > 0 ? (
                                campaigns.map(campaign => (
                                    <TableRow key={campaign.id}>
                                        <TableCell>{campaign.title}</TableCell>
                                        <TableCell>{campaign.subject}</TableCell>
                                        <TableCell>{formatDate(campaign.createdAt)}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow><TableCell colSpan={3} className="text-center">No campaigns sent yet.</TableCell></TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>

        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Users className="w-5 h-5"/>
                        Subscribers
                    </CardTitle>
                     <CardDescription>Total: {subscribers?.length ?? 0}</CardDescription>
                </CardHeader>
                <CardContent>
                     <div className="max-h-96 overflow-y-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Subscribed</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {subscribersLoading ? (
                                    <TableRow><TableCell colSpan={2} className="text-center"><Loader2 className="mx-auto h-6 w-6 animate-spin" /></TableCell></TableRow>
                                ) : subscribers && subscribers.length > 0 ? (
                                    subscribers.map(subscriber => (
                                        <TableRow key={subscriber.id}>
                                            <TableCell className="font-medium">{subscriber.email}</TableCell>
                                            <TableCell className="text-sm text-muted-foreground">{formatDate(subscriber.subscribedAt)}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow><TableCell colSpan={2} className="text-center">No subscribers yet.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
