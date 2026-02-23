export default function SignupPage() {
  return (
    <main className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-md">
          <div className=" rounded-[15px] border border-gray-200 bg-white p-8 shadow-[0px_10px_40px_5px_rgba(0,0,0,0.05)]">
            <div className="flex justify-center">
              {/* <img src="/logo.svg" alt="Naturaliss" className="h-10 w-auto" /> */}
              <div className="h-10 w-10 rounded-full bg-emerald-600" />
            </div>

            <h2 className="[font-family:var(--font-quicksand)] mt-6 text-center text-2xl font-bold tracking-tight text-gray-900">
              Criar conta
            </h2>
            <p className="[font-family:var(--font-quicksand)] mt-2 text-center text-sm text-gray-600">
              Cria uma conta para acompanhar encomendas e guardar dados.
            </p>

            <form action="#" method="POST" className="mt-8 space-y-6">
              <div>
                <label htmlFor="name" className="[font-family:var(--font-quicksand)] block text-sm font-bold text-gray-900">
                  Nome
                </label>
                <div className="mt-2">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className="[font-family:var(--font-quicksand)] block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    placeholder="João Rodrigues"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="[font-family:var(--font-quicksand)] block text-sm font-bold text-gray-900">
                  Email
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="[font-family:var(--font-quicksand)] block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    placeholder="email@exemplo.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="[font-family:var(--font-quicksand)] block text-sm font-bold text-gray-900">
                  Password
                </label>
                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    autoComplete="new-password"
                    className="[font-family:var(--font-quicksand)] block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    placeholder="mín. 8 caracteres"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="passwordConfirm" className="[font-family:var(--font-quicksand)] block text-sm font-bold text-gray-900">
                  Confirmar password
                </label>
                <div className="mt-2">
                  <input
                    id="passwordConfirm"
                    name="passwordConfirm"
                    type="password"
                    required
                    autoComplete="new-password"
                    className="[font-family:var(--font-quicksand)] block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    placeholder="repete a password"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="[font-family:var(--font-quicksand)] rounded-[200px] flex w-full items-center justify-center bg-emerald-600 px-4 py-3 text-base font-semibold text-white hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
              >
                Criar conta
              </button>
            </form>

            <p className="[font-family:var(--font-quicksand)] mt-8 text-center text-sm text-gray-600">
              Já tens conta?{" "}
              <a href="/login" className="font-semibold text-emerald-700 hover:text-emerald-800">
                Entrar
              </a>
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-gray-500">
            (Mais tarde) validação + integração com backend/NextAuth.
          </p>
        </div>
      </div>
    </main>
  );
}
