"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Link from "next/link"

// Subscription codes and plans
const subscriptionCodes = {
  BASIC2025: "basic",
  MEDIUM2025: "medium",
  PRO2025: "pro",
}

const subscriptionPlans = {
  basic: {
    name: "Basic",
    price: "Бесплатно",
    features: ["Просмотр трейлеров", "Добавление в избранное", "Базовый каталог"],
    icon: "🆓",
    color: "from-gray-500 to-gray-600",
  },
  medium: {
    name: "Medium",
    price: "299₽/мес",
    features: ["Все функции Basic", "Просмотр фильмов", "HD качество", "Без рекламы"],
    icon: "⭐",
    color: "from-blue-500 to-blue-600",
  },
  pro: {
    name: "Pro",
    price: "499₽/мес",
    features: ["Все функции Medium", "4K качество", "Эксклюзивный контент", "Скачивание фильмов"],
    icon: "👑",
    color: "from-purple-500 to-purple-600",
  },
}

const ultraPlan = {
  name: "Ultra",
  price: "999₽/мес",
  features: [
    "Все функции Pro",
    "8K качество",
    "VIP поддержка",
    "Доступ к будущим релизам",
    "Подарки от RetroFlix"
  ],
  icon: "🚀",
  color: "from-yellow-400 to-yellow-600",
}

