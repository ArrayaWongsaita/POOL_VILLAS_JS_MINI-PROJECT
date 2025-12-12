"use client";
import React from "react";
import {
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "../ui/field";
import FormFieldInput from "../form-field/FormFieldInput";
import { User } from "lucide-react";
import FormFieldSelect from "../form-field/FormFieldSelect";
import FormFieldTextarea from "../form-field/FormFieldTextarea";
import FormFieldDatePicker from "../form-field/FormFieldDatePicker";

export default function BookViewingForm() {
  return (
    <div className="min-w-90">
      <form>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Schedule a Property Viewing</FieldLegend>
            <FieldDescription>
              All transactions are secure and encrypted
            </FieldDescription>

            <div className="grid grid-cols-2 gap-4">
              <FormFieldInput icon={<User size={15} />} label="Your Name *" />
              <FormFieldInput
                icon={<User size={15} />}
                label="Email Address *"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormFieldInput
                icon={<User size={15} />}
                label="Phone Number *"
              />
              <FormFieldInput icon={<User size={15} />} label="Nationality" />
            </div>
            <div>
              <FormFieldSelect
                label="Select Property *"
                placeholder="Choose a property to view"
                options={[
                  { value: "type1", label: "ประเภท 1" },
                  { value: "type2", label: "ประเภท 2" },
                  { value: "type3", label: "ประเภท 3" },
                ]}
                onValueChange={(value) => console.log(value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormFieldDatePicker label="วันที่" placeholder="เลือกวันที่" />
              <FormFieldInput icon={<User size={15} />} label="Nationality" />
            </div>
            <div>
              <FormFieldTextarea
                label="รายละเอียด"
                placeholder="กรอกรายละเอียด..."
                rows={4}
              />
            </div>
          </FieldSet>
        </FieldGroup>
      </form>
    </div>
  );
}
