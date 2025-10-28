"use server";

import { z } from "zod";

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  try {
    const validatedFields = formSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    });

    if (!validatedFields.success) {
      return {
        message: "Invalid form data. Please check your inputs.",
        isError: true,
      };
    }
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log("Form submitted successfully:", validatedFields.data);

    return {
      message: "Thank you for your message! We will get back to you soon.",
      isError: false,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "Something went wrong. Please try again later.",
      isError: true,
    };
  }
}
