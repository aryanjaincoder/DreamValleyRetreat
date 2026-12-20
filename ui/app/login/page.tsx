import Link from "next/link";

function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col md:flex-row">
      <div className="hidden md:block md:h-screen md:flex-1">
        <img
          src="/images/04-retreat-in-the-mountains.webp"
          alt="Dream Valley Retreat"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex min-h-screen flex-1 flex-col justify-center py-12">
        <div className="mx-auto w-full max-w-xl px-6 sm:px-8 md:px-10 lg:px-14 xl:px-16 2xl:px-20">
          <h1 className="font-cormorant text-[40px] leading-tight text-brand sm:text-[44px] md:text-[48px]">
            Welcome back
          </h1>

          <p className="mt-1 text-[16px] text-muted sm:text-[18px]">
            Log in to see your bookings and loyalty points.
          </p>

          <p className="mt-3 text-[12px] text-muted">
            Fields marked * are required.
          </p>

          <form className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-1 block text-[13px] font-medium text-brand"
              >
                Email <span className="text-danger">*</span>
              </label>

              <input
                id="email"
                type="email"
                placeholder="name@email.com"
                required
                className="h-9 w-full rounded-md border border-line bg-white px-3 text-[16px] outline-none focus:border-brand"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-[13px] font-medium text-brand"
              >
                Password <span className="text-danger">*</span>
              </label>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                required
                className="h-9 w-full rounded-md border border-line bg-white px-3 text-[16px] outline-none focus:border-brand"
              />
            </div>

            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-[13px] text-brand underline underline-offset-2"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="flex h-9 w-full items-center justify-center cursor-pointer rounded-md bg-accent text-[13px] font-semibold uppercase tracking-wide text-brand "
            >
              Log in
            </button>
          </form>

          <p className="mt-4 text-center text-[14px] text-muted">
            New here?{" "}
            <Link
              href="/register"
              className="font-medium text-brand underline underline-offset-2"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default LoginPage;
