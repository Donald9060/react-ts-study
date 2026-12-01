import style from '../assets/styles/text.module.css'

export default function JsxMarkup() {
  return (
    <>
      <h1>JSX 规则</h1>
      <p className={style.green}>只能返回一个根元素</p>
      <p>标签必须闭合</p>
      <p>使用驼峰式命名法给大部分属性命名</p>
    </>
  )
}
