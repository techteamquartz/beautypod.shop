"use client";
import React from "react";
import { Container, ContainerProps, styled } from "@mui/material";
import { shouldForwardProp } from "@/utils/actions";

export interface StyledContainerProps {
  paddingTop?: number | string;
  paddingBottom?: number | string;
  showPadding?: boolean;
  bgColor?: string;
}

interface ContainerComponentProps extends ContainerProps, StyledContainerProps {
  children: React.ReactNode;
}

const StyledContainer = styled(Container, {
  shouldForwardProp: (prop) =>
    shouldForwardProp<StyledContainerProps>(
      ["paddingTop", "paddingBottom", "showPadding", "bgColor"],
      prop
    ),
})<StyledContainerProps>(
  ({ theme, paddingTop, paddingBottom, showPadding, bgColor }) => ({
    ...(showPadding && {
      paddingTop: paddingTop ? paddingTop : 100,
      paddingBottom: paddingBottom ? paddingBottom : 100,
      [theme.breakpoints.only('xs')]:{
        paddingTop: paddingTop ? paddingTop : 40,
        paddingBottom: paddingBottom ? paddingBottom : 40,
        paddingLeft: paddingTop ? paddingTop : 10,
        paddingRight: paddingBottom ? paddingBottom : 10,
      },
      [theme.breakpoints.between("sm","md")]:{
        paddingTop: paddingTop ? paddingTop : 50,
        paddingBottom: paddingBottom ? paddingBottom : 50,
        paddingLeft: paddingTop ? paddingTop : 50,
        paddingRight: paddingBottom ? paddingBottom : 50,
      }
    }),
    ...(bgColor && {
      backgroundColor: bgColor,
    }),
  })
);

const ContainerComponent = ({
  children,
  paddingBottom,
  paddingTop,
  showPadding = true,
  ...props
}: ContainerComponentProps) => {
  return (
    <StyledContainer
      disableGutters
      showPadding={showPadding}
      paddingBottom={paddingBottom}
      paddingTop={paddingTop}
      {...props}
    >
      {children}
    </StyledContainer>
  );
};

export default ContainerComponent;
