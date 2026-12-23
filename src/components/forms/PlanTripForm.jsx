"use client";

import { useSearchParams } from "next/navigation";
import { Globe, Map } from "lucide-react";
import Button from "@/components/ui/Button";
import { getDestination } from "@/data/destinations";
import { getPackage, packages } from "@/data/packages";
import useDemoForm from "@/hooks/useDemoForm";
import FormField from "./FormField";
import FormSuccess from "./FormSuccess";

const requiredFields = ["name", "phone", "email", "travelType"];

const toOptions = (firstLabel, labels) => [
  { value: "", label: firstLabel },
  ...labels.map((label) => ({ value: label, label })),
];

const packageOptions = [
  { value: "", label: "No specific package" },
  ...packages.map((tour) => ({ value: tour.slug, label: tour.name })),
];
const budgetOptions = toOptions("Select a range", ["Under ₹25,000", "₹25,000 to ₹50,000", "₹50,000 to ₹1,00,000", "Above ₹1,00,000", "Not sure yet"]);
const experienceOptions = toOptions("Select an experience", ["Honeymoon", "Family", "Adventure", "Luxury", "Leisure", "Group"]);
const transportOptions = toOptions("Select an option", ["Flights included", "Train", "Private cab", "I will book my own", "Suggest the best option"]);

// Radio buttons styled as pills. The real input is hidden but still works with the keyboard.
function RadioPills({ name, legend, options, defaultValue, required, error }) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-[13px] font-medium">{legend} {required && <span className="text-error">*</span>}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(({ value, label, icon: Icon }) => (
          <label key={value} className="flex cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-gold has-checked:border-gold has-checked:bg-gold-pale has-checked:text-gold-dark has-focus-visible:outline-2 has-focus-visible:outline-gold">
            <input type="radio" name={name} value={value} defaultChecked={value === defaultValue} className="sr-only" />
            {Icon && <Icon size={16} className="text-gold" />} {label}
          </label>
        ))}
      </div>
      {error && <p role="alert" className="mt-1 text-xs text-error">{error}</p>}
    </fieldset>
  );
}

function FormGroup({ title, children }) {
  return (
    <section className="border-line py-6 not-first:border-t first:pt-0">
      <h2 className="mb-4 font-serif text-xl font-medium">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

// "defaults" are starting values taken from the page address.
export default function PlanTripForm({ defaults = {} }) {
  const { errors, submitted, handleSubmit, handleChange, reset } = useDemoForm(requiredFields);

  if (submitted) return <FormSuccess title="Your trip request is ready" onReset={reset} />;

  return (
    <form onSubmit={handleSubmit} onChange={handleChange} noValidate>
      <FormGroup title="About you">
        <div className="grid gap-4 sm:grid-cols-3">
          <FormField label="Full name" name="name" autoComplete="name" required error={errors.name} />
          <FormField label="Phone number" name="phone" type="tel" autoComplete="tel" placeholder="+91" required error={errors.phone} />
          <FormField label="Email" name="email" type="email" autoComplete="email" required error={errors.email} />
        </div>
      </FormGroup>

      <FormGroup title="Your trip">
        <RadioPills
          name="travelType"
          legend="Travel type"
          required
          error={errors.travelType}
          defaultValue={defaults.type}
          options={[{ value: "domestic", label: "Domestic", icon: Map }, { value: "international", label: "International", icon: Globe }]}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Destination" name="destination" placeholder="e.g. Kerala, or open to ideas" defaultValue={defaults.destination} />
          <FormField label="Package" name="package" options={packageOptions} defaultValue={defaults.package} />
          <FormField label="Travel date" name="travelDate" type="date" defaultValue={defaults.date} />
          <FormField label="Return date" name="returnDate" type="date" />
        </div>
      </FormGroup>

      <FormGroup title="Who's travelling">
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Adults" name="adults" type="number" min="1" max="50" defaultValue={defaults.adults ?? 2} />
          <FormField label="Children (under 12)" name="children" type="number" min="0" max="50" defaultValue={0} />
        </div>
      </FormGroup>

      <FormGroup title="Preferences">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Budget per person" name="budget" options={budgetOptions} />
          <FormField label="Travel experience" name="experience" options={experienceOptions} />
        </div>
        <RadioPills name="hotel" legend="Hotel preference" options={["3 Star", "4 Star", "5 Star", "Luxury"].map((label) => ({ value: label, label }))} />
        <FormField label="Transport preference" name="transport" options={transportOptions} />
        <FormField label="Anything else?" name="notes" multiline placeholder="A special occasion, food needs, places you do not want to miss" />
      </FormGroup>

      <Button type="submit" size="lg">Send Enquiry</Button>
    </form>
  );
}

// Reads links such as /plan-trip?package=kashmir-dream-getaway
// or /plan-trip?type=domestic&destination=Goa and fills in the form.
export function PrefilledPlanTripForm() {
  const params = useSearchParams();
  const tour = getPackage(params.get("package"));
  const placeName = params.get("destination") ?? tour?.destination;
  const place = getDestination(placeName?.toLowerCase().replaceAll(" ", "-"));

  const defaults = {
    package: tour?.slug,
    type: place?.region ?? params.get("type"),
    destination: place?.name ?? placeName,
    date: params.get("date") ?? undefined,
    adults: params.get("adults") ?? undefined,
  };

  // The key rebuilds the form when the visitor arrives with a different link.
  return <PlanTripForm key={params.toString()} defaults={defaults} />;
}
