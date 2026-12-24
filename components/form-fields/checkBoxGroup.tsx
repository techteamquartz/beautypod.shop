"use client";
import React from "react";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import CheckBox from "@mui/material/Checkbox";
import Grid, { GridProps } from "@mui/material/Grid";
import { Control, FieldValues, Controller } from "react-hook-form";
import { Box, FormHelperText, SxProps, styled } from "@mui/material";
import CusCheckBoxButtonComponent from "./customCheckBoxIcon";

interface CheckBoxControlGroupProps {
  id: string;
  name: string;
  rules?: any;
  error?: any;
  labelName?: string;
  targetValue?: string;
  defaultValues?: any;
  variant?: "IMAGE" | "CHIP" | "NORMAL" | "COLOR_BOX" | "CUSTOM";
  onChange: (checkValue: any, field: string) => void;
  options: any[];
  control: Control<FieldValues, object>;
  gridProps?: GridProps;
  gridItemProps?: GridProps;
  colorBoxSx?: SxProps;
}

const StyledFormControl=styled(FormControl)(({theme})=>({
  "& .MuiFormControlLabel-root":{
    color:theme.palette.text.secondary,
    fontWeight:600
  }
}))

const CheckBoxControlGroup = ({
  gridProps,
  name,
  control,
  options,
  onChange,
  defaultValues,
  labelName,
  gridItemProps,
  rules,
  targetValue,
  variant = "CUSTOM",
}: CheckBoxControlGroupProps) => {
  return (
    <StyledFormControl sx={{ width: "100%" }}>
      <Controller
        name={name}
        control={control}
        rules={rules}
        defaultValue={defaultValues}
        render={({ field, fieldState }) => {
          return (
            <Grid container spacing={0} {...gridProps}>
              {options.map((option,index) => (
                <Grid
                  item
                  {...gridItemProps}
                  key={index}
                >
                  {variant == "NORMAL" && (
                    <FormControlLabel
                      //sx={{ width: "100%"}}
                      label={labelName ? option[`${labelName}`] : ""}
                      control={
                        <CheckBox
                          {...field}
                          value={field.value}
                          checked={field?.value?.includes(
                            targetValue ? option[`${targetValue}`] : option._id
                          )}
                          onChange={() => {
                            field.onChange(
                              onChange(
                                targetValue
                                  ? option[`${targetValue}`]
                                  : option._id,
                                name
                              )
                            );
                          }}
                        />
                      }
                    />
                  )}
                  {variant == "CUSTOM" && (
                    <FormControlLabel
                      sx={{ width: "100%", margin: 0, padding: 0 }}
                      label={""}
                      control={
                        <CheckBox
                          sx={{ width: "100%", padding: 0 }}
                          {...field}
                          value={field.value}
                          checked={field?.value?.includes(option._id)}
                          onChange={() => {
                            field.onChange(onChange(option._id, name));
                          }}
                          icon={
                            <CusCheckBoxButtonComponent
                              label={option[`${labelName}`]}
                            />
                          }
                          checkedIcon={
                            <CusCheckBoxButtonComponent
                              isSelected={true}
                              label={option[`${labelName}`]}
                            />
                          }
                        />
                      }
                    />
                  )}
                </Grid>
              ))}
              {fieldState?.error && (
                <Grid item xs={12}>
                  <Box mt={1}>
                    <FormHelperText error={true}>
                      * {fieldState?.error?.message}
                    </FormHelperText>
                  </Box>
                </Grid>
              )}
            </Grid>
          );
        }}
      />
    </StyledFormControl>
  );
};

export default CheckBoxControlGroup;
