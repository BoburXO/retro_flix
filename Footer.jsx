export default function Footer({ isDarkTheme }) {
  return (
    <footer
      className={`w-full relative  bottom-0 left-0 text-center p-5 text-base select-none transition-colors duration-300 shadow-inner 
        ${isDarkTheme ? "bg-black/90 text-gray-400 border-t border-gray-700" : "bg-gray-100/90 text-gray-600 border-t border-gray-300"}
      `}
    >
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
        <span className="font-semibold tracking-wide">© 2025 RetroFlix •</span>
        <div>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2 text-xl transition-colors duration-300 hover:text-red-500"
            aria-label="Twitter"
          >
            🐦
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2 text-xl transition-colors duration-300 hover:text-red-500"
            aria-label="Facebook"
          >
            📘
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2 text-xl transition-colors duration-300 hover:text-red-500"
            aria-label="Instagram"
          >
            📸
          </a>
        </div>
      </div>
    </footer>
  )
}
