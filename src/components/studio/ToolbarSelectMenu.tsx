'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown } from 'lucide-react';
import { SelectOption } from '@/components/studio/SelectMenu';

interface ToolbarSelectMenuProps<T extends string> {
  value: T;
  options: Array<SelectOption<T>>;
  onChange: (value: T) => void;
  ariaLabel: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface MenuPosition {
  left: number;
  top: number;
  width: number;
  maxHeight: number;
}

export function ToolbarSelectMenu<T extends string>({
  value,
  options,
  onChange,
  ariaLabel,
  icon: Icon,
}: ToolbarSelectMenuProps<T>) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<MenuPosition | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const current = options.find((option) => option.value === value) ?? options[0];

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const width = Math.min(Math.max(rect.width, 120), window.innerWidth - 16);
    const maxHeight = Math.min(240, window.innerHeight - 24);
    const menuHeight = Math.min(options.length * 32 + 12, maxHeight);
    const spaceAbove = rect.top - 8;
    const spaceBelow = window.innerHeight - rect.bottom - 8;
    const openAbove = spaceBelow < menuHeight && spaceAbove > spaceBelow;

    setPosition({
      left: Math.max(8, Math.min(rect.left, window.innerWidth - width - 8)),
      top: openAbove
        ? Math.max(8, rect.top - Math.min(menuHeight, spaceAbove) - 6)
        : rect.bottom + 6,
      width,
      maxHeight: openAbove ? Math.max(64, spaceAbove - 6) : Math.max(64, spaceBelow),
    });
  }, [options.length]);

  useEffect(() => {
    if (!open) return;

    updatePosition();
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!triggerRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      const menu = menuRef.current;
      if (!menu) return;
      const items = Array.from(menu.querySelectorAll<HTMLButtonElement>('[role="option"]'));
      const currentIndex = items.indexOf(document.activeElement as HTMLButtonElement);
      let nextIndex: number | null = null;
      if (event.key === 'ArrowDown') nextIndex = (currentIndex + 1 + items.length) % items.length;
      if (event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + items.length) % items.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = items.length - 1;
      if (nextIndex !== null) {
        event.preventDefault();
        items[nextIndex]?.focus();
      }
    };

    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    menuRef.current
      ?.querySelector<HTMLButtonElement>('[aria-selected="true"]')
      ?.focus({ preventScroll: true });
  }, [open]);

  const menu =
    open && position && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={menuRef}
            role="listbox"
            aria-label={ariaLabel}
            style={{
              position: 'fixed',
              left: position.left,
              top: position.top,
              width: position.width,
              maxHeight: position.maxHeight,
            }}
            className="z-[100] overflow-y-auto rounded-2xl border border-[#E4E4E7] bg-white p-1.5 shadow-[0_14px_34px_rgba(20,18,14,0.16)]"
          >
            {options.map((option) => {
              const selected = option.value === value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={`flex min-h-8 w-full items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition ${
                    selected
                      ? 'bg-[#F1F1F4] font-semibold text-[#18181B]'
                      : 'font-medium text-[#3F3F46] hover:bg-[#F4F4F6] hover:text-[#18181B]'
                  }`}
                >
                  <span className="truncate">{option.label}</span>
                  {selected && <Check className="h-3.5 w-3.5 shrink-0 text-[#18181B]" />}
                </button>
              );
            })}
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          if (!open) updatePosition();
          setOpen((isOpen) => !isOpen);
        }}
        onKeyDown={(event) => {
          if (!open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
            event.preventDefault();
            updatePosition();
            setOpen(true);
          }
        }}
        className="flex h-10 w-full min-w-0 items-center gap-2 rounded-xl border border-[#E4E4E7] bg-white px-2.5 text-left text-xs font-medium text-[#18181B] outline-none transition hover:border-[#D4D4D8] focus-visible:ring-2 focus-visible:ring-zinc-950/15"
      >
        {Icon && <Icon className="h-3.5 w-3.5 shrink-0 text-[#52525B]" />}
        <span className="min-w-0 flex-1 truncate">{current?.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#71717A] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {menu}
    </>
  );
}
