import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { login } from "../../api/authApi";
import { useAuthStore } from "../../store/authstore";

export function useLogin() {
  const navigate = useNavigate();
  const saveLogin = useAuthStore((state) => state.login);
  return useMutation({
    mutationFn: login,
    onSuccess: ({ user, token }) => {
      saveLogin(user, token);
      navigate("/tickets");
    },
  });
}