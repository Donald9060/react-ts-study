import { useImmer } from 'use-immer'

interface Artwork {
  id: number
  title: string
  seen: boolean
}

const initialList: Artwork[] = [
  { id: 0, title: 'Big Bellies', seen: false },
  { id: 1, title: 'Lunar Landscape', seen: false },
  { id: 2, title: 'Terracotta Army', seen: true },
]

export default function ImmerArray() {
  const [myList, updateMyList] = useImmer(initialList)
  const [yourList, updateYourList] = useImmer(initialList)

  function handleToggleMyList(id: number, nextSeen: boolean) {
    // useImmer 提供草稿（draft）：可以直接「修改」，Immer 内部自动生成不可变更新
    updateMyList((draft) => {
      const artwork = draft.find((a) => a.id === id)
      if (artwork) artwork.seen = nextSeen
    })
  }

  function handleToggleYourList(artworkId: number, nextSeen: boolean) {
    updateYourList((draft) => {
      const artwork = draft.find((a) => a.id === artworkId)
      if (artwork) artwork.seen = nextSeen
    })
  }

  return (
    <>
      <h1>艺术愿望清单</h1>
      <h2>我想看的艺术清单：</h2>
      <ItemList artworks={myList} onToggle={handleToggleMyList} />
      <h2>你想看的艺术清单：</h2>
      <ItemList artworks={yourList} onToggle={handleToggleYourList} />
    </>
  )
}

function ItemList({
  artworks,
  onToggle,
}: {
  artworks: Artwork[]
  onToggle: (id: number, nextSeen: boolean) => void
}) {
  return (
    <ul>
      {artworks.map((artwork) => (
        <li key={artwork.id}>
          <label>
            <input
              type="checkbox"
              checked={artwork.seen}
              onChange={(e) => {
                onToggle(artwork.id, e.target.checked)
              }}
            />
            {artwork.title}
          </label>
        </li>
      ))}
    </ul>
  )
}
