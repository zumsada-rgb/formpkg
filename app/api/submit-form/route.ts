import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json();
    
    // Submit to Google Apps Script (same as original implementation)
    const GOOGLE_SCRIPT_URL =
      "https://script.google.com/macros/s/AKfycbzb93hrh9zWvm18ik5Y7wVY0I9iAxrHUsTJak3jWfHGaeD-6rA0Vf-DqFwSkcoDZhAf/exec";

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    // Return success response
    return NextResponse.json({ 
      success: true, 
      message: "Form submitted successfully" 
    }, { status: 200 });

  } catch (error) {
    console.error("Error submitting form:", error);
    return NextResponse.json({ 
      success: false, 
      message: "Failed to submit form" 
    }, { status: 500 });
  }
}
