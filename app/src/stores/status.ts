import { defineStore } from "pinia";
import { ref } from "vue";

export const useStatusStore = defineStore("status", () => {
  const running = ref(false);
  // a page handles esc itself, e.g. to leave the trial results
  const handlesEscape = ref(false);

  return {
    running,
    handlesEscape,
  };
});
