import React from 'react';
import { Element } from '@/data/elements';
import { 
  Compound, 
  determineBondType, 
  generateFormula, 
  getCompound, 
  predictPhysicalState, 
  getMolecularShape,
  generateCompoundName,
  predictCompoundProperties,
  estimatePhysicalProperties,
  calculateMolecularWeight,
  predictReactivity
} from '@/data/compounds';
import { BohrModel } from './BohrModel';
import { LewisStructure } from './LewisStructure';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Zap, 
  Atom, 
  FlaskConical, 
  Scale, 
  Palette,
  Activity,
  Beaker,
  Info
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface MoleculeInfoProps {
  elements: Element[];
}

export const MoleculeInfo: React.FC<MoleculeInfoProps> = ({ elements }) => {
  if (elements.length === 0) return null;

  const formula = generateFormula(elements);
  const knownCompound = getCompound(formula);
  const bondType = elements.length >= 2 ? determineBondType(elements[0], elements[1]) : null;
  const physicalState = elements.length >= 2 
    ? (knownCompound?.physicalState || predictPhysicalState(bondType!, elements))
    : elements[0].state;
  const molecularShape = knownCompound?.molecularShape || getMolecularShape(elements);
  const molecularWeight = calculateMolecularWeight(elements);
  
  // Generate name for unknown compounds
  const compoundName = knownCompound 
    ? { name: knownCompound.name, nameFa: knownCompound.nameFa }
    : elements.length === 1 
      ? { name: elements[0].name, nameFa: elements[0].nameFa }
      : bondType 
        ? generateCompoundName(elements, bondType)
        : { name: formula, nameFa: formula };

  // Get predicted properties for unknown compounds
  const predictedProperties = !knownCompound && bondType 
    ? predictCompoundProperties(elements, bondType)
    : [];
  
  const estimatedPhysicalProps = !knownCompound && bondType
    ? estimatePhysicalProperties(elements, bondType)
    : null;
    
  const reactivity = bondType ? predictReactivity(elements, bondType) : [];

  const stateInfo = {
    solid: { icon: Thermometer, label: 'جامد', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
    liquid: { icon: Droplets, label: 'مایع', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    gas: { icon: Wind, label: 'گاز', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
  };

  const bondTypeInfo = {
    ionic: { label: 'یونی', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
    covalent: { label: 'کوالانسی', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
    metallic: { label: 'فلزی', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  };

  const StateIcon = stateInfo[physicalState].icon;

  return (
    <div className="glass-panel p-5 animate-scale-in space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-foreground font-mono">{formula}</h3>
          <p className="text-sm text-muted-foreground">{compoundName.nameFa}</p>
          {!knownCompound && elements.length > 1 && (
            <p className="text-xs text-primary/70 mt-1 flex items-center gap-1">
              <Info className="w-3 h-3" />
              نام‌گذاری بر اساس ترکیب
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2 items-end">
          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${stateInfo[physicalState].color} flex items-center gap-1.5`}>
            <StateIcon className="w-3.5 h-3.5" />
            <span>{stateInfo[physicalState].label}</span>
          </div>
          {bondType && (
            <div className={`px-3 py-1 rounded-full text-xs font-medium border ${bondTypeInfo[bondType].color}`}>
              {bondTypeInfo[bondType].label}
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="structure" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-background/50">
          <TabsTrigger value="structure" className="text-xs">ساختار</TabsTrigger>
          <TabsTrigger value="properties" className="text-xs">خواص</TabsTrigger>
          <TabsTrigger value="elements" className="text-xs">عناصر</TabsTrigger>
        </TabsList>

        <TabsContent value="structure" className="mt-4 space-y-4">
          {/* Model Visualization */}
          <div className="flex justify-center p-4 bg-background/50 rounded-xl">
            {elements.length >= 2 && bondType === 'ionic' ? (
              <div className="text-center">
                <BohrModel elements={elements} size={200} />
                <p className="mt-2 text-sm text-accent font-medium flex items-center justify-center gap-2">
                  <Zap className="w-4 h-4" />
                  مدل بور - پیوند یونی
                </p>
              </div>
            ) : elements.length >= 2 ? (
              <div className="text-center">
                <LewisStructure elements={elements} size={200} />
                <p className="mt-2 text-sm text-primary font-medium flex items-center justify-center gap-2">
                  <Atom className="w-4 h-4" />
                  ساختار لوویس - پیوند کوالانسی
                </p>
              </div>
            ) : (
              <div className="text-center">
                <BohrModel elements={elements} size={160} />
                <p className="mt-2 text-sm text-muted-foreground">مدل اتمی بور</p>
              </div>
            )}
          </div>

          {/* Structure Info Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-secondary/50 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">شکل مولکولی</p>
              <p className="font-medium text-foreground text-sm">{molecularShape}</p>
            </div>
            <div className="p-3 bg-secondary/50 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">جرم مولکولی</p>
              <p className="font-medium text-foreground text-sm">{molecularWeight.toFixed(3)} g/mol</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="properties" className="mt-4 space-y-4">
          {/* Physical Properties */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
              <Scale className="w-4 h-4 text-primary" />
              خواص فیزیکی
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {knownCompound?.meltingPoint !== undefined ? (
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">نقطه ذوب</p>
                  <p className="font-medium text-foreground">{knownCompound.meltingPoint}°C</p>
                </div>
              ) : estimatedPhysicalProps && (
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">تخمین نقطه ذوب</p>
                  <p className="font-medium text-foreground text-xs">{estimatedPhysicalProps.estimatedMeltingPoint}</p>
                </div>
              )}
              
              {knownCompound?.boilingPoint !== undefined ? (
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">نقطه جوش</p>
                  <p className="font-medium text-foreground">{knownCompound.boilingPoint}°C</p>
                </div>
              ) : estimatedPhysicalProps && (
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">تخمین نقطه جوش</p>
                  <p className="font-medium text-foreground text-xs">{estimatedPhysicalProps.estimatedBoilingPoint}</p>
                </div>
              )}

              {knownCompound?.density ? (
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">چگالی</p>
                  <p className="font-medium text-foreground">{knownCompound.density} g/cm³</p>
                </div>
              ) : estimatedPhysicalProps && (
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">تخمین چگالی</p>
                  <p className="font-medium text-foreground text-xs">{estimatedPhysicalProps.estimatedDensity}</p>
                </div>
              )}

              {knownCompound?.solubility ? (
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">حلالیت</p>
                  <p className="font-medium text-foreground text-xs">{knownCompound.solubility}</p>
                </div>
              ) : estimatedPhysicalProps && (
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">تخمین حلالیت</p>
                  <p className="font-medium text-foreground text-xs">{estimatedPhysicalProps.estimatedSolubility}</p>
                </div>
              )}
            </div>

            {/* Color and Odor */}
            {(knownCompound?.color || knownCompound?.odor) && (
              <div className="grid grid-cols-2 gap-3">
                {knownCompound.color && (
                  <div className="p-3 bg-secondary/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                      <Palette className="w-3 h-3" />
                      رنگ
                    </p>
                    <p className="font-medium text-foreground text-sm">{knownCompound.color}</p>
                  </div>
                )}
                {knownCompound.odor && (
                  <div className="p-3 bg-secondary/50 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">بو</p>
                    <p className="font-medium text-foreground text-sm">{knownCompound.odor}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Chemical Properties */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-primary" />
              خواص شیمیایی
            </h4>
            <div className="flex flex-wrap gap-2">
              {(knownCompound?.propertiesFa || predictedProperties).map((prop, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {prop}
                </span>
              ))}
            </div>
          </div>

          {/* Reactivity */}
          {reactivity.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
                <Activity className="w-4 h-4 text-accent" />
                واکنش‌پذیری
              </h4>
              <div className="flex flex-wrap gap-2">
                {(knownCompound?.reactivityFa || reactivity).map((react, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-accent/10 text-accent border border-accent/20 rounded-full text-xs animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {react}
                  </span>
                ))}
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="elements" className="mt-4 space-y-3">
          <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
            <Beaker className="w-4 h-4 text-primary" />
            عناصر تشکیل‌دهنده
          </h4>
          <div className="space-y-2">
            {[...new Set(elements.map(e => e.symbol))].map(symbol => {
              const el = elements.find(e => e.symbol === symbol)!;
              const count = elements.filter(e => e.symbol === symbol).length;
              return (
                <div 
                  key={symbol}
                  className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-border/50"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                      {el.symbol}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-foreground">{el.nameFa}</p>
                      <p className="text-xs text-muted-foreground">{el.name}</p>
                    </div>
                  </div>
                  <div className="text-left space-y-1">
                    <p className="text-sm font-mono text-foreground">×{count}</p>
                    <div className="flex gap-2 text-xs text-muted-foreground">
                      <span>Z={el.atomicNumber}</span>
                      {el.electronegativity && (
                        <span>EN={el.electronegativity}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Element details */}
          <div className="grid grid-cols-2 gap-2 mt-3">
            {[...new Set(elements.map(e => e.symbol))].map(symbol => {
              const el = elements.find(e => e.symbol === symbol)!;
              return (
                <div key={`detail-${symbol}`} className="p-2 bg-background/50 rounded-lg text-xs space-y-1">
                  <p className="font-medium text-foreground">{el.symbol}</p>
                  <p className="text-muted-foreground">گروه: {el.group || '-'}</p>
                  <p className="text-muted-foreground">دوره: {el.period}</p>
                  <p className="text-muted-foreground">e⁻ ظرفیت: {el.valenceElectrons}</p>
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MoleculeInfo;
