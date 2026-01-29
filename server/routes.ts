import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

import multer from "multer";
import nodemailer from "nodemailer";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(
  httpServer: Server,
  app: Express,
): Promise<Server> {
  app.post(api.contact.submit.path, upload.single("attachment"), async (req, res) => {
    try {
      // Parse body using existing schema (multer populate req.body)
      const input = api.contact.submit.input.parse(req.body);

      // Store in DB first (existing behavior)
      const message = await storage.createMessage(input);

      // Send Email
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        const mailOptions: nodemailer.SendMailOptions = {
          from: process.env.EMAIL_USER,
          to: "karthikuppar463@gmail.com",
          subject: `New Portfolio Contact from ${input.name}`,
          text: `
Name: ${input.name}
Email: ${input.email}
Message:
${input.message}
          `,
          attachments: req.file ? [{
            filename: req.file.originalname,
            content: req.file.buffer,
          }] : [],
        };

        try {
          await transporter.sendMail(mailOptions);
          console.log("Email sent successfully");
        } catch (emailError) {
          console.error("Failed to send email:", emailError);
          // Don't fail the request if email fails, but log it
        }
      } else {
        console.log("Email skipped: EMAIL_USER or EMAIL_PASS not set");
      }

      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join("."),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
