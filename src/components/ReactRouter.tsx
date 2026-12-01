import { Routes, Route, Link, useParams, useSearchParams, Outlet, Navigate } from 'react-router-dom'

function Home() {
  return <h1>Home</h1>
}

function About() {
  return (
    <div>
      <h1>About</h1>
      <nav>
        <Link to="/about/services/1">Services</Link>
        <Link to="/about/history?name=1">History</Link>
        <Link to="/about/location">Location</Link>
      </nav>
      <Routes>
        <Route index element={<Services />} />
        <Route path="services/:id" element={<Services />} />
        <Route path="history" element={<History />} />
        <Route path="location" element={<Location />} />
      </Routes>
    </div>
  )
}

function Services() {
  const { id } = useParams()

  return <h2>Our Services{id ? ` (id: ${id})` : ''}</h2>
}

function History() {
  const [searchParams] = useSearchParams()
  const name = searchParams.get('name')

  return <h2>Our History{name ? ` (name: ${name})` : ''}</h2>
}

function Location() {
  return <h2>Our Location</h2>
}

function Profile() {
  return (
    <div>
      <nav>
        <Link to="1">Profile 1（命中 :id 后重定向）</Link>
        <Link to="me">OthersProfile</Link>
      </nav>
      <Outlet />
    </div>
  )
}

function OthersProfile() {
  return <h2>Others Profile</h2>
}

export default function ReactRouter() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/profile">Profile</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about/*" element={<About />}></Route>

        <Route path="profile" element={<Profile />}>
          {/* index：访问 /profile 时重定向到 /profile/me
              :id 会兜住未知编号（如 /profile/5），同样重定向。replace 不留历史记录 */}
          <Route index element={<Navigate to="me" replace />} />
          <Route path="me" element={<OthersProfile />} />
          <Route path=":id" element={<Navigate to="/profile/me" replace />} />
        </Route>

        <Route path="*" element={<h1>Not Found</h1>} />
      </Routes>
    </div>
  )
}
