import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const enquirySchema = new Schema(
  {
    type: { type: String, enum: ["contact", "quote"], required: true, index: true },
    fullName: { type: String, required: true, maxlength: 100 },
    company: { type: String, default: "", maxlength: 120 },
    email: { type: String, required: true, maxlength: 150 },
    phone: { type: String, default: "", maxlength: 20 },
    category: { type: String, default: "", maxlength: 80 },
    requirement: { type: String, default: "", maxlength: 300 },
    quantity: { type: String, default: "", maxlength: 40 },
    budget: { type: String, default: "", maxlength: 60 },
    message: { type: String, default: "", maxlength: 2000 },
    ip: { type: String, default: "" },
  },
  { timestamps: true },
);

export type EnquiryDoc = InferSchemaType<typeof enquirySchema>;
export const Enquiry: Model<EnquiryDoc> =
  (mongoose.models.Enquiry as Model<EnquiryDoc>) || mongoose.model<EnquiryDoc>("Enquiry", enquirySchema);
