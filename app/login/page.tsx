export default function Login() {
  return (
    <div className="flex items-center justify-center h-screen bg-black text-white">
      <div className="bg-slate-800 p-8 rounded-lg w-80">
        <h1 className="text-2xl mb-4 text-center">Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded bg-slate-700"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded bg-slate-700"
        />

        <button className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded">
          Login
        </button>
      </div>
    </div>
  );
}