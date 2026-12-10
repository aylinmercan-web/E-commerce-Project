import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useForm, useWatch } from 'react-hook-form'
import { useHistory } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Loader2 } from 'lucide-react'
import api from '../api/axiosInstance'
import { fetchRoles } from '../store/actions/clientActions'

const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/
const phonePattern = /^(\+90|0)?5\d{9}$/
const taxNoPattern = /^T\d{4}V\d{6}$/
const ibanPattern = /^TR\d{24}$/

const inputClass = 'w-full border border-gray-300 rounded px-4 py-3 text-sm outline-none focus:border-sky-500'
const labelClass = 'flex flex-col gap-1 text-sm font-semibold text-slate-900'

function ErrorText({ error }) {
  if (!error) return null
  return <span className="text-xs font-normal text-red-500">{error.message}</span>
}

function SignupPage() {
  const history = useHistory()
  const dispatch = useDispatch()
  const roles = useSelector((state) => state.client.roles)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onBlur', shouldUnregister: true })

  useEffect(() => {
    dispatch(fetchRoles()).catch(() => setServerError('Roles could not be loaded. Please refresh the page.'))
  }, [dispatch])

  useEffect(() => {
    const customer = roles.find((role) => role.code === 'customer')
    if (customer) setValue('role_id', String(customer.id))
  }, [roles, setValue])

  const roleId = useWatch({ control, name: 'role_id' })
  const selectedRole = roles.find((role) => String(role.id) === roleId)
  const isStore = selectedRole?.code === 'store'

  const onSubmit = async (data) => {
    setServerError('')

    const payload = {
      name: data.name,
      email: data.email,
      password: data.password,
      role_id: Number(data.role_id),
    }

    if (isStore) {
      payload.store = {
        name: data.store.name,
        phone: data.store.phone.replace(/\s/g, ''),
        tax_no: data.store.tax_no,
        bank_account: data.store.bank_account.replace(/\s/g, '').toUpperCase(),
      }
    }

    try {
      await api.post('/signup', payload)
      toast.warning('You need to click link in email to activate your account!')
      if (history.length > 2) history.goBack()
      else history.push('/')
    } catch (err) {
      const message = err.response?.data?.err?.message || err.response?.data?.message || 'Sign up failed. Please try again.'
      setServerError(message)
    }
  }

  return (
    <div className="flex flex-col w-full">
      <section className="flex flex-col items-center justify-center gap-2 bg-gray-50 px-6 py-10 md:py-16">
        <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900">Sign Up</h1>
        <p className="text-sm text-gray-500">Home &gt; Sign Up</p>
      </section>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-5 w-full max-w-md mx-auto px-6 py-10 md:py-16"
      >
        <label className={labelClass}>
          Name
          <input
            className={inputClass}
            {...register('name', {
              required: 'Name is required',
              minLength: { value: 3, message: 'Name must be at least 3 characters' },
            })}
          />
          <ErrorText error={errors.name} />
        </label>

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
          <ErrorText error={errors.email} />
        </label>

        <label className={labelClass}>
          Password
          <input
            type="password"
            className={inputClass}
            {...register('password', {
              required: 'Password is required',
              pattern: {
                value: passwordPattern,
                message: 'At least 8 characters with upper case, lower case, number and special character',
              },
            })}
          />
          <ErrorText error={errors.password} />
        </label>

        <label className={labelClass}>
          Confirm Password
          <input
            type="password"
            className={inputClass}
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (value) => value === getValues('password') || 'Passwords do not match',
            })}
          />
          <ErrorText error={errors.confirmPassword} />
        </label>

        <label className={labelClass}>
          Role
          <select className={inputClass} {...register('role_id', { required: 'Please select a role' })}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
          <ErrorText error={errors.role_id} />
        </label>

        {isStore && (
          <div className="flex flex-col gap-5 border-t border-gray-200 pt-5">
            <label className={labelClass}>
              Store Name
              <input
                className={inputClass}
                {...register('store.name', {
                  required: 'Store name is required',
                  minLength: { value: 3, message: 'Store name must be at least 3 characters' },
                })}
              />
              <ErrorText error={errors.store?.name} />
            </label>

            <label className={labelClass}>
              Store Phone
              <input
                type="tel"
                placeholder="05XX XXX XX XX"
                className={inputClass}
                {...register('store.phone', {
                  required: 'Store phone is required',
                  validate: (value) =>
                    phonePattern.test(value.replace(/\s/g, '')) || 'Please enter a valid Türkiye phone number',
                })}
              />
              <ErrorText error={errors.store?.phone} />
            </label>

            <label className={labelClass}>
              Store Tax ID
              <input
                placeholder="TXXXXVXXXXXX"
                className={inputClass}
                {...register('store.tax_no', {
                  required: 'Tax ID is required',
                  pattern: { value: taxNoPattern, message: 'Tax ID must match TXXXXVXXXXXX' },
                })}
              />
              <ErrorText error={errors.store?.tax_no} />
            </label>

            <label className={labelClass}>
              Store Bank Account
              <input
                placeholder="TR00 0000 0000 0000 0000 0000 00"
                className={inputClass}
                {...register('store.bank_account', {
                  required: 'IBAN is required',
                  validate: (value) =>
                    ibanPattern.test(value.replace(/\s/g, '').toUpperCase()) || 'Please enter a valid IBAN',
                })}
              />
              <ErrorText error={errors.store?.bank_account} />
            </label>
          </div>
        )}

        {serverError && (
          <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded px-4 py-3">{serverError}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 bg-sky-500 text-white text-sm font-bold tracking-wide px-8 py-4 rounded disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting && <Loader2 size={18} className="animate-spin" />}
          SIGN UP
        </button>
      </form>
    </div>
  )
}

export default SignupPage
