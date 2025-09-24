"use client"

import { useActionState } from "react"
import Input from "@modules/common/components/input"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { signup } from "@lib/data/customer"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Register = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(signup, null)

  return (
    <div className="register-page w-full flex">
      {/* Left side */}
      <div
        className="register-page-left w-full flex flex-col gap-6 justify-center"
        data-testid="register-page"
      >
        {/* Heading */}
        <div className="register-heading flex flex-col g-16">
          <h1 className="mb-0">Create Your Account</h1>
          <p>
            Join My VA Account to enjoy a personalized experience and exclusive benefits.
          </p>
        </div>

        {/* Register Form */}
        <form className="w-full g-16" action={formAction}>
          <div className="flex flex-col w-full gap-y-7">
            <Input
              label="First name"
              name="first_name"
              required
              title="Enter your First name"
              autoComplete="given-name"
              data-testid="first-name-input"
              className="input-field"
            />
            <Input
              label="Last name"
              name="last_name"
              required
              title="Enter your Last name"
              autoComplete="family-name"
              data-testid="last-name-input"
              className="input-field"
            />
            <Input
              label="Email"
              name="email"
              required
              type="email"
              title="Enter your Email"
              autoComplete="email"
              data-testid="email-input"
              className="input-field"
            />
            <Input
              label="Phone"
              name="phone"
              type="tel"
              title="Enter your phone number"
              autoComplete="tel"
              data-testid="phone-input"
              className="input-field"
            />
            <Input
              label="Password"
              name="password"
              required
              type="password"
              title="Enter your Password"
              autoComplete="new-password"
              data-testid="password-input"
            />
          </div>

          <ErrorMessage error={message} data-testid="register-error" />

          <span className="text-center text-ui-fg-base text-small-regular mt-4">
            By creating an account, you agree to Medusa Store&apos;s{" "}
            <LocalizedClientLink href="/content/privacy-policy" className="underline">
              Privacy Policy
            </LocalizedClientLink>{" "}
            and{" "}
            <LocalizedClientLink href="/content/terms-of-use" className="underline">
              Terms of Use
            </LocalizedClientLink>.
          </span>

          <SubmitButton className="submit-btn animated-button w-full mt-6" data-testid="register-button">
            CREATE ACCOUNT
          </SubmitButton>
        </form>

        {/* Already have account */}
        <p className="already-account text-center text-ui-fg-base text-small-regular">
          Already have My VA Account?{" "}
          <a
            onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
            className="no-wrap underline"
            data-testid="sign-in-button"
          >
            Sign in
          </a>
        </p>
      </div>

      {/* Right side */}
      <div className="register-page-right">
        <img src="/images/login_page_img.webp" alt="" />
      </div>
    </div>
  )
}

export default Register