// function App() {
//   return (
//     <>
//       <h1 className="text-3xl font-bold">Register</h1>
//     </>
//   )
// }

// export default App // I tested the browser here Alain

import { z, type ZodType } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  password: string;
  confirmPassword: string;
};

const schema: ZodType<FormData, FormData> = z.object({
  firstName: z.string().min(2).max(30),
  lastName: z.string().min(2).max(30),
  email: z.string().email(),
  age: z.number().min(18).max(70),
  password: z.string().min(5).max(20),
  confirmPassword: z.string().min(5).max(20),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

function App() {
  const { register } = useForm<FormData>({ resolver: zodResolver(schema) });

  return (
    <form className="max-w-sm mx-auto mt-10 p-6 rounded-xl shadow-lg bg-white">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <label className="flex flex-col">
        <span>First Name: </span>
        <input type="text" className="border py-1 px-2" {...register("firstName")} />
      </label>
      <label className="flex flex-col">
        <span>Last Name: </span>
        <input type="text" className="border py-1 px-2" {...register("lastName")} />
      </label>
      <label className="flex flex-col">
        <span>Email: </span>
        <input type="email" className="border py-1 px-2" {...register("email")} />
      </label>
      <label className="flex flex-col">
        <span>Age: </span>
        <input type="number" className="border py-1 px-2" {...register("age", { valueAsNumber: true })} />
      </label>
      <label className="flex flex-col">
        <span>Password: </span>
        <input type="password" className="border py-1 px-2" {...register("password")} />
      </label>
      <label className="flex flex-col">
        <span>Confirm Password: </span>
        <input type="password" className="border py-1 px-2" {...register("confirmPassword")} />
      </label>
      <input type="submit" className="border py-1 px-2 mt-3 w-full" />
    </form>
  );
}

export default App;