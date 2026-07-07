import React from 'react';

// ErrorBoundary стоит ВНЕ LanguageProvider, поэтому текст здесь статический
// и не завязан на контекст (если ошибка произошла в самом провайдере,
// useLanguage может быть недоступен).
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Точка для интеграции с сервисом логирования ошибок (Sentry и т.п.)
    console.error('SmenaGo runtime error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-app-bg px-6 text-center">
          <h1 className="font-rubik text-3xl font-bold text-text-primary">
            Что-то пошло не так
          </h1>
          <p className="max-w-md text-text-secondary">
            Страница не смогла загрузиться корректно. Попробуйте вернуться на главную —
            мы уже работаем над исправлением.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="rounded-control bg-primary px-6 py-3 font-semibold text-white shadow-soft transition-all hover:bg-primary-dark"
          >
            На главную
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
