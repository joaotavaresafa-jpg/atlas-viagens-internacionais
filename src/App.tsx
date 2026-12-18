import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DESTINATIONS } from './data/destinations';
import {
  DestinationUserCustomization,
  HotelTierId,
  ItineraryStop,
} from './types/travel';
import {
  BudgetBreakdownResult,
  calculateDestinationBudget,
  getDefaultCustomization,
} from './utils/budget';
import {
  DestinationHeader,
  WorkspaceView,
} from './components/DestinationHeader';
import { EditorialHero } from './components/EditorialHero';
import { FinancialSimulator } from './components/FinancialSimulator';
import { ItineraryMapSection } from './components/ItineraryMapSection';
import { ComparisonTableSection } from './components/ComparisonTableSection';

const STORAGE_KEY = 'atlas_gig_customizations_v1';

type CustomizationsMap = Record<string, DestinationUserCustomization>;

function loadInitialCustomizations(): CustomizationsMap {
  const defaults: CustomizationsMap = {};
  for (const dest of DESTINATIONS) {
    defaults[dest.id] = getDefaultCustomization(dest);
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<CustomizationsMap>;
    for (const dest of DESTINATIONS) {
      if (parsed[dest.id]) {
        defaults[dest.id] = {
          ...defaults[dest.id],
          ...parsed[dest.id],
        };
      }
    }
  } catch {
    // Fallback cleanly
  }
  return defaults;
}

export const App: React.FC = () => {
  const [activeDestId, setActiveDestId] = useState<string>(DESTINATIONS[0].id);
  const [activeView, setActiveView] = useState<WorkspaceView>('atmosfera');
  const [mapInitialDay, setMapInitialDay] = useState<number | undefined>(
    undefined
  );
  const [customizations, setCustomizations] = useState<CustomizationsMap>(() =>
    loadInitialCustomizations()
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customizations));
    } catch {
      // Ignore storage quota errors
    }
  }, [customizations]);

  const activeDestination = useMemo(
    () =>
      DESTINATIONS.find((d) => d.id === activeDestId) || DESTINATIONS[0],
    [activeDestId]
  );

  const budgetsByDestId = useMemo(() => {
    const result: Record<string, BudgetBreakdownResult> = {};
    for (const dest of DESTINATIONS) {
      const cust = customizations[dest.id] || getDefaultCustomization(dest);
      result[dest.id] = calculateDestinationBudget(dest, cust);
    }
    return result;
  }, [customizations]);

  const activeCustomization =
    customizations[activeDestination.id] ||
    getDefaultCustomization(activeDestination);
  const activeBudget = budgetsByDestId[activeDestination.id];

  const updateActiveCustomization = (
    updater: (
      prev: DestinationUserCustomization
    ) => DestinationUserCustomization
  ) => {
    setCustomizations((prev) => ({
      ...prev,
      [activeDestination.id]: updater(
        prev[activeDestination.id] ||
          getDefaultCustomization(activeDestination)
      ),
    }));
  };

  const handleSelectHotelTier = (tier: HotelTierId) => {
    updateActiveCustomization((prev) => ({
      ...prev,
      selectedHotelTier: tier,
    }));
  };

  const handleToggleOptionalPassports = () => {
    updateActiveCustomization((prev) => ({
      ...prev,
      emitOptionalPassports: !prev.emitOptionalPassports,
    }));
  };

  const handleToggleStop = (stopId: string) => {
    updateActiveCustomization((prev) => {
      const exists = prev.disabledStopIds.includes(stopId);
      return {
        ...prev,
        disabledStopIds: exists
          ? prev.disabledStopIds.filter((id) => id !== stopId)
          : [...prev.disabledStopIds, stopId],
      };
    });
  };

  const handleToggleOptionalExperience = (expId: string) => {
    updateActiveCustomization((prev) => {
      const exists = prev.enabledOptionalExpIds.includes(expId);
      return {
        ...prev,
        enabledOptionalExpIds: exists
          ? prev.enabledOptionalExpIds.filter((id) => id !== expId)
          : [...prev.enabledOptionalExpIds, expId],
      };
    });
  };

  const handleAddCustomStop = (
    newStopData: Omit<ItineraryStop, 'id' | 'orderInDay'>
  ) => {
    updateActiveCustomization((prev) => {
      const dayBaseCount =
        activeDestination.days.find((d) => d.day === newStopData.day)?.stops
          .length || 0;
      const dayCustomCount = prev.customStops.filter(
        (s) => s.day === newStopData.day
      ).length;

      const created: ItineraryStop = {
        ...newStopData,
        id: `custom-${Date.now()}`,
        orderInDay: dayBaseCount + dayCustomCount + 1,
      };

      return {
        ...prev,
        customStops: [...prev.customStops, created],
      };
    });
  };

  const handleDeleteCustomStop = (stopId: string) => {
    updateActiveCustomization((prev) => ({
      ...prev,
      customStops: prev.customStops.filter((s) => s.id !== stopId),
      disabledStopIds: prev.disabledStopIds.filter((id) => id !== stopId),
    }));
  };

  const handleResetCurrent = () => {
    setCustomizations((prev) => ({
      ...prev,
      [activeDestination.id]: getDefaultCustomization(activeDestination),
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-editorial-paper text-editorial-ink">
      <DestinationHeader
        destinations={DESTINATIONS}
        budgetsByDestId={budgetsByDestId}
        activeDestId={activeDestination.id}
        activeView={activeView}
        onSelectDestination={(id) => {
          setActiveDestId(id);
          setMapInitialDay(undefined);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onChangeView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onResetCurrent={handleResetCurrent}
      />

      <main className="flex-1 pb-20 lg:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeView}-${activeDestination.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {activeView === 'atmosfera' && (
              <EditorialHero
                destinations={DESTINATIONS}
                destination={activeDestination}
                budget={activeBudget}
                onSelectDestination={(id) => {
                  setActiveDestId(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenMapMode={(day) => {
                  setMapInitialDay(day || 1);
                  setActiveView('mapa');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenSimulatorMode={() => {
                  setActiveView('orcamento');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeView === 'mapa' && (
              <ItineraryMapSection
                destination={activeDestination}
                customization={activeCustomization}
                initialDay={mapInitialDay}
                onToggleStop={handleToggleStop}
                onAddCustomStop={handleAddCustomStop}
                onDeleteCustomStop={handleDeleteCustomStop}
                onOpenHotelSelector={() => {
                  setActiveView('orcamento');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeView === 'orcamento' && (
              <FinancialSimulator
                destination={activeDestination}
                customization={activeCustomization}
                budget={activeBudget}
                onSelectHotelTier={handleSelectHotelTier}
                onToggleOptionalPassports={handleToggleOptionalPassports}
                onToggleOptionalExperience={handleToggleOptionalExperience}
              />
            )}

            {activeView === 'comparativo' && (
              <ComparisonTableSection
                destinations={DESTINATIONS}
                budgetsByDestId={budgetsByDestId}
                activeDestId={activeDestination.id}
                onSelectAndExplore={(destId) => {
                  setActiveDestId(destId);
                  setActiveView('atmosfera');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;
