export default {
content: ["./index.html","./src/**/*.{js,jsx}"],
theme: {
extend: {
colors: {
surface: { primary:"#0A0F1A", card:"#111827", elevated:"#1C2333" },
brand: { DEFAULT:"#3B82F6", light:"#60A5FA", glow:"rgba(59,130,246,0.12)" },
risk: { high:"#EF4444", medium:"#F59E0B", low:"#10B981" },
ai: { purple:"#8B5CF6", glow:"rgba(139,92,246,0.10)" },
border: { DEFAULT:"#1E2D40", strong:"#2D4059" },
text: { primary:"#F1F5F9", secondary:"#94A3B8", muted:"#475569" }
},
fontFamily: {
display: ["'Plus Jakarta Sans'","sans-serif"],
body: ["'Inter'","sans-serif"],
mono: ["'JetBrains Mono'","monospace"]
}
}
},
plugins: []
}
