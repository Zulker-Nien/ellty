import { Checkbox, checkboxVariants } from "./Checkbox";
import { VariantProps } from "class-variance-authority";

export default function Checklist({
  label = "All Pages",
  variant = "default",
}: {
  label?: string;
  variant?: VariantProps<typeof checkboxVariants>["variant"];
}) {
  return (
    <div className="flex w-[370px] h-[42px] justify-between">
      <p>{label}</p>
      <Checkbox variant={variant} />
    </div>
  );
}