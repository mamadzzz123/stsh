import React, { useState } from 'react';
import { Element, elements, ElementCategory } from '@/data/elements';
import { SavedMolecule } from '@/data/compounds';
import { ElementCard } from './ElementCard';
import { MoleculeCard } from './MoleculeCard';
import { Search, Filter, FlaskConical, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface ElementSidebarProps {
  onDragStart: (e: React.DragEvent, element: Element) => void;
  onMoleculeDragStart: (e: React.DragEvent, molecule: SavedMolecule) => void;
  onElementClick: (element: Element) => void;
  savedMolecules: SavedMolecule[];
  onRemoveSavedMolecule: (id: string) => void;
  onAddMoleculeToWorkspace: (molecule: SavedMolecule) => void;
}

const categoryLabels: Record<ElementCategory, string> = {
  'alkali-metal': 'فلزات قلیایی',
  'alkaline-earth': 'فلزات قلیایی خاکی',
  'transition-metal': 'فلزات واسطه',
  'post-transition': 'فلزات پست‌واسطه',
  'metalloid': 'شبه فلزات',
  'nonmetal': 'نافلزات',
  'halogen': 'هالوژن‌ها',
  'noble-gas': 'گازهای نجیب',
  'lanthanide': 'لانتانیدها',
  'actinide': 'اکتینیدها',
};

type ViewMode = 'elements' | 'molecules';

export const ElementSidebar: React.FC<ElementSidebarProps> = ({ 
  onDragStart,
  onMoleculeDragStart,
  onElementClick,
  savedMolecules,
  onRemoveSavedMolecule,
  onAddMoleculeToWorkspace,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ElementCategory | 'all'>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('elements');

  const filteredElements = elements.filter(el => {
    const matchesSearch = 
      el.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      el.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      el.nameFa.includes(searchQuery) ||
      el.atomicNumber.toString().includes(searchQuery);
    
    const matchesCategory = selectedCategory === 'all' || el.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const filteredMolecules = savedMolecules.filter(mol =>
    mol.formula.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mol.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mol.nameFa.includes(searchQuery)
  );

  const categories = Object.keys(categoryLabels) as ElementCategory[];

  return (
    <aside className="w-72 h-full bg-sidebar border-l border-sidebar-border flex flex-col">
      <div className="p-4 border-b border-sidebar-border">
        <h2 className="text-lg font-bold text-sidebar-foreground mb-1">جدول تناوبی</h2>
        <p className="text-xs text-muted-foreground">عناصر را بکشید و روی فضای کار رها کنید</p>
      </div>

      <div className="p-3 border-b border-sidebar-border">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="جستجوی عنصر..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10 bg-sidebar-accent border-sidebar-border text-sidebar-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="p-3 border-b border-sidebar-border">
        <div className="flex items-center gap-2 mb-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">نمایش</span>
        </div>
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => { setViewMode('elements'); setSelectedCategory('all'); }}
            className={`px-2 py-1 text-[10px] rounded-md transition-colors ${
              viewMode === 'elements' && selectedCategory === 'all'
                ? 'bg-primary text-primary-foreground'
                : 'bg-sidebar-accent text-sidebar-foreground hover:bg-sidebar-accent/80'
            }`}
          >
            همه عناصر
          </button>
          <button
            onClick={() => setViewMode('molecules')}
            className={`px-2 py-1 text-[10px] rounded-md transition-colors flex items-center gap-1 ${
              viewMode === 'molecules'
                ? 'bg-primary text-primary-foreground'
                : 'bg-sidebar-accent text-sidebar-foreground hover:bg-sidebar-accent/80'
            }`}
          >
            <FlaskConical className="w-3 h-3" />
            ذخیره‌شده ({savedMolecules.length})
          </button>
          {viewMode === 'elements' && categories.slice(0, 3).map(cat => (
            <button
              key={cat}
              onClick={() => { setViewMode('elements'); setSelectedCategory(cat); }}
              className={`px-2 py-1 text-[10px] rounded-md transition-colors ${
                viewMode === 'elements' && selectedCategory === cat
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-sidebar-accent text-sidebar-foreground hover:bg-sidebar-accent/80'
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 scrollbar-thin">
        {viewMode === 'elements' ? (
          <>
            <div className="grid grid-cols-3 gap-2">
              {filteredElements.map((element, index) => (
                <div key={element.atomicNumber} style={{ animationDelay: `${index * 20}ms` }}>
                  <ElementCard element={element} size="small" onDragStart={onDragStart} onClick={onElementClick} />
                </div>
              ))}
            </div>
            {filteredElements.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <p className="text-sm">عنصری یافت نشد</p>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="space-y-2">
              {filteredMolecules.map((molecule, index) => (
                <MoleculeCard 
                  key={molecule.id} 
                  molecule={molecule} 
                  onDragStart={onMoleculeDragStart}
                  onRemove={onRemoveSavedMolecule}
                  onAddToWorkspace={onAddMoleculeToWorkspace}
                  style={{ animationDelay: `${index * 30}ms` }}
                />
              ))}
            </div>
            {filteredMolecules.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <FlaskConical className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">مولکولی ذخیره نشده</p>
                <p className="text-xs mt-1">ابتدا ترکیبی بسازید و ذخیره کنید</p>
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
};

export default ElementSidebar;
