import { Button } from "@heroui/button";
import { Checkbox, CheckboxGroup } from "@heroui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@heroui/popover";
import { IconChevronDown } from "@tabler/icons-react";
interface FilterSelectValue {
  label: string;
  value: string;
}

interface FilterSelectProps {
  options: FilterSelectValue[];
  defaultValue?: string[];
  label: string;
  labelPopover?: string;
  onChange?: (values: string[]) => void;
}

export const FilterSelect = ({
  options,
  defaultValue,
  label,
  labelPopover,
  onChange,
}: FilterSelectProps) => {
  return (
    <div>
      <Popover showArrow placement="bottom">
        <PopoverTrigger>
          <Button
            variant="faded"
            className="min-w-[10rem] flex justify-between"
            endContent={<IconChevronDown />}
          >
            {label}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="p-5">
          <CheckboxGroup
            defaultValue={defaultValue}
            label={labelPopover}
            onChange={onChange}
            classNames={{
              wrapper: "grid grid-cols-2 gap-x-10 gap-y-5",
            }}
          >
            {options.map((option) => (
              <Checkbox key={option.value} value={option.value}>
                {option.label}
              </Checkbox>
            ))}
          </CheckboxGroup>
        </PopoverContent>
      </Popover>
    </div>
  );
};
