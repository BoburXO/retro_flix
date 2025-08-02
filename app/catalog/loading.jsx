export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-6 animate-bounce">📺</div>
        <h1
          className="text-2xl font-bold mb-4 animate-[fadeInScale_1s_ease-out]"
          style={{
            '@keyframes fadeInScale': `
              0% { opacity: 0; transform: scale(0.8); }
              100% { opacity: 1; transform: scale(1); }
            `
          }}
        >
          Загрузка каталога...
        </h1>
        <div className="flex justify-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></div>
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></div>
        </div>
        <p className="text-gray-400 mt-4">Подготавливаем классику кино для вас...</p>
      </div>
    </div>
  )
}
