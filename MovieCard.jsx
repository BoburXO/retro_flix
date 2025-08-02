"use client"

import { useState, useEffect, useCallback, useRef } from "react"

export default function MovieCard({ movie, isDarkTheme, onTrailerClick }) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [currentPlan, setCurrentPlan] = useState("basic")
  const [imageError, setImageError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    if (!movie?.title) {
      if (mountedRef.current) {
        setIsLoading(false)
      }
      return
    }

    const loadData = async () => {
      try {
        const [favs, savedPlan] = await Promise.all([
          new Promise((resolve) => {
            try {
              const data = localStorage.getItem("retroflixFavs")
              resolve(JSON.parse(data || "[]"))
            } catch {
              resolve([])
            }
          }),
          new Promise((resolve) => {
            try {
              const plan = localStorage.getItem("retroflixPlan")
              resolve(plan || "basic")
            } catch {
              resolve("basic")
            }
          }),
        ])

        if (mountedRef.current) {
          setIsFavorited(Array.isArray(favs) && favs.includes(movie.title))
          setCurrentPlan(savedPlan)
          setIsLoading(false)
        }
      } catch (error) {
        console.error("Error loading movie data:", error)
        if (mountedRef.current) {
          setIsFavorited(false)
          setCurrentPlan("basic")
          setIsLoading(false)
        }
      }
    }

    loadData()
  }, [movie?.title])

  const handleFavoriteClick = useCallback(
    (e) => {
      e.stopPropagation()
      e.preventDefault()

      if (!movie?.title) return

      try {
        const favs = JSON.parse(localStorage.getItem("retroflixFavs") || "[]")
        const validFavs = Array.isArray(favs) ? favs : []
        const newFavs = isFavorited ? validFavs.filter((title) => title !== movie.title) : [...validFavs, movie.title]

        localStorage.setItem("retroflixFavs", JSON.stringify(newFavs))
        setIsFavorited(!isFavorited)

        // Dispatch event для синхронизации
        if (typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent("favoritesChanged", {
              detail: { title: movie.title, isFavorited: !isFavorited },
            }),
          )
        }
      } catch (error) {
        console.error("Error updating favorites:", error)
      }
    },
    [isFavorited, movie?.title],
  )

  const handleCardClick = useCallback(() => {
    if (!movie?.trailer) return;

    setIsModalOpen(true); // Открыть модальное окно
  }, [movie?.trailer])

  const handleImageError = useCallback(() => {
    if (mountedRef.current) {
      setImageError(true)
      setImageLoaded(true)
    }
  }, [])

  const handleImageLoad = useCallback(() => {
    if (mountedRef.current) {
      setImageError(false)
      setImageLoaded(true)
    }
  }, [])

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        handleCardClick()
      }
    },
    [handleCardClick],
  )

  const getStars = useCallback((rating) => {
    if (typeof rating !== "number" || rating < 0 || rating > 5) return "☆☆☆☆☆"

    const fullStars = Math.floor(rating)
    const halfStar = rating - fullStars >= 0.5
    let stars = "⭐".repeat(Math.max(0, fullStars))
    if (halfStar) stars += "✨"
    stars += "☆".repeat(Math.max(0, 5 - Math.ceil(rating)))
    return stars
  }, [])

  // Validate movie data
  if (!movie || typeof movie !== "object") {
    console.warn("Invalid movie data:", movie)
    return null
  }

  const { title = "Без названия", description = "Описание отсутствует", rating = 0, img, trailer } = movie

  const canWatch = currentPlan !== "basic" || (trailer && trailer.includes("youtube"))

  if (isLoading) {
    return (
      <div
        className={`w-full rounded-lg sm:rounded-xl overflow-hidden shadow-lg animate-pulse ${
          isDarkTheme ? "bg-gray-800" : "bg-gray-200"
        }`}
        role="status"
        aria-label="Загрузка карточки фильма"
      >
        <div className={`w-full h-64 sm:h-72 ${isDarkTheme ? "bg-gray-700" : "bg-gray-300"}`}></div>
        <div className="p-2 sm:p-3">
          <div className={`h-4 rounded mb-2 ${isDarkTheme ? "bg-gray-700" : "bg-gray-300"}`}></div>
          <div className={`h-3 rounded mb-2 ${isDarkTheme ? "bg-gray-700" : "bg-gray-300"}`}></div>
        </div>
      </div>
    )
  }

  return (
    <>
      <article
        className={`
        w-full rounded-lg sm:rounded-xl overflow-hidden shadow-lg relative cursor-pointer 
        select-none transition-all duration-300 hover:shadow-red-500/50 hover:scale-105 group
        focus-within:ring-2 focus-within:ring-red-500 focus-within:ring-offset-2
        ${isDarkTheme ? "bg-gray-800 shadow-black/50 hover:bg-gray-700" : "bg-white shadow-gray-300 hover:bg-red-50"}
        ${!canWatch ? "opacity-75" : ""}
      `}
      >
        {!canWatch && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-2 py-1 rounded-full z-20 flex items-center gap-1">
            <span className="text-xs" aria-hidden="true">
              👑
            </span>
            <span className="hidden sm:inline">PRO</span>
          </div>
        )}

        <button
          onClick={handleFavoriteClick}
          className={`
            absolute top-2 sm:top-3 right-2 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-lg border-none text-sm sm:text-base cursor-pointer 
            transition-all duration-300 z-20 flex items-center justify-center backdrop-blur-sm
            focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2
            ${
              isFavorited
                ? "bg-red-500/90 text-white shadow-md transform rotate-12 scale-110"
                : "bg-white/20 text-red-400 hover:bg-red-500/90 hover:text-white hover:scale-110 hover:rotate-12"
            }
          `}
          title={isFavorited ? "Убрать из избранного" : "Добавить в избранное"}
          aria-label={isFavorited ? "Убрать из избранного" : "Добавить в избранное"}
          type="button"
        >
          <svg
            width="14"
            height="14"
            className="sm:w-4 sm:h-4"
            viewBox="0 0 24 24"
            fill={isFavorited ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        <div
          onClick={handleCardClick}
          role="button"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label={`Открыть трейлер фильма ${title}`}
        >
          <div className="relative overflow-hidden group">
            {imageError ? (
              <div className="w-full h-64 sm:h-72 bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
                <span className="text-gray-500 text-2xl" aria-hidden="true">
                  🎬
                </span>
              </div>
            ) : (
              <>
                {!imageLoaded && (
                  <div
                    className={`absolute inset-0 animate-pulse ${isDarkTheme ? "bg-gray-700" : "bg-gray-300"}`}
                    aria-hidden="true"
                  ></div>
                )}
                <img
                  src={img || "/placeholder.svg?height=400&width=270&query=movie poster"}
                  alt={`Постер фильма ${title}`}
                  className={`w-full h-64 sm:h-72 object-cover transition-all duration-300 group-hover:scale-110 ${
                    imageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  loading="lazy"
                  onError={handleImageError}
                  onLoad={handleImageLoad}
                />
              </>
            )}

            {/* Кнопка Play поверх постера при hover, выше текста */}
            {trailer && (
              <div className="absolute top-8 left-0 right-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 pointer-events-none">
                <div className="w-14 h-14 bg-red-600/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-2xl" aria-hidden="true">
                    ▶️
                  </span>
                </div>
              </div>
            )}

            {/* Информация появляется при hover */}
            <div
              className={`
                absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/60 to-transparent
                opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4
              `}
            >
              <h3 className="text-center text-lg font-semibold mb-2 text-white line-clamp-2 z-10">{title}</h3>
              <p className="text-xs mb-3 text-gray-200 line-clamp-2 text-center z-10">{description}</p>
              <div className="text-center mb-3 z-10">
                <div className="text-lg mb-1" aria-label={`Рейтинг ${rating} из 5 звёзд`}>
                  {getStars(rating)}
                </div>
                <div className="text-xs font-medium text-gray-300">
                  {typeof rating === "number" ? rating.toFixed(1) : "0.0"}/5.0
                </div>
              </div>
              {!canWatch && (
                <div className="text-center z-10">
                  <div className="inline-flex items-center gap-1 text-xs text-orange-500 font-bold bg-orange-100 dark:bg-orange-900/30 px-2 py-1 rounded-full">
                    <span className="text-xs" aria-hidden="true">
                      🔒
                    </span>
                    <span className="hidden sm:inline">Требуется подписка</span>
                    <span className="sm:hidden">PRO</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          onClick={() => setIsModalOpen(false)} // Закрыть модальное окно при клике вне контента
        >
          <div
            className="relative bg-black w-full max-w-screen-lg h-full max-h-screen rounded-lg overflow-hidden p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()} // Остановить всплытие события
          >
            <button
              className="absolute top-4 right-4 text-white text-2xl z-50"
              onClick={() => setIsModalOpen(false)}
              aria-label="Закрыть"
            >
              ✖
            </button>
            {movie.trailer ? (
              <iframe
                src={movie.trailer}
                title={`Трейлер фильма ${movie.title}`}
                className="w-full h-full"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              ></iframe>
            ) : (
              <p className="text-center text-white text-xl">Трейлер недоступен</p>
            )}
          </div>
        </div>
      )}
    </>
  )
}