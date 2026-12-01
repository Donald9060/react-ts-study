import { useState } from 'react'

export default function StateNestedObject() {
  const [state, setState] = useState({
    name: 'John',
    age: 42,
    address: {
      city: 'New York',
      country: 'USA',
    },
  })

  const handleClick = () => {
    setState({
      ...state,
      name: 'Jane',
      address: {
        ...state.address,
        city: 'San Francisco',
      },
    })
  }

  return (
    <div>
      <p>Name: {state.name}</p>
      <p>Age: {state.age}</p>
      <p>City: {state.address.city}</p>
      <p>Country: {state.address.country}</p>
      <button onClick={handleClick}>Update</button>
    </div>
  )
}
