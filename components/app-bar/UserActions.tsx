"use client";
import React, { Fragment } from "react";
import Popper from "@mui/material/Popper";
import { styled } from "@mui/material/styles";
import Grow from "@mui/material/Grow";
import Paper from "@mui/material/Paper";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import { shouldForwardProp } from "@/utils/actions";
import LoggedInComponent from "./LoggedIn";

const StyledMenuPopper = styled(Popper, {
  shouldForwardProp: (prop) =>
    shouldForwardProp<{ zIndex?: number | null }>(["zIndex"], prop),
})<{ zIndex?: number | null }>(({ theme, zIndex }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: zIndex ? zIndex : Number(theme.zIndex.appBar),
}));

const StyledMenuPaper = styled(Paper)(() => ({
  width: "100%",
  padding: `10px 10px`,
}));

interface UserActionsProps {
  anchorEl?: any;
  open: boolean;
  handleClose: (event: Event | React.SyntheticEvent) => void;
  onKeyDown?: React.KeyboardEventHandler<HTMLUListElement>;
  menus: any;
  zIndex: number | null;
}

const UserActions = ({
  open,
  zIndex,
  handleClose,
  onKeyDown,
  menus,
  anchorEl,
}: UserActionsProps) => {
  //   const { data: session, status } = useSession();

  return (
    <ClickAwayListener onClickAway={handleClose}>
      <StyledMenuPopper
        open={open}
        zIndex={zIndex}
        anchorEl={anchorEl}
        role={undefined}
        transition
        placement="bottom-end"
      >
        {({ TransitionProps }) => (
          <Grow {...TransitionProps}>
            <StyledMenuPaper>
              <Fragment>
                <LoggedInComponent onKeyDown={onKeyDown} />
              </Fragment>
            </StyledMenuPaper>
          </Grow>
        )}
      </StyledMenuPopper>
    </ClickAwayListener>
  );
};

export default UserActions;
