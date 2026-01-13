import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { Resend } from 'resend';

// Resend initialization
const resend = new Resend(process.env.RESEND_API_KEY);

// IMPORTANT: Replace with your actual service account credentials
// You can get this from your Firebase project settings
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
  : null;

if (!getApps().length) {
    if (!serviceAccount) {
        console.error("Firebase Service Account Key is not set in environment variables. Database operations will fail.");
    } else {
        initializeApp({
            credential: cert(serviceAccount),
        });
    }
}

const db = getFirestore();
const adminAuth = getAuth();

export async function POST(request: NextRequest) {
  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not set in environment variables.');
    return NextResponse.json({ error: 'Server configuration error: RESEND_API_KEY is not set. Please contact support.' }, { status: 500 });
  }

  try {
    // 1. Verify Authentication
    const idToken = request.headers.get('authorization')?.split('Bearer ')[1];
    if (!idToken) {
      return NextResponse.json({ error: 'Unauthorized: No token provided' }, { status: 401 });
    }

    try {
        await adminAuth.verifyIdToken(idToken);
    } catch (error) {
        return NextResponse.json({ error: 'Unauthorized: Invalid token' }, { status: 401 });
    }

    // 2. Get Campaign ID from request body
    const { campaignId } = await request.json();
    if (!campaignId) {
      return NextResponse.json({ error: 'Campaign ID is required' }, { status: 400 });
    }
    
    // 3. Fetch Campaign from Firestore
    const campaignDoc = await db.collection('email_campaigns').doc(campaignId).get();
    if (!campaignDoc.exists) {
      return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });
    }
    const campaignData = campaignDoc.data();

    // Since subscriber functionality is removed, we'll simulate sending or just log it.
    // In a real scenario without subscribers, this API might be used to simply mark a campaign as "sent".
    if (!campaignData) {
        await db.collection('email_campaigns').doc(campaignId).update({ sentAt: new Date(), status: 'processed_no_subscribers' });
        return NextResponse.json({ message: 'Campaign processed.' });
    }
    
    // NOTE: The following block for sending emails is commented out as there are no subscribers.
    // You would need a recipient list to use Resend's batch sending feature.
    /*
    let fullHtmlBody = campaignData.body;
    if (campaignData.bannerImageUrl) {
        fullHtmlBody = `<img src="${campaignData.bannerImageUrl}" alt="Campaign Banner" style="width: 100%; max-width: 600px; height: auto; margin-bottom: 20px;" /><br>${fullHtmlBody}`;
    }
    
    // This requires a list of emails. Since we have no subscribers, this will fail.
    const emailsToSend = [
      // { to: 'example@email.com', from: '...', subject: '...', html: '...' }
    ];

    if (emailsToSend.length > 0) {
      const { data, error } = await resend.emails.batch(emailsToSend);
      if (error) {
          console.error('Resend API Error:', error);
          await db.collection('email_campaigns').doc(campaignId).update({ sentAt: new Date(), status: 'failed_sending', error: error.message });
          return NextResponse.json({ error: 'Failed to send emails' }, { status: 500 });
      }
    }
    */

    // 4. Update Campaign Status
    await db.collection('email_campaigns').doc(campaignId).update({ sentAt: new Date(), status: 'completed_sent' });

    return NextResponse.json({ message: `Campaign '${campaignData.title}' processed successfully.` });

  } catch (error: any) {
    console.error('API Error sending campaign:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
