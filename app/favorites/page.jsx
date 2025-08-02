"use client"

import { useMemo } from "react"

import { useState, useEffect, useCallback, useRef } from "react"
import Link from "next/link"
import MovieCard from "@/MovieCard"
import { filmsData } from "@/filmsData"

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([])
  const [isDarkTheme, setIsDarkTheme] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  const updateFavorites = useCallback(() => {
    try {
      const favTitles = JSON.parse(localStorage.getItem("retroflixFavs") || "[]")

      if (!Array.isArray(favTitles)) {
        console.warn("Invalid favorites data:", favTitles)
        if (mountedRef.current) {
          setFavorites([])
        }
        return
      }

      // Валидация данных фильмов
      if (!filmsData || typeof filmsData !== "object") {
        console.error("Invalid filmsData:", filmsData)
        if (mountedRef.current) {
          setError("Ошибка загрузки данных фильмов")
          setFavorites([])
        }
        return
      }

      const allMovies = Object.values(filmsData)
        .flat()
        .filter((movie) => {
          if (!movie || typeof movie !== "object" || typeof movie.title !== "string") {
            console.warn("Invalid movie data:", movie)
            return false
          }
          return true
        })

      const favoriteMovies = allMovies.filter((movie) => favTitles.includes(movie.title))

      if (mountedRef.current) {
        setFavorites(favoriteMovies)
        setError(null)
      }
    } catch (error) {
      console.error("Error loading favorites:", error)
      if (mountedRef.current) {
        setFavorites([])
        setError("Ошибка загрузки избранного")
      }
    }
  }, [])

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        // Загружаем тему
        const savedTheme = localStorage.getItem("retroflixTheme") || "dark"
        if (mountedRef.current) {
          setIsDarkTheme(savedTheme === "dark")
        }

        // Загружаем избранное
        updateFavorites()
      } catch (error) {
        console.error("Error loading initial data:", error)
        if (mountedRef.current) {
          setError("Ошибка загрузки данных")
        }
      } finally {
        if (mountedRef.current) {
          setIsLoading(false)
        }
      }
    }

    loadInitialData()
  }, [updateFavorites])

  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === "retroflixFavs" && mountedRef.current) {
        updateFavorites()
      }
    }

    const handleFavoritesChange = (e) => {
      if (mountedRef.current) {
        updateFavorites()
      }
    }

    const handleFocusChange = () => {
      if (mountedRef.current) {
        updateFavorites()
      }
    }

    const handleVisibilityChange = () => {
      if (!document.hidden && mountedRef.current) {
        updateFavorites()
      }
    }

    window.addEventListener("storage", handleStorageChange)
    window.addEventListener("favoritesChanged", handleFavoritesChange)
    window.addEventListener("focus", handleFocusChange)
    document.addEventListener("visibilitychange", handleVisibilityChange)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
      window.removeEventListener("favoritesChanged", handleFavoritesChange)
      window.removeEventListener("focus", handleFocusChange)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
    }
  }, [updateFavorites])

  const openTrailer = useCallback((url) => {
    if (typeof url === "string" && url.trim()) {
      try {
        window.open(url.trim(), "_blank", "noopener,noreferrer")
      } catch (error) {
        console.error("Error opening trailer:", error)
        alert("Ошибка при открытии трейлера")
      }
    }
  }, [])

  const averageRating = useMemo(() => {
    if (favorites.length === 0) return "0.0"
    const validRatings = favorites.filter((movie) => typeof movie.rating === "number" && movie.rating >= 0)
    if (validRatings.length === 0) return "0.0"
    const sum = validRatings.reduce((acc, movie) => acc + movie.rating, 0)
    return (sum / validRatings.length).toFixed(1)
  }, [favorites])

  if (isLoading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="text-center" role="status" aria-live="polite">
          <div className="text-4xl mb-4 animate-pulse" aria-hidden="true">
            ❤️
          </div>
          <p>Загрузка избранного...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="text-center" role="alert">
          <div className="text-4xl mb-4" aria-hidden="true">
            ⚠️
          </div>
          <h1 className="text-xl font-bold mb-2">Ошибка</h1>
          <p className="mb-4">{error}</p>
          <button
            onClick={() => {
              setError(null)
              setIsLoading(true)
              updateFavorites()
              setIsLoading(false)
            }}
            className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors"
            type="button"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      <header
        className={`p-4 sm:p-5 text-center sticky top-0 z-10 transition-colors duration-300 ${
          isDarkTheme ? "bg-black text-gray-100" : "bg-gray-200 text-gray-900"
        }`}
      >
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 text-lg sm:text-xl lg:text-2xl font-bold tracking-wider hover:text-red-500 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-lg px-2 py-1"
        >
          <span className="text-xl sm:text-2xl" aria-hidden="true">
            ←
          </span>
          <span>RetroFlix</span>
        </Link>
      </header>

      <main className="p-4 sm:p-5 lg:p-6">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 flex items-center justify-center gap-2">
            <span className="text-2xl sm:text-3xl" aria-hidden="true">
              ❤️
            </span>
            <span>Избранное</span>
          </h1>
          <p className={`text-sm sm:text-base ${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>
            Ваши любимые фильмы и сериалы
          </p>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-12 sm:py-16 lg:py-20 px-4">
            <div className="text-6xl sm:text-7xl lg:text-8xl mb-4 sm:mb-6" aria-hidden="true">
              💔
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">Пока нет избранных фильмов</h2>
            <p
              className={`text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 ${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}
            >
              Добавьте фильмы в избранное, нажав на сердечко
            </p>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-red-600 hover:bg-red-500 text-white rounded-lg sm:rounded-xl transition-colors text-sm sm:text-base font-medium shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              <span className="text-lg" aria-hidden="true">
                🎬
              </span>
              <span>Перейти к каталогу</span>
            </Link>
          </div>
        ) : (
          <>
            <div
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-3 sm:gap-4 lg:gap-5"
              role="grid"
              aria-label="Список избранных фильмов"
            >
              {favorites.map((movie, index) => (
                <div
                  key={movie.title}
                  role="gridcell"
                  aria-rowindex={Math.floor(index / 7) + 1}
                  aria-colindex={(index % 7) + 1}
                >
                  <MovieCard movie={movie} isDarkTheme={isDarkTheme} onTrailerClick={openTrailer} />
                </div>
              ))}
            </div>

            <div
              className={`mt-8 sm:mt-12 text-center p-4 sm:p-6 rounded-lg sm:rounded-xl ${
                isDarkTheme ? "bg-gray-800" : "bg-white shadow-md"
              }`}
              role="complementary"
              aria-label="Статистика избранного"
            >
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm sm:text-base">
                <div className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden="true">
                    📊
                  </span>
                  <span className="font-medium">Всего избранных: {favorites.length}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl" aria-hidden="true">
                    ⭐
                  </span>
                  <span className="font-medium">Средний рейтинг: {averageRating}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
