import React from 'react';

const ErrorPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="text-lg mb-6">Oops! The page you are looking for does not exist</p>
      <a href="/" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Go Home</a>
    </div>
    );
};

export default ErrorPage;