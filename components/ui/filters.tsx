"use client"

import { useState } from "react"
import { ChevronDown, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface FilterOption {
  id: string
  label: string
  count?: number
}

interface FilterGroup {
  id: string
  label: string
  type: "checkbox" | "range"
  options?: FilterOption[]
  min?: number
  max?: number
}

interface FiltersProps {
  filterGroups: FilterGroup[]
  activeFilters: Record<string, any>
  onFilterChange: (filterId: string, value: any) => void
  onClearFilters: () => void
  className?: string
}

export function Filters({ filterGroups, activeFilters, onFilterChange, onClearFilters, className = "" }: FiltersProps) {
  const [openGroups, setOpenGroups] = useState<Set<string>>(new Set(filterGroups.map((g) => g.id)))

  const toggleGroup = (groupId: string) => {
    const newOpenGroups = new Set(openGroups)
    if (newOpenGroups.has(groupId)) {
      newOpenGroups.delete(groupId)
    } else {
      newOpenGroups.add(groupId)
    }
    setOpenGroups(newOpenGroups)
  }

  const getActiveFilterCount = () => {
    return Object.values(activeFilters).filter((value) =>
      Array.isArray(value) ? value.length > 0 : value !== null && value !== undefined,
    ).length
  }

  const removeFilter = (filterId: string) => {
    onFilterChange(filterId, null)
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Active Filters */}
      {getActiveFilterCount() > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-sm">Active Filters</h3>
            <Button variant="ghost" size="sm" onClick={onClearFilters} className="h-auto p-1 text-xs">
              Clear All
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.entries(activeFilters).map(([filterId, value]) => {
              if (!value || (Array.isArray(value) && value.length === 0)) return null

              const filterGroup = filterGroups.find((g) => g.id === filterId)
              if (!filterGroup) return null

              if (Array.isArray(value)) {
                return value.map((v) => (
                  <Badge key={`${filterId}-${v}`} variant="secondary" className="gap-1">
                    {filterGroup.options?.find((o) => o.id === v)?.label || v}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-0 hover:bg-transparent"
                      onClick={() => {
                        const newValue = value.filter((item) => item !== v)
                        onFilterChange(filterId, newValue.length > 0 ? newValue : null)
                      }}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))
              }

              return (
                <Badge key={filterId} variant="secondary" className="gap-1">
                  {filterGroup.type === "range" ? `${value[0]} - ${value[1]}` : String(value)}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 hover:bg-transparent"
                    onClick={() => removeFilter(filterId)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              )
            })}
          </div>
        </div>
      )}

      {/* Filter Groups */}
      {filterGroups.map((group) => (
        <Collapsible key={group.id} open={openGroups.has(group.id)} onOpenChange={() => toggleGroup(group.id)}>
          <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-left">
            <span className="font-medium">{group.label}</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${openGroups.has(group.id) ? "rotate-180" : ""}`} />
          </CollapsibleTrigger>

          <CollapsibleContent className="space-y-3 pt-2">
            {group.type === "checkbox" && group.options && (
              <div className="space-y-2">
                {group.options.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={`${group.id}-${option.id}`}
                      checked={activeFilters[group.id]?.includes(option.id) || false}
                      onCheckedChange={(checked) => {
                        const currentValues = activeFilters[group.id] || []
                        const newValues = checked
                          ? [...currentValues, option.id]
                          : currentValues.filter((v: string) => v !== option.id)
                        onFilterChange(group.id, newValues.length > 0 ? newValues : null)
                      }}
                    />
                    <label
                      htmlFor={`${group.id}-${option.id}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer flex-1"
                    >
                      {option.label}
                      {option.count && <span className="text-gray-500 ml-1">({option.count})</span>}
                    </label>
                  </div>
                ))}
              </div>
            )}

            {group.type === "range" && group.min !== undefined && group.max !== undefined && (
              <div className="space-y-4">
                <Slider
                  value={activeFilters[group.id] || [group.min, group.max]}
                  onValueChange={(value) => onFilterChange(group.id, value)}
                  min={group.min}
                  max={group.max}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-500">
                  <span>NAD {activeFilters[group.id]?.[0] || group.min}</span>
                  <span>NAD {activeFilters[group.id]?.[1] || group.max}</span>
                </div>
              </div>
            )}
          </CollapsibleContent>
        </Collapsible>
      ))}
    </div>
  )
}
