import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";

const MIN_ZOOM = 100;
const MAX_ZOOM = 400;
const BUTTON_STEP = 50;
const WHEEL_STEP = 25;

type Point = { x: number; y: number };

function centeredScroll(view: HTMLDivElement): Point {
  return {
    x: (view.scrollWidth - view.clientWidth) / 2,
    y: (view.scrollHeight - view.clientHeight) / 2,
  };
}

function pointerOffset(view: HTMLDivElement, event?: WheelEvent): Point {
  if (!event) return { x: 0, y: 0 };
  const rect = view.getBoundingClientRect();
  return {
    x: event.clientX - rect.left - view.clientWidth / 2,
    y: event.clientY - rect.top - view.clientHeight / 2,
  };
}

export function useCvViewer() {
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<Point | null>(null);
  const anchor = useRef<{ position: Point; offset: Point } | null>(null);
  const isZoomed = zoom > MIN_ZOOM;

  const changeZoom = useCallback(
    (value: number, event?: WheelEvent) => {
      const next = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, value));
      const view = viewport.current;
      if (!view || next === zoom) return;

      // Preserve the document point under the cursor, or the center for button zoom.
      const center = centeredScroll(view);
      const offset = pointerOffset(view, event);
      anchor.current = {
        offset,
        position: {
          x: (view.scrollLeft - center.x + offset.x) / zoom,
          y: (view.scrollTop - center.y + offset.y) / zoom,
        },
      };
      setZoom(next);
    },
    [zoom],
  );

  useLayoutEffect(() => {
    const view = viewport.current;
    if (!view || !anchor.current) return;
    const { position, offset } = anchor.current;
    const center = centeredScroll(view);
    view.scrollLeft = center.x + position.x * zoom - offset.x;
    view.scrollTop = center.y + position.y * zoom - offset.y;
  }, [zoom]);

  useEffect(() => {
    const view = viewport.current;
    if (!view) return;

    function handleWheel(event: WheelEvent) {
      if (!event.shiftKey || event.ctrlKey || event.metaKey) return;
      // Some browsers convert Shift + wheel to horizontal scrolling.
      const delta = event.deltaY || event.deltaX;
      if (!delta) return;
      event.preventDefault();
      event.stopPropagation();
      changeZoom(zoom - Math.sign(delta) * WHEEL_STEP, event);
    }

    view.addEventListener("wheel", handleWheel, { passive: false });
    return () => view.removeEventListener("wheel", handleWheel);
  }, [changeZoom, zoom]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!isZoomed || event.pointerType !== "mouse" || event.button !== 0)
      return;
    const view = event.currentTarget;
    view.setPointerCapture(event.pointerId);
    drag.current = {
      x: event.clientX + view.scrollLeft,
      y: event.clientY + view.scrollTop,
    };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    event.currentTarget.scrollTo(
      drag.current.x - event.clientX,
      drag.current.y - event.clientY,
    );
  }

  function endDrag() {
    drag.current = null;
  }

  return {
    controls: {
      zoom,
      canZoomIn: zoom < MAX_ZOOM,
      canZoomOut: isZoomed,
      zoomIn: () => changeZoom(zoom + BUTTON_STEP),
      zoomOut: () => changeZoom(zoom - BUTTON_STEP),
      fitPage: () => changeZoom(MIN_ZOOM),
    },
    viewportProps: {
      ref: viewport,
      "data-lenis-prevent": isZoomed ? "" : undefined,
      onPointerDown: startDrag,
      onPointerMove: moveDrag,
      onLostPointerCapture: endDrag,
    },
  };
}

export type CvControls = ReturnType<typeof useCvViewer>["controls"];
