"use client";

import Button from "@/components/ui/Button";
import useDemoForm from "@/hooks/useDemoForm";
import FormField from "./FormField";
import FormSuccess from "./FormSuccess";

const requiredFields = ["name", "phone", "email", "message"];

export default function ContactForm() {
  const { errors, submitted, handleSubmit, handleChange, reset } = useDemoForm(requiredFields);

  if (submitted) return <FormSuccess title="Message received" onReset={reset} />;

  return (
    <form onSubmit={handleSubmit} onChange={handleChange} noValidate>
      <h2 className="mb-5 font-serif text-2xl font-medium">Send us a message</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Full name" name="name" autoComplete="name" required error={errors.name} />
        <FormField label="Phone number" name="phone" type="tel" autoComplete="tel" placeholder="+91" required error={errors.phone} />
        <FormField label="Email" name="email" type="email" autoComplete="email" required error={errors.email} />
        <FormField label="Destination (optional)" name="destination" />
        <FormField label="Message" name="message" multiline required error={errors.message} className="sm:col-span-2" />
      </div>
      <Button type="submit" size="lg" className="mt-5">Send Message</Button>
    </form>
  );
}
