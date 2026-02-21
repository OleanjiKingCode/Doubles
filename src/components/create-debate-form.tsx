"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { IconPicker } from "@/components/icon-picker";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { DEFAULT_ICON } from "@/lib/icons";

interface ItemInput {
  name: string;
  description: string;
  strengths: string;
}

const emptyItem = (): ItemInput => ({ name: "", description: "", strengths: "" });

export function CreateDebateForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState(DEFAULT_ICON);
  const [items, setItems] = useState<ItemInput[]>([emptyItem(), emptyItem()]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const updateItem = (index: number, field: keyof ItemInput, value: string) => {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const addItem = () => {
    if (items.length >= 20) return;
    setItems((prev) => [...prev, emptyItem()]);
  };

  const removeItem = (index: number) => {
    if (items.length <= 2) return;
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (name.length < 3) {
      setError("Name must be at least 3 characters");
      return;
    }
    if (description.length < 10) {
      setError("Description must be at least 10 characters");
      return;
    }

    const validItems = items.filter((i) => i.name.trim() && i.description.trim());
    if (validItems.length < 2) {
      setError("At least 2 items with name and description are required");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/debates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          description,
          icon,
          items: validItems.map((i) => ({
            name: i.name.trim(),
            description: i.description.trim(),
            strengths: i.strengths
              ? i.strengths.split(",").map((s) => s.trim()).filter(Boolean)
              : [],
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      router.push(`/category/${data.debate.slug}`);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="border border-destructive/50 bg-destructive/5 px-4 py-3 font-mono text-xs text-destructive">
          {error}
        </div>
      )}

      {/* Name */}
      <div>
        <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2 block">
          Debate name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Best Programming Language"
          maxLength={100}
          className="w-full h-10 px-3 bg-card border border-border font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
        />
        <span className="font-mono text-[10px] text-muted-foreground mt-1 block">
          {name.length}/100
        </span>
      </div>

      {/* Description */}
      <div>
        <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2 block">
          Description
        </label>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="One-liner about this debate..."
          maxLength={500}
          rows={3}
          className="bg-card border-border font-mono text-sm placeholder:text-muted-foreground focus:border-primary resize-none"
        />
        <span className="font-mono text-[10px] text-muted-foreground mt-1 block">
          {description.length}/500
        </span>
      </div>

      {/* Icon */}
      <div>
        <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2 block">
          Icon
        </label>
        <IconPicker value={icon} onChange={setIcon} />
      </div>

      {/* Items */}
      <div>
        <label className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4 block">
          Contenders ({items.length})
        </label>

        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={index} className="border border-border p-4 relative">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
                  #{String(index + 1).padStart(2, "0")}
                </span>
                {items.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <input
                type="text"
                value={item.name}
                onChange={(e) => updateItem(index, "name", e.target.value)}
                placeholder="Name"
                className="w-full h-9 px-3 mb-2 bg-background border border-border font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <Textarea
                value={item.description}
                onChange={(e) => updateItem(index, "description", e.target.value)}
                placeholder="Short description..."
                rows={2}
                className="bg-background border-border font-mono text-sm placeholder:text-muted-foreground focus:border-primary resize-none mb-2"
              />
              <input
                type="text"
                value={item.strengths}
                onChange={(e) => updateItem(index, "strengths", e.target.value)}
                placeholder="Strengths (comma-separated, optional)"
                className="w-full h-9 px-3 bg-background border border-border font-mono text-[11px] placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          ))}
        </div>

        {items.length < 20 && (
          <button
            type="button"
            onClick={addItem}
            className="mt-3 flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            Add contender
          </button>
        )}
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={loading}
        className="w-full font-mono text-sm tracking-wide h-12 cursor-pointer"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Creating...
          </>
        ) : (
          "Create Debate"
        )}
      </Button>
    </form>
  );
}
