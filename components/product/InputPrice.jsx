import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
// import { InfoIcon } from "lucide-react"

export function InputPrice({type, value, onChange,title}) {
  return (
    <Field>
      <FieldLabel htmlFor="input-group-url">{title}</FieldLabel>
      <InputGroup>
        <InputGroupInput id="input-group-url" placeholder={type} value={value}  />
        <InputGroupAddon>
          <InputGroupText>Mad</InputGroupText>
        </InputGroupAddon>
        {/* <InputGroupAddon align="inline-end">
          <InfoIcon />
        </InputGroupAddon> */}
      </InputGroup>
    </Field>
  )
}
