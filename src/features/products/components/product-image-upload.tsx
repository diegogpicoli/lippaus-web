"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ImageUp, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { validateFotoFile } from "../schemas/product.schema";

interface ProductImageUploadProps {
  value?: File;
  existingUrl?: string | null;
  error?: string;
  onChange: (file: File | undefined) => void;
}

export function ProductImageUpload({
  value,
  existingUrl,
  error,
  onChange,
}: ProductImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const previewUrl = useMemo(
    () => (value ? URL.createObjectURL(value) : null),
    [value],
  );

  useEffect(() => {
    if (!previewUrl) {
      return;
    }
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function selectFile(file: File | undefined) {
    if (!file) {
      return;
    }
    const message = validateFotoFile(file);
    if (message) {
      toast.error(message);
      return;
    }
    onChange(file);
  }

  function handleDrop(event: React.DragEvent<HTMLButtonElement>) {
    event.preventDefault();
    setDragging(false);
    selectFile(event.dataTransfer.files?.[0]);
  }

  const shownImage = previewUrl ?? existingUrl ?? null;

  return (
    <div className="flex flex-col gap-1.5">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          selectFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />

      {shownImage ? (
        <div className="flex items-center gap-4 rounded-lg border p-3">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-md border">
            <Image
              src={shownImage}
              alt="Pré-visualização do produto"
              fill
              unoptimized
              sizes="80px"
              className="object-contain"
            />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <p className="truncate text-sm text-muted-foreground">
              {value ? value.name : "Imagem atual"}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => inputRef.current?.click()}
              >
                <Upload />
                Trocar imagem
              </Button>
              {value && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onChange(undefined)}
                >
                  <Trash2 />
                  Remover
                </Button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "flex flex-col items-center gap-2 rounded-lg border-2 border-dashed p-8 text-center transition-colors",
            dragging
              ? "border-primary bg-secondary"
              : "border-border hover:bg-muted/40",
          )}
        >
          <div className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
            <ImageUp className="size-5" />
          </div>
          <p className="text-sm font-medium">
            Arraste a imagem ou{" "}
            <span className="text-primary">procure no computador</span>
          </p>
          <p className="text-xs text-muted-foreground">PNG ou JPG · até 5 MB</p>
        </button>
      )}

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
