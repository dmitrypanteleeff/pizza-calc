import React, { useRef, useState } from 'react';
import './ImageRenderer.scss';
import { useIntersection } from '../shared/hooks/useIntersection';

const ImageRenderer: React.FC<{
  url: string;
  thumb?: string;
  fill?: true;
}> = ({ url, fill, thumb }) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(false);
  const imgRef = useRef<HTMLDivElement>(null);
  useIntersection(imgRef, () => {
    setIsInView(true);
  });

  const handleOnLoad = () => {
    setIsLoaded(true);
  };

  return (
    <div
      className={`image-container ${!!isLoaded ? 'isLoaded' : ''}`}
      ref={imgRef}
      style={{
        width: '100%',
      }}
    >
      {isInView && (
        <>
          <img
            className={`image image__full ${!!isLoaded ? 'isLoaded' : ''}`}
            style={fill ? { width: '100%' } : { height: '100%' }}
            src={url}
            onLoad={handleOnLoad}
          />

          {!!thumb && (
            <>
              <img
                className={`image thumb ${!!isLoaded ? 'isLoaded' : ''}`}
                style={fill ? { width: '100%' } : { height: '100%' }}
                src={thumb}
              />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default ImageRenderer;
