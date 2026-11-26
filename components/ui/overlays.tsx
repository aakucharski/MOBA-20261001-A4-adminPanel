"use client";

import { useEffect, useState, type ReactNode } from "react";

import { Button } from "./core";
import { Icon } from "./icon";

type OverlayProps = {
  children: ReactNode;
  footer?: ReactNode;
  onClose: () => void;
  open: boolean;
  subtitle?: ReactNode;
  title: ReactNode;
};

type OverlayKind = "confirm" | "drawer" | "form" | "modal";

function OverlayChrome({
  children,
  footer,
  kind,
  onClose,
  open,
  subtitle,
  title,
}: OverlayProps & { kind: OverlayKind }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, open]);

  if (!open) return null;

  return (
    <>
      <button
        aria-label="Close overlay"
        className="ac-overlay-backdrop"
        data-kind={kind}
        onClick={onClose}
        type="button"
      />
      <section aria-modal="true" className="ac-overlay" data-kind={kind} role="dialog">
        <header className="ac-overlay-header">
          <div>
            <h2>{title}</h2>
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
          <button aria-label="Close" className="ac-icon-button" onClick={onClose} type="button">
            <Icon name="x" />
          </button>
        </header>
        <div className="ac-overlay-body">{children}</div>
        {footer ? <footer className="ac-overlay-footer">{footer}</footer> : null}
      </section>
    </>
  );
}

export function Modal(props: OverlayProps) {
  return <OverlayChrome {...props} kind="modal" />;
}

export function Drawer(props: OverlayProps) {
  return (
    <div className="ac-drawer-host">
      <OverlayChrome {...props} kind="drawer" />
    </div>
  );
}

export function FormDrawer(props: OverlayProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    if (!props.open) {
      setConfirmOpen(false);
      setIsDirty(false);
    }
  }, [props.open]);

  const requestClose = () => {
    if (isDirty) {
      setConfirmOpen(true);
      return;
    }
    props.onClose();
  };

  return (
    <>
      <div className="ac-drawer-host">
        <OverlayChrome {...props} kind="form" onClose={requestClose}>
          <div
            className="ac-form-change-tracking"
            onChangeCapture={() => setIsDirty(true)}
          >
            {props.children}
          </div>
        </OverlayChrome>
      </div>
      <ConfirmDialog
        confirmLabel="Close without saving"
        description="Your changes have not been saved. Keep editing to finish the form, or close it and discard this draft."
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          props.onClose();
        }}
        open={props.open && confirmOpen}
        title="Unsaved changes"
      />
    </>
  );
}

export function ConfirmDialog({
  cancelLabel = "Keep editing",
  confirmLabel = "Close without saving",
  description,
  onCancel,
  onConfirm,
  open,
  title,
}: {
  cancelLabel?: string;
  confirmLabel?: string;
  description: ReactNode;
  onCancel: () => void;
  onConfirm: () => void;
  open: boolean;
  title: ReactNode;
}) {
  return (
    <OverlayChrome
      footer={
        <>
          <Button onClick={onCancel} variant="secondary">{cancelLabel}</Button>
          <Button onClick={onConfirm} variant="danger">{confirmLabel}</Button>
        </>
      }
      kind="confirm"
      onClose={onCancel}
      open={open}
      title={title}
    >
      <div className="ac-confirm-body">
        <span className="ac-confirm-icon"><Icon name="alert" size={22} /></span>
        <p>{description}</p>
      </div>
    </OverlayChrome>
  );
}

export function Toast({
  children,
  onClose,
  open,
  title,
}: {
  children?: ReactNode;
  onClose: () => void;
  open: boolean;
  title: ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="ac-toast" role="status">
      <span className="ac-toast-icon"><Icon name="check" size={16} /></span>
      <div>
        <strong>{title}</strong>
        {children ? <p>{children}</p> : null}
      </div>
      <Button aria-label="Close notification" onClick={onClose} size="small" variant="ghost">
        <Icon name="x" size={15} />
      </Button>
    </div>
  );
}
