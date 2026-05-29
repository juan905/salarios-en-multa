export function LogosFooter() {
  return (
    <div className="flex items-center justify-center gap-6 flex-wrap">
      <a
        href="https://nequi.com.co"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
      >
        <img src="/nequi.svg" alt="Nequi" className="h-5" />
        <span className="text-sm font-medium">313 698 9463</span>
      </a>
      <a
        href="https://daviplata.com"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
      >
        <img src="/daviplata.svg" alt="Daviplata" className="h-5" />
        <span className="text-sm font-medium">313 698 9463</span>
      </a>
    </div>
  )
}
