import React, { Fragment } from "react";
import { Button, ButtonProps } from "@mui/material";
import { Icon } from "@iconify/react";

interface ButtonComponentProps extends ButtonProps {
  iconName?: string;
}

const ButtonComponent = ({ iconName, ...props }: ButtonComponentProps) => {
  return (
    <Button
      endIcon={iconName ? <Icon icon={iconName} /> : <Fragment />}
      {...props}
    />
  );
};

export default ButtonComponent;
