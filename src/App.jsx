import logo from './assets/brand/logo-poster.png'

export default function App() {
  return (
    <main className="grid min-h-screen place-items-center bg-page px-6">
      <img
        src={logo}
        alt="Grand Theft Developer"
        width={1448}
        height={1086}
        className="w-[min(70vw,520px)] h-auto select-none"
        draggable={false}
      />
    </main>
  )
}
