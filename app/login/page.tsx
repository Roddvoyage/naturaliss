export default function LoginPage() {
  return (
    <main className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-md">
          {/* Card */}
          <div className="rounded-[15px] border border-gray-200 bg-white p-8 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
            {/* Logo */}
            <div className="flex justify-center">
              {/* swap to your logo image in /public if you want */}
              {/* <img src="/logo.svg" alt="Naturaliss" className="h-10 w-auto" /> */}
              <div className="h-10 w-10 rounded-full bg-emerald-600" />
            </div>

            <h2 className="[font-family:var(--font-quicksand)] mt-6 text-center text-2xl font-bold tracking-tight text-gray-900">
              Login
            </h2>
            <p className="[font-family:var(--font-quicksand)] mt-2 text-center text-sm text-gray-600">
              Acede à tua conta para veres encomendas e gerir dados.
            </p>

            <form action="#" method="POST" className="mt-8 space-y-6">
              <div>
                <label htmlFor="email" className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                  Email
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    placeholder="email@exemplo.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="[font-family:var(--font-quicksand)] block text-sm font-medium text-gray-900">
                    Password
                  </label>

                  <a
                    href="/forgot-password"
                    className="[font-family:var(--font-quicksand)] text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    Esqueceste-te?
                  </a>
                </div>

                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    autoComplete="current-password"
                    className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="[font-family:var(--font-quicksand)] flex w-full items-center justify-center rounded-[200px] bg-emerald-600 px-4 py-3 text-base font-semibold text-white hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
              >
                Entrar
              </button>
            </form>

            <p className="[font-family:var(--font-quicksand)] mt-8 text-center text-sm text-gray-600">
              Ainda não tens conta?{" "}
              <a href="/signup" className="font-semibold text-emerald-700 hover:text-emerald-800">
                Criar conta
              </a>
            </p>
          </div>

          {/* Optional note */}
          <p className="mt-6 text-center text-xs text-gray-500">
            (Mais tarde) aqui entra OAuth/NextAuth + validações reais.
          </p>
        </div>
      </div>
    </main>
  );
}
