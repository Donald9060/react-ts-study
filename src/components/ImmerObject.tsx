import { useImmer } from 'use-immer'
import type { ChangeEvent } from 'react'

export default function ImmerObject() {
  const [person, updatePerson] = useImmer({
    name: 'John',
    artwork: {
      title: 'Blue Nana',
    },
  })

  function handleNameChange(e: ChangeEvent<HTMLInputElement>) {
    updatePerson((draft) => {
      draft.name = e.target.value
    })
  }

  function handleTitleChange(e: ChangeEvent<HTMLInputElement>) {
    updatePerson((draft) => {
      draft.artwork.title = e.target.value
    })
  }

  return (
    <>
      <label>
        Name:
        <input value={person.name} onChange={handleNameChange} />
      </label>
      <label>
        Title:
        <input value={person.artwork.title} onChange={handleTitleChange} />
      </label>

      <p>
        {person.name}’s favorite artwork is {person.artwork.title}.
      </p>
    </>
  )
}
