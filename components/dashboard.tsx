"use client";

import { useMemo, useState } from "react";
import dayjs from "dayjs";
import { FilterPanel } from "./filter-panel";
import { NewsList } from "./news-list";
import { SummaryMetrics } from "./summary-metrics";
import type { NewsItem, SopCategory, SourceDefinition } from "@/lib/types";
import { useLocalStorage } from "@/lib/use-local-storage";

export interface DashboardProps {
  items: NewsItem[];
  sources: SourceDefinition[];
}

export type FollowUpRecord = {
  link: string;
  title: string;
  sourceName: string;
  category: SopCategory;
  addedAt: string;
};

export function Dashboard({ items, sources }: DashboardProps) {
  const [selectedCategories, setSelectedCategories] = useState<SopCategory[]>([]);
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [recencyDays, setRecencyDays] = useState<number>(60);
  const [search, setSearch] = useState<string>("");
  const [followUpOnly, setFollowUpOnly] = useState<boolean>(false);
  const [followUps, setFollowUps] = useLocalStorage<FollowUpRecord[]>("biosimilar-followups", []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const isRecent = dayjs(item.publishedAt).isAfter(dayjs().subtract(recencyDays, "day"));
      if (!isRecent) return false;

      if (selectedCategories.length > 0 && !selectedCategories.some((c) => item.categories.includes(c))) {
        return false;
      }

      if (selectedSources.length > 0 && !selectedSources.includes(item.sourceId)) {
        return false;
      }

      if (search.length > 0) {
        const haystack = `${item.title} ${item.summary}`.toLowerCase();
        if (!haystack.includes(search.toLowerCase())) {
          return false;
        }
      }

      if (followUpOnly) {
        return followUps.some((entry) => entry.link === item.link);
      }

      return true;
    });
  }, [items, recencyDays, selectedCategories, selectedSources, search, followUpOnly, followUps]);

  const toggleCategory = (category: SopCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((item) => item !== category) : [...prev, category]
    );
  };

  const toggleSource = (sourceId: string) => {
    setSelectedSources((prev) =>
      prev.includes(sourceId) ? prev.filter((item) => item !== sourceId) : [...prev, sourceId]
    );
  };

  const toggleFollowUp = (item: NewsItem, category: SopCategory) => {
    setFollowUps((prev) => {
      const exists = prev.find((entry) => entry.link === item.link);
      if (exists) {
        return prev.filter((entry) => entry.link !== item.link);
      }
      return [
        ...prev,
        {
          link: item.link,
          title: item.title,
          sourceName: item.sourceName,
          category,
          addedAt: new Date().toISOString()
        }
      ];
    });
  };

  const clearFollowUps = () => setFollowUps([]);

  return (
    <div className="grid" style={{ gap: "2rem" }}>
      <SummaryMetrics
        totalItems={items.length}
        filteredItems={filteredItems.length}
        followUpCount={followUps.length}
        sources={sources.length}
      />

      <FilterPanel
        recencyDays={recencyDays}
        onRecencyChange={setRecencyDays}
        selectedCategories={selectedCategories}
        onCategoryToggle={toggleCategory}
        selectedSources={selectedSources}
        onSourceToggle={toggleSource}
        followUpOnly={followUpOnly}
        onFollowUpOnlyChange={setFollowUpOnly}
        search={search}
        onSearchChange={setSearch}
        sources={sources}
        followUpCount={followUps.length}
        onFollowUpReset={clearFollowUps}
      />

      <NewsList
        items={filteredItems}
        followUps={followUps}
        onToggleFollowUp={toggleFollowUp}
      />
    </div>
  );
}
