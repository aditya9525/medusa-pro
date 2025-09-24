import { login } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import { useActionState } from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)

  return (
    <div className="login-page w-full flex">
      <div
        className="login-page-left w-full flex flex-col gap-6 justify-center"
        data-testid="login-page">
        <div className="login-heading flex flex-col g-16">
          <h1 className="mb-0">Welcome Back</h1>
          <p>
            Sign in with your email address and your password.
          </p>
        </div>
        <form className="w-full g-16" action={formAction}>
          <div className="flex flex-col w-full gap-y-7">
            <Input
              label="Email"
              name="email"
              type="email"
              title="Enter your email"
              autoComplete="email"
              required
              data-testid="email-input"
              className="input-field"
            />
            <Input
              label="Password"
              name="password"
              type="password"
              title="Enter your Password"
              autoComplete="current-password"
              required
              data-testid="password-input"
            />
          </div>
          {/* <p className="m-0 pt-2 text-decoration-underline">Forgot password?</p> */}
          <ErrorMessage error={message} data-testid="login-error-message" />
          <SubmitButton data-testid="sign-in-button" className="submit-btn animated-button w-full mt-5">
            Sign in
          </SubmitButton>
        </form>
        
        {/* <p className="or-text text-center m-0">or</p>
        <a href="" className="google-btn">
          <img src="/images/google_icon.svg" alt="" />
          <p className="m-0">SIGN IN WITH GOOGLE</p>
        </a> */}
        <p className="dont-have-account text-center text-ui-fg-base text-small-regular">
          Don’t have My VA Account?
          <a 
            onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
            className="no-wrap  underline cursor-pointer"
            data-testid="register-button"
          >
            Sign up
          </a>
        </p>
      </div>
      <div className="login-page-right">
        <img src="/images/login_page_img.webp" alt="" />
      </div>
    </div>
  )
}

export default Login