import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import PromptStudio from "../components/PromptStudio"

function PromptBuilderPage() {
  return (
    <div className="min-h-screen bg-transparent text-slate-900 flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 pt-4">
        <PromptStudio />
      </main>

      <Footer />
    </div>
  )
}

export default PromptBuilderPage
