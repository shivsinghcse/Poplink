import { Link } from "react-router-dom"
import Button from "./shared/Button"
import Card from "./shared/Card"
import Input from "./shared/Input"

const Login = () => {
  return (
    <div className="bg-gray-100 h-screen flex justify-center items-center">
      <div className="w-[70%] lg:w-6/12 animate__animated animate__fadeUp">
        <Card noPadding>
          <div className="grid grid-cols-2 h-120">
            <div className="p-8 space-y-8 flex flex-col items-center justify-center">
              <div className="flex flex-col items-center justify-center">
                <h1 className="text-3xl font-bold text-black">Signin now</h1>
                <p className="text-blue-500/70 text-sm font-medium">Start your first chat now</p>
              </div>
              <form className=" space-y-6">
                <Input type='email' name="email" placeholder="you@example.com"/>
                <Input type='password' name="mobile" placeholder="••••••••"/>
                <Button icon="arrow-right-up-line">Sign in</Button>
              </form>
              <div className="flex items-center justify-center gap-2 -mt-2">
                <p className="text-sm text-gray-500">Don't have an account ?</p>
                <Link to='/signup' className="text-sm text-blue-500 font-medium">Sign up</Link>
              </div>
            </div>
            <div className="overflow-hidden bg-linear-to-r from-blue-500 via-indigo-500 to-sky-500 rounded-r-lg flex justify-center items-center">
              <img src="/images/login.svg" alt="auth-image" className="w-full animate__animated animate__slideInUp" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Login