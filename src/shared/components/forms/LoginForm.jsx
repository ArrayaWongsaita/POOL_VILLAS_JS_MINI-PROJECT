import { Lock } from "lucide-react";
import FormFieldInput from "../form-field/FormFieldInput";
import { Button } from "../ui/button";
import { FieldGroup } from "../ui/field";
import { Mail } from "lucide-react";

export default function LoginForm() {
  return (
    <form>
      <FieldGroup>
        <FormFieldInput
          icon={<Mail size={15} />}
          label="Email Address"
          required
          placeholder="agent@example.com"
        />
        <FormFieldInput
          icon={<Lock size={15} />}
          required
          label="Password"
          placeholder="Enter your password"
          type="password"
        />
        <Button>Sign in</Button>
      </FieldGroup>
    </form>
  );
}
