import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps asset URLs relative so the build opens from any folder or static host.
export default defineConfig({ plugins: [react()], base: "./" });
