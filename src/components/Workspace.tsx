import React, { useState, useRef } from 'react';
import { Element } from '@/data/elements';
import { SavedMolecule, generateFormula, determineBondType, generateCompoundName } from '@/data/compounds';
import { ElementCard } from './ElementCard';
import { MoleculeInfo } from './MoleculeInfo';
import { Trash2, Plus, RotateCcw, Beaker, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface WorkspaceProps {
  onDrop: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  isDragOver: boolean;
  workspaceElements: Element[];
  setWorkspaceElements: React.Dispatch<React.SetStateAction<Element[]>>;
  onSaveMolecule: (molecule: SavedMolecule) => void;
  savedMolecules: SavedMolecule[];
}

interface PlacedElement {
  element: Element;
  id: string;
  x: number;
  y: number;
}

interface PlacedMolecule {
  molecule: SavedMolecule;
  id: string;
  x: number;
  y: number;
}

export const Workspace: React.FC<WorkspaceProps> = ({
  onDrop,
  onDragOver,
  isDragOver,
  workspaceElements,
  setWorkspaceElements,
  onSaveMolecule,
  savedMolecules,
}) => {
  const [placedElements, setPlacedElements] = useState<PlacedElement[]>([]);
  const [placedMolecules, setPlacedMolecules] = useState<PlacedMolecule[]>([]);
  const [selectedCompound, setSelectedCompound] = useState<Element[]>([]);
  const workspaceRef = useRef<HTMLDivElement>(null);
  const [draggedPlacedId, setDraggedPlacedId] = useState<string | null>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const rect = workspaceRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left - 40;
    const y = e.clientY - rect.top - 40;
    const type = e.dataTransfer.getData('type');

    if (type === 'molecule') {
      const moleculeData = e.dataTransfer.getData('molecule');
      if (!moleculeData) return;
      
      const molecule: SavedMolecule = JSON.parse(moleculeData);
      setWorkspaceElements(prev => [...prev, ...molecule.elements]);
      
      molecule.elements.forEach((element, idx) => {
        const newPlaced: PlacedElement = {
          element,
          id: `${element.symbol}-${Date.now()}-${idx}`,
          x: Math.max(0, Math.min(x + idx * 90, rect.width - 80)),
          y: Math.max(0, Math.min(y, rect.height - 80)),
        };
        setPlacedElements(prev => [...prev, newPlaced]);
      });
      
      toast.success(`${molecule.nameFa} به فضای کار اضافه شد`);
      return;
    }

    const elementData = e.dataTransfer.getData('element');
    if (!elementData) return;

    const element: Element = JSON.parse(elementData);

    const newPlaced: PlacedElement = {
      element,
      id: `${element.symbol}-${Date.now()}`,
      x: Math.max(0, Math.min(x, rect.width - 80)),
      y: Math.max(0, Math.min(y, rect.height - 80)),
    };

    setPlacedElements(prev => [...prev, newPlaced]);
    setWorkspaceElements(prev => [...prev, element]);
    toast.success(`${element.nameFa} اضافه شد`);
  };

  const handlePlacedDragStart = (e: React.DragEvent, placed: PlacedElement) => {
    setDraggedPlacedId(placed.id);
    e.dataTransfer.setData('placedId', placed.id);
  };

  const handlePlacedDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const placedId = e.dataTransfer.getData('placedId');
    if (!placedId || !workspaceRef.current) return;

    const rect = workspaceRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 40;
    const y = e.clientY - rect.top - 40;

    setPlacedElements(prev =>
      prev.map(p =>
        p.id === placedId
          ? { ...p, x: Math.max(0, Math.min(x, rect.width - 80)), y: Math.max(0, Math.min(y, rect.height - 80)) }
          : p
      )
    );
    setDraggedPlacedId(null);
  };

  const handleRemoveElement = (id: string) => {
    const removed = placedElements.find(p => p.id === id);
    if (removed) {
      setPlacedElements(prev => prev.filter(p => p.id !== id));
      setWorkspaceElements(prev => {
        const idx = prev.findIndex(e => e.symbol === removed.element.symbol);
        if (idx !== -1) {
          const newArr = [...prev];
          newArr.splice(idx, 1);
          return newArr;
        }
        return prev;
      });
    }
  };

  const handleClear = () => {
    setPlacedElements([]);
    setPlacedMolecules([]);
    setWorkspaceElements([]);
    setSelectedCompound([]);
    toast.info('فضای کار پاک شد');
  };

  const handleAnalyze = () => {
    if (workspaceElements.length < 2) {
      toast.warning('حداقل دو عنصر برای ترکیب نیاز است');
      return;
    }
    setSelectedCompound([...workspaceElements]);
    toast.success('ترکیب تحلیل شد');
  };

  const handleSaveCompound = () => {
    if (workspaceElements.length < 2) {
      toast.warning('حداقل دو عنصر برای ذخیره نیاز است');
      return;
    }
    
    const formula = generateFormula(workspaceElements);
    const bondType = determineBondType(workspaceElements[0], workspaceElements[1]);
    const { name, nameFa } = generateCompoundName(workspaceElements, bondType);
    
    const savedMolecule: SavedMolecule = {
      id: `mol-${Date.now()}`,
      elements: [...workspaceElements],
      formula,
      name,
      nameFa,
      bondType,
      createdAt: new Date(),
    };
    
    onSaveMolecule(savedMolecule);
    toast.success(`${nameFa} ذخیره شد`);
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-border bg-card/50">
        <div className="flex items-center gap-3">
          <Beaker className="w-6 h-6 text-primary" />
          <div>
            <h1 className="text-lg font-bold text-foreground">آزمایشگاه شیمی</h1>
            <p className="text-xs text-muted-foreground">
              عناصر: {workspaceElements.length} | ترکیبات: {selectedCompound.length > 0 ? 1 : 0}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleSaveCompound} disabled={workspaceElements.length < 2} className="gap-2">
            <Save className="w-4 h-4" />
            ذخیره
          </Button>
          <Button variant="outline" size="sm" onClick={handleAnalyze} disabled={workspaceElements.length < 2} className="gap-2">
            <Plus className="w-4 h-4" />
            تحلیل
          </Button>
          <Button variant="outline" size="sm" onClick={handleClear} disabled={placedElements.length === 0 && placedMolecules.length === 0} className="gap-2">
            <RotateCcw className="w-4 h-4" />
            پاک کردن
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div
          ref={workspaceRef}
          className={`flex-1 relative workspace-drop-zone m-4 ${isDragOver ? 'drag-over' : ''}`}
          onDrop={(e) => {
            if (e.dataTransfer.getData('placedId')) {
              handlePlacedDrop(e);
            } else {
              handleDrop(e);
            }
          }}
          onDragOver={(e) => { e.preventDefault(); onDragOver(e); }}
        >
          {placedElements.length === 0 ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <Beaker className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-lg">عناصر را اینجا بکشید</p>
                <p className="text-sm mt-2">از نوار کناری عناصر مورد نظر را انتخاب کنید</p>
              </div>
            </div>
          ) : (
            placedElements.map(placed => (
              <div
                key={placed.id}
                className="absolute group"
                style={{ left: placed.x, top: placed.y }}
                draggable
                onDragStart={(e) => handlePlacedDragStart(e, placed)}
              >
                <ElementCard element={placed.element} size="large" isDragging={draggedPlacedId === placed.id} />
                <button
                  onClick={() => handleRemoveElement(placed.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/90"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))
          )}
        </div>

        {(selectedCompound.length > 0 || workspaceElements.length > 0) && (
          <div className="w-96 border-r border-border overflow-y-auto p-4 bg-card/30 scrollbar-thin animate-slide-in-right">
            <MoleculeInfo elements={selectedCompound.length > 0 ? selectedCompound : workspaceElements} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Workspace;
