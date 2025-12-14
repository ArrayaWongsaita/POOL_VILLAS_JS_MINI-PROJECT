"use client";

import { sendEmailAction } from "@/features/mail/actions/send-email";
import { useActionState } from "react";

export default function Page() {
  const [state, action, isPending] = useActionState(sendEmailAction, null);

  return (
    <form action={action} className="space-y-4 mt-80">
      <input
        type="email"
        name="email"
        placeholder="Your email"
        className="border p-2 "
        required
      />

      <button
        type="submit"
        disabled={isPending}
        className="bg-black text-white px-4 py-2"
      >
        {isPending ? "Sending..." : "Send Email"}
      </button>

      {state?.success && <p>✅ Email sent</p>}
      {state?.error && <p className="text-red-500">{state.error}</p>}
    </form>
  );
}
