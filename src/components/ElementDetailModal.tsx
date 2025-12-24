import React from 'react';
import { Element } from '@/data/elements';
import { BohrModel } from './BohrModel';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Atom, Zap, Thermometer, Scale, Layers } from 'lucide-react';

interface ElementDetailModalProps {
  element: Element | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ElementDetailModal: React.FC<ElementDetailModalProps> = ({
  element,
  isOpen,
  onClose,
}) => {
  if (!element) return null;

  const stateLabels = {
    solid: 'جامد',
    liquid: 'مایع',
    gas: 'گاز',
  };

  const categoryLabels: Record<string, string> = {
    'alkali-metal': 'فلز قلیایی',
    'alkaline-earth': 'فلز قلیایی خاکی',
    'transition-metal': 'فلز واسطه',
    'post-transition': 'فلز پست‌واسطه',
    'metalloid': 'شبه فلز',
    'nonmetal': 'نافلز',
    'halogen': 'هالوژن',
    'noble-gas': 'گاز نجیب',
    'lanthanide': 'لانتانید',
    'actinide': 'اکتینید',
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className="text-4xl font-bold text-primary">{element.symbol}</span>
            <div>
              <p className="text-xl font-medium text-foreground">{element.nameFa}</p>
              <p className="text-sm text-muted-foreground">{element.name}</p>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Bohr Model */}
          <div className="flex justify-center bg-background/50 rounded-xl p-4">
            <BohrModel elements={[element]} size={180} />
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-secondary/50 rounded-lg flex items-center gap-3">
              <Atom className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">عدد اتمی</p>
                <p className="font-bold text-foreground">{element.atomicNumber}</p>
              </div>
            </div>

            <div className="p-3 bg-secondary/50 rounded-lg flex items-center gap-3">
              <Scale className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">جرم اتمی</p>
                <p className="font-bold text-foreground">{element.atomicMass.toFixed(3)}</p>
              </div>
            </div>

            {element.electronegativity && (
              <div className="p-3 bg-secondary/50 rounded-lg flex items-center gap-3">
                <Zap className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">الکترونگاتیوی</p>
                  <p className="font-bold text-foreground">{element.electronegativity}</p>
                </div>
              </div>
            )}

            <div className="p-3 bg-secondary/50 rounded-lg flex items-center gap-3">
              <Layers className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">دسته‌بندی</p>
                <p className="font-bold text-foreground text-sm">{categoryLabels[element.category]}</p>
              </div>
            </div>
          </div>

          {/* Electron Configuration */}
          <div className="p-4 bg-secondary/30 rounded-lg">
            <p className="text-xs text-muted-foreground mb-2">آرایش الکترونی</p>
            <p className="font-mono text-lg text-foreground">{element.electronConfiguration}</p>
          </div>

          {/* Physical Properties */}
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-secondary/30 rounded-lg">
              <Thermometer className="w-5 h-5 mx-auto mb-2 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">حالت</p>
              <p className="font-medium text-foreground">{stateLabels[element.state]}</p>
            </div>

            {element.meltingPoint !== null && (
              <div className="text-center p-3 bg-secondary/30 rounded-lg">
                <p className="text-xs text-muted-foreground">نقطه ذوب</p>
                <p className="font-medium text-foreground">{element.meltingPoint}°C</p>
              </div>
            )}

            {element.boilingPoint !== null && (
              <div className="text-center p-3 bg-secondary/30 rounded-lg">
                <p className="text-xs text-muted-foreground">نقطه جوش</p>
                <p className="font-medium text-foreground">{element.boilingPoint}°C</p>
              </div>
            )}
          </div>

          {/* Oxidation States */}
          <div>
            <p className="text-xs text-muted-foreground mb-2">حالات اکسایش</p>
            <div className="flex flex-wrap gap-2">
              {element.oxidationStates.map(state => (
                <span
                  key={state}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    state > 0 
                      ? 'bg-primary/20 text-primary' 
                      : state < 0 
                        ? 'bg-destructive/20 text-destructive' 
                        : 'bg-secondary text-secondary-foreground'
                  }`}
                >
                  {state > 0 ? `+${state}` : state}
                </span>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ElementDetailModal;
