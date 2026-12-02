"use client";

import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
} from "react-hook-form";
import { Field, FieldError, FieldLabel } from "./field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";
import { ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import { Input } from "./input";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { format } from "date-fns";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { CalendarDays, Eye, EyeOff } from "lucide-react";

type FormControlProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
> = {
  control: ControllerProps<TFieldValues, TName, TTransformedValues>["control"];
  name: TName;
  label: ReactNode;
  placeholder?: string;
  className?: string;
  type?: string;
  options?: { key: string; label: string; className?: string }[];
  step?: string;
  maxLength?: number;
  helperText?: string;
  disabled?: boolean;
  startadornment?: string | React.ReactNode;
  endadornment?: string | React.ReactNode;
  disabledDates?: Date[] | ((date: Date) => boolean);
  maxSelections?: number;
};

type FormBaseProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
> = FormControlProps<TFieldValues, TName, TTransformedValues> & {
  children: (
    field: Parameters<
      ControllerProps<TFieldValues, TName, TTransformedValues>["render"]
    >[0]["field"] & {
      "aria-invalid": boolean;
      id: string;
      placeholder: string;
      className: string;
      type?: string;
      options?: { key: string; label: string; className?: string }[];
      step?: string;
      maxLength?: number;
      helperText?: string;
      disabled?: boolean;
      startadornment?: string | React.ReactNode;
      endadornment?: string | React.ReactNode;
      disabledDates?: Date[] | ((date: Date) => boolean);
      maxSelections?: number;
    },
  ) => ReactNode;
};

type FormControlFunction = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>(
  props: FormControlProps<TFieldValues, TName, TTransformedValues>,
) => ReactNode;

function FormBase<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>({
  children,
  control,
  label,
  name,
  placeholder,
  className,
  options,
  disabled,
  startadornment,
  endadornment,
}: FormBaseProps<TFieldValues, TName, TTransformedValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={`${className}`}>
          <FieldLabel>{label}</FieldLabel>
          {children({
            ...field,
            id: field.name,
            "aria-invalid": fieldState.invalid,
            placeholder: placeholder ?? "",
            className: className ?? "",
            options: options,
            disabled: disabled,
            startadornment,
            endadornment,
          })}
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}

export const FormSelect: FormControlFunction = (props) => {
  return (
    <FormBase {...props}>
      {(field) => {
        return (
          <Select
            value={field.value}
            onValueChange={field.onChange}
            key={field.value}
            disabled={field.disabled}
          >
            <SelectTrigger
              className={cn(
                "bg-background hover:text-foreground",
                field["aria-invalid"] && "border-destructive",
              )}
              data-invalid={field["aria-invalid"]}
              disabled={field.disabled}
            >
              <SelectValue placeholder={field.placeholder} />
            </SelectTrigger>
            <SelectContent>
              {props.options &&
                props.options.map((option) => (
                  <SelectItem
                    key={option.key}
                    value={option.key}
                    className={option.className}
                  >
                    {option.label}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        );
      }}
    </FormBase>
  );
};

export const FormInput: FormControlFunction = ({
  startadornment,
  endadornment,
  ...props
}) => {
  const isPassword = props.type === "password";
  const [showPassword, setShowPassword] = useState(false);
  return (
    <FormBase {...props} className="w-full">
      {(field) => (
        <div className="relative">
          {/* LEFT ICON / PREFIX */}
          {startadornment && (
            <div className="text-muted-foreground absolute top-1/2 left-3 -translate-y-1/2">
              {startadornment}
            </div>
          )}

          {/* RIGHT SUFFIX */}
          {endadornment && (
            <div className="text-muted-foreground absolute top-1/2 right-3 -translate-y-1/2">
              {endadornment}
            </div>
          )}

          {/* eye icon */}
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-muted-foreground absolute top-1/2 right-2 -translate-y-1/2"
            >
              {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>
          )}

          <Input
            {...field}
            placeholder={field.placeholder}
            type={
              isPassword ? (showPassword ? "text" : "password") : props.type
            }
            disabled={field.disabled}
            className={cn(
              startadornment && "pl-9",
              endadornment && "pr-12",
              field.className,
            )}
          />
        </div>
      )}
    </FormBase>
  );
};

export const FormNumberInput: FormControlFunction = ({
  startadornment,
  endadornment,
  ...props
}) => {
  return (
    <FormBase {...props}>
      {(field) => (
        <div className="relative">
          {/* LEFT ICON */}
          {startadornment && (
            <div className="text-muted-foreground absolute top-1/2 left-3 -translate-y-1/2">
              {startadornment}
            </div>
          )}

          {/* RIGHT ICON */}
          {endadornment && (
            <div className="text-muted-foreground absolute top-1/2 right-3 -translate-y-1/2">
              {endadornment}
            </div>
          )}

          <Input
            {...field}
            placeholder={field.placeholder}
            inputMode="numeric"
            pattern="[0-9]*"
            type="text" // important: text gives you full control
            disabled={field.disabled}
            onChange={(e) => {
              const raw = e.target.value;

              // Strip non-numeric characters
              const cleaned = raw.replace(/[^0-9]/g, "");

              // Update RHF as a number or empty string if invalid
              field.onChange(cleaned === "" ? "" : Number(cleaned));
            }}
            className={cn(
              startadornment && "pl-9",
              endadornment && "pr-12",
              field.className,
            )}
          />
        </div>
      )}
    </FormBase>
  );
};

export const FormDate: FormControlFunction = (props) => {
  const [open, setOpen] = useState(false);

  return (
    <FormBase {...props}>
      {(field) => (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            disabled={field.disabled}
            render={
              <Button
                variant={"outline"}
                disabled={field.disabled}
                className={cn(
                  "text-muted-foreground 2xl:text-base hover:bg-accent hover:text-foreground w-full justify-start font-normal active:bg-transparent",
                  field.value && "text-foreground",
                  field["aria-invalid"] && "border-destructive",
                )}
                data-invalid={field["aria-invalid"]}
              >
                <CalendarDays />
                {field.value
                  ? format(field.value, "dd-MM-yyyy")
                  : field.placeholder || "Select a date"}
              </Button>
            }
          />

          <PopoverContent className="w-auto overflow-hidden p-0" align="start">
            <Calendar
              mode="single"
              selected={field.value}
              onSelect={(date) => {
                if (!date) return;

                field.onChange(date);
                setOpen(false); // Close popover after date selection
              }}
              disabled={(date) => {
                if (props.disabledDates) {
                  if (Array.isArray(props.disabledDates)) {
                    return props.disabledDates.some(
                      (disabledDate) =>
                        disabledDate.getTime() === date.getTime(),
                    );
                  }
                  if (typeof props.disabledDates === "function") {
                    return props.disabledDates(date);
                  }
                }
                return false;
              }}
            />
          </PopoverContent>
        </Popover>
      )}
    </FormBase>
  );
};
