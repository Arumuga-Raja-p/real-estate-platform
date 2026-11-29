"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, Lock, LogIn, ShieldCheck, Sparkles, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PropertyForm } from "@/components/forms/PropertyForm";
import { useAuth } from "@/hooks/useAuth";
import {
  addPropertyImage,
  createProperty,
  removePropertyImage,
  updateProperty,
} from "@/services/propertyService";
import { ApiError } from "@/lib/apiClient";
import type { Property } from "@/types/property";
import type { PropertyFormValues } from "@/lib/validation/property";
import type { UploadedImage } from "@/types/upload";

interface ManagedImage extends UploadedImage {
  id?: string;
}

interface CreatePropertyModalContextValue {
  openModal: () => void;
  openEditModal: (property: Property, onUpdated?: (updated: Property) => void) => void;
  closeModal: () => void;
}

const CreatePropertyModalContext = createContext<CreatePropertyModalContextValue | null>(null);

export function useCreatePropertyModal() {
  const ctx = useContext(CreatePropertyModalContext);
  if (!ctx) {
    throw new Error("useCreatePropertyModal must be used within CreatePropertyModalProvider");
  }
  return ctx;
}

export function CreatePropertyModalProvider({ children }: { children: ReactNode }) {
  const { user, isLoading, accessToken } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [images, setImages] = useState<ManagedImage[]>([]);
  const onUpdatedRef = useRef<((updated: Property) => void) | undefined>(undefined);

  const openModal = useCallback(() => {
    setEditingProperty(null);
    setImages([]);
    onUpdatedRef.current = undefined;
    setError(null);
    setOpen(true);
  }, []);

  const openEditModal = useCallback(
    (property: Property, onUpdated?: (updated: Property) => void) => {
      setEditingProperty(property);
      setImages(
        property.images.map((img) => ({
          id: img.id,
          url: img.url,
          publicId: img.publicId,
        }))
      );
      onUpdatedRef.current = onUpdated;
      setError(null);
      setOpen(true);
    },
    []
  );

  const closeModal = useCallback(() => {
    setOpen(false);
  }, []);

  const handleAddImage = async (img: UploadedImage) => {
    if (editingProperty && accessToken) {
      try {
        const { image: attached } = await addPropertyImage(editingProperty.id, img, accessToken);
        setImages((prev) => [...prev, { ...img, id: attached.id }]);
      } catch (err) {
        setError(err instanceof ApiError ? err.message : "Failed to attach image");
      }
      return;
    }
    setImages((prev) => [...prev, img]);
  };

  const handleRemoveImage = async (publicId: string) => {
    if (editingProperty && accessToken) {
      const target = images.find((img) => img.publicId === publicId);
      if (target?.id) {
        try {
          await removePropertyImage(editingProperty.id, target.id, accessToken);
        } catch (err) {
          setError(err instanceof ApiError ? err.message : "Failed to remove image");
          return;
        }
      }
    }
    setImages((prev) => prev.filter((img) => img.publicId !== publicId));
  };

  const handleSubmit = async (values: PropertyFormValues) => {
    if (!accessToken) return;
    setError(null);
    try {
      if (editingProperty) {
        const { property: updated } = await updateProperty(
          editingProperty.id,
          values,
          accessToken
        );
        setOpen(false);
        if (onUpdatedRef.current) {
          onUpdatedRef.current(updated);
        } else {
          router.refresh();
        }
        return;
      }

      const { property } = await createProperty(values, images, accessToken);
      setImages([]);
      setOpen(false);
      router.push(`/properties/${property.id}`);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Something went wrong");
    }
  };

  const isEdit = Boolean(editingProperty);

  return (
    <CreatePropertyModalContext.Provider value={{ openModal, openEditModal, closeModal }}>
      {children}

      <Dialog
        open={open}
        disablePointerDismissal
        onOpenChange={(nextOpen, eventDetails) => {
          // Never close accidentally on backdrop click or Escape so entered details stay safe
          if (
            !nextOpen &&
            (eventDetails.reason === "outside-press" || eventDetails.reason === "escape-key")
          ) {
            return;
          }
          setOpen(nextOpen);
        }}
      >
        <DialogContent
          showCloseButton={false}
          overlayClassName="bg-navy/55 backdrop-blur-sm"
          className="gap-0 overflow-hidden rounded-2xl border border-border bg-background p-0 shadow-[0_24px_70px_rgba(23,43,77,0.35)] sm:max-w-3xl"
        >
          {/* Sticky Header */}
          <DialogHeader className="relative flex-row items-center justify-between border-b border-border bg-gradient-to-r from-navy/[0.04] via-background to-emerald/[0.05] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold shadow-xs">
                <Building2 size={18} />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <DialogTitle className="text-lg font-bold text-navy">
                    {isEdit ? "Edit property" : "List a new property"}
                  </DialogTitle>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald">
                    <Sparkles size={11} />
                    0% Brokerage
                  </span>
                </div>
                <DialogDescription className="mt-0.5 flex items-center gap-1.5 text-xs text-foreground-muted">
                  <ShieldCheck size={12} className="text-emerald" />
                  Details stay safe — clicking outside won&apos;t close this popup.
                </DialogDescription>
              </div>
            </div>

            <button
              type="button"
              onClick={closeModal}
              aria-label="Close popup"
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-white text-foreground-muted transition-colors hover:border-navy/20 hover:bg-slate-100 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
            >
              <X size={16} />
            </button>
          </DialogHeader>

          {/* Scrollable Body with custom colored scrollbar */}
          <div className="custom-scrollbar max-h-[78vh] overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
            {isLoading ? (
              <div className="py-12 text-center text-sm text-foreground-muted">
                Checking your session...
              </div>
            ) : !user || !accessToken ? (
              <div className="mx-auto flex max-w-md flex-col items-center py-6 text-center">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-navy/8 text-navy ring-1 ring-navy/10">
                  <Lock size={24} />
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy">
                  Sign in to publish your property
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                  Create a free owner account or log in so buyers can send inquiries directly to your dashboard.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/login"
                    onClick={closeModal}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy-hover"
                  >
                    <LogIn size={15} />
                    Log in
                  </Link>
                  <Link
                    href="/register"
                    onClick={closeModal}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-[#f5d89a] bg-gradient-to-b from-[#f0ca86] via-gold to-[#c49241] px-5 text-sm font-bold text-navy shadow-[0_3px_0_#8f6523] transition-transform hover:-translate-y-0.5 active:translate-y-[2px]"
                  >
                    Create free account
                  </Link>
                </div>
              </div>
            ) : (
              <PropertyForm
                key={editingProperty ? editingProperty.id : "new"}
                submitLabel={isEdit ? "Save changes" : "Publish listing"}
                defaultValues={
                  editingProperty
                    ? {
                        title: editingProperty.title,
                        description: editingProperty.description,
                        city: editingProperty.city,
                        locality: editingProperty.locality,
                        address: editingProperty.address,
                        price: Number(editingProperty.price),
                        propertyType: editingProperty.propertyType,
                        bedrooms: editingProperty.bedrooms,
                        bathrooms: editingProperty.bathrooms,
                        area: editingProperty.area,
                        furnishingStatus: editingProperty.furnishingStatus,
                      }
                    : undefined
                }
                onSubmit={handleSubmit}
                onCancel={closeModal}
                serverError={error}
                images={images}
                onAddImage={handleAddImage}
                onRemoveImage={handleRemoveImage}
                accessToken={accessToken}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </CreatePropertyModalContext.Provider>
  );
}
