import React, { useState } from 'react';

const ERROR_IMG_SRC = 'data:image/svg+xml;base64,...'; // use same base64 as before

export function ImageWithFallback({ src, alt, className, style, ...rest }) {
  const [didError, setDidError] = useState(false);
  const handleError = () => setDidError(true);

  return didError ? (
    <div className={`inline-block bg-gray-100 ${className || ''}`} style={style}>
      <img src={ERROR_IMG_SRC} alt="Error loading image" {...rest} />
    </div>
  ) : (
    <img src={src} alt={alt} className={className} style={style} {...rest} onError={handleError} />
  );
}
