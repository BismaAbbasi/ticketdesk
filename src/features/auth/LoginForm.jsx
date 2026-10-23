import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "./loginSchema";
import { useLogin } from "./useLogin";
export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });

  const { mutate, isPending, error } = useLogin();
const onSubmit = (data) => mutate(data);

  return (
 <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <div className="field">
    <label htmlFor="email">Email</label>
    <input id="email" type="email" {...register("email")} />
        {errors.email && <p className="error">{errors.email.message}</p>}
      </div>

    <div className="field">
     <label htmlFor="password">Password</label>
        <input id="password" type="password" {...register("password")} />
    {errors.password && <p className="error">{errors.password.message}</p>}
      </div>
{error && <p className="error">{error.message}</p>}

      <button className="btn" type="submit" disabled={isPending}>
   {isPending ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}