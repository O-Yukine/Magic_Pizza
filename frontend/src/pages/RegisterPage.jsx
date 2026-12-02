import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ApiError } from '../lib/apiClient'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [generalError, setGeneralError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFieldErrors({})
    setGeneralError('')
    setIsSubmitting(true)

    try {
      await register(name, email, password, passwordConfirmation)
      navigate('/order', { replace: true })
    } catch (err) {
      if (err instanceof ApiError && err.status === 422 && err.errors) {
        setFieldErrors(err.errors)
      } else {
        setGeneralError('とうろくに しっぱいしちゃった。もういちど ためしてね。')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-magic-primary/20 via-white to-magic-primary/10 px-4 py-10">
      <div className="w-full max-w-md rounded-[2.5rem] bg-white p-8 shadow-xl shadow-magic-primary/20 sm:p-10">
        <div className="mb-8 text-center">
          <div className="mb-2 text-5xl">🧚🍕</div>
          <h1 className="text-3xl font-bold text-magic-primary-dark">アカウントをつくる</h1>
          <p className="mt-2 text-base text-gray-500">見習いピザ魔法使いに なろう!</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-bold text-magic-primary-dark">なまえ</span>
            <input
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="rounded-2xl border-2 border-magic-primary/30 px-5 py-4 text-lg outline-none transition focus:border-magic-primary"
              placeholder="まほうつかいの なまえ"
            />
            {fieldErrors.name && (
              <span className="text-sm font-bold text-pink-600">{fieldErrors.name[0]}</span>
            )}
          </label>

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
            {fieldErrors.email && (
              <span className="text-sm font-bold text-pink-600">{fieldErrors.email[0]}</span>
            )}
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-bold text-magic-primary-dark">パスワード</span>
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="rounded-2xl border-2 border-magic-primary/30 px-5 py-4 text-lg outline-none transition focus:border-magic-primary"
              placeholder="8もじ いじょう"
            />
            {fieldErrors.password && (
              <span className="text-sm font-bold text-pink-600">{fieldErrors.password[0]}</span>
            )}
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-sm font-bold text-magic-primary-dark">パスワード(かくにん)</span>
            <input
              type="password"
              required
              autoComplete="new-password"
              value={passwordConfirmation}
              onChange={(event) => setPasswordConfirmation(event.target.value)}
              className="rounded-2xl border-2 border-magic-primary/30 px-5 py-4 text-lg outline-none transition focus:border-magic-primary"
              placeholder="もういちど にゅうりょく"
            />
          </label>

          {generalError && (
            <p className="rounded-2xl bg-pink-50 px-4 py-3 text-center text-sm font-bold text-pink-600">
              {generalError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 rounded-full bg-magic-primary py-4 text-lg font-bold text-white shadow-lg shadow-magic-primary/40 transition hover:bg-magic-primary-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'とうろくちゅう…' : 'とうろくする'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          もう アカウントを持っている人はこちら
          <br />
          <Link
            to="/login"
            className="mt-1 inline-block font-bold text-magic-primary-dark underline decoration-2 underline-offset-2"
          >
            ログインする
          </Link>
        </p>
      </div>
    </div>
  )
}
