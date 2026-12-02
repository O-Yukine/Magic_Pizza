import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ApiError } from '../lib/apiClient'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await login(email, password)
      const redirectTo = location.state?.from?.pathname ?? '/order'
      navigate(redirectTo, { replace: true })
    } catch (err) {
      if (err instanceof ApiError && err.status === 422) {
        setError('メールアドレスかパスワードがちがうみたい。もういちど ためしてね!')
      } else {
        setError('うまくつながらなかったよ。もういちど ためしてね。')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-magic-primary/20 via-white to-magic-primary/10 px-4 py-10">
      <div className="w-full max-w-md rounded-[2.5rem] bg-white p-8 shadow-xl shadow-magic-primary/20 sm:p-10">
        <div className="mb-8 text-center">
          <div className="mb-2 text-5xl">🧙‍♀️🍕</div>
          <h1 className="text-3xl font-bold text-magic-primary-dark">ログイン</h1>
          <p className="mt-2 text-base text-gray-500">また あそびにきてくれたね!</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-bold text-magic-primary-dark">メールアドレス</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="rounded-2xl border-2 border-magic-primary/30 px-5 py-4 text-lg outline-none transition focus:border-magic-primary"
              placeholder="mail@example.com"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-bold text-magic-primary-dark">パスワード</span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="rounded-2xl border-2 border-magic-primary/30 px-5 py-4 text-lg outline-none transition focus:border-magic-primary"
              placeholder="••••••••"
            />
          </label>

          {error && (
            <p className="rounded-2xl bg-pink-50 px-4 py-3 text-center text-sm font-bold text-pink-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 rounded-full bg-magic-primary py-4 text-lg font-bold text-white shadow-lg shadow-magic-primary/40 transition hover:bg-magic-primary-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'ログインちゅう…' : 'ログインする'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          はじめての人はこちら
          <br />
          <Link
            to="/register"
            className="mt-1 inline-block font-bold text-magic-primary-dark underline decoration-2 underline-offset-2"
          >
            アカウントをつくる
          </Link>
        </p>
      </div>
    </div>
  )
}
