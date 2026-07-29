import {
  Paper,
  Stack,
  Typography,
  TextField,
  Link,
  Button,
  Box,
  Divider,
} from "@mui/material";

import PasswordField from "@/components/ui/PasswordField";
import GoogleIcon from "@mui/icons-material/Google";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema } from "../validation/loginSchema";
import type { LoginSchema } from "../validation/loginSchema";
import authService from "@/features/auth/services/auth.service";
import useAuth from "@/features/auth/context/useAuth";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const navigate = useNavigate();

  const { login } = useAuth();
  const { user, isAuthenticated } = useAuth();

  const onSubmit = async (data: LoginSchema) => {
    try {
      const response = await authService.login(data);
      login(response);
      navigate("/dashboard");
      reset();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Paper
      elevation={3}
      sx={{
        p: 4,
        width: "100%",
        maxWidth: 450,
        borderRadius: 3,
      }}
    >
      <Stack
        component="form"
        spacing={2}
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <Stack spacing={1}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            ShopEase
          </Typography>

          <Typography variant="body1" color="text.secondary">
            Welcome back! Sign in to continue shopping.
          </Typography>
        </Stack>

        <TextField
          label="Email"
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <PasswordField
          label="Password"
          registerProps={register("password")}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <Link
          href="#"
          underline="hover"
          sx={{
            alignSelf: "flex-end",
            fontSize: 14,
            textDecoration: "none",
          }}
        >
          Forgot Password?
        </Link>

        <Box sx={{ mt: 1 }}>
          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing In..." : "Login"}
          </Button>
        </Box>

        <Divider>OR</Divider>

        <Button
          variant="outlined"
          size="large"
          startIcon={<GoogleIcon />}
          fullWidth
        >
          Continue with Google
        </Button>

        <Stack
          direction="row"
          spacing={0.5}
          sx={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography variant="body2">Don't have an account?</Typography>

          <Link href="#" underline="hover" variant="body2">
            Sign Up
          </Link>
        </Stack>
        <Typography variant="body2">
          Authenticated: {isAuthenticated ? "Yes" : "No"}
        </Typography>

        <Typography variant="body2">User: {user?.name ?? "Guest"}</Typography>
      </Stack>
    </Paper>
  );
};

export default LoginForm;
