import { useEventListener } from "@vueuse/core";
import { ref } from "vue";

// The area actually visible to the user. On iOS the keyboard covers the page
// without resizing it, so only the visual viewport shrinks.
export function useVisualViewport() {
  const viewport = window.visualViewport;
  const height = ref(viewport?.height ?? window.innerHeight);
  const offsetTop = ref(viewport?.offsetTop ?? 0);

  function update() {
    height.value = viewport?.height ?? window.innerHeight;
    offsetTop.value = viewport?.offsetTop ?? 0;
  }

  if (viewport) {
    useEventListener(viewport, "resize", update);
    useEventListener(viewport, "scroll", update);
  }

  return { height, offsetTop };
}
