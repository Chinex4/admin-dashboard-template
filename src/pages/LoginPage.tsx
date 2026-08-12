import { zodResolver } from '@hookform/resolvers/zod'
import { Shield } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Navigate } from 'react-router-dom'
import { z } from 'zod'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { login } from '../features/auth/authSlice'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'

const schema = z.object({
  email: z.email(),
  password: z.string().min(8),
})

type LoginForm = z.infer<typeof schema>

export function LoginPage() {
  const dispatch = useAppDispatch()
  const authenticated = useAppSelector((state) => state.auth.isAuthenticated)
  const {
    formState: { errors },
    handleSubmit,
    register,
    setError,
  } = useForm<LoginForm>({ resolver: zodResolver(schema), defaultValues: { email: 'admin@aegiscontrol.com', password: 'Admin123!' } })
  if (authenticated) return <Navigate to="/" replace />
  const onSubmit = handleSubmit((values) => {
    if (values.email !== 'admin@aegiscontrol.com' || values.password !== 'Admin123!') {
      setError('password', { message: 'Use the demo credentials shown below.' })
      return
    }
    dispatch(login({ email: values.email }))
  })
  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 px-4 dark:bg-slate-950">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-blue-700 text-white dark:bg-blue-400 dark:text-slate-950">
            <Shield className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-xl font-semibold text-slate-950 dark:text-slate-50">Aegis Control Center</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Enterprise administration sign in</p>
          </div>
        </div>
        <div className="grid gap-4">
          <Input label="Email" {...register('email')} error={errors.email?.message} />
          <Input label="Password" type="password" {...register('password')} error={errors.password?.message} />
          <Button type="submit" variant="primary">Sign In</Button>
          <button type="button" className="focus-ring rounded text-left text-sm font-medium text-blue-700 dark:text-blue-300">Forgot password?</button>
          <p className="rounded-md bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-950">Demo: admin@aegiscontrol.com / Admin123!</p>
        </div>
      </form>
    </main>
  )
}
