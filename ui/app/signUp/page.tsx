import Link from "next/link";

function SignUpPage() {
  const passwordRequirements = [
    "At least 8 characters",
    "One uppercase letter (A-Z)",
    "One lowercase letter (a-z)",
    "One number (0-9)",
    "One special character (e.g. ! @ # $ %)",
  ];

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
          <h1 className="font-cormorant text-[40px] leading-tight text-brand sm:text-[44px]">
            Create an account
          </h1>

          <p className="mt-1 text-[16px] text-muted sm:text-[18px]">
            Save your bookings and earn loyalty points.
          </p>

          <p className="mt-3 text-[12px] text-muted">
            Fields marked * are required.
          </p>

          <form className="mt-5 space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-[13px] font-medium text-brand"
              >
                Full name <span className="text-danger">*</span>
              </label>

              <input
                id="name"
                type="text"
                placeholder="Your name"
                required
                className="h-12 w-full rounded-md border border-line bg-white px-4 text-[15px] text-brand outline-none focus:border-brand"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-[13px] font-medium text-brand"
              >
                Email <span className="text-danger">*</span>
              </label>

              <input
                id="email"
                type="email"
                placeholder="name@email.com"
                required
                className="h-12 w-full rounded-md border border-line bg-white px-4 text-[15px] text-brand outline-none focus:border-brand"
              />

              <p className="mt-1 text-[12px] text-muted">
                You'll log in with this email.
              </p>
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-[13px] font-medium text-brand"
              >
                Mobile number (for contact only){" "}
                <span className="text-danger">*</span>
              </label>

              <input
                id="phone"
                type="tel"
                placeholder="+880"
                required
                className="h-12 w-full rounded-md border border-line bg-white px-4 text-[15px] text-brand outline-none focus:border-brand"
              />

              <p className="mt-1 text-[12px] text-muted">
                Used only to contact you about bookings.
              </p>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-[13px] font-medium text-brand"
              >
                Password <span className="text-danger">*</span>
              </label>

              <input
                id="password"
                type="password"
                placeholder="Create a password"
                required
                className="h-12 w-full rounded-md border border-line bg-white px-4 text-[15px] text-brand outline-none focus:border-brand"
              />
            </div>

            <div>
              <p className="mb-2 text-[12px] text-muted">
                Your password must include:
              </p>

              <ul className="space-y-2">
                {passwordRequirements.map((requirement) => (
                  <li
                    key={requirement}
                    className="flex items-center gap-2 text-[12px] text-muted"
                  >
                    <span className="h-[15px] w-[15px] shrink-0 rounded-full border border-muted" />
                    {requirement}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="submit"
              className="flex h-12 w-full cursor-pointer items-center justify-center rounded-md bg-accent text-[13px] font-semibold uppercase tracking-wider text-brand transition-opacity hover:opacity-90"
            >
              Continue
            </button>
          </form>

          <p className="mt-6 text-center text-[14px] text-muted">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-brand underline underline-offset-2"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default SignUpPage;
