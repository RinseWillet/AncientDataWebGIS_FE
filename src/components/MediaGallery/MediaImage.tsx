import { useEffect, useState, type ComponentProps } from 'react';
import MediaService from '../../services/MediaService';
import type { MediaAsset } from '../../types/media';

type ImageProps = Omit<ComponentProps<'img'>, 'src' | 'alt'> & { alt: string };
type MediaImageProps = ImageProps & { asset: MediaAsset; isAdmin: boolean };

function PrivateImage({ assetId, alt, ...props }: ImageProps & { assetId: number }) {
  const [src, setSrc] = useState<string>();
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let url: string | undefined;
    MediaService.loadAdminFile(assetId, controller.signal)
      .then((blob) => {
        if (controller.signal.aborted) return;
        url = URL.createObjectURL(blob);
        setSrc(url);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });

    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [assetId]);

  if (error) return <span>Could not load preview.</span>;
  return src ? <img {...props} alt={alt} src={src} /> : null;
}

export default function MediaImage({ asset, isAdmin, alt, ...props }: MediaImageProps) {
  if (asset.visibilityStatus === 'APPROVED') return <img {...props} alt={alt} src={asset.fullUrl} />;
  return isAdmin ? <PrivateImage key={asset.id} assetId={asset.id} alt={alt} {...props} /> : null;
}
