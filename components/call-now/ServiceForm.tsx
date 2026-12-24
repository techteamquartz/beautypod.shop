import {
  Box,
  Button,
  DialogActions,
  DialogTitle,
  Grid,
  IconButton,
  styled,
  Typography,
} from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import React from "react";
import { Icon } from "@iconify/react";
import TextInputFieldComponent from "../form-fields/textInputField";
import { useForm } from "react-hook-form";
import FormMobileInput from "../form-fields/phoneInput";
import { matchIsValidTel } from "mui-tel-input";
import { isValidateEmail } from "@/utils/actions";
import theme from "@/theme/theme";

const StyledBox = styled(Box)(({ theme }) => ({
  width: "400px",
  [theme.breakpoints.only("xs")]: {
    width: "275px",
  },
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
}));

interface ServiceFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  title: string;
  price: string;
}

const ServiceForm = ({
  open,
  onClose,
  onSubmit,
  title,
  price,
}: ServiceFormProps) => {
  const { control, handleSubmit } = useForm();
  return (
    <Dialog open={open}>
      <Grid container alignItems="flex-start">
        <Grid item xs>
          <DialogTitle id="alert-dialog-title">
            {title}
            <Typography
              sx={(theme) => ({
                fontSize: 18,
                fontWeight: 700,
                color: theme.palette.primary.main,
              })}
            >
              Rs.{price}/-
            </Typography>
          </DialogTitle>
        </Grid>
        <Grid item>
          <DialogTitle>
            <IconButton onClick={onClose}>
              <Icon icon="ic:sharp-close" />
            </IconButton>
          </DialogTitle>
        </Grid>
      </Grid>
      <DialogContent>
        <StyledBox>
          <Grid
            container
            flexDirection="column"
            alignItems="stretch"
            justifyContent="flex-start"
            spacing={3}
          >
            <Grid item xs={12}>
              <TextInputFieldComponent
                id="input-name"
                name="name"
                defaultValue=""
                label="Name"
                rules={{
                  required: "Name is a required field!",
                }}
                textFieldProps={{
                  fullWidth: true,
                  placeholder: "Name",
                  size: "small",
                }}
                control={control}
              />
            </Grid>
            <Grid item xs={12}>
              <TextInputFieldComponent
                id="input-name"
                name="email"
                defaultValue=""
                label="Email"
                rules={{
                  required: "Email is a required field",
                  validate: isValidateEmail,
                }}
                textFieldProps={{
                  fullWidth: true,
                  placeholder: "Email Address",
                  size: "small",
                }}
                control={control}
              />
            </Grid>
            <Grid item xs={12}>
              <FormMobileInput
                control={control}
                label="Mobile"
                name="phone"
                defaultValue=""
                rules={{
                  required: "This is a required field",
                  validate: matchIsValidTel,
                }}
              />
            </Grid>
          </Grid>
        </StyledBox>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleSubmit(onSubmit)}>Submit</Button>
        <Button onClick={onClose} autoFocus>
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ServiceForm;
