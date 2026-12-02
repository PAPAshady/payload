'use client'
import { useActionState, useState } from 'react'

import './styles.css'
import { serverFunction, type ServerFunctionType } from '../actions'

const initialState: ServerFunctionType = { success: false, message: '' }

export default function HomePage() {
  const [state, formAction] = useActionState(serverFunction, initialState)
  // const [name, setName] = useState('')
  // const [password, setPassword] = useState('')
  // const [email, setEmail] = useState('')

  return (
    <div className="container flex h-dvh items-center justify-center text-white">
      <form action={formAction} className="flex flex-col gap-10">
        <input
          className="border p-2"
          type="text"
          placeholder="Fullname"
          name="fullName"
          // value={name}
          // onChange={(e) => setName(e.target.value)}
        />
        <input
          className="border p-2"
          type="email"
          placeholder="Email"
          name="email"
          // onChange={(e) => setEmail(e.target.value)}
          // value={email}
        />
        <input
          className="border p-2"
          type="password"
          placeholder="Password"
          name="password"
          // value={password}
          // onChange={(e) => setPassword(e.target.value)}
        />
        <button className="border px-4 py-2" type="submit">
          Submit
        </button>
      </form>
    </div>
  )
}
