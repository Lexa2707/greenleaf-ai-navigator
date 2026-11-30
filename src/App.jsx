import Header from './components/layout/Header'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/generator" element={<Generator />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </BrowserRouter>
  )
}