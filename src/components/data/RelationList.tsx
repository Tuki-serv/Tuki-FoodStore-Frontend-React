import { Link } from "react-router-dom";

interface RelationItem {
  id: number;
  title: string;
  subtitle?: string;
  badge?: string;
  targetPath: string;
}

interface RelationListProps {
  items: RelationItem[];
  emptyMessage?: string;
  accentColor?: "blue" | "orange" | "green";
}

export const RelationList = ({ 
  items, 
  emptyMessage = "No hay elementos relacionados.",
  accentColor = "blue" 
}: RelationListProps) => {
  
  const colorMap = {
    blue: "bg-blue-50 border-blue-100 hover:border-blue-300 text-blue-700",
    orange: "bg-orange-50 border-orange-100 hover:border-orange-300 text-orange-700",
    green: "bg-green-50 border-green-100 hover:border-green-300 text-green-700",
  };

  if (items.length === 0) {
    return (
      <div className="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center">
        <p className="text-gray-400 font-medium">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {items.map((item) => (
        <Link
          key={`${item.targetPath}-${item.id}`}
          to={`${item.targetPath}/${item.id}`}
          className={`flex justify-between items-center p-4 rounded-xl border border-transparent transition-all group shadow-sm hover:shadow-md ${colorMap[accentColor]}`}
        >
          <div className="flex-1 pr-3">
            <h4 className="font-bold text-gray-900 group-hover:underline italic break-words leading-tight">
              {item.title}
            </h4>
            {item.subtitle && <p className="text-xs text-gray-500 mt-1">{item.subtitle}</p>}
          </div>
          
          {item.badge && (
            <span className="shrink-0 whitespace-nowrap text-[9px] font-black uppercase px-2.5 py-1 rounded-full bg-white shadow-sm border border-current">
              {item.badge}
            </span>
          )}
        </Link>
      ))}
    </div>
  );
};