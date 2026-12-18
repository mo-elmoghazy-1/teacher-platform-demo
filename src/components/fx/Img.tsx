import { useState } from 'react';
import { cn } from '../ui';
import { img } from '../../config/site';
import { imageMeta } from '../../demo/imageMeta';

/**
 * Picture from public/img with a 640px copy for phones, a tiny blurred preview
 * that shows at once, and a soft fade when the real file arrives.
 * `name` is the file name without ".webp", for example "ch1".
 */
export function Img({ name, alt = '', sizes = '100vw', eager, className, style }: {
  name: string; alt?: string; sizes?: string; eager?: boolean; className?: string; style?: React.CSSProperties;
}) {
  const meta = imageMeta[name];
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={img(`${name}.webp`)}
      srcSet={`${img(`${name}-640.webp`)} 640w, ${img(`${name}.webp`)} ${meta?.w ?? 1200}w`}
      sizes={sizes}
      width={meta?.w}
      height={meta?.h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      ref={(el) => { if (el?.complete && el.naturalWidth) setLoaded(true); }}
      onLoad={() => setLoaded(true)}
      className={cn('bg-cover bg-center transition-[filter,transform] duration-500', loaded ? 'blur-0' : 'blur-[2px]', className)}
      style={{ backgroundImage: meta && !loaded ? `url("${meta.lqip}")` : undefined, ...style }}
    />
  );
}
