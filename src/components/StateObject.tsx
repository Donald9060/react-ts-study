import { useState } from 'react'
import type { ChangeEvent } from 'react'

export default function StateObject() {
  const [state, setState] = useState({ name: 'John', age: 42 })
  const [person, setPerson] = useState({ firstName: 'John', lastName: 'Doe' })

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const field = e.target.name
    if (field !== 'firstName' && field !== 'lastName') return

    setPerson((prev) => ({ ...prev, [field]: e.target.value }))
  }

  return (
    <>
      <p>Name: {state.name}</p>
      <p>Age: {state.age}</p>
      <button onClick={() => setState({ name: 'Jane', age: 21 })}>Change State</button>
      <button
        onClick={() =>
          setState({
            ...state,
            age: state.age + 1,
          })
        }
      >
        Increment Age
      </button>

      <div>
        <label>
          First name:
          <input name="firstName" value={person.firstName} onChange={handleChange} />
        </label>
        <label>
          Last name:
          <input name="lastName" value={person.lastName} onChange={handleChange} />
        </label>
        <p>
          {person.firstName} {person.lastName}{' '}
        </p>
      </div>
    </>
  )
}
