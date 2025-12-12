import { Mail } from "lucide-react";
import FormFieldInput from "../form-field/FormFieldInput";
import { Button } from "../ui/button";
import { FieldGroup } from "../ui/field";
import { Lock } from "lucide-react";
import { User } from "lucide-react";
import { Phone } from "lucide-react";

export default function RegisterForm() {
  return (
    <form>
      <FieldGroup>
        <FormFieldInput
          icon={<User size={15} />}
          label="Full Name"
          required
          placeholder="John Doe"
        />
        <FormFieldInput
          icon={<Mail size={15} />}
          label="Email Address"
          required
          placeholder="agent@example.com"
        />
        <FormFieldInput
          icon={<Phone size={15} />}
          required
          label="Phone Number"
          placeholder="Enter your password"
        />
        <FormFieldInput
          icon={<User size={15} />}
          label="Agency Name"
          required
          placeholder="Real Estate Agency"
        />
        <FormFieldInput
          icon={<Lock size={15} />}
          label="Password"
          required
          placeholder="Minimum 6 characters"
          type="password"
        />
        <FormFieldInput
          icon={<Lock size={15} />}
          label="Confirm Password"
          required
          placeholder="Re-enter your password"
          type="password"
        />
        <Button>Create Account</Button>
      </FieldGroup>
    </form>
  );
}
