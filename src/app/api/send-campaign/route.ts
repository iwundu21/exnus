import { NextRequest, NextResponse } from 'next/server';
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

// IMPORTANT: Replace with your actual service account credentials
// You can get this from your Firebase project settings
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
  : null;

if (!getApps().length) {
    if (!serviceAccount) {
        console.error("Firebase Service Account Key is not set in environment variables. Email sending will fail.");
    } else {
        initializeApp({
            credential: cert(serviceAccount),
        });
    }
}

const db = getFirestore();
const adminAuth = getAuth();

export async function POST(request: NextRequest) {
  try {
    // 1. Verify Authentication
    const idToken = request.headers.get('authorization')?.split('Bearer ')[1];
    if (!idToken) {
      return NextResponse.json({ error: 'Unauthorized: No token provided' }, { status: 401 });
    }

    let decodedToken;
    try {
        decodedToken = await adminAuth.verifyIdToken(idToken);
    } catch (error) {
        return NextResponse.json({ error: 'Unauthorized: Invalid token' }, { status: 401 });
    }

    // Optional: Add an admin check using custom claims if you have them
    // if (decodedToken.isAdmin !== true) {
    //   return NextResponse.json({ error: 'Forbidden: User is not an admin' }, { status: 403 });
    // }

    // 2. Get Campaign ID from request body
    const { campaignId } = await request.json();
    if (!campaignId) {
      return NextResponse.json({ error: 'Campaign ID is required' }, { status: 400 });
    }
    
    // 3. Fetch Campaign and Subscribers from Firestore
    const campaignDoc = await db.collection('email_campaigns').doc(campaignId).get();
    if (!campaignDoc.exists) {
      return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });
    }
    const campaignData = campaignDoc.data();

    const subscribersSnapshot = await db.collection('subscribers').get();
    const subscribers = subscribersSnapshot.docs.map(doc => doc.data());

    if (!campaignData || subscribers.length === 0) {
        await db.collection('email_campaigns').doc(campaignId).update({ sentAt: new Date(), status: 'completed_no_subscribers' });
        return NextResponse.json({ message: 'Campaign processed, but no subscribers to email.' });
    }
    
    console.log(`--- Starting Simulated Email Campaign: "${campaignData.subject}" ---`);

    // 4. Simulate Email Sending
    for (const subscriber of subscribers) {
        console.log(`[SIMULATION] Sending email to: ${subscriber.email}`);
        console.log(`  Subject: ${campaignData.subject}`);
        console.log(`  Body: Rendering HTML...`);
        // In a real scenario, you would use an email service SDK here:
        // await emailService.send({
        //   to: subscriber.email,
        //   from: 'your-email@example.com',
        //   subject: campaignData.subject,
        //   html: campaignData.body,
        // });
    }
    
    console.log(`--- Finished Simulated Campaign. ${subscribers.length} emails would have been sent. ---`);


    // 5. Update Campaign Status
    await db.collection('email_campaigns').doc(campaignId).update({ sentAt: new Date(), status: 'completed_simulation' });

    return NextResponse.json({ message: 'Campaign simulation completed successfully' });

  } catch (error: any) {
    console.error('API Error sending campaign:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
