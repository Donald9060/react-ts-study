function Item({ name, id }: { name: string; id: number }) {
  if (id === 2) {
    return null
  } else {
    return <li>{name}</li>
  }
}

export default function ConditionalRendering() {
  const items = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
    { id: 3, name: 'Item 3' },
  ]

  return (
    <ul>
      {items.map((item) => (
        <Item key={item.id} name={item.name} id={item.id} />
      ))}
    </ul>
  )
}
