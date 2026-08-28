import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Upload, Loader2, CheckCircle } from "lucide-react";

const PROJECT_TYPES = [
  { id: "interior", label: "Interior Painting" },
  { id: "exterior", label: "Exterior Painting" },
  { id: "cabinet", label: "Cabinet Painting" },
  { id: "deck", label: "Deck & Fence Staining" },
  { id: "commercial", label: "Commercial Painting" },
];

// Format phone number as user types
function formatPhoneNumber(value: string): string {
  const cleaned = value.replace(/\D/g, "");
  if (cleaned.length === 0) return "";
  if (cleaned.length <= 3) return cleaned;
  if (cleaned.length <= 6) return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
  return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
}

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectDetails: "",
    projectTypes: [] as string[],
  });
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = trpc.contact.submit.useMutation();
  const uploadFileMutation = trpc.contact.uploadFile.useMutation();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    
    // Special handling for phone number formatting
    if (name === "phone") {
      setFormData((prev) => ({ ...prev, [name]: formatPhoneNumber(value) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleProjectTypeChange = (typeId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      projectTypes: checked
        ? [...prev.projectTypes, typeId]
        : prev.projectTypes.filter((t) => t !== typeId),
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Limit file size to 5MB
      if (selectedFile.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        return;
      }
      setFile(selectedFile);
      toast.success(`File selected: ${selectedFile.name}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form
    if (!formData.name || !formData.email || !formData.phone || !formData.projectDetails) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      let fileUrl = "";
      let fileName = "";

      // Upload file to S3 if selected
      if (file) {
        try {
          const reader = new FileReader();
          const fileDataPromise = new Promise<string>((resolve, reject) => {
            reader.onload = () => {
              const base64 = (reader.result as string).split(",")[1];
              resolve(base64);
            };
            reader.onerror = reject;
          });
          reader.readAsDataURL(file);
          const fileData = await fileDataPromise;

          const uploadResult = await uploadFileMutation.mutateAsync({
            fileName: file.name,
            fileData,
            mimeType: file.type,
          });
          fileUrl = uploadResult.url;
          fileName = uploadResult.fileName;
        } catch (uploadError) {
          console.error("File upload error:", uploadError);
          toast.error("Failed to upload file. Continuing without file.");
        }
      }

      // Submit contact form
      await submitMutation.mutateAsync({
        ...formData,
        fileUrl,
        fileName,
      });

      toast.success("Thank you! We'll be in touch soon.");
      setFormData({ name: "", email: "", phone: "", projectDetails: "", projectTypes: [] });
      setFile(null);
      setSubmitted(true);

      // Reset submitted state after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("Failed to submit form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <CheckCircle size={64} className="text-brand-teal mb-4" />
        <h3 className="font-display font-bold text-2xl text-brand-navy mb-2">
          Request Submitted!
        </h3>
        <p className="font-body text-gray-600 max-w-md mb-4">
          Thank you for contacting Fine Line Quality Painting. We'll review your project details and reach out to you shortly.
        </p>
        <p className="font-body text-sm text-gray-500">
          A confirmation email has been sent to <strong>{formData.email}</strong>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label className="block font-display font-semibold text-brand-navy text-sm uppercase tracking-wide mb-2">
          Your Name *
        </label>
        <Input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="John Doe"
          required
          className="w-full"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block font-display font-semibold text-brand-navy text-sm uppercase tracking-wide mb-2">
          Email Address *
        </label>
        <Input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="john@example.com"
          required
          className="w-full"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block font-display font-semibold text-brand-navy text-sm uppercase tracking-wide mb-2">
          Phone Number *
        </label>
        <Input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          placeholder="(208) 555-1234"
          required
          className="w-full"
        />
      </div>

      {/* Project Types */}
      <div>
        <label className="block font-display font-semibold text-brand-navy text-sm uppercase tracking-wide mb-3">
          Project Type (Select All That Apply)
        </label>
        <div className="space-y-2">
          {PROJECT_TYPES.map((type) => (
            <div key={type.id} className="flex items-center gap-3">
              <Checkbox
                id={type.id}
                checked={formData.projectTypes.includes(type.id)}
                onCheckedChange={(checked) =>
                  handleProjectTypeChange(type.id, checked as boolean)
                }
              />
              <label
                htmlFor={type.id}
                className="font-body text-sm text-gray-700 cursor-pointer"
              >
                {type.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Project Details */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block font-display font-semibold text-brand-navy text-sm uppercase tracking-wide">
            Project Details *
          </label>
          <span className="font-body text-xs text-gray-500">
            {formData.projectDetails.length}/5 min
          </span>
        </div>
        <Textarea
          name="projectDetails"
          value={formData.projectDetails}
          onChange={handleInputChange}
          placeholder="Describe your painting project, rooms, colors, timeline, etc."
          required
          className="w-full min-h-32"
        />
        {formData.projectDetails.length < 5 && formData.projectDetails.length > 0 && (
          <p className="font-body text-xs text-gray-500 mt-1">
            Please add {5 - formData.projectDetails.length} more character{5 - formData.projectDetails.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {/* File Upload */}
      <div>
        <label className="block font-display font-semibold text-brand-navy text-sm uppercase tracking-wide mb-2">
          Upload Photo or Document (Optional)
        </label>
        <div className="relative border-2 border-dashed border-brand-teal rounded-lg p-6 text-center hover:bg-brand-light transition-colors cursor-pointer">
          <input
            type="file"
            onChange={handleFileChange}
            accept="image/*,.pdf,.doc,.docx"
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center gap-2">
            <Upload size={32} className="text-brand-teal" />
            <p className="font-body font-semibold text-brand-navy">
              {file ? file.name : "Click to upload or drag and drop"}
            </p>
            <p className="font-body text-sm text-gray-500">
              PNG, JPG, PDF, DOC up to 5MB
            </p>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn-amber text-base py-3"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Project Request"
        )}
      </Button>

      <p className="font-body text-xs text-gray-500 text-center">
        We'll review your request and get back to you as soon as possible. A confirmation email will be sent to your inbox.
      </p>
    </form>
  );
}
