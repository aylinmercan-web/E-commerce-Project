import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { Link, useHistory } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Loader2 } from 'lucide-react'
import { loginUser } from '../store/actions/clientActions'

const inputClass = 'w-full border border-gray-300 rounded px-4 py-3 text-sm outline-none focus:border-sky-500'
const labelClass = 'flex flex-col gap-1 text-sm font-semibold text-slate-900'

function LoginPage() {
  const dispatch = useDispatch()
  const history = useHistory()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onBlur' })

  const onSubmit = async ({ email, password, rememberMe }) => {
    try {
      const user = await dispatch(loginUser({ email, password }, rememberMe))
      toast.success(`Welcome, ${user.name}!`)
      if (history.length > 2) history.goBack()
      else history.push('/')
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed. Please check your email and password.'
      toast.error(message)
    }
  }

  return (
    <div className="flex flex-col w-full">
      <section className="flex flex-col items-center justify-center gap-2 bg-gray-50 px-6 py-10 md:py-16">
        <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900">Login</h1>
        <p className="text-sm text-gray-500">Home &gt; Login</p>
      </section>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-5 w-full max-w-md mx-auto px-6 py-10 md:py-16"
      >
        <label className={labelClass}>
          Email
          <input
            type="email"
            className={inputClass}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email' },
            })}
          />
          {errors.email && <span className="text-xs font-normal text-red-500">{errors.email.message}</span>}
        </label>

        <label className={labelClass}>
          Password
          <input type="password" className={inputClass} {...register('password')} />
        </label>

        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" className="w-4 h-4 accent-sky-500" {...register('rememberMe')} />
          Remember me
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 bg-sky-500 text-white text-sm font-bold tracking-wide px-8 py-4 rounded disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting && <Loader2 size={18} className="animate-spin" />}
          LOGIN
        </button>

        <p className="text-sm text-center text-gray-500">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="text-sky-500 font-semibold">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  )
}

export default LoginPage
