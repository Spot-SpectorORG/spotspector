import * as z from 'zod'
import { useState } from 'react'
import {RequestRegister} from '../../shared/api/client'
import {useAuthStore} from '../../features/auth/authStore'


const REGISTER_SCHEMA = z.object({
  username: z.string().min(1, 'Required!').max(20, 'Less than 20 symbols!'),
  password: z.string().min(1, 'Required!').max(128, 'Less than 128 symbols'),
  email: z.email('Invalid email!').min(1, 'Required more symbols!').max(254, 'Less than 254!')
})

type RegisterInput = z.infer<typeof REGISTER_SCHEMA>
type ErrorInput = Partial<Record<string, string>>


export default function RegisterForm({ onClose }: { onClose: () => void }) {
  const [input, setInput] = useState<RegisterInput>({ username: '', password: '', email: '' })
  const [error, setError] = useState<ErrorInput>({})
  const setToken = useAuthStore((state) => state.setToken)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = REGISTER_SCHEMA.safeParse(input)

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;

      setError({
        username: fieldErrors.username?.[0],
        password: fieldErrors.password?.[0],
        email: fieldErrors.email?.[0],
      });

    } else {
      setError({});

      try {
        const data = await RequestRegister(result.data)
        console.log('Data:', data)
        setToken(data.access, data.refresh)
        onClose()
      } catch (err) {
        setError({ final: 'Wrong password or username or email' })
      }
    }
  }

    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="login-modal" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="close-btn" onClick={onClose}>×</button>

          <h2>Sign up to SpotSpector right now!</h2>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="login-inputs">
              <div className="input-group">
                <label htmlFor="username">Username</label>
                <input type="text" name="username" placeholder="Enter your name..." value={input.username} onChange={(e) => setInput({ ...input, username: e.target.value })} />
                {error.username && <span className="error-text">{error.username}</span>}
              </div>

              <div className="input-group">
                <label htmlFor="password">Password</label>
                <input type='password' placeholder="Enter your password..." name="password" value={input.password} onChange={(e) => setInput({ ...input, password: e.target.value })} />
                {error.password && <span className="error-text">{error.password}</span>}
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input type='email' placeholder="Enter your email @" name="email" value={input.email} onChange={(e) => setInput({ ...input, email: e.target.value })} />
              {error.email && <span className="error-text">{error.email}</span>}
            </div>

            <button className="submit-btn" type="submit">Sign up</button>
            {error.final && <p className="error-final">{error.final}</p>}
          </form>
        </div>
      </div>
    )
  }
