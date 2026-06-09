class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-red-500 text-white rounded-lg"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [currentStep, setCurrentStep] = React.useState(0);

  const nextStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(prev => prev + 1);
  };

  const renderView = () => {
    switch (currentStep) {
      case 0: return <WelcomeScreen onNext={nextStep} />;
      case 1: return <LoveStory onNext={nextStep} />;
      case 2: return <ReasonsWhy onNext={nextStep} />;
      case 3: return <Gallery onNext={nextStep} />;
      case 4: return <SpecialMessage onNext={nextStep} />;
      case 5: return <FinalScreen />;
      default: return <WelcomeScreen onNext={nextStep} />;
    }
  };

  return (
    <div className="relative min-h-screen w-full" data-name="app" data-file="app.js">
      <HeartTrail />
      <FloatingHearts count={45} />
      {renderView()}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);