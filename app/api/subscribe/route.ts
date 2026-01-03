import { NextRequest, NextResponse } from 'next/server';

interface SubscribeRequest {
  name: string;
  email: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: SubscribeRequest = await request.json();
    const { name, email } = body;

    // Validate input
    if (!name || !email) {
      return NextResponse.json(
        { message: 'Name and email are required.' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    // Check if Mailchimp is configured
    const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY;
    const MAILCHIMP_SERVER_PREFIX = process.env.MAILCHIMP_SERVER_PREFIX;
    const MAILCHIMP_AUDIENCE_ID = process.env.MAILCHIMP_AUDIENCE_ID;

    if (!MAILCHIMP_API_KEY || !MAILCHIMP_SERVER_PREFIX || !MAILCHIMP_AUDIENCE_ID) {
      console.error('Mailchimp environment variables not configured');
      return NextResponse.json(
        {
          message: 'Email subscription is not configured yet. Please check back soon or contact the site administrator.',
          configured: false,
        },
        { status: 503 }
      );
    }

    // Subscribe to Mailchimp
    const mailchimpUrl = `https://${MAILCHIMP_SERVER_PREFIX}.api.mailchimp.com/3.0/lists/${MAILCHIMP_AUDIENCE_ID}/members`;

    // Generate MD5 hash of email for Mailchimp subscriber hash
    const crypto = await import('crypto');
    const subscriberHash = crypto
      .createHash('md5')
      .update(email.toLowerCase())
      .digest('hex');

    // Split name into first and last (simple approach)
    const nameParts = name.trim().split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';

    const mailchimpData = {
      email_address: email.toLowerCase(),
      status: 'subscribed',
      merge_fields: {
        FNAME: firstName,
        LNAME: lastName,
      },
      tags: ['Secret Place Guide'],
    };

    const mailchimpResponse = await fetch(mailchimpUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${MAILCHIMP_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(mailchimpData),
    });

    const responseData = await mailchimpResponse.json();

    // Handle Mailchimp errors
    if (!mailchimpResponse.ok) {
      console.error('Mailchimp API error:', responseData);

      // Check if user is already subscribed
      if (responseData.title === 'Member Exists') {
        return NextResponse.json(
          { message: 'This email is already subscribed! Check your inbox for the guide.' },
          { status: 200 } // Return 200 so user still gets download
        );
      }

      // Check for invalid email
      if (responseData.title === 'Invalid Resource' || responseData.title === 'Forgotten Email Not Subscribed') {
        return NextResponse.json(
          { message: 'This email address appears to be invalid. Please check and try again.' },
          { status: 400 }
        );
      }

      // Generic error
      return NextResponse.json(
        { message: 'Failed to subscribe. Please try again later.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        message: 'Successfully subscribed! Check your inbox.',
        success: true,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Subscription error:', error);
    return NextResponse.json(
      { message: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}

// Reject other methods
export async function GET() {
  return NextResponse.json(
    { message: 'Method not allowed' },
    { status: 405 }
  );
}

