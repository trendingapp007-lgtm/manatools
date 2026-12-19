import {
  BookHeart,
  Coins,
  Hammer,
  HeartHandshake,
  Landmark,
  Milk,
  ShoppingBasket,
  Tractor,
} from 'lucide-react';
import { ToolId } from '../types';

export function ToolIcon({
  id,
  className = 'w-5 h-5',
}: {
  id: ToolId;
  className?: string;
}) {
  switch (id) {
    case 'chit-fund':
      return <Landmark className={className} />;
    case 'interest-gold':
      return <Coins className={className} />;
    case 'dairy-bill':
      return <Milk className={className} />;
    case 'farm-tractor':
      return <Tractor className={className} />;
    case 'house-estimator':
      return <Hammer className={className} />;
    case 'ration-list':
      return <ShoppingBasket className={className} />;
    case 'nakshatra-match':
      return <HeartHandshake className={className} />;
    case 'chadhivimpulu':
      return <BookHeart className={className} />;
  }
}
