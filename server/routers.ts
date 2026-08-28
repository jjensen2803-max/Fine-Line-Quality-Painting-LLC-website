import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { createContactSubmission, getContactSubmissions } from "./db";
import { TRPCError } from "@trpc/server";
import { storagePut } from "./storage";
import { makeRequest } from "./_core/map";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    uploadFile: publicProcedure
      .input(
        z.object({
          fileName: z.string().min(1, "File name is required"),
          fileData: z.string(), // base64 encoded file data
          mimeType: z.string().default("application/octet-stream"),
        })
      )
      .mutation(async ({ input }) => {
        try {
          // Decode base64 file data
          const buffer = Buffer.from(input.fileData, "base64");
          
          // Generate a unique file key
          const timestamp = Date.now();
          const fileKey = `contact-uploads/${timestamp}-${input.fileName}`;
          
          // Upload to S3
          const { url } = await storagePut(fileKey, buffer, input.mimeType);
          
          return {
            success: true,
            url,
            fileName: input.fileName,
          };
        } catch (error) {
          console.error("[File Upload] Error:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to upload file",
          });
        }
      }),

    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Your name is required"),
          email: z.string().email("Please enter a valid email address"),
          phone: z.string().min(1, "Phone number is required"),
          projectDetails: z.string().min(5, "Please describe your project in at least 5 characters"),
          projectTypes: z.array(z.string()).optional(),
          fileUrl: z.string().optional(),
          fileName: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          // Save to database
          await createContactSubmission(input);

          // Send email via Resend
          const resendApiKey = process.env.RESEND_API_KEY;
          if (!resendApiKey) {
            console.warn("[Email] Resend API key not configured");
            return { success: true, emailSent: false };
          }

          const projectTypeLabels: Record<string, string> = {
            interior: "Interior Painting",
            exterior: "Exterior Painting",
            cabinet: "Cabinet Painting",
            deck: "Deck & Fence Staining",
            commercial: "Commercial Painting",
          };

          const projectTypesText = input.projectTypes && input.projectTypes.length > 0
            ? input.projectTypes.map(t => projectTypeLabels[t] || t).join(", ")
            : "Not specified";

          const adminEmailHtml = `
            <h2>New Painting Project Request</h2>
            <p><strong>Name:</strong> ${input.name}</p>
            <p><strong>Email:</strong> ${input.email}</p>
            <p><strong>Phone:</strong> ${input.phone}</p>
            <p><strong>Project Types:</strong> ${projectTypesText}</p>
            <p><strong>Project Details:</strong></p>
            <p>${input.projectDetails.replace(/\n/g, "<br />")}</p>
            ${input.fileName ? `<p><strong>Attached File:</strong> ${input.fileName}</p>` : ""}
            ${input.fileUrl ? `<p><strong>File URL:</strong> <a href="${input.fileUrl}">${input.fileUrl}</a></p>` : ""}
          `;

          // Extract first name from full name
          const firstName = input.name.split(' ')[0];

          const customerEmailHtml = `
            <html>
              <body style="font-family: Arial, sans-serif; color: #333;">
                <div style="max-width: 600px; margin: 0 auto;">
                  <div style="background-color: #0088CC; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
                    <h1 style="color: white; margin: 0; font-size: 24px;">Thank You!</h1>
                  </div>
                  <div style="background-color: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px;">
                    <p>Hi ${firstName},</p>
                    <p>Thanks for reaching out to Fine Line Quality Painting! We've received your request for a free estimate.</p>
                    
                    <p>Our team will review your request and get back to you shortly to schedule a time to look at your project and provide an accurate quote.</p>
                    
                    <p>If you have any additional details, photos, or questions in the meantime, feel free to reply to this email.</p>
                    
                    <p>We look forward to helping with your project!</p>
                    
                    <p style="margin-top: 30px; border-top: 1px solid #ddd; padding-top: 20px;">
                      <strong style="color: #0088CC;">Fine Line Quality Painting</strong><br>
                      📞 (208) 852-6553
                    </p>
                  </div>
                </div>
              </body>
            </html>
          `;

          // Send admin notification
          const adminResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${resendApiKey}`,
            },
            body: JSON.stringify({
              from: "clint@finelinequalitypainting.com",
              to: "clint@finelinequalitypainting.com",
              subject: `New Painting Project Request from ${input.name}`,
              html: adminEmailHtml,
            }),
          });

          // Send customer confirmation email
          const customerResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${resendApiKey}`,
            },
            body: JSON.stringify({
              from: "clint@finelinequalitypainting.com",
              to: input.email,
              subject: "We Received Your Estimate Request!",
              html: customerEmailHtml,
            }),
          });

          if (!adminResponse.ok || !customerResponse.ok) {
            const adminText = await adminResponse.text();
            const customerText = await customerResponse.text();
            console.error("[Email] Admin email response:", adminResponse.status, adminText);
            console.error("[Email] Customer email response:", customerResponse.status, customerText);
            return { success: true, emailSent: false };
          }

          return { success: true, emailSent: true };
        } catch (error) {
          console.error("[Contact] Submission error:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to submit contact form",
          });
        }
      }),

    // Admin-only: get all submissions
    getSubmissions: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "Only admins can view submissions",
        });
      }

      try {
        return await getContactSubmissions();
      } catch (error) {
        console.error("[Contact] Get submissions error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch submissions",
        });
      }
    }),
  }),

  maps: router({
    getScriptUrl: publicProcedure.query(async () => {
      try {
        return {
          success: true,
          scriptUrl: `https://forge.manus.ai/v1/maps/proxy/maps/api/js?key=9BjBNacrGTjYTSGLTeH4LK&v=weekly&libraries=marker,places,geocoding,geometry`,
        };
      } catch (error) {
        console.error("[Maps] Failed to get script URL:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to get Google Maps script URL",
        });
      }
    }),
  }),
});

export type AppRouter = typeof appRouter;