export default function SubscriptionPage() {
  const [currentPlan, setCurrentPlan] = useState("basic")
  const [promoCode, setPromoCode] = useState("")
  const [message, setMessage] = useState("")
  const [isDarkTheme, setIsDarkTheme] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const messageTimeoutRef = useRef(null)
  const mountedRef = useRef(true)
  const [fullScreenImage1488, setFullScreenImage1488] = useState(false)
  const [fullScreenImageMeat, setFullScreenImageMeat] = useState(false)
  const [fullScreenWidroVisible, setFullScreenWidroVisible] = useState(false)
  const [fullScreenGoodNight, setFullScreenGoodNight] = useState(false)
  const [fullScreenTomAndJerr, setFullScreenTomAndJerr] = useState(false)
  const [secretCounter, setSecretCounter] = useState(0)
  const [showSecretButton, setShowSecretButton] = useState(false)

  // Admin-коды
  const [showAdminPrompt, setShowAdminPrompt] = useState(false)
  const [adminPassword, setAdminPassword] = useState("")
  const [adminError, setAdminError] = useState("")
  const [isAdmin, setIsAdmin] = useState(false)
  const [showAdminSuccess, setShowAdminSuccess] = useState(false)
  const [rainbowMode, setRainbowMode] = useState(false)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      if (messageTimeoutRef.current) {
        clearTimeout(messageTimeoutRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const code = promoCode.trim().toUpperCase()
    if (code === "1488") {
      setFullScreenImage1488(true)
      setPromoCode("")
      setTimeout(() => setFullScreenImage1488(false), 5000)
    }
    if (code === "MEAT") {
      setFullScreenImageMeat(true)
      setPromoCode("")
      setTimeout(() => setFullScreenImageMeat(false), 5000)
    }
    if (code === "AMERICAYA") {
      setFullScreenWidroVisible(true)
      setPromoCode("")
      setTimeout(() => setFullScreenWidroVisible(false), 5000)
    }
    if (code === "GOODNIGHT" || code === "GOOD NIGHT") {
      setFullScreenGoodNight(true)
      setPromoCode("")
      setTimeout(() => setFullScreenGoodNight(false), 2000)
    }
    if (code === "TOMANDJERR" || code === "TOM AND JERR") {
      setFullScreenTomAndJerr(true)
      setPromoCode("")
      setTimeout(() => setFullScreenTomAndJerr(false), 3000)
    }
    if (code === "ULTRA1488" && isAdmin) {
      setCurrentPlan("ultra")
      localStorage.setItem("retroflixPlan", "ultra")
      showMessage("✅ Подписка Ultra успешно активирована!")
      setPromoCode("")
    }

    // Secret admin code logic
    if (code === "START DOING IT") {
      setShowSecretButton(true)
      setPromoCode("")
      showMessage("🔒 Скрытая функция активирована!")
    }

    // Rainbow mode code (changed to "I AM ABSALUTE")
    if (code === "I AM ABSALUTE") {
      setRainbowMode(true)
      setPromoCode("")
      showMessage("🌈 Rainbow mode activated!")
      setTimeout(() => setRainbowMode(false), 10000) // 10 seconds then back to normal
    }
    // eslint-disable-next-line
  }, [promoCode, isAdmin])

  const closeWidro = useCallback(() => {
    setFullScreenWidroVisible(false)
  }, [])

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [savedTheme, savedPlan] = await Promise.all([
          new Promise((resolve) => {
            try {
              const theme = localStorage.getItem("retroflixTheme")
              resolve(theme || "dark")
            } catch {
              resolve("dark")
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
          setIsDarkTheme(savedTheme === "dark")
          setCurrentPlan(savedPlan)
        }
      } catch (error) {
        console.error("Error loading settings:", error)
      } finally {
        if (mountedRef.current) {
          setIsLoading(false)
        }
      }
    }

    loadInitialData()
  }, [])

  const showMessage = useCallback((msg) => {
    if (!mountedRef.current) return

    setMessage(msg)

    if (messageTimeoutRef.current) {
      clearTimeout(messageTimeoutRef.current)
    }

    messageTimeoutRef.current = setTimeout(() => {
      if (mountedRef.current) {
        setMessage("")
      }
    }, 3000)
  }, [])

  // Admin code logic with animation and sound
  const handleAdminConfirm = useCallback(() => {
    if (adminPassword.trim().toLowerCase() === "ultra1488") {
      setShowAdminPrompt(false);
      setAdminPassword("");
      setAdminError("");
      setIsAdmin(true);
      setCurrentPlan("ultra");
      localStorage.setItem("retroflixPlan", "ultra");
      setShowAdminSuccess(true);
      showMessage("✅ Доступ к админ-кодам открыт! Ultra подписка активирована.");
      setTimeout(() => setShowAdminSuccess(false), 5000);
    } else {
      setAdminError("❌ Неверный пароль");
    }
  }, [adminPassword, showMessage]);

  // Fix: Ensure admin code works and subscription activation is robust
  const activateCode = useCallback(() => {
    const trimmedCode = promoCode.trim().toUpperCase();

    if (!trimmedCode) {
      showMessage("❌ Введите промокод.");
      return;
    }

    // Handle admin codes and special codes
    if (
      trimmedCode === "1488" ||
      trimmedCode === "MEAT" ||
      trimmedCode === "AMERICAYA" ||
      trimmedCode === "GOODNIGHT" ||
      trimmedCode === "GOOD NIGHT" ||
      trimmedCode === "TOMANDJERR" ||
      trimmedCode === "TOM AND JERR"
    ) {
      setPromoCode(trimmedCode);
      return;
    }

    // Admin-only code
    if (trimmedCode === "ULTRA1488") {
      if (isAdmin) {
        setCurrentPlan("ultra");
        localStorage.setItem("retroflixPlan", "ultra");
        showMessage("✅ Подписка Ultra успешно активирована!");
        setPromoCode("");
      } else {
        showMessage("❌ Только админ может активировать Ultra подписку.");
      }
      return;
    }

    // Regular subscription codes
    const plan = subscriptionCodes[trimmedCode];
    if (plan && subscriptionPlans[plan]) {
      try {
        setCurrentPlan(plan);
        localStorage.setItem("retroflixPlan", plan);
        showMessage(`✅ Подписка ${subscriptionPlans[plan].name} успешно активирована!`);
        setPromoCode("");
      } catch (error) {
        console.error("Error saving plan:", error);
        showMessage("❌ Ошибка при сохранении подписки.");
      }
    } else {
      showMessage("❌ Неверный промокод. Попробуйте еще раз.");
    }
  }, [promoCode, isAdmin, showMessage])

  const handleKeyPress = useCallback(
    (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault()
        activateCode()
      }
    },
    [activateCode],
  )

  const handlePromoCodeChange = useCallback((e) => {
    const value = e.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, "")
    setPromoCode(value)
  }, [])

  const copyPromoCode = useCallback(
    (code) => {
      setPromoCode(code)
      showMessage(`📋 Промокод ${code} скопирован`)
    },
    [showMessage],
  )

  const allPlans = { ...subscriptionPlans, ...(isAdmin ? { ultra: ultraPlan } : {}) }

  if (isLoading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="text-center" role="status" aria-live="polite">
          <div className="text-4xl mb-4 animate-pulse" aria-hidden="true">
            💎
          </div>
          <p>Загрузка подписок...</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={
        rainbowMode
          ? "min-h-screen transition-colors duration-500 bg-gradient-to-br from-pink-500 via-black via-50% to-white text-white"
          : `min-h-screen transition-colors duration-300 ${
              isDarkTheme ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
            }`
      }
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

      <main className="p-4 sm:p-5 lg:p-6 max-w-6xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 flex items-center justify-center gap-2">
            <span className="text-2xl sm:text-3xl" aria-hidden="true">
              💎
            </span>
            <span>Подписки</span>
          </h1>
          <p className={`text-sm sm:text-base ${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>
            Выберите подходящий план для просмотра
          </p>
        </div>

        <div
          className={`mb-6 sm:mb-8 p-4 sm:p-6 rounded-lg sm:rounded-xl border-2 border-red-500 text-center ${
            isDarkTheme ? "bg-red-500/10" : "bg-red-50"
          }`}
          role="status"
          aria-live="polite"
        >
          <h2 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">Текущая подписка</h2>
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <span className={`text-2xl sm:text-3xl ${currentPlan === "ultra" ? "bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent" : ""}`} aria-hidden="true">
              {allPlans[currentPlan]?.icon || "🆓"}
            </span>
            <span className={`text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent flex items-center gap-2`}>
              {allPlans[currentPlan]?.name || "Basic"}
            </span>
          </div>
          <p className={`text-sm sm:text-base mt-2 ${isDarkTheme ? "text-gray-300" : "text-gray-600"}`}>
            {allPlans[currentPlan]?.price || "Бесплатно"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {Object.entries(allPlans)
            .sort(([a], [b]) => {
              const order = ["basic", "ultra", "medium", "pro"]
              return order.indexOf(a) - order.indexOf(b)
            })
            .map(([key, plan], idx, arr) => {
              let colSpan = ""
              if (arr.length === 4 && key === "ultra") colSpan = "md:col-start-2"
              return (
                <div
                  key={key}
                  className={`p-4 sm:p-6 rounded-lg sm:rounded-xl border-2 transition-all duration-300 ${
                    currentPlan === key
                      ? "border-red-500 bg-red-500/10 scale-105"
                      : isDarkTheme
                        ? "border-gray-600 bg-gray-800 hover:border-gray-500"
                        : "border-gray-300 bg-white hover:border-gray-400 shadow-md"
                  } ${colSpan}`}
                  role="article"
                  aria-labelledby={`plan-${key}-title`}
                >
                  <div className="text-center mb-4">
                    <div
                      className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center text-white text-xl sm:text-2xl`}
                      aria-hidden="true"
                    >
                      {plan.icon}
                    </div>
                    <h3
                      id={`plan-${key}-title`}
                      className={
                        key === "basic" || key === "ultra"
                          ? "text-lg sm:text-xl font-bold mb-1 bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent"
                          : "text-lg sm:text-xl font-bold mb-1"
                      }
                    >
                      {plan.name}
                    </h3>
                    <p className="text-xl sm:text-2xl font-bold text-red-500 mb-2">{plan.price}</p>
                    {currentPlan === key && (
                      <div className="inline-flex items-center gap-1 px-2 py-1 bg-green-500 text-white text-xs rounded-full">
                        <span aria-hidden="true">✓</span>
                        <span>Активна</span>
                      </div>
                    )}
                  </div>
                  <ul className="space-y-2 sm:space-y-3" role="list">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm sm:text-base">
                        <span className="text-green-500 mt-0.5 flex-shrink-0" aria-hidden="true">
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
        </div>

        <div
          className={`p-4 sm:p-6 rounded-lg sm:rounded-xl transition-colors duration-300 ${
            isDarkTheme ? "bg-gray-800" : "bg-white border border-gray-300 shadow-md"
          }`}
        >
          <h2 className="text-lg sm:text-xl font-bold mb-4 text-center sm:text-left">Активировать промокод</h2>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4">
            <div className="flex-1">
              <label htmlFor="promo-code" className="sr-only">
                Промокод
              </label>
              <input
                id="promo-code"
                type="text"
                value={promoCode}
                onChange={handlePromoCodeChange}
                onKeyPress={handleKeyPress}
                placeholder="Введите промокод"
                maxLength={20}
                className={`w-full px-4 py-3 sm:py-2 rounded-lg border text-sm sm:text-base transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 ${
                  isDarkTheme ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900"
                }`}
                aria-describedby="promo-code-help"
              />
              <div id="promo-code-help" className="sr-only">
                Введите промокод для активации подписки
              </div>
            </div>
            <button
              onClick={activateCode}
              disabled={!promoCode.trim()}
              className={`px-6 py-3 sm:py-2 rounded-lg transition-colors font-medium text-sm sm:text-base whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 ${
                !promoCode.trim()
                  ? "bg-gray-400 cursor-not-allowed text-gray-200"
                  : "bg-red-600 hover:bg-red-500 text-white"
              }`}
              type="button"
            >
              Активировать
            </button>
          </div>

          {message && (
            <div
              className={`text-center font-bold mb-4 p-3 rounded-lg transition-all duration-300 ${
                message.includes("✅")
                  ? "text-green-600 bg-green-100 dark:bg-green-900/30"
                  : message.includes("📋")
                    ? "text-blue-600 bg-blue-100 dark:bg-blue-900/30"
                    : "text-red-500 bg-red-100 dark:bg-red-900/30"
              }`}
              role="status"
              aria-live="polite"
            >
              {message}
            </div>
          )}

          <div className={`p-4 rounded-lg ${isDarkTheme ? "bg-blue-500/10" : "bg-blue-50"}`}>
            <h3 className="font-bold mb-3 text-center sm:text-left text-sm sm:text-base">Тестовые промокоды:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-xs sm:text-sm">
              {Object.entries(subscriptionCodes).map(([code, planKey]) => (
                <div key={code} className="text-center sm:text-left">
                  <button
                    onClick={() => copyPromoCode(code)}
                    className={`w-full px-2 py-1 rounded font-mono cursor-pointer hover:bg-opacity-80 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDarkTheme ? "bg-gray-600 hover:bg-gray-500" : "bg-gray-200 hover:bg-gray-300"
                    }`}
                    title="Нажмите чтобы скопировать"
                    type="button"
                  >
                    {code}
                  </button>
                  <p className={`mt-1 ${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>
                    {subscriptionPlans[planKey]?.name || "Unknown"} подписка
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Кнопка для показа админ-кодов */}
        <div className="flex justify-center mt-8">
          {!isAdmin && (
            <button
              onClick={() => setShowAdminPrompt(true)}
              className="px-6 py-3 rounded-lg bg-yellow-500 text-black font-bold text-lg shadow-lg hover:bg-yellow-600 transition"
            >
              Показать админ-коды
            </button>
          )}
        </div>

        {/* Модальное окно для ввода пароля */}
        {showAdminPrompt && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-xl flex flex-col items-center relative">
              <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100 animate-pulse">Введите пароль администратора</h2>
              <input
                type="password"
                value={adminPassword}
                onChange={e => setAdminPassword(e.target.value)}
                className="mb-4 px-4 py-2 rounded border border-gray-300 dark:bg-gray-700 dark:text-white"
                placeholder="Пароль"
                autoFocus
              />
              {adminError && <div className="text-red-600 mb-2">{adminError}</div>}
              <div className="flex gap-3">
                <button
                  onClick={handleAdminConfirm}
                  className="px-4 py-2 rounded bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-bold hover:scale-105 transition-transform"
                >
                  Подтвердить
                </button>
                <button
                  onClick={() => {
                    setShowAdminPrompt(false);
                    setAdminPassword("");
                    setAdminError("");
                  }}
                  className="px-4 py-2 rounded bg-gray-400 text-white font-bold hover:bg-gray-500"
                >
                  Отмена
                </button>
              </div>
              {/* Animated emoji for fun */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-5xl animate-bounce select-none pointer-events-none">🚀</div>
            </div>
          </div>
        )}

        {/* Admin success modal with animation and sound */}
        {showAdminSuccess && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center">
            <div className="bg-yellow-100 dark:bg-yellow-900/80 p-10 rounded-2xl shadow-2xl flex flex-col items-center animate__animated animate__fadeInDown">
              <div className="text-6xl mb-4 animate-spin">🚀</div>
              <h2 className="text-2xl font-bold text-yellow-800 dark:text-yellow-200 mb-2">Поздравляем, вы стали админом!</h2>
              <p className="text-lg text-yellow-700 dark:text-yellow-100 mb-4">Ultra подписка активирована.<br />Доступ к секретным кодам открыт.</p>
              <audio src="https://cdn.pixabay.com/audio/2022/07/26/audio_124bfae7c7.mp3" autoPlay />
            </div>
          </div>
        )}

        {/* Админ-кодлар — только для админа */}
        {isAdmin && (
          <div className={`mt-8 p-4 rounded-lg ${isDarkTheme ? "bg-yellow-900/20" : "bg-yellow-50"}`}>
            <h3 className="font-bold mb-3 text-center sm:text-left text-sm sm:text-base">Админ-кодлар:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-6 gap-2 sm:gap-3 text-xs sm:text-sm">
              <div className="text-center sm:text-left">
                <span className="w-full px-2 py-1 rounded font-mono bg-black dark:bg-gray-700 inline-block">1488</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="w-full px-2 py-1 rounded font-mono bg-black dark:bg-gray-700 inline-block">MEAT</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="w-full px-2 py-1 rounded font-mono bg-black dark:bg-gray-700 inline-block">americaya</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="w-full px-2 py-1 rounded font-mono bg-black dark:bg-gray-700 inline-block">good night</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="w-full px-2 py-1 rounded font-mono bg-black dark:bg-gray-700 inline-block">tom and jerr</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="w-full px-2 py-1 rounded font-mono bg-black dark:bg-gray-700 inline-block">ultra1488</span>
              </div>
            </div>
          </div>
        )}
        {showSecretButton && (
          <div className="fixed top-6 right-6 z-50 flex items-center gap-2">
            <button
              onClick={() => setSecretCounter(c => c + 1)}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white font-bold shadow-lg hover:bg-blue-700 transition"
            >
              +1
            </button>
            <span className="px-3 py-2 rounded-lg bg-white text-blue-700 font-bold shadow border border-blue-300 select-none">
              {secretCounter}
            </span>
          </div>
        )}
      </main>

      {/* 1488 — картинка и музыка */}
      {fullScreenImage1488 && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/d/d5/F._Benda-The_planting_of_cross_by_Bartholomew_Dias_in_1488-0681_%28cropped%29.jpg"
            alt="Surprize!"
            className="max-w-full max-h-full"
          />
          <audio src="https://cdn.pixabay.com/audio/2022/10/16/audio_12b6fae3b8.mp3" autoPlay />
        </div>
      )}

      {/* MEAT — другая картинка и музыка */}
      {fullScreenImageMeat && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center">
          <img
            src="https://i.ytimg.com/vi/NH3TRrSSm8w/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGGUgTChAMA8=&rs=AOn4CLBZ710DlZoBdhZB19_i7ll17yQ9Ag"
            alt="Meat"
            className="max-w-full max-h-full"
          />
          <audio src="https://cdn.pixabay.com/audio/2022/07/26/audio_124bfae7c7.mp3" autoPlay />
        </div>
      )}

      {/* americaya — widro video и музыка */}
      {fullScreenWidroVisible && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex flex-col items-center justify-center">
          <img
            src="https://img-9gag-fun.9cache.com/photo/aNDr2ZG_700bwp.webp"
            alt="Widro"
            className="max-w-full max-h-full"
          />
          <audio src="https://cdn.pixabay.com/audio/2022/07/26/audio_124bfae7c7.mp3" autoPlay />
        </div>
      )}

      {/* good night — картинка и музыка */}
      {fullScreenGoodNight && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb2jICMbns3HH4dIIG4flE3L7o6EsOLBUjyg&s"
            alt="Good night"
            className="max-w-full max-h-full"
          />
          <audio src="https://cdn.pixabay.com/audio/2022/07/26/audio_124bfae7c7.mp3" autoPlay />
        </div>
      )}
      

      {/* tom and jerr — картинка и музыка */}
      {fullScreenTomAndJerr && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center">
          <img
            src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6f19e766-4f84-4096-8a99-2efe134df05d/dfxyajx-455cfaf7-e4bf-4cbd-ab92-a05b5c66d395.jpg/v1/fill/w_1280,h_1037,q_75,strp/tom_and_jerry_colored__by_goneoverdone_dfxyajx-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTAzNyIsInBhdGgiOiJcL2ZcLzZmMTllNzY2LTRmODQtNDA5Ni04YTk5LTJlZmUxMzRkZjA1ZFwvZGZ4eWFqeC00NTVjZmFmNy1lNGJmLTRjYmQtYWI5Mi1hMDViNWM2NmQzOTUuanBnIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.1iCE6adL8ivPslWpzdfN1Y2irfqud4R2W_-nJXMrj-c"
            alt="Tom and Jerr"
            className="max-w-full max-h-full"
          />
          <audio src="https://cdn.pixabay.com/audio/2022/03/15/audio_115b9b7bfa.mp3" autoPlay />
        </div>
      )}
    </div>
  )
}