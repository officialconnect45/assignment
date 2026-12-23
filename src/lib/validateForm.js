// Each rule returns an error message, or nothing when the value is fine.
const rules = {
  name: (value) => value.length < 2 && "Please enter your full name.",
  phone: (value) => !/^\+?[\d\s-]{10,16}$/.test(value) && "Please enter a valid phone number.",
  email: (value) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && "Please enter a valid email address.",
  travelType: (value) => !value && "Please choose domestic or international.",
  message: (value) => value.length < 10 && "Please write at least 10 characters.",
};

// validateForm(form, ["name", "email"]) -> { email: "Please enter..." }
export default function validateForm(form, requiredFields) {
  const values = new FormData(form);
  const errors = {};

  requiredFields.forEach((field) => {
    const message = rules[field](String(values.get(field) ?? "").trim());
    if (message) errors[field] = message;
  });

  return errors;
}
