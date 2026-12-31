export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-[#1C1A19] text-white">
      <h1 className="text-4xl font-bold mb-4 font-heading">404 - Page Not Found</h1>
      <p className="text-[#C4C9D6] mb-6 max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <a href="/" className="btn wh inline-block">
        Return Home
      </a>
    </div>
  );
}

