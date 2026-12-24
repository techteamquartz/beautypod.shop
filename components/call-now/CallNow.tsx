import React from "react";
import Dialog from "@mui/material/Dialog";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import {
  Button,
  DialogContent,
  Grid,
  IconButton,
  Typography,
  colors,
} from "@mui/material";
import theme from "@/theme/theme";
import { Icon } from "@iconify/react";

interface CallNowProps {
  open: boolean;
  onClose: () => void;
}

const StyledBox = styled(Box)({
  width: "300px",
  padding: 30,
  position: "relative",
  "& .MuiTypography-h5": {
    fontWeight: 700,
    color: theme.palette.secondary.main,
  },
  "& .close-icon": {
    position: "absolute",
    top: 0,
    right: 0,
  },
});

const CallNow = ({ open, onClose }: CallNowProps) => {
  return (
    <Dialog open={open}>
      <DialogContent>
        <StyledBox>
          <Grid container direction="row" alignItems="center" spacing={2}>
            <Grid item xs={2}>
              <img
                width={70}
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZhR5uO9WACCNn2xumVFnKDbG6MFviKHjIKA&s"
              />
            </Grid>
            <Grid item>
              <Typography align="center" variant="h5">
                08008675263
              </Typography>
            </Grid>
          </Grid>

          <Box mt={3} textAlign="center">
            <Button
              href="tel:08008675263"
              endIcon={<Icon icon="call-outline-sharp" />}
              size="large"
              variant="contained"
              color="inherit"
            >
              Call Now
            </Button>
          </Box>
          <Box component="div" className="close-icon">
            <Box mb={2}>
              <IconButton onClick={onClose}>
                <Icon icon="ic:sharp-close" />
              </IconButton>
            </Box>
          </Box>
        </StyledBox>
      </DialogContent>
    </Dialog>
  );
};

export default CallNow;
