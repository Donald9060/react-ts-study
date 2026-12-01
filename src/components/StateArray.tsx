import { useState } from 'react'

interface ListItem {
  id: number
  name: string
}

// 取当前最大 id + 1 作为新 id：删除中间项后重新添加也不会与旧 id 冲突
function nextId(list: ListItem[]): number {
  return list.reduce((max, item) => Math.max(max, item.id), 0) + 1
}

export default function StateArray() {
  const [name, setName] = useState('')
  const [list, setList] = useState<ListItem[]>([
    {
      id: 1,
      name: 'John',
    },
    {
      id: 2,
      name: 'Jane',
    },
  ])

  function handleAdd() {
    if (list.length === 0) {
      return setList([{ name, id: 1 }])
    } else {
      setList([...list, { name, id: nextId(list) }])
    }
  }

  function handleDel(item: ListItem) {
    setList(list.filter((innerItem) => innerItem.id !== item.id))
  }

  function handleModify(item: ListItem) {
    // map 遍历替换：命中 id 的项用展开运算符生成新对象，其余项复用原引用
    const newList = list.map((innerItem) => {
      if (innerItem.id === item.id) {
        return {
          ...innerItem,
          name: 'new name',
        }
      }
      return innerItem
    })

    setList(newList)
  }

  function handleReverse() {
    // toReversed 返回新数组（reverse 会原地修改），保持 state 不可变
    setList(list.toReversed())
  }

  function handleInsert() {
    if (list.length === 0) {
      return setList([{ name, id: 1 }])
    }
    // splice 是原地修改，先浅拷贝一份再插入
    const newList = [...list]
    newList.splice(1, 0, { name, id: nextId(list) })
    setList(newList)
  }

  return (
    <>
      <label>
        Name:
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>

      <button onClick={handleAdd}>add</button>
      <button onClick={handleReverse}>reverse</button>
      <button onClick={handleInsert}>insert</button>
      <ul>
        {list.map((item) => (
          <li key={item.id}>
            {item.name}
            <button onClick={() => handleDel(item)}>del</button>
            <button onClick={() => handleModify(item)}>modify</button>
          </li>
        ))}
      </ul>
    </>
  )
}
