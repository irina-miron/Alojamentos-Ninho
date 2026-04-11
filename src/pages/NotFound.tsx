const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-almostwhite">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-green2">Oops! Page not found</p>
        <a href="/" className="text-green1 underline hover:text-green1/90">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
