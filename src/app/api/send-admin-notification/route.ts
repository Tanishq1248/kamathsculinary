import { NextRequest, NextResponse } from "next/server";
import { db } from "@/app/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import nodemailer from "nodemailer";

// Initialize Twilio for WhatsApp
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;
const adminPhoneNumber = process.env.ADMIN_WHATSAPP_NUMBER;
const adminEmail = process.env.ADMIN_EMAIL;
const emailPassword = process.env.EMAIL_PASSWORD;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Save notification to Firestore for admin dashboard
    const notificationsRef = collection(db, "admin_notifications");
    await addDoc(notificationsRef, {
      type: "booking",
      bookingId: body.bookingId,
      fullName: body.fullName,
      phone: body.phone,
      email: body.email,
      date: body.date,
      time: body.time,
      guests: body.guests,
      specialRequests: body.specialRequests,
      createdAt: serverTimestamp(),
      read: false,
    });

    const bookingDetails = `
    📋 NEW BOOKING RECEIVED
    
    Booking ID: ${body.bookingId}
    Name: ${body.fullName}
    Phone: ${body.phone}
    Email: ${body.email}
    Date: ${body.date}
    Time: ${body.time}
    Number of Guests: ${body.guests}
    Special Requests: ${body.specialRequests || "None"}
    `;

    // Send Email to Admin
    if (adminEmail && emailPassword) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: adminEmail,
            pass: emailPassword,
          },
        });

        await transporter.sendMail({
          from: adminEmail,
          to: adminEmail,
          subject: `New Booking: ${body.fullName}`,
          html: `
            <h2>New Booking Notification</h2>
            <p><strong>Booking ID:</strong> ${body.bookingId}</p>
            <p><strong>Name:</strong> ${body.fullName}</p>
            <p><strong>Phone:</strong> ${body.phone}</p>
            <p><strong>Email:</strong> ${body.email}</p>
            <p><strong>Date:</strong> ${body.date}</p>
            <p><strong>Time:</strong> ${body.time}</p>
            <p><strong>Number of Guests:</strong> ${body.guests}</p>
            <p><strong>Special Requests:</strong> ${body.specialRequests || "None"}</p>
          `,
        });
        console.log("Email sent to admin");
      } catch (emailError) {
        console.warn("Email sending failed:", emailError);
      }
    }

    // Send WhatsApp Message to Admin
    if (accountSid && authToken && twilioPhoneNumber && adminPhoneNumber) {
      try {
        const twilio = require("twilio");
        const client = twilio(accountSid, authToken);

        await client.messages.create({
          body: bookingDetails,
          from: `whatsapp:${twilioPhoneNumber}`,
          to: `whatsapp:${adminPhoneNumber}`,
        });
        console.log("WhatsApp message sent to admin");
      } catch (whatsappError) {
        console.warn("WhatsApp sending failed:", whatsappError);
      }
    }

    console.log("Admin notification created for booking:", body.bookingId);

    return NextResponse.json(
      { success: true, message: "Notification sent to admin via email and WhatsApp" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error sending notification:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
