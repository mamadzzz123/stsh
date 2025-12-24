import React from 'react';
import { SavedMolecule } from '@/data/compounds';
import { Trash2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MoleculeCardProps {
  molecule: SavedMolecule;
  onDragStart: (e: React.DragEvent, molecule: SavedMolecule) => void;
  onRemove: (id: string) => void;
  onAddToWorkspace: (molecule: SavedMolecule) => void;
  style?: React.CSSProperties;
}

const bondTypeColors = {
  ionic: 'border-purple-500/50 bg-purple-500/10 hover:border-purple-400',
  covalent: 'border-cyan-500/50 bg-cyan-500/10 hover:border-cyan-400',
  metallic: 'border-yellow-500/50 bg-yellow-500/10 hover:border-yellow-400',
};

const bondTypeLabels = {
  ionic: 'یونی',
  covalent: 'کوالانسی',
  metallic: 'فلزی',
};

const bondTypeBadgeColors = {
  ionic: 'bg-purple-500/20 text-purple-400',
  covalent: 'bg-cyan-500/20 text-cyan-400',
  metallic: 'bg-yellow-500/20 text-yellow-400',
};

export const MoleculeCard: React.FC<MoleculeCardProps> = ({
  molecule,
  onDragStart,
  onRemove,
  onAddToWorkspace,
  style,
}) => {
  const handleDragStart = (e: React.DragEvent) => {
    onDragStart(e, molecule);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={() => onAddToWorkspace(molecule)}
      className={`
        group relative p-3 rounded-lg border-2 transition-all cursor-grab active:cursor-grabbing
        ${bondTypeColors[molecule.bondType]}
        animate-fade-in
      `}
      style={style}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <p className="font-mono text-base font-bold text-foreground truncate">
            {molecule.formula}
          </p>
          <p className="text-sm text-muted-foreground truncate mt-0.5">
            {molecule.nameFa}
          </p>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={(e) => {
              e.stopPropagation();
              onAddToWorkspace(molecule);
            }}
            title="اضافه به فضای کار"
          >
            <Plus className="w-4 h-4 text-primary" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={(e) => {
              e.stopPropagation();
              onRemove(molecule.id);
            }}
            title="حذف"
          >
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${bondTypeBadgeColors[molecule.bondType]}`}>
          {bondTypeLabels[molecule.bondType]}
        </span>
        <span className="text-xs text-muted-foreground">
          {molecule.elements.length} عنصر
        </span>
      </div>
      <p className="text-[10px] text-muted-foreground mt-1 opacity-70">
        برای ترکیب بکشید و رها کنید
      </p>
    </div>
  );
};

export default MoleculeCard;
