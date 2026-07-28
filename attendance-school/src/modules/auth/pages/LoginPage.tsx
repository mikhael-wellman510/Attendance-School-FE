import { Form, useNavigation } from "react-router";

export default function LoginPage() {
  const navigation = useNavigation();

  const loading = navigation.state === "submitting";

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="w-[400px] rounded-lg border p-8">
        <h1 className="mb-8 text-3xl font-bold">Login</h1>

        <Form method="post">
          <div className="mb-4">
            <label>Usernames</label>

            <input
              name="email"
              autoComplete="username"
              className="mt-1 w-full rounded border p-2"
            />
          </div>

          <div className="mb-6">
            <label>Password</label>

            <input
              type="password"

              name="password"
              autoComplete="current-password"
              className="mt-1 w-full rounded border p-2"
            />
          </div>

          <button
            disabled={loading}

            className="w-full rounded bg-blue-600 p-2 text-white"
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </Form>
      </div>
    </div>
  );
}
