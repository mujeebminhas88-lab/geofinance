import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react'
import { supabase } from '@/lib/supabase'

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
})

type FormValues = z.infer<typeof schema>

export const Route = createFileRoute('/login')({
  beforeLoad: async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (session) throw redirect({ to: '/admin' })
    } catch (err) {
      if (err && typeof err === 'object' && 'to' in err) throw err
    }
  },
  head: () => ({
    meta: [{ title: 'Admin Login — GeoFinance' }],
  }),
  component: LoginPage,
})

function LoginPage() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState('')

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (values: FormValues) => {
    setServerError('')
    const { error } = await supabase.auth.signInWithPassword({
      email: values.email,
      password: values.password,
    })
    if (error) {
      setServerError(error.message === 'Invalid login credentials'
        ? 'Invalid email or password'
        : error.message
      )
      return
    }
    navigate({ to: '/admin' })
  }

  return (
    <div className="min-h-screen bg-[#090909] flex items-center justify-center px-4 selection:bg-[#00FF87] selection:text-black">
      <div className="w-full max-w-sm">
        {/* UPDATED: Premium Text Branding Header using GEOFNC logo formatting */}
        <div className="text-center mb-8 space-y-1">
          <h1 className="text-white font-black text-3xl tracking-widest font-mono">
            GEOF<span className="text-[#00FF87]">NNC</span>
          </h1>
          <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest">
            Terminal Access Interface
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-[#111111] border border-zinc-900 rounded-xl p-8 shadow-2xl">
          <h2 className="text-white text-lg font-bold uppercase tracking-tight mb-1">Sign in</h2>
          <p className="text-zinc-500 text-xs mb-6">Secure administrative authentication</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">Email</label>
              <input
                {...register('email')}
                type="email"
                autoComplete="email"
                placeholder="operator@geofinanced.com"
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 text-sm focus:outline-none focus:ring-1 focus:ring-[#00FF87] focus:border-transparent"
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1 font-mono">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">Password</label>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 text-sm focus:outline-none focus:ring-1 focus:ring-[#00FF87] focus:border-transparent pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-xs mt-1 font-mono">{errors.password.message}</p>
              )}
            </div>

            {serverError && (
              <div className="flex items-center gap-2 bg-red-500/5 border border-red-500/10 rounded-lg px-4 py-3">
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                <p className="text-red-400 text-xs font-mono">{serverError}</p>
              </div>
            )}

            {/* UPDATED: Tactical Neon Action Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-[#00FF87] hover:bg-[#00E578] text-black font-bold uppercase tracking-wider rounded-lg transition-colors text-xs flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(0,255,135,0.1)]"
            >
              {isSubmitting ? (
                <><Loader2 className="w-4 h-4 animate-spin text-black" /> Validating...</>
              ) : (
                'Initialize Session'
              )}
            </button>
          </form>
        </div>

        <p className="text-zinc-600 text-[10px] font-mono uppercase tracking-wider text-center mt-6">
          System Recovery: Manage access protocols via Supabase console.
        </p>
      </div>
    </div>
  )
}
