import { Link } from 'react-router-dom';

interface ItemCardProps {
  id: number | string;
  title: string;
  description?: string;
  price?: number;
  badge?: string;
  image?: string | null;
  targetPath: string;
  variant?: 'default' | 'compact';
  onDelete?: (id: number) => void;
  onEdit?: () => void;
}

export const ItemCard = ({ 
  id, title, description, price, badge, image, targetPath, variant = 'default', onDelete, onEdit
}: ItemCardProps) => {
  const isCompact = variant === 'compact';

  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden ${isCompact ? 'p-3' : 'p-5'}`}>
      <div>
        {image && <img src={image} alt={title} className="w-full h-32 object-cover rounded-lg mb-3" />}
        
        <div className="flex justify-between items-start gap-2">
          <h3 className={`font-bold text-gray-900 leading-tight ${isCompact ? 'text-sm' : 'text-xl'}`}>
            {title}
          </h3>
          {badge && (
            <span className="bg-orange-100 text-orange-700 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
              {badge}
            </span>
          )}
        </div>
        
        {description && !isCompact && (
          <p className="text-gray-500 text-sm mt-2 line-clamp-2">{description}</p>
        )}
        
        {price !== undefined && (
          <p className={`text-green-600 font-black mt-2 ${isCompact ? 'text-sm' : 'text-lg'}`}>
            ${price}
          </p>
        )}
      </div>

      <div className={`mt-4 flex gap-2 ${isCompact ? 'flex-col' : 'justify-between items-center'}`}>
        <Link 
          to={`${targetPath}/${id}`} 
          className="text-center bg-blue-50 text-blue-700 font-bold py-2 px-4 rounded-lg text-xs hover:bg-blue-100 transition-colors flex-1"
        >
          Ver Detalle
        </Link>
        
        <div className="flex gap-1">
          {onEdit && (
            <button 
              onClick={onEdit}
              className="text-xs font-bold text-blue-500 hover:text-blue-700 p-2 transition-colors"
            >
              Editar
            </button>
          )}
          {onDelete && !isCompact && (
            <button 
              onClick={() => onDelete(Number(id))}
              className="text-xs font-bold text-red-500 hover:text-red-700 p-2 transition-colors"
            >
              Eliminar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};