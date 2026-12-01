import { Fragment } from 'react'

export default function RenderingLists() {
  const names = ['John', 'Jane', 'Jack', 'Jill']
  const nameList = names.map((name, index) => (
    <h2 key={name}>
      {index} {name}
    </h2>
  ))

  const filterList = names
    .filter((name) => name !== 'Jack')
    .map((name, index) => (
      <h2 key={name}>
        {index} {name}
      </h2>
    ))

  const severalList = names.map((name, index) => (
    <Fragment key={name}>
      <h2>
        {index} {name}
      </h2>
      <p>Some additional info</p>
    </Fragment>
  ))

  return (
    <div>
      {nameList}
      <hr />
      {filterList}
      <hr />
      {severalList}
    </div>
  )
}
