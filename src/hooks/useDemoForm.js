"use client";

import { useState } from "react";
import validateForm from "@/lib/validateForm";

// Shared behaviour of the contact and trip forms:
// check the fields, show errors, or switch to the success message.
export default function useDemoForm(requiredFields) {
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.target;
    const foundErrors = validateForm(form, requiredFields);
    const firstInvalid = requiredFields.find((field) => foundErrors[field]);

    setErrors(foundErrors);
    if (!firstInvalid) return setSubmitted(true);

    // Radio buttons come back as a list, so focus the first one.
    const control = form.elements[firstInvalid];
    (control.focus ? control : control[0]).focus();
  };

  // Clear an error as soon as the visitor edits that field.
  const handleChange = (event) => {
    const { name } = event.target;
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  return { errors, submitted, handleSubmit, handleChange, reset: () => setSubmitted(false) };
}
