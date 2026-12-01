import { useState } from 'react';

type LazyImageProps = {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
};

export const LazyImage = ({
  src,
  alt,
  className = '',
  width,
  height,
}: LazyImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Blur placeholder */}
      {!isLoaded && !error && (
        <div className="absolute inset-0 animate-pulse rounded-lg bg-linear-to-br from-gray-800 to-gray-900" />
      )}

      {/* Ошибка загрузки */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-linear-to-br from-gray-800 to-gray-900">
          <div className="p-4 text-center text-gray-400">
            <div className="mb-2 text-amber-300">⚠️</div>
            <p className="text-sm">Не удалось загрузить изображение</p>
          </div>
        </div>
      )}

      {/* Основное изображение */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        onLoad={() => {
          setIsLoaded(true);
          setError(false);
        }}
        onError={() => setError(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'} ${className} `}
      />
    </div>
  );
};
