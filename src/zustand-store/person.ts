import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

interface PersonStore {
  person: { name: string }
  setPerson: (name: string) => void
}

const usePersonStore = create<PersonStore>()(
  immer((set) => ({
    person: {
      name: 'Jack',
    },
    setPerson: (name) =>
      set((state) => {
        state.person.name = name
      }),
  })),
)

export default usePersonStore
